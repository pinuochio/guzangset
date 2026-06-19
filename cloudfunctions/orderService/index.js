const cloud = require('wx-server-sdk');

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });
const db = cloud.database();

const ORDER_STATUSES = [
  '待支付',
  '已支付待接单',
  '已接单备货中',
  '待取货/配送中',
  '已完成',
  '已取消',
  '异常订单'
];

const STATUS_TRANSITIONS = {
  '待支付': ['已支付待接单', '已取消', '异常订单'],
  '已支付待接单': ['已接单备货中', '已取消', '异常订单'],
  '已接单备货中': ['待取货/配送中', '异常订单'],
  '待取货/配送中': ['已完成', '异常订单'],
  '已完成': [],
  '已取消': [],
  '异常订单': []
};

function success(data) {
  return { ok: true, data };
}

function failure(message, data = {}) {
  return { ok: false, message, data };
}

function getOpenid() {
  return cloud.getWXContext().OPENID;
}

async function createOrder(order) {
  const openid = getOpenid();
  const payload = Object.assign({}, order, {
    _openid: openid,
    userOpenid: openid,
    localOrderId: order.id,
    createdAt: order.createdAt || new Date().toISOString(),
    status: order.status || '已支付待接单'
  });
  const result = await db.collection('orders').add({ data: payload });
  return success(Object.assign({ _id: result._id }, payload));
}

async function listOrders() {
  const openid = getOpenid();
  const res = await db.collection('orders').where({ _openid: openid }).orderBy('createdAt', 'desc').get();
  return success(res.data);
}

async function findOwnOrder(id) {
  const openid = getOpenid();
  const collection = db.collection('orders');
  const queries = [
    { _openid: openid, _id: id },
    { _openid: openid, id },
    { _openid: openid, localOrderId: id }
  ];

  for (let i = 0; i < queries.length; i += 1) {
    const res = await collection.where(queries[i]).limit(1).get();
    if (res.data && res.data[0]) return res.data[0];
  }
  return null;
}

async function detailOrder(id) {
  return success(await findOwnOrder(id));
}

function canTransit(fromStatus, toStatus) {
  return (STATUS_TRANSITIONS[fromStatus] || []).includes(toStatus);
}

function buildStatusPatch(order, nextStatus) {
  const now = new Date().toISOString();
  const history = Array.isArray(order.statusHistory) ? order.statusHistory.slice() : [];
  history.push({
    from: order.status,
    to: nextStatus,
    changedAt: now
  });

  const patch = {
    status: nextStatus,
    statusHistory: history,
    updatedAt: now
  };
  if (nextStatus === '已完成' && !order.completedAt) patch.completedAt = now;
  if (nextStatus === '已取消' && !order.cancelledAt) patch.cancelledAt = now;
  if (nextStatus === '异常订单' && !order.exceptionAt) patch.exceptionAt = now;
  return patch;
}

async function updateOrderStatus(id, status) {
  if (!ORDER_STATUSES.includes(status)) {
    return failure('不支持的订单状态', { id, status });
  }

  const order = await findOwnOrder(id);
  if (!order) return failure('未找到订单', { id });
  if (order.status === status) {
    return success({ id: order._id, status, updated: 0 });
  }
  if (!canTransit(order.status, status)) {
    return failure('当前订单状态不允许这样流转', {
      id: order._id,
      from: order.status,
      to: status,
      allowed: STATUS_TRANSITIONS[order.status] || []
    });
  }

  const patch = buildStatusPatch(order, status);
  const res = await db.collection('orders').doc(order._id).update({ data: patch });
  return success(Object.assign({ id: order._id, updated: res.stats.updated }, patch));
}

async function cancelOrder(id) {
  return updateOrderStatus(id, '已取消');
}

exports.main = async (event) => {
  switch (event.action) {
    case 'create':
      return createOrder(event.order);
    case 'list':
      return listOrders();
    case 'detail':
      return detailOrder(event.id);
    case 'updateStatus':
      return updateOrderStatus(event.id, event.status);
    case 'cancel':
      return cancelOrder(event.id);
    default:
      return success(null);
  }
};

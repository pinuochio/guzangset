const cloud = require('wx-server-sdk');

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });
const db = cloud.database();

function success(data) {
  return { ok: true, data };
}

function getOpenid() {
  return cloud.getWXContext().OPENID;
}

async function listItems() {
  const res = await db.collection('resaleItems').where({ status: '已上架' }).orderBy('createdAt', 'desc').get().catch(() => ({ data: [] }));
  return success(res.data);
}

async function submitItem(item) {
  const openid = getOpenid();
  const payload = Object.assign({}, item, {
    _openid: openid,
    userOpenid: openid,
    createdAt: item.createdAt || new Date().toISOString(),
    status: item.status || '待审核'
  });
  const result = await db.collection('resaleItems').add({ data: payload });
  return success(Object.assign({ _id: result._id }, payload));
}

exports.main = async (event) => {
  switch (event.action) {
    case 'list':
      return listItems();
    case 'submit':
      return submitItem(event.item);
    default:
      return success(null);
  }
};

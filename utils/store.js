const cloudApi = require('./cloud');

const FULFILL_PICKUP = '\u81ea\u53d6';
const FULFILL_DELIVERY = '\u914d\u9001';
const DELIVERY_LOCAL = '\u672c\u5730\u914d\u9001';
const DELIVERY_OUTSIDE = '\u5916\u5730\u914d\u9001';

const store = {
  id: 'store_001',
  name: '谷藏延平店',
  avatar: '/assets/images/store-avatar.png',
  address: '南平市延平区人民路 88 号',
  phone: '020-88888888',
  hours: '09:00-22:00',
  deliveryRange: '\u95e8\u5e97 3 \u516c\u91cc\u5185\u914d\u9001',
  pickupNotice: '下单后请等待店员接单备货，再到店自取。'
};

const defaultStores = [
  store,
  {
    id: 'store_002',
    name: '谷藏长乐店',
    avatar: '/assets/images/store-avatar.png',
    address: '福州市长乐区吴航路 208 号',
    phone: '020-66668888',
    hours: '10:00-22:30',
    deliveryRange: '门店 5 公里内配送',
    pickupNotice: '长乐店支持当日自取，热门新品请先等接单通知。'
  },
  {
    id: 'store_003',
    name: '谷藏福清店',
    avatar: '/assets/images/store-avatar.png',
    address: '福清市清昌大道 18 号',
    phone: '020-55556666',
    hours: '10:00-21:30',
    deliveryRange: '门店 4 公里内配送',
    pickupNotice: '福清店支持预约自取，配送请确认地址在范围内。'
  }
];

const stores = defaultStores.map((item) => Object.assign({}, item));

const announcements = [
  { id: 'a_001', title: '\u4eca\u65e5\u8425\u4e1a\u6b63\u5e38', content: '\u652f\u6301\u5230\u5e97\u81ea\u53d6\u548c\u95e8\u5e97\u914d\u9001\u3002', publishedAt: '2026-06-16 09:00' },
  { id: 'a_002', title: '\u6ee1 59 \u5143\u514d\u914d\u9001\u670d\u52a1\u8d39', content: '\u914d\u9001\u8303\u56f4\u5185\u8ba2\u5355\u6ee1 59 \u5143\u514d\u57fa\u7840\u914d\u9001\u8d39\u3002', publishedAt: '2026-06-16 10:00' }
];

const categories = [
  { id: 'c_new', name: '\u4e0a\u65b0\u8c37\u5b50', shortName: '\u65b0' },
  { id: 'c_preorder', name: '\u9884\u5b9a\u6a21\u5f0f', shortName: '\u9884' },
  { id: 'c_tarot', name: '\u5854\u7f57\u6307\u5f15', shortName: '\u5854' },
  { id: 'c_resale', name: '\u9000\u5751\u56de\u8840', shortName: '\u56de' }
];

const products = [
  { id: 'p_badge', name: '\u65b0\u54c1\u5fbd\u7ae0\u76f2\u76d2', shortName: '\u5fbd\u7ae0', categoryId: 'c_new', color: '#ef4444', price: 29.9, unit: '\u4e2a', stock: 58, sales: 126, specs: ['\u5355\u4e2a', '\u4e09\u4e2a\u88c5'], description: '\u4eca\u65e5\u4e0a\u65b0\uff0c\u968f\u673a\u6389\u843d\u559c\u6b22\u7684\u89d2\u8272\u3002' },
  { id: 'p_stand', name: '\u9884\u5b9a\u4e9a\u514b\u529b\u7ad6\u724c', shortName: '\u7ad6\u724c', categoryId: 'c_preorder', color: '#f97316', price: 49.9, unit: '\u4ef6', stock: 36, sales: 98, specs: ['\u5c0f\u53f7', '\u5927\u53f7'], description: '\u9884\u5b9a\u6a21\u5f0f\uff0c\u5230\u8d27\u540e\u4f18\u5148\u901a\u77e5\u53d6\u8d27\u3002' },
  { id: 'p_tarot', name: '\u5854\u7f57\u6307\u5f15\u5361', shortName: '\u5854\u7f57', categoryId: 'c_tarot', color: '#8b5cf6', price: 19.9, unit: '\u5f20', stock: 80, sales: 76, specs: ['\u5355\u5f20', '\u4e09\u5f20\u5957\u7ec4'], description: '\u4e3a\u4eca\u65e5\u63a8\u8350\u548c\u8d2d\u7269\u7075\u611f\u7559\u4e00\u4e2a\u4f4d\u7f6e\u3002' },
  { id: 'p_resale', name: '\u9000\u5751\u56de\u8840\u5bc4\u552e\u4f4d', shortName: '\u56de\u8840', categoryId: 'c_resale', color: '#0ea5e9', price: 9.9, unit: '\u6b21', stock: 200, sales: 342, specs: ['\u666e\u901a\u5bc4\u552e', '\u52a0\u6025\u5bc4\u552e'], description: '\u4e3a\u95f2\u7f6e\u8c37\u5b50\u63d0\u4f9b\u5bc4\u552e\u548c\u56de\u6536\u5165\u53e3\u3002' }
];

function replaceArray(target, source) {
  target.splice(0, target.length, ...source);
}

function getItemId(item) {
  return item && (item.id || item._id);
}

function getCurrentStoreId() {
  return wx.getStorageSync('currentStoreId') || getItemId(stores[0]);
}

function syncCurrentStore() {
  const currentId = getCurrentStoreId();
  const current = stores.find((item) => getItemId(item) === currentId) || stores[0];
  Object.assign(store, current);
  return store;
}

function getCurrentStore() {
  return syncCurrentStore();
}

function getOtherStores() {
  const currentId = getCurrentStoreId();
  return stores.filter((item) => getItemId(item) !== currentId);
}

function setCurrentStore(id) {
  if (stores.some((item) => getItemId(item) === id)) {
    wx.setStorageSync('currentStoreId', id);
  }
  return syncCurrentStore();
}

function mergeStores(source) {
  if (!Array.isArray(source) || !source.length) return;
  const merged = defaultStores.map((item) => Object.assign({}, item));
  source.forEach((item) => {
    const id = getItemId(item);
    const index = merged.findIndex((entry) => getItemId(entry) === id);
    if (index >= 0) {
      merged[index] = Object.assign({}, merged[index], item);
    } else {
      merged.push(item);
    }
  });
  replaceArray(stores, merged);
}

function loadShopData() {
  return cloudApi.getShopData().then((result) => {
    if (result) {
      if (Array.isArray(result.stores)) mergeStores(result.stores);
      if (result.store && !result.stores) mergeStores([result.store]);
      if (Array.isArray(result.announcements)) replaceArray(announcements, result.announcements);
      if (Array.isArray(result.categories)) replaceArray(categories, result.categories);
      if (Array.isArray(result.products)) replaceArray(products, result.products);
    }
    syncCurrentStore();
    return { store, stores, announcements, categories, products };
  }).catch(() => {
    syncCurrentStore();
    return { store, stores, announcements, categories, products };
  });
}

function getProductById(id) {
  return products.find((item) => item.id === id || item._id === id);
}

function getCart() {
  return wx.getStorageSync('cart') || [];
}

function saveCart(cart) {
  wx.setStorageSync('cart', cart);
}

function addToCart(productId, spec, quantity) {
  const product = getProductById(productId);
  if (!product) return [];
  const cart = getCart();
  const target = cart.find((item) => item.productId === productId && item.spec === spec);
  if (target) {
    target.quantity += quantity;
  } else {
    cart.push({ productId, spec, quantity, checked: true });
  }
  saveCart(cart);
  return cart;
}

function updateCartItem(productId, spec, quantity) {
  const cart = getCart()
    .map((item) => (item.productId === productId && item.spec === spec ? Object.assign({}, item, { quantity }) : item))
    .filter((item) => item.quantity > 0);
  saveCart(cart);
  return cart;
}

function removeCartItem(productId, spec) {
  const cart = getCart().filter((item) => !(item.productId === productId && item.spec === spec));
  saveCart(cart);
  return cart;
}

function toggleCartItem(productId, spec) {
  const cart = getCart().map((item) => {
    if (item.productId === productId && item.spec === spec) {
      return Object.assign({}, item, { checked: !item.checked });
    }
    return item;
  });
  saveCart(cart);
  return cart;
}

function hydrateCart(cart = getCart()) {
  return cart.map((item) => {
    const product = getProductById(item.productId);
    if (!product) return null;
    return Object.assign({}, item, { product, subtotal: Number((product.price * item.quantity).toFixed(2)) });
  }).filter(Boolean);
}

function getCheckedCartItems() {
  return hydrateCart().filter((item) => item.checked);
}

function sumItems(items) {
  const quantity = items.reduce((total, item) => total + item.quantity, 0);
  const amount = items.reduce((total, item) => total + item.subtotal, 0);
  return { quantity, amount: Number(amount.toFixed(2)) };
}

function calculateShipping(goodsAmount, fulfillType, deliveryType) {
  if (fulfillType !== FULFILL_DELIVERY) {
    return { deliveryType: '', shippingFee: 0, shippingRule: '\u5230\u5e97\u81ea\u53d6\u65e0\u8fd0\u8d39' };
  }
  if (deliveryType === DELIVERY_OUTSIDE) {
    return {
      deliveryType,
      shippingFee: goodsAmount >= 99 ? 0 : 10,
      shippingRule: '\u5916\u5730\u914d\u9001\u6ee1 99 \u5143\u5305\u90ae\uff0c\u4e0d\u6ee1\u6536 10 \u5143\u8fd0\u8d39'
    };
  }
  return {
    deliveryType: DELIVERY_LOCAL,
    shippingFee: goodsAmount >= 59 ? 0 : 5,
    shippingRule: '\u672c\u5730\u914d\u9001\u6ee1 59 \u5143\u5305\u90ae\uff0c\u4e0d\u6ee1\u6536 5 \u5143\u8fd0\u8d39'
  };
}

function createWaybillNumber() {
  return `GC${Date.now()}${Math.floor(Math.random() * 900 + 100)}`;
}

function formatDate(date) {
  const pad = (value) => String(value).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function buildOrder(payload) {
  const checkedItems = getCheckedCartItems();
  const summary = sumItems(checkedItems);
  const shipping = calculateShipping(summary.amount, payload.fulfillType, payload.deliveryType);
  const now = new Date();
  return {
    id: `O${now.getTime()}`,
    status: '\u5df2\u652f\u4ed8\u5f85\u63a5\u5355',
    paymentStatus: '\u5df2\u652f\u4ed8',
    fulfillType: payload.fulfillType,
    contactName: payload.contactName,
    contactPhone: payload.contactPhone,
    address: payload.address,
    deliveryType: shipping.deliveryType,
    shippingFee: shipping.shippingFee,
    shippingRule: shipping.shippingRule,
    waybillNumber: payload.fulfillType === FULFILL_DELIVERY ? createWaybillNumber() : '',
    pickupTime: payload.pickupTime,
    remark: payload.remark,
    store,
    items: checkedItems.map((item) => ({
      productId: item.productId,
      name: item.product.name,
      shortName: item.product.shortName,
      color: item.product.color,
      price: item.product.price,
      spec: item.spec,
      quantity: item.quantity,
      subtotal: item.subtotal
    })),
    totalQuantity: summary.quantity,
    goodsAmount: summary.amount,
    totalAmount: Number((summary.amount + shipping.shippingFee).toFixed(2)),
    createdAt: formatDate(now)
  };
}

function saveOrderLocal(order) {
  const orders = wx.getStorageSync('orders') || [];
  wx.setStorageSync('orders', [order].concat(orders));
  saveCart(getCart().filter((item) => !item.checked));
  return order;
}

function createOrder(payload) {
  return saveOrderLocal(buildOrder(payload));
}

function createOrderOnline(payload) {
  const order = buildOrder(payload);
  return cloudApi.createOrder(order)
    .then((result) => {
      if (result && result.ok && result.data) {
        saveCart(getCart().filter((item) => !item.checked));
        return Object.assign({}, order, result.data, { id: result.data._id || order.id, localOrderId: order.id });
      }
      return saveOrderLocal(order);
    })
    .catch(() => saveOrderLocal(order));
}

function getOrders() {
  return wx.getStorageSync('orders') || [];
}

function getOrdersOnline() {
  return cloudApi.getOrders()
    .then((result) => {
      if (result && result.ok && Array.isArray(result.data)) {
        return result.data.map((item) => Object.assign({}, item, { id: item._id || item.id }));
      }
      return getOrders();
    })
    .catch(() => getOrders());
}

function getOrderById(id) {
  return getOrders().find((item) => item.id === id || item._id === id);
}

function getOrderByIdOnline(id) {
  return cloudApi.getOrderById(id)
    .then((result) => {
      if (result && result.ok && result.data) {
        return Object.assign({}, result.data, { id: result.data._id || result.data.id });
      }
      return getOrderById(id);
    })
    .catch(() => getOrderById(id));
}

const ORDER_STATUS_TRANSITIONS = {
  '\u5f85\u652f\u4ed8': ['\u5df2\u652f\u4ed8\u5f85\u63a5\u5355', '\u5df2\u53d6\u6d88', '\u5f02\u5e38\u8ba2\u5355'],
  '\u5df2\u652f\u4ed8\u5f85\u63a5\u5355': ['\u5df2\u63a5\u5355\u5907\u8d27\u4e2d', '\u5df2\u53d6\u6d88', '\u5f02\u5e38\u8ba2\u5355'],
  '\u5df2\u63a5\u5355\u5907\u8d27\u4e2d': ['\u5f85\u53d6\u8d27/\u914d\u9001\u4e2d', '\u5f02\u5e38\u8ba2\u5355'],
  '\u5f85\u53d6\u8d27/\u914d\u9001\u4e2d': ['\u5df2\u5b8c\u6210', '\u5f02\u5e38\u8ba2\u5355'],
  '\u5df2\u5b8c\u6210': [],
  '\u5df2\u53d6\u6d88': [],
  '\u5f02\u5e38\u8ba2\u5355': []
};

function canUpdateOrderStatus(currentStatus, nextStatus) {
  return (ORDER_STATUS_TRANSITIONS[currentStatus] || []).includes(nextStatus);
}

function updateOrderStatus(id, status) {
  const orders = getOrders();
  const now = formatDate(new Date());
  let updatedOrder = null;
  const nextOrders = orders.map((item) => {
    if (!(item.id === id || item._id === id)) return item;
    if (item.status === status || !canUpdateOrderStatus(item.status, status)) {
      updatedOrder = item;
      return item;
    }
    updatedOrder = Object.assign({}, item, { status, updatedAt: now });
    if (status === '\u5df2\u5b8c\u6210' && !updatedOrder.completedAt) updatedOrder.completedAt = now;
    if (status === '\u5df2\u53d6\u6d88' && !updatedOrder.cancelledAt) updatedOrder.cancelledAt = now;
    if (status === '\u5f02\u5e38\u8ba2\u5355' && !updatedOrder.exceptionAt) updatedOrder.exceptionAt = now;
    return updatedOrder;
  });
  wx.setStorageSync('orders', nextOrders);
  return updatedOrder;
}

function updateOrderStatusOnline(id, status) {
  return cloudApi.updateOrderStatus(id, status)
    .then((result) => {
      if (result && result.ok && result.data) {
        return Object.assign({}, result.data, { id: result.data._id || result.data.id || id });
      }
      if (result && result.ok === false) return result;
      return updateOrderStatus(id, status);
    })
    .catch(() => updateOrderStatus(id, status));
}

function cancelOrder(id) {
  updateOrderStatus(id, '\u5df2\u53d6\u6d88');
  return getOrders();
}

function cancelOrderOnline(id) {
  return cloudApi.cancelOrder(id)
    .then((result) => {
      if (result && result.ok) return result.data;
      if (result && result.ok === false) return result;
      cancelOrder(id);
      return { id, status: '\u5df2\u53d6\u6d88' };
    })
    .catch(() => {
      cancelOrder(id);
      return { id, status: '\u5df2\u53d6\u6d88' };
    });
}

module.exports = {
  FULFILL_PICKUP,
  FULFILL_DELIVERY,
  DELIVERY_LOCAL,
  DELIVERY_OUTSIDE,
  store,
  stores,
  getCurrentStore,
  getOtherStores,
  setCurrentStore,
  announcements,
  categories,
  products,
  loadShopData,
  getProductById,
  addToCart,
  hydrateCart,
  updateCartItem,
  removeCartItem,
  toggleCartItem,
  getCheckedCartItems,
  sumItems,
  calculateShipping,
  createOrder,
  createOrderOnline,
  getOrders,
  getOrdersOnline,
  getOrderById,
  getOrderByIdOnline,
  updateOrderStatus,
  updateOrderStatusOnline,
  cancelOrder,
  cancelOrderOnline
};









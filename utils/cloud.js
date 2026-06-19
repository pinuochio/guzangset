const config = require('./config');

function isReady() {
  return Boolean(config.isCloudEnabled && wx.cloud);
}

function callFunction(name, data = {}) {
  if (!isReady()) {
    return Promise.resolve(null);
  }
  return wx.cloud.callFunction({ name, data })
    .then((res) => res.result || null)
    .catch((error) => {
      console.warn(`[cloud] ${name} failed`, error);
      return null;
    });
}

function uploadFile(filePath, cloudPath) {
  if (!isReady() || !filePath || filePath.indexOf('cloud://') === 0) {
    return Promise.resolve(filePath || '');
  }
  return wx.cloud.uploadFile({ cloudPath, filePath })
    .then((res) => res.fileID)
    .catch((error) => {
      console.warn('[cloud] uploadFile failed', error);
      return filePath;
    });
}

function getShopData() {
  return callFunction('shopData');
}

function createOrder(order) {
  return callFunction('orderService', { action: 'create', order });
}

function getOrders() {
  return callFunction('orderService', { action: 'list' });
}

function getOrderById(id) {
  return callFunction('orderService', { action: 'detail', id });
}

function updateOrderStatus(id, status) {
  return callFunction('orderService', { action: 'updateStatus', id, status });
}

function cancelOrder(id) {
  return callFunction('orderService', { action: 'cancel', id });
}

function getResaleItems() {
  return callFunction('resaleService', { action: 'list' });
}

function submitResaleItem(item) {
  return callFunction('resaleService', { action: 'submit', item });
}

function getOpenId() {
  return callFunction('userService', { action: 'openid' });
}

module.exports = {
  isReady,
  callFunction,
  uploadFile,
  getShopData,
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
  cancelOrder,
  getResaleItems,
  submitResaleItem,
  getOpenId
};

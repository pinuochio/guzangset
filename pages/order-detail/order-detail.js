const storeApi = require('../../utils/store');

Page({
  data: {
    order: null,
    isDelivery: false,
    canCancel: false
  },

  onLoad(options) {
    this.loadOrder(options.id);
  },

  loadOrder(id) {
    Promise.resolve(storeApi.getOrderByIdOnline(id)).then((order) => {
      const canCancel = order && ['待支付', '已支付待接单'].includes(order.status);
      this.setData({
        order,
        isDelivery: order ? order.fulfillType === storeApi.FULFILL_DELIVERY : false,
        canCancel
      });
    });
  },

  cancelOrder() {
    const id = this.data.order.id;
    Promise.resolve(storeApi.cancelOrderOnline(id)).then(() => {
      this.loadOrder(id);
      wx.showToast({ title: '订单已取消', icon: 'success' });
    });
  },

  callStore() {
    wx.makePhoneCall({ phoneNumber: this.data.order.store.phone });
  }
});


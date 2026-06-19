const storeApi = require('../../utils/store');

Page({
  data: {
    orders: []
  },

  onShow() {
    Promise.resolve(storeApi.getOrdersOnline()).then((orders) => {
      this.setData({ orders });
    });
  },

  goDetail(event) {
    wx.navigateTo({ url: `/pages/order-detail/order-detail?id=${event.currentTarget.dataset.id}` });
  }
});


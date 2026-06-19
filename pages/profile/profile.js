const storeApi = require('../../utils/store');

Page({
  data: {
    user: getApp().globalData.user,
    store: storeApi.store,
    quickLinks: [
      { title: '我的订单', path: '/pages/orders/orders', type: 'tab' },
      { title: '购物车', path: '/pages/cart/cart', type: 'tab' },
      { title: '门店公告', path: '/pages/home/home', type: 'tab' }
    ]
  },

  goLink(event) {
    const path = event.currentTarget.dataset.path;
    wx.switchTab({ url: path });
  }
});

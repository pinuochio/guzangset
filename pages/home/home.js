const storeApi = require('../../utils/store');

Page({
  data: {
    ui: {
      heroKicker: 'guzang shop',
      heroTitle: '\u7ebf\u4e0a\u8c37\u85cf',
      heroSub: '\u76f2\u76d2\u5fbd\u7ae0 | \u5c0f\u5361\u7acb\u724c | \u5230\u5e97\u81ea\u53d6',
      heroPricePrefix: '\u4eca\u65e5\u63a8\u8350',
      heroPriceSuffix: '\u8d77',
      currency: '\uffe5',
      badge: '\u5fbd\u7ae0',
      stand: '\u7ad6\u724c',
      open: '\u8425\u4e1a\u4e2d',
      switchStore: '\u6362\u95e8\u5e97',
      notice: '\u516c\u544a',
      pickupIcon: '\u53d6',
      pickupTitle: '\u95e8\u5e97\u81ea\u53d6',
      pickupDesc: '\u4e0b\u5355\u514d\u6392\u961f\uff0c\u5230\u5e97\u76f4\u63a5\u53d6',
      preorderIcon: '\u9884',
      preorderTitle: '\u65b0\u54c1\u9884\u5b9a',
      preorderDesc: '\u5230\u8d27\u4f18\u5148\u901a\u77e5\uff0c\u559c\u6b22\u4e0d\u9519\u8fc7',
      browse: '\u4e00\u8d77\u901b',
      hotPicks: '\u70ed\u95e8\u63a8\u8350'
    },
    store: storeApi.getCurrentStore(),
    announcements: storeApi.announcements,
    categories: storeApi.categories,
    hotProducts: []
  },

  onLoad() {
    this.refreshShopData();
  },

  refreshShopData() {
    storeApi.loadShopData().then((data) => {
      this.setData({
        store: storeApi.getCurrentStore(),
        announcements: data.announcements,
        categories: data.categories,
        hotProducts: data.products.slice().sort((a, b) => b.sales - a.sales).slice(0, 4)
      });
    });
  },

  chooseStore() {
    const otherStores = storeApi.getOtherStores();
    if (!otherStores.length) {
      wx.showToast({ title: '暂无其他门店', icon: 'none' });
      return;
    }
    wx.showActionSheet({
      itemList: otherStores.map((item) => item.name),
      success: (res) => {
        const selected = otherStores[res.tapIndex];
        const store = storeApi.setCurrentStore(selected.id || selected._id);
        this.setData({ store });
        wx.showToast({ title: `已切换到${store.name}`, icon: 'none' });
      }
    });
  },

  goCategory(event) {
    const id = event.currentTarget.dataset.id;
    if (id === 'c_tarot') {
      wx.navigateTo({ url: '/pages/tarot/tarot' });
      return;
    }
    if (id === 'c_resale') {
      wx.navigateTo({ url: '/pages/resale/resale' });
      return;
    }
    wx.setStorageSync('activeCategoryId', id);
    wx.switchTab({ url: '/pages/category/category' });
  },

  goProduct(event) {
    wx.navigateTo({ url: `/pages/product/product?id=${event.currentTarget.dataset.id}` });
  }
});


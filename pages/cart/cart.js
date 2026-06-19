const storeApi = require('../../utils/store');

Page({
  data: {
    items: [],
    summary: { quantity: 0, amount: 0 }
  },

  onShow() {
    this.refresh();
  },

  refresh() {
    const items = storeApi.hydrateCart().map((item) => Object.assign({}, item, {
      checkedClass: item.checked ? 'checked' : '',
      checkedText: item.checked ? '✓' : ''
    }));
    const summary = storeApi.sumItems(items.filter((item) => item.checked));
    this.setData({ items, summary });
  },

  toggleItem(event) {
    storeApi.toggleCartItem(event.currentTarget.dataset.id, event.currentTarget.dataset.spec);
    this.refresh();
  },

  changeQuantity(event) {
    const id = event.currentTarget.dataset.id;
    const spec = event.currentTarget.dataset.spec;
    const delta = Number(event.currentTarget.dataset.delta);
    const item = this.data.items.find((entry) => entry.productId === id && entry.spec === spec);
    storeApi.updateCartItem(id, spec, item.quantity + delta);
    this.refresh();
  },

  removeItem(event) {
    storeApi.removeCartItem(event.currentTarget.dataset.id, event.currentTarget.dataset.spec);
    this.refresh();
  },

  goCheckout() {
    if (!this.data.summary.quantity) {
      wx.showToast({ title: '请选择商品', icon: 'none' });
      return;
    }
    wx.navigateTo({ url: '/pages/checkout/checkout' });
  }
});

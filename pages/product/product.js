const storeApi = require('../../utils/store');

Page({
  data: {
    product: null,
    specs: [],
    currentSpec: '',
    quantity: 1
  },

  onLoad(options) {
    storeApi.loadShopData().then(() => {
      const product = storeApi.getProductById(options.id);
      const currentSpec = product ? product.specs[0] : '';
      this.setData({ product, currentSpec }, () => this.refreshSpecs());
    });
  },

  refreshSpecs() {
    if (!this.data.product) return;
    const specs = this.data.product.specs.map((name) => ({
      name,
      activeClass: name === this.data.currentSpec ? 'active' : ''
    }));
    this.setData({ specs });
  },

  selectSpec(event) {
    this.setData({ currentSpec: event.currentTarget.dataset.spec }, () => this.refreshSpecs());
  },

  changeQuantity(event) {
    const next = this.data.quantity + Number(event.currentTarget.dataset.delta);
    if (next < 1) return;
    this.setData({ quantity: next });
  },

  addToCart() {
    const product = this.data.product;
    storeApi.addToCart(product.id || product._id, this.data.currentSpec, this.data.quantity);
    wx.showToast({ title: '已加入购物车', icon: 'success' });
  }
});

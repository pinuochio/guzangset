const storeApi = require('../../utils/store');

const ALL_CATEGORY_ID = 'c_all';

function getCategoryDescendantIds(id) {
  const result = [];
  const walk = (parentId) => {
    storeApi.categories
      .filter((item) => (item.parentId || '') === parentId)
      .sort((a, b) => (a.sort || 0) - (b.sort || 0))
      .forEach((child) => {
        result.push(child.id || child._id);
        walk(child.id || child._id);
      });
  };
  walk(id);
  return result;
}

function flattenCategories(parentId = '', level = 1) {
  return storeApi.categories
    .filter((item) => (item.parentId || '') === parentId)
    .sort((a, b) => (a.sort || 0) - (b.sort || 0))
    .flatMap((category) => [
      Object.assign({}, category, { level }),
      ...flattenCategories(category.id || category._id, level + 1)
    ]);
}

function getVisibleCategories() {
  const categories = flattenCategories().filter((item) => item.id !== 'c_tarot');
  categories.splice(1, 0, { id: ALL_CATEGORY_ID, name: '\u6240\u6709\u5546\u54c1', shortName: '\u5168', level: 1 });
  return categories;
}

function buildCartMap() {
  return storeApi.hydrateCart().reduce((acc, item) => {
    acc[`${item.productId}_${item.spec}`] = item.quantity;
    return acc;
  }, {});
}

Page({
  data: {
    ui: {
      subtitle: '\u65b0\u54c1\u73b0\u8d27\u548c\u9884\u5b9a\u90fd\u5728\u8fd9\u91cc',
      hot: '\u70ed',
      sold: '\u6708\u552e',
      stock: '\u5e93\u5b58',
      currency: '\uffe5',
      bag: '\u888b',
      total: '\u5408\u8ba1',
      selectedPrefix: '\u5df2\u9009',
      selectedSuffix: '\u4ef6',
      checkout: '\u53bb\u7ed3\u7b97'
    },
    categories: [],
    activeCategoryId: getVisibleCategories()[0].id,
    activeCategoryName: getVisibleCategories()[0].name,
    products: [],
    summary: { quantity: 0, amount: 0 }
  },

  onShow() {
    storeApi.loadShopData().then(() => {
      const visibleCategories = getVisibleCategories();
      let activeCategoryId = wx.getStorageSync('activeCategoryId') || this.data.activeCategoryId;
      if (!visibleCategories.some((item) => item.id === activeCategoryId)) {
        activeCategoryId = visibleCategories[0].id;
      }
      this.setData({ activeCategoryId }, () => {
        this.refreshView();
      });
      wx.removeStorageSync('activeCategoryId');
    });
  },

  refreshView() {
    const visibleCategories = getVisibleCategories();
    const activeCategory = visibleCategories.find((item) => item.id === this.data.activeCategoryId) || visibleCategories[0];
    const cartMap = buildCartMap();
    const categories = visibleCategories.map((item) => ({
      id: item.id,
      name: item.name,
      shortName: item.shortName,
      levelClass: item.level > 1 ? `level-${item.level}` : '',
      activeClass: item.id === this.data.activeCategoryId ? 'active' : ''
    }));
    const activeCategoryIds = this.data.activeCategoryId === ALL_CATEGORY_ID
      ? []
      : [this.data.activeCategoryId, ...getCategoryDescendantIds(this.data.activeCategoryId)];
    const products = (this.data.activeCategoryId === ALL_CATEGORY_ID
      ? storeApi.products.filter((item) => item.categoryId !== 'c_tarot')
      : storeApi.products.filter((item) => activeCategoryIds.includes(item.categoryId))
    ).map((item) => {
      const productId = item.id || item._id;
      return Object.assign({}, item, {
        productId,
        defaultSpec: item.specs[0],
        cartQuantity: cartMap[`${productId}_${item.specs[0]}`] || 0
      });
    });
    const summary = storeApi.sumItems(storeApi.getCheckedCartItems());
    this.setData({ categories, activeCategoryName: activeCategory.name, products, summary });
  },

  setCategory(event) {
    this.setData({ activeCategoryId: event.currentTarget.dataset.id }, () => this.refreshView());
  },

  addCart(event) {
    const { id, spec } = event.currentTarget.dataset;
    storeApi.addToCart(id, spec, 1);
    this.refreshView();
  },

  minusCart(event) {
    const { id, spec } = event.currentTarget.dataset;
    const cartItem = storeApi.hydrateCart().find((item) => item.productId === id && item.spec === spec);
    if (!cartItem) return;
    storeApi.updateCartItem(id, spec, cartItem.quantity - 1);
    this.refreshView();
  },

  goProduct(event) {
    wx.navigateTo({ url: `/pages/product/product?id=${event.currentTarget.dataset.id}` });
  },

  goCheckout() {
    if (!this.data.summary.quantity) {
      wx.showToast({ title: '\u8bf7\u9009\u62e9\u5546\u54c1', icon: 'none' });
      return;
    }
    wx.navigateTo({ url: '/pages/checkout/checkout' });
  }
});

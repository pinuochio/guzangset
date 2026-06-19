const storeApi = require('../../utils/store');

Page({
  data: {
    items: [],
    summary: { quantity: 0, amount: 0 },
    shipping: { deliveryType: '', shippingFee: 0, shippingRule: '到店自取无运费' },
    payableAmount: 0,
    fulfillType: storeApi.FULFILL_PICKUP,
    deliveryType: storeApi.DELIVERY_LOCAL,
    pickupActiveClass: 'active',
    deliveryActiveClass: '',
    localDeliveryActiveClass: 'active',
    outDeliveryActiveClass: '',
    isDelivery: false,
    contactName: '张先生',
    contactPhone: '13800000000',
    address: '广州市越秀区北京路 88 号附近',
    pickupTime: '今天 18:00-19:00',
    remark: '',
    submitting: false
  },

  onShow() {
    const items = storeApi.getCheckedCartItems();
    const summary = storeApi.sumItems(items);
    this.setData({ items, summary }, () => this.refreshShipping());
  },

  refreshShipping() {
    const shipping = storeApi.calculateShipping(this.data.summary.amount, this.data.fulfillType, this.data.deliveryType);
    this.setData({
      shipping,
      payableAmount: Number((this.data.summary.amount + shipping.shippingFee).toFixed(2))
    });
  },

  setFulfillType(event) {
    const fulfillType = event.currentTarget.dataset.type;
    const isDelivery = fulfillType === storeApi.FULFILL_DELIVERY;
    this.setData({
      fulfillType,
      pickupActiveClass: fulfillType === storeApi.FULFILL_PICKUP ? 'active' : '',
      deliveryActiveClass: isDelivery ? 'active' : '',
      isDelivery
    }, () => this.refreshShipping());
  },

  setDeliveryType(event) {
    const deliveryType = event.currentTarget.dataset.type;
    this.setData({
      deliveryType,
      localDeliveryActiveClass: deliveryType === storeApi.DELIVERY_LOCAL ? 'active' : '',
      outDeliveryActiveClass: deliveryType === storeApi.DELIVERY_OUTSIDE ? 'active' : ''
    }, () => this.refreshShipping());
  },

  onInput(event) {
    this.setData({ [event.currentTarget.dataset.field]: event.detail.value });
  },

  submitOrder() {
    if (this.data.submitting) return;
    if (!this.data.items.length) {
      wx.showToast({ title: '没有待结算商品', icon: 'none' });
      return;
    }
    if (!this.data.contactName || !this.data.contactPhone) {
      wx.showToast({ title: '请填写联系人信息', icon: 'none' });
      return;
    }
    if (this.data.fulfillType === storeApi.FULFILL_DELIVERY && !this.data.address) {
      wx.showToast({ title: '请填写配送地址', icon: 'none' });
      return;
    }
    this.setData({ submitting: true });
    Promise.resolve(storeApi.createOrderOnline(this.data)).then((order) => {
      wx.showToast({ title: '支付成功', icon: 'success' });
      setTimeout(() => {
        wx.redirectTo({ url: `/pages/order-detail/order-detail?id=${order.id}` });
      }, 600);
    }).then(() => {
      this.setData({ submitting: false });
    }).catch(() => {
      this.setData({ submitting: false });
      wx.showToast({ title: '提交失败，请重试', icon: 'none' });
    });
  }
});



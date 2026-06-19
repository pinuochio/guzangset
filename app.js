const config = require('./utils/config');
const cloudApi = require('./utils/cloud');

App({
  globalData: {
    user: {
      id: 'u_mock_001',
      nickname: '顾客用户',
      phone: '13800000000'
    },
    openid: '',
    cloudReady: false
  },

  onLaunch() {
    if (wx.cloud && config.isCloudEnabled) {
      wx.cloud.init({
        env: config.cloudEnvId,
        traceUser: true
      });
      this.globalData.cloudReady = true;
      cloudApi.getOpenId().then((res) => {
        if (res && res.openid) {
          this.globalData.openid = res.openid;
        }
      });
    }

    if (!wx.getStorageSync('orders')) {
      wx.setStorageSync('orders', []);
    }
    if (!wx.getStorageSync('cart')) {
      wx.setStorageSync('cart', []);
    }
  }
});

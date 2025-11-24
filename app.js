// app.js
import merchantStore from './store/merchant.js';
import userStore from './store/user.js';
import cartStore from './store/cart.js';

App({
  // 全局数据
  globalData: {
    userInfo: null,
    merchantId: null,
    systemInfo: null
  },

  // 状态管理
  store: {
    merchant: merchantStore,
    user: userStore,
    cart: cartStore
  },

  /**
   * 应用启动
   */
  async onLaunch(options) {
    console.log('小程序启动', options);

    // 获取系统信息
    await this.getSystemInfo();

    // 初始化日志
    this.initLogs();

    // 初始化商户信息（从扫码参数或本地获取，开发时使用默认测试ID）
    const merchantId = options.query.merchant_id || wx.getStorageSync('merchant_id') || '123456';
    this.globalData.merchantId = merchantId;
    await this.store.merchant.init(merchantId);

    // 初始化用户状态
    this.store.user.init();

    // 如果已登录，初始化购物车
    if (this.store.user.checkLogin()) {
      await this.store.cart.init();
    }

    // 检查更新
    this.checkUpdate();
  },

  /**
   * 应用显示
   */
  onShow(options) {
    console.log('小程序显示', options);

    // 刷新购物车数量
    if (this.store.user.checkLogin()) {
      this.store.cart.updateCartCount();
    }
  },

  /**
   * 应用隐藏
   */
  onHide() {
    console.log('小程序隐藏');
  },

  /**
   * 应用错误
   */
  onError(error) {
    console.error('小程序错误:', error);
  },

  /**
   * 页面不存在
   */
  onPageNotFound(res) {
    console.log('页面不存在:', res);
    wx.redirectTo({
      url: '/pages/index/index'
    });
  },

  /**
   * 初始化日志
   */
  initLogs() {
    const logs = wx.getStorageSync('logs') || [];
    logs.unshift(Date.now());
    wx.setStorageSync('logs', logs.slice(0, 10));
  },

  /**
   * 获取系统信息
   */
  async getSystemInfo() {
    try {
      const systemInfo = await new Promise((resolve, reject) => {
        wx.getSystemInfo({
          success: resolve,
          fail: reject
        });
      });
      this.globalData.systemInfo = systemInfo;
      console.log('系统信息:', systemInfo);
    } catch (e) {
      console.error('获取系统信息失败:', e);
    }
  },

  /**
   * 检查小程序更新
   */
  checkUpdate() {
    if (wx.canIUse('getUpdateManager')) {
      const updateManager = wx.getUpdateManager();
      
      updateManager.onCheckForUpdate(res => {
        console.log('检查更新:', res.hasUpdate);
      });

      updateManager.onUpdateReady(() => {
        wx.showModal({
          title: '更新提示',
          content: '新版本已经准备好，是否重启应用？',
          success: res => {
            if (res.confirm) {
              updateManager.applyUpdate();
            }
          }
        });
      });

      updateManager.onUpdateFailed(() => {
        wx.showModal({
          title: '更新提示',
          content: '新版本下载失败',
          showCancel: false
        });
      });
    }
  },

  /**
   * 全局方法：检查登录状态
   */
  checkLogin() {
    const isLoggedIn = this.store.user.checkLogin();
    if (!isLoggedIn) {
      wx.showModal({
        title: '提示',
        content: '请先登录',
        success: res => {
          if (res.confirm) {
            wx.navigateTo({
              url: '/pages/login/login'
            });
          }
        }
      });
    }
    return isLoggedIn;
  },

  /**
   * 全局方法：获取用户信息
   */
  getUserInfo() {
    return this.store.user.getUserInfo();
  },

  /**
   * 全局方法：获取商户信息
   */
  getMerchantInfo() {
    return this.store.merchant.getMerchantInfo();
  },

  /**
   * 全局方法：检查功能是否启用
   */
  isFeatureEnabled(featureName) {
    return this.store.merchant.isFeatureEnabled(featureName);
  }
})

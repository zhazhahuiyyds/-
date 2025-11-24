// 我的页面
Page({
  data: {
    userInfo: {},
    orderCount: {
      waitSend: 0,
      waitReceive: 0,
      waitComment: 0,
      afterSale: 0
    },
    couponCount: 0
  },

  onLoad() {
    this.loadUserInfo();
    this.loadOrderCount();
    this.loadCouponCount();
  },

  onShow() {
    // 每次显示时刷新数据
    this.loadUserInfo();
    this.loadOrderCount();
  },

  /**
   * 加载用户信息
   */
  loadUserInfo() {
    // 从本地存储获取用户信息
    const userInfo = wx.getStorageSync('userInfo') || {
      id: '10001',
      nickname: '游客用户',
      avatar: '/images/avatar-default.png',
      isVip: false
    };

    this.setData({ userInfo });
  },

  /**
   * 加载订单数量统计
   */
  loadOrderCount() {
    // 模拟订单数量
    const orderCount = {
      waitSend: 2,
      waitReceive: 1,
      waitComment: 3,
      afterSale: 0
    };

    this.setData({ orderCount });
  },

  /**
   * 加载优惠券数量
   */
  loadCouponCount() {
    this.setData({ couponCount: 5 });
  },

  /**
   * 编辑个人资料
   */
  editProfile() {
    wx.navigateTo({
      url: '/pages/profile/edit/edit'
    });
  },

  /**
   * 跳转到订单列表
   */
  goOrderList(e) {
    const status = e.currentTarget.dataset.status || 'all';
    
    wx.showToast({
      title: '订单列表页开发中',
      icon: 'none'
    });
    
    // 后续接入真实订单列表页面
    // wx.navigateTo({
    //   url: `/pages/order/list/list?status=${status}`
    // });
  },

  /**
   * 跳转到其他页面
   */
  goPage(e) {
    const { url } = e.currentTarget.dataset;
    
    // 已开发的页面直接跳转
    const developedPages = [
      '/pages/profile/address/list',
      '/pages/profile/edit/edit'
    ];
    
    if (developedPages.includes(url)) {
      wx.navigateTo({ url });
    } else {
      // 未开发的页面显示提示
      wx.showToast({
        title: '功能开发中',
        icon: 'none'
      });
    }
  },

  /**
   * 下拉刷新
   */
  onPullDownRefresh() {
    this.loadUserInfo();
    this.loadOrderCount();
    this.loadCouponCount();
    wx.stopPullDownRefresh();
  },

  /**
   * 分享
   */
  onShareAppMessage() {
    return {
      title: '社交电商 - 发现好物',
      path: '/pages/index/index'
    };
  }
});

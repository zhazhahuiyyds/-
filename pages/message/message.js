// 消息页面
Page({
  data: {
    conversations: [] // 会话列表
  },

  onLoad() {
    this.loadConversations();
  },

  onShow() {
    // 每次显示时刷新消息列表
    this.loadConversations();
  },

  /**
   * 加载会话列表
   */
  loadConversations() {
    // 模拟会话数据
    const conversations = [
      {
        id: 'service',
        name: '客服小助手',
        avatar: '/images/avatar-service.png',
        lastMessage: '有什么可以帮助您的吗？',
        time: '10:30',
        unreadCount: 0
      },
      {
        id: 'system',
        name: '系统通知',
        avatar: '/images/avatar-system.png',
        lastMessage: '您的订单已发货，请注意查收',
        time: '昨天',
        unreadCount: 2
      }
    ];

    this.setData({ conversations });
  },

  /**
   * 打开聊天窗口
   */
  openChat(e) {
    const { id } = e.currentTarget.dataset;
    
    if (id === 'service') {
      // 打开客服会话
      wx.openCustomerServiceChat({
        extInfo: { url: 'https://work.weixin.qq.com/xxxxx' },
        corpId: 'xxxxx',
        success: () => {
          console.log('打开客服会话成功');
        },
        fail: (err) => {
          console.log('打开客服会话失败', err);
          // 降级方案：使用button的open-type="contact"
          wx.showToast({
            title: '请使用底部客服按钮',
            icon: 'none'
          });
        }
      });
    } else {
      // 打开普通消息详情
      wx.navigateTo({
        url: `/pages/message/detail/detail?id=${id}`
      });
    }
  },

  /**
   * 下拉刷新
   */
  onPullDownRefresh() {
    this.loadConversations();
    wx.stopPullDownRefresh();
  },

  /**
   * 分享
   */
  onShareAppMessage() {
    return {
      title: '社交电商 - 消息中心',
      path: '/pages/index/index'
    };
  }
});

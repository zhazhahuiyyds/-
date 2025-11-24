// 收货地址列表
Page({
  data: {
    addressList: []
  },

  onLoad() {
    this.loadAddressList();
  },

  onShow() {
    // 每次显示时刷新列表
    this.loadAddressList();
  },

  /**
   * 加载地址列表
   */
  loadAddressList() {
    const addressList = wx.getStorageSync('addressList') || [];
    this.setData({ addressList });
  },

  /**
   * 选择地址（从订单页跳转过来时）
   */
  selectAddress(e) {
    const pages = getCurrentPages();
    if (pages.length > 1) {
      const prevPage = pages[pages.length - 2];
      // 如果上一页有onAddressSelected方法，说明是从订单页跳转过来的
      if (prevPage.onAddressSelected) {
        const { id } = e.currentTarget.dataset;
        const address = this.data.addressList.find(item => item.id === id);
        prevPage.onAddressSelected(address);
        wx.navigateBack();
      }
    }
  },

  /**
   * 添加地址
   */
  addAddress() {
    wx.navigateTo({
      url: '/pages/profile/address/edit'
    });
  },

  /**
   * 编辑地址
   */
  editAddress(e) {
    const { id } = e.currentTarget.dataset;
    wx.navigateTo({
      url: `/pages/profile/address/edit?id=${id}`
    });
  },

  /**
   * 删除地址
   */
  deleteAddress(e) {
    const { id } = e.currentTarget.dataset;
    
    wx.showModal({
      title: '提示',
      content: '确定要删除该地址吗？',
      success: (res) => {
        if (res.confirm) {
          const { addressList } = this.data;
          const newList = addressList.filter(item => item.id !== id);
          
          wx.setStorageSync('addressList', newList);
          this.setData({ addressList: newList });
          
          wx.showToast({
            title: '删除成功',
            icon: 'success'
          });
        }
      }
    });
  },

  /**
   * 设为默认地址
   */
  setDefault(e) {
    const { id } = e.currentTarget.dataset;
    const { addressList } = this.data;
    
    // 清除其他默认地址
    addressList.forEach(item => {
      item.isDefault = (item.id === id);
    });
    
    wx.setStorageSync('addressList', addressList);
    this.setData({ addressList });
    
    wx.showToast({
      title: '已设为默认地址',
      icon: 'success'
    });
  }
});

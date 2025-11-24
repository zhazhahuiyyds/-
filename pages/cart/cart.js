// 购物车页面
Page({
  data: {
    cartItems: [],
    isEdit: false,
    isAllSelected: false,
    selectedCount: 0,
    totalPrice: 0
  },

  onLoad() {
    this.loadCart();
  },

  onShow() {
    this.loadCart();
  },

  /**
   * 加载购物车数据
   */
  loadCart() {
    // 从本地存储加载购物车数据
    const cart = wx.getStorageSync('cart') || [];
    
    // 直接使用本地存储的数据，不使用模拟数据
    this.setData({ cartItems: cart }, () => {
      this.calculateTotal();
      this.updateCartBadge();
    });
  },
  
  /**
   * 更新购物车角标
   */
  updateCartBadge() {
    const { cartItems } = this.data;
    const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    
    if (totalCount > 0) {
      wx.setTabBarBadge({
        index: 2,
        text: totalCount > 99 ? '99+' : String(totalCount)
      });
    } else {
      wx.removeTabBarBadge({
        index: 2
      });
    }
  },

  /**
   * 切换编辑模式
   */
  toggleEdit() {
    this.setData({
      isEdit: !this.data.isEdit
    });
  },

  /**
   * 切换单个商品选中状态
   */
  toggleSelect(e) {
    const { id } = e.currentTarget.dataset;
    const { cartItems } = this.data;
    
    const index = cartItems.findIndex(item => item.id === id);
    if (index > -1) {
      cartItems[index].selected = !cartItems[index].selected;
      this.setData({ cartItems }, () => {
        this.calculateTotal();
      });
    }
  },

  /**
   * 全选/取消全选
   */
  toggleSelectAll() {
    const { cartItems, isAllSelected } = this.data;
    const newSelectState = !isAllSelected;
    
    cartItems.forEach(item => {
      item.selected = newSelectState;
    });

    this.setData({ cartItems }, () => {
      this.calculateTotal();
    });
  },

  /**
   * 减少数量
   */
  decreaseQuantity(e) {
    const { id } = e.currentTarget.dataset;
    const { cartItems } = this.data;
    
    const index = cartItems.findIndex(item => item.id === id);
    if (index > -1 && cartItems[index].quantity > 1) {
      cartItems[index].quantity--;
      this.setData({ cartItems }, () => {
        this.calculateTotal();
        this.saveCart();
        this.updateCartBadge();
      });
    }
  },

  /**
   * 增加数量
   */
  increaseQuantity(e) {
    const { id } = e.currentTarget.dataset;
    const { cartItems } = this.data;
    
    const index = cartItems.findIndex(item => item.id === id);
    if (index > -1 && cartItems[index].quantity < cartItems[index].stock) {
      cartItems[index].quantity++;
      this.setData({ cartItems }, () => {
        this.calculateTotal();
        this.saveCart();
        this.updateCartBadge();
      });
    } else {
      wx.showToast({
        title: '超过库存数量',
        icon: 'none'
      });
    }
  },

  /**
   * 删除商品
   */
  deleteItem(e) {
    const { id } = e.currentTarget.dataset;
    
    wx.showModal({
      title: '提示',
      content: '确定要删除该商品吗？',
      success: (res) => {
        if (res.confirm) {
          const { cartItems } = this.data;
          const newCartItems = cartItems.filter(item => item.id !== id);
          
          this.setData({ cartItems: newCartItems }, () => {
            this.calculateTotal();
            this.saveCart();
            this.updateCartBadge();
            
            wx.showToast({
              title: '删除成功',
              icon: 'success'
            });
          });
        }
      }
    });
  },

  /**
   * 计算总价和选中数量
   */
  calculateTotal() {
    const { cartItems } = this.data;
    
    let selectedCount = 0;
    let totalPrice = 0;
    let allSelected = cartItems.length > 0;
    
    cartItems.forEach(item => {
      if (item.selected) {
        selectedCount++;
        totalPrice += item.price * item.quantity;
      } else {
        allSelected = false;
      }
    });

    this.setData({
      selectedCount,
      totalPrice: totalPrice.toFixed(2),
      isAllSelected: allSelected
    });
  },

  /**
   * 保存购物车到本地
   */
  saveCart() {
    wx.setStorageSync('cart', this.data.cartItems);
  },

  /**
   * 去结算
   */
  checkout() {
    const { cartItems, selectedCount } = this.data;
    
    if (selectedCount === 0) {
      wx.showToast({
        title: '请选择要结算的商品',
        icon: 'none'
      });
      return;
    }

    const selectedItems = cartItems.filter(item => item.selected);
    
    // 跳转到订单确认页（待开发）
    wx.showToast({
      title: '订单确认页开发中',
      icon: 'none'
    });
    
    // TODO: 跳转到订单确认页
    // wx.navigateTo({
    //   url: '/pages/order/confirm/confirm?items=' + JSON.stringify(selectedItems)
    // });
  },

  /**
   * 跳转到商品详情
   */
  goProductDetail(e) {
    const { id } = e.currentTarget.dataset;
    wx.navigateTo({
      url: `/pages/product/detail/detail?id=${id}`
    });
  },

  /**
   * 回到首页
   */
  goHome() {
    wx.switchTab({
      url: '/pages/index/index'
    });
  },

  /**
   * 分享
   */
  onShareAppMessage() {
    return {
      title: '社交电商 - 我的购物车',
      path: '/pages/index/index'
    };
  }
});

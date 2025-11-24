// pages/product/detail/detail.js
import { getProductDetail } from '../../../api/product.js';

const app = getApp();

Page({
  data: {
    productId: null,
    product: {},
    collected: false,
    
    // 规格选择弹窗
    showSpec: false,
    colors: ['黑色', '白色', '蓝色', '红色'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    selectedColor: '黑色',
    selectedSize: 'M',
    quantity: 1,
    currentPrice: 0,
    selectedSpec: '',
    
    // 付款方式
    paymentMethods: [
      { value: 'wechat', name: '微信支付', icon: '💳' },
      { value: 'alipay', name: '支付宝', icon: '💰' },
      { value: 'balance', name: '余额支付', icon: '💵' }
    ],
    selectedPayment: 'wechat'
  },

  async onLoad(options) {
    const productId = parseInt(options.id);
    this.setData({ productId });
    
    await this.loadProduct(productId);
    this.checkCollected();
  },

  /**
   * 加载商品详情
   */
  async loadProduct(productId) {
    wx.showLoading({ title: '加载中...' });
    
    try {
      const product = await getProductDetail(productId);
      
      // 补充轮播图（如果没有，使用封面图）
      if (!product.images) {
        product.images = [product.coverImage];
      }
      
      this.setData({ 
        product,
        currentPrice: product.price,
        selectedSpec: '黑色 M x1'
      });
    } catch (e) {
      console.error('加载商品详情失败:', e);
      wx.showToast({
        title: '加载失败',
        icon: 'none'
      });
    } finally {
      wx.hideLoading();
    }
  },

  /**
   * 检查是否已收藏
   */
  checkCollected() {
    const favorites = wx.getStorageSync('favorites') || [];
    const collected = favorites.includes(this.data.productId);
    this.setData({ collected });
  },

  /**
   * 收藏/取消收藏
   */
  onCollect() {
    const { productId, collected } = this.data;
    let favorites = wx.getStorageSync('favorites') || [];
    
    if (collected) {
      // 取消收藏
      favorites = favorites.filter(id => id !== productId);
      wx.showToast({
        title: '已取消收藏',
        icon: 'none'
      });
    } else {
      // 添加收藏
      favorites.push(productId);
      wx.showToast({
        title: '收藏成功',
        icon: 'success'
      });
    }
    
    wx.setStorageSync('favorites', favorites);
    this.setData({ collected: !collected });
  },

  /**
   * 加入购物车
   */
  addToCart() {
    const { product } = this.data;
    
    // 从本地存储获取购物车
    let cart = wx.getStorageSync('cart') || [];
    
    // 检查商品是否已在购物车中
    const existIndex = cart.findIndex(item => item.productId === product.id);
    
    if (existIndex > -1) {
      // 如果已存在，数量+1
      cart[existIndex].quantity += 1;
      wx.showToast({
        title: '已增加数量',
        icon: 'success'
      });
    } else {
      // 如果不存在，添加新商品
      const newItem = {
        id: Date.now(), // 使用时间戳作为唯一ID
        productId: product.id,
        productName: product.productName,
        coverImage: product.coverImage,
        spec: '默认规格',
        price: product.price,
        quantity: 1,
        stock: product.stock || 99,
        selected: false
      };
      cart.push(newItem);
      wx.showToast({
        title: '已加入购物车',
        icon: 'success'
      });
    }
    
    // 保存到本地存储
    wx.setStorageSync('cart', cart);
    
    // 更新购物车角标（如果有TabBar角标功能）
    this.updateCartBadge(cart);
  },
  
  /**
   * 更新购物车角标
   */
  updateCartBadge(cart) {
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (totalCount > 0) {
      wx.setTabBarBadge({
        index: 2, // 购物车是第3个Tab（索引为2）
        text: totalCount > 99 ? '99+' : String(totalCount)
      });
    } else {
      wx.removeTabBarBadge({
        index: 2
      });
    }
  },

  /**
   * 显示规格选择弹窗
   */
  showSpecPopup() {
    this.setData({ showSpec: true });
  },

  /**
   * 隐藏规格选择弹窗
   */
  hideSpecPopup() {
    this.setData({ showSpec: false });
  },

  /**
   * 阻止冒泡
   */
  stopPropagation() {
    // 阻止点击弹窗内容区域时关闭弹窗
  },

  /**
   * 选择颜色
   */
  selectColor(e) {
    const color = e.currentTarget.dataset.value;
    this.setData({ 
      selectedColor: color 
    });
    this.updateSelectedSpec();
  },

  /**
   * 选择尺码
   */
  selectSize(e) {
    const size = e.currentTarget.dataset.value;
    this.setData({ 
      selectedSize: size 
    });
    this.updateSelectedSpec();
  },

  /**
   * 减少数量
   */
  decreaseQuantity() {
    let quantity = this.data.quantity;
    if (quantity > 1) {
      quantity--;
      this.setData({ quantity });
      this.updateSelectedSpec();
    }
  },

  /**
   * 增加数量
   */
  increaseQuantity() {
    let quantity = this.data.quantity;
    const stock = this.data.product.stock;
    
    if (quantity < stock) {
      quantity++;
      this.setData({ quantity });
      this.updateSelectedSpec();
    } else {
      wx.showToast({
        title: '库存不足',
        icon: 'none'
      });
    }
  },

  /**
   * 选择付款方式
   */
  selectPayment(e) {
    const payment = e.currentTarget.dataset.value;
    this.setData({ selectedPayment: payment });
  },

  /**
   * 更新已选规格文本
   */
  updateSelectedSpec() {
    const { selectedColor, selectedSize, quantity } = this.data;
    const selectedSpec = `${selectedColor} ${selectedSize} x${quantity}`;
    this.setData({ selectedSpec });
  },

  /**
   * 确认购买
   */
  confirmBuy() {
    const { product, selectedColor, selectedSize, quantity, selectedPayment } = this.data;
    
    // 验证选择
    if (!selectedColor || !selectedSize) {
      wx.showToast({
        title: '请选择商品规格',
        icon: 'none'
      });
      return;
    }

    // 关闭弹窗
    this.hideSpecPopup();

    // 跳转到订单确认页（传递选择的参数）
    wx.showToast({
      title: '订单确认页开发中',
      icon: 'none',
      duration: 2000
    });

    // 实际开发时使用：
    // wx.navigateTo({
    //   url: `/pages/order/confirm/confirm?productId=${product.id}&color=${selectedColor}&size=${selectedSize}&quantity=${quantity}&payment=${selectedPayment}`
    // });
  },

  /**
   * 分享
   */
  onShareAppMessage() {
    const { product } = this.data;
    return {
      title: product.productName,
      path: `/pages/product/detail/detail?id=${product.id}`,
      imageUrl: product.coverImage
    };
  },

  /**
   * 分享到朋友圈
   */
  onShareTimeline() {
    const { product } = this.data;
    return {
      title: product.productName,
      query: `id=${product.id}`,
      imageUrl: product.coverImage
    };
  }
})

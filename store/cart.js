/**
 * 购物车状态管理
 */
import { getCartList, getCartCount } from '../api/cart.js';
import { STORAGE_KEY } from '../config/constants.js';

const cartStore = {
  data: {
    cartList: [],
    cartCount: 0,
    selectedList: [],
    totalAmount: 0
  },

  /**
   * 初始化购物车
   */
  async init() {
    await this.loadCart();
  },

  /**
   * 加载购物车
   */
  async loadCart() {
    try {
      // 从本地存储加载（开发调试）
      const localCart = wx.getStorageSync(STORAGE_KEY.CART);
      if (localCart) {
        this.data.cartList = localCart;
      } else {
        this.data.cartList = [];
      }
      this.calculateTotal();
      
      // 从服务器加载（后端就绪后使用）
      // const cartList = await getCartList();
      // this.data.cartList = cartList;
      // this.saveToLocal();
      // this.calculateTotal();
      // await this.updateCartCount();
    } catch (e) {
      console.error('加载购物车失败:', e);
    }
  },

  /**
   * 保存到本地
   */
  saveToLocal() {
    try {
      wx.setStorageSync(STORAGE_KEY.CART, this.data.cartList);
    } catch (e) {
      console.error('保存购物车失败:', e);
    }
  },

  /**
   * 添加商品到购物车
   */
  addToCart(product) {
    const existItem = this.data.cartList.find(
      item => item.productId === product.productId && item.specId === product.specId
    );

    if (existItem) {
      existItem.quantity += product.quantity;
    } else {
      this.data.cartList.push({
        ...product,
        selected: true
      });
    }

    this.saveToLocal();
    this.calculateTotal();
    this.updateCartCount();
  },

  /**
   * 更新商品数量
   */
  updateQuantity(cartId, quantity) {
    const item = this.data.cartList.find(item => item.id === cartId);
    if (item) {
      item.quantity = quantity;
      this.saveToLocal();
      this.calculateTotal();
    }
  },

  /**
   * 删除购物车商品
   */
  removeFromCart(cartIds) {
    if (!Array.isArray(cartIds)) {
      cartIds = [cartIds];
    }
    this.data.cartList = this.data.cartList.filter(
      item => !cartIds.includes(item.id)
    );
    this.saveToLocal();
    this.calculateTotal();
    this.updateCartCount();
  },

  /**
   * 清空购物车
   */
  clearCart() {
    this.data.cartList = [];
    this.data.selectedList = [];
    this.data.totalAmount = 0;
    this.data.cartCount = 0;
    this.saveToLocal();
  },

  /**
   * 选中/取消选中商品
   */
  selectItem(cartId, selected) {
    const item = this.data.cartList.find(item => item.id === cartId);
    if (item) {
      item.selected = selected;
      this.calculateTotal();
      this.saveToLocal();
    }
  },

  /**
   * 全选/全不选
   */
  selectAll(selected) {
    this.data.cartList.forEach(item => {
      item.selected = selected;
    });
    this.calculateTotal();
    this.saveToLocal();
  },

  /**
   * 计算总价
   */
  calculateTotal() {
    this.data.selectedList = this.data.cartList.filter(item => item.selected);
    this.data.totalAmount = this.data.selectedList.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  },

  /**
   * 更新购物车数量
   */
  async updateCartCount() {
    try {
      // 从本地计算数量（开发调试）
      const count = this.data.cartList.length;
      this.data.cartCount = count;
      
      // 从服务器获取（后端就绪后使用）
      // const count = await getCartCount();
      // this.data.cartCount = count;
      
      // 更新tabbar badge（注意：当前TabBar已注释，此代码暂时无效）
      // if (count > 0) {
      //   wx.setTabBarBadge({
      //     index: 2,
      //     text: count > 99 ? '99+' : count.toString()
      //   });
      // } else {
      //   wx.removeTabBarBadge({
      //     index: 2
      //   });
      // }
    } catch (e) {
      console.error('更新购物车数量失败:', e);
    }
  },

  /**
   * 获取购物车列表
   */
  getCartList() {
    return this.data.cartList;
  },

  /**
   * 获取选中的商品
   */
  getSelectedList() {
    return this.data.selectedList;
  },

  /**
   * 获取购物车数量
   */
  getCartCount() {
    return this.data.cartCount;
  },

  /**
   * 获取总价
   */
  getTotalAmount() {
    return this.data.totalAmount;
  }
};

export default cartStore;

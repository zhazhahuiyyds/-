// pages/marketing/bargain/list.js
import { mockProducts } from '../../../utils/mock-data.js';

Page({
  data: {
    productList: []
  },

  onLoad() {
    this.loadBargainProducts();
  },

  /**
   * 加载砍价商品
   */
  loadBargainProducts() {
    // 使用Mock数据模拟砍价商品
    const bargainProducts = mockProducts.slice(0, 6).map(product => {
      const bargainPercent = Math.floor(Math.random() * 50) + 30; // 已砍30-80%
      const bargainPrice = (product.price * (1 - bargainPercent / 100)).toFixed(2);
      
      return {
        ...product,
        bargainPrice,
        bargainPercent
      };
    });

    this.setData({ productList: bargainProducts });
  },

  /**
   * 点击商品
   */
  onProductTap(e) {
    const { id } = e.currentTarget.dataset;
    wx.navigateTo({
      url: `/pages/product/detail/detail?id=${id}`
    });
  },

  /**
   * 下拉刷新
   */
  onPullDownRefresh() {
    this.loadBargainProducts();
    wx.stopPullDownRefresh();
  }
})

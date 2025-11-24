// pages/marketing/group-buy/list.js
import { mockProducts } from '../../../utils/mock-data.js';

Page({
  data: {
    productList: []
  },

  onLoad() {
    this.loadGroupBuyProducts();
  },

  /**
   * 加载拼团商品
   */
  loadGroupBuyProducts() {
    // 使用Mock数据模拟拼团商品
    const groupBuyProducts = mockProducts.slice(0, 8).map(product => ({
      ...product,
      groupNum: 2, // 2人成团
      groupPrice: (product.price * 0.8).toFixed(2), // 拼团价8折
      groupCount: Math.floor(Math.random() * 500) + 100 // 已拼数量
    }));

    this.setData({ productList: groupBuyProducts });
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
    this.loadGroupBuyProducts();
    wx.stopPullDownRefresh();
  }
})

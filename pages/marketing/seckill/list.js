// pages/marketing/seckill/list.js
import { mockProducts } from '../../../utils/mock-data.js';

Page({
  data: {
    productList: [],
    hours: '02',
    minutes: '30',
    seconds: '45',
    timer: null
  },

  onLoad() {
    this.loadSeckillProducts();
    this.startCountdown();
  },

  onUnload() {
    if (this.data.timer) {
      clearInterval(this.data.timer);
    }
  },

  /**
   * 加载秒杀商品
   */
  loadSeckillProducts() {
    // 使用Mock数据模拟秒杀商品
    const seckillProducts = mockProducts.slice(0, 6).map(product => ({
      ...product,
      discount: Math.floor(Math.random() * 3) + 3, // 3-5折
      seckillPrice: (product.price * (0.3 + Math.random() * 0.2)).toFixed(2),
      salePercent: Math.floor(Math.random() * 60) + 20 // 已抢20-80%
    }));

    this.setData({ productList: seckillProducts });
  },

  /**
   * 开始倒计时
   */
  startCountdown() {
    let totalSeconds = 2 * 3600 + 30 * 60 + 45; // 2小时30分45秒

    const timer = setInterval(() => {
      if (totalSeconds <= 0) {
        clearInterval(timer);
        return;
      }

      totalSeconds--;
      const hours = Math.floor(totalSeconds / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      this.setData({
        hours: String(hours).padStart(2, '0'),
        minutes: String(minutes).padStart(2, '0'),
        seconds: String(seconds).padStart(2, '0')
      });
    }, 1000);

    this.setData({ timer });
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
    this.loadSeckillProducts();
    wx.stopPullDownRefresh();
  }
})

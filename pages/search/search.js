// pages/search/search.js
import { searchProducts } from '../../api/product.js';

Page({
  data: {
    keyword: '',
    productList: [],
    searchHistory: [],
    hotKeywords: ['运动鞋', 'T恤', '耳机', '背包', '笔记本', '键盘', '保温杯', '床上用品']
  },

  onLoad(options) {
    // 加载搜索历史
    const history = wx.getStorageSync('search_history') || [];
    this.setData({ searchHistory: history });

    // 如果从其他页面传入关键词
    if (options.keyword) {
      this.setData({ keyword: options.keyword });
      this.doSearch(options.keyword);
    }
  },

  /**
   * 输入框输入
   */
  onInput(e) {
    this.setData({
      keyword: e.detail.value
    });
  },

  /**
   * 搜索
   */
  onSearch() {
    const { keyword } = this.data;
    if (!keyword.trim()) {
      return;
    }
    this.doSearch(keyword);
    this.saveHistory(keyword);
  },

  /**
   * 执行搜索
   */
  async doSearch(keyword) {
    wx.showLoading({ title: '搜索中...' });
    
    try {
      const products = await searchProducts(keyword);
      this.setData({ productList: products });
    } catch (e) {
      console.error('搜索失败:', e);
      wx.showToast({
        title: '搜索失败',
        icon: 'none'
      });
    } finally {
      wx.hideLoading();
    }
  },

  /**
   * 保存搜索历史
   */
  saveHistory(keyword) {
    let history = this.data.searchHistory;
    
    // 移除重复项
    history = history.filter(item => item !== keyword);
    
    // 添加到最前面
    history.unshift(keyword);
    
    // 最多保存10条
    if (history.length > 10) {
      history = history.slice(0, 10);
    }
    
    this.setData({ searchHistory: history });
    wx.setStorageSync('search_history', history);
  },

  /**
   * 清空搜索框
   */
  onClear() {
    this.setData({
      keyword: '',
      productList: []
    });
  },

  /**
   * 点击历史记录
   */
  onHistoryTap(e) {
    const keyword = e.currentTarget.dataset.keyword;
    this.setData({ keyword });
    this.doSearch(keyword);
  },

  /**
   * 点击热门搜索
   */
  onHotTap(e) {
    const keyword = e.currentTarget.dataset.keyword;
    this.setData({ keyword });
    this.doSearch(keyword);
  },

  /**
   * 清空历史
   */
  clearHistory() {
    wx.showModal({
      title: '提示',
      content: '确定要清空搜索历史吗？',
      success: (res) => {
        if (res.confirm) {
          this.setData({ searchHistory: [] });
          wx.removeStorageSync('search_history');
        }
      }
    });
  },

  /**
   * 取消搜索
   */
  onCancel() {
    wx.navigateBack();
  }
})

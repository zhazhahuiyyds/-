// pages/category/category.js
import { getCategoryList, getCategoryProducts } from '../../api/product.js';

Page({
  data: {
    categories: [],
    activeIndex: 0,
    currentCategory: {},
    productList: [],
    loading: false
  },

  async onLoad(options) {
    await this.loadCategories();
    
    // 如果从首页传入分类ID
    if (options.id) {
      const index = this.data.categories.findIndex(cat => cat.id == options.id);
      if (index !== -1) {
        this.setData({ activeIndex: index });
        await this.loadProducts(options.id);
      }
    } else {
      // 默认加载第一个分类
      if (this.data.categories.length > 0) {
        await this.loadProducts(this.data.categories[0].id);
      }
    }
  },

  /**
   * 加载分类列表
   */
  async loadCategories() {
    try {
      const categories = await getCategoryList();
      this.setData({ 
        categories,
        currentCategory: categories[0] || {}
      });
    } catch (e) {
      console.error('加载分类失败:', e);
    }
  },

  /**
   * 切换分类
   */
  async onCategoryTap(e) {
    const { index, id } = e.currentTarget.dataset;
    const currentCategory = this.data.categories[index];
    
    this.setData({
      activeIndex: index,
      currentCategory
    });
    
    await this.loadProducts(id);
  },

  /**
   * 加载分类商品
   */
  async loadProducts(categoryId) {
    this.setData({ loading: true });
    
    try {
      const products = await getCategoryProducts(categoryId);
      this.setData({ productList: products });
    } catch (e) {
      console.error('加载商品失败:', e);
      wx.showToast({
        title: '加载失败',
        icon: 'none'
      });
    } finally {
      this.setData({ loading: false });
    }
  },

  /**
   * 下拉刷新
   */
  async onPullDownRefresh() {
    const categoryId = this.data.categories[this.data.activeIndex]?.id;
    if (categoryId) {
      await this.loadProducts(categoryId);
    }
    wx.stopPullDownRefresh();
  }
})

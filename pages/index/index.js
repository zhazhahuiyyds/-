// pages/index/index.js
import { getProductList, getHotProducts, getNewProducts, getRecommendProducts } from '../../api/product.js';
import { getCategoryList } from '../../api/product.js';

const app = getApp();

Page({
  data: {
    // 轮播图（使用真实图片）
    banners: [
      { id: 1, imageUrl: 'https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=750&h=400&fit=crop', linkUrl: '' },
      { id: 2, imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=750&h=400&fit=crop', linkUrl: '' },
      { id: 3, imageUrl: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=750&h=400&fit=crop', linkUrl: '' }
    ],
    
    // 公告
    notice: true,
    notices: [
      { id: 1, content: '欢迎来到我们的小店，新人专享优惠券等你来领~' },
      { id: 2, content: '全场包邮活动进行中，满99元免运费！' }
    ],
    
    // 分类导航
    categories: [],
    
    // 营销活动入口
    marketingEntries: [],
    
    // 商品列表
    hotProducts: [],
    newProducts: [],
    recommendProducts: [],
    
    // 分页
    page: 1,
    pageSize: 10,
    hasMore: true,
    loading: false
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.loadData();
    this.loadMarketingEntries();
  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    // 刷新购物车角标
    this.updateCartBadge();
  },
  
  /**
   * 更新购物车角标
   */
  updateCartBadge() {
    const cart = wx.getStorageSync('cart') || [];
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    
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
   * 下拉刷新
   */
  onPullDownRefresh() {
    this.setData({
      page: 1,
      hasMore: true
    });
    this.loadData().then(() => {
      wx.stopPullDownRefresh();
    });
  },

  /**
   * 上拉加载更多
   */
  onReachBottom() {
    if (this.data.hasMore && !this.data.loading) {
      this.loadMoreRecommend();
    }
  },

  /**
   * 加载数据
   */
  async loadData() {
    try {
      // 并行加载数据
      const [categories, hotProducts, newProducts, recommendProducts] = await Promise.all([
        this.loadCategories(),
        this.loadHotProducts(),
        this.loadNewProducts(),
        this.loadRecommendProducts()
      ]);

      this.setData({
        categories,
        hotProducts,
        newProducts,
        recommendProducts
      });
    } catch (e) {
      console.error('加载数据失败:', e);
    }
  },

  /**
   * 加载分类
   */
  async loadCategories() {
    try {
      const list = await getCategoryList(0);
      return list.slice(0, 8); // 只显示前8个
    } catch (e) {
      console.error('加载分类失败:', e);
      return [];
    }
  },

  /**
   * 加载热门商品
   */
  async loadHotProducts() {
    try {
      return await getHotProducts(10);
    } catch (e) {
      console.error('加载热门商品失败:', e);
      return [];
    }
  },

  /**
   * 加载新品
   */
  async loadNewProducts() {
    try {
      return await getNewProducts(10);
    } catch (e) {
      console.error('加载新品失败:', e);
      return [];
    }
  },

  /**
   * 加载推荐商品
   */
  async loadRecommendProducts() {
    try {
      const products = await getRecommendProducts(this.data.pageSize);
      return products;
    } catch (e) {
      console.error('加载推荐商品失败:', e);
      return [];
    }
  },

  /**
   * 加载更多推荐
   */
  async loadMoreRecommend() {
    if (this.data.loading) return;

    this.setData({ loading: true });

    try {
      const page = this.data.page + 1;
      const products = await getRecommendProducts(this.data.pageSize);
      
      if (products.length < this.data.pageSize) {
        this.setData({ hasMore: false });
      }

      this.setData({
        recommendProducts: [...this.data.recommendProducts, ...products],
        page,
        loading: false
      });
    } catch (e) {
      console.error('加载更多失败:', e);
      this.setData({ loading: false });
    }
  },

  /**
   * 加载营销活动入口
   */
  loadMarketingEntries() {
    const entries = [];
    
    // 根据商户配置加载营销入口
    if (app.isFeatureEnabled('groupBuy')) {
      entries.push({
        type: 'groupBuy',
        title: '拼团',
        desc: '邀好友拼团更优惠',
        icon: '🤝',
        bgColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      });
    }

    if (app.isFeatureEnabled('seckill')) {
      entries.push({
        type: 'seckill',
        title: '秒杀',
        desc: '限时抢购',
        icon: '⚡',
        bgColor: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
      });
    }

    if (app.isFeatureEnabled('bargain')) {
      entries.push({
        type: 'bargain',
        title: '砍价',
        desc: '邀好友帮砍价',
        icon: '🔪',
        bgColor: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
      });
    }

    if (app.isFeatureEnabled('points')) {
      entries.push({
        type: 'points',
        title: '积分商城',
        desc: '积分换好礼',
        icon: '🎁',
        bgColor: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
      });
    }

    this.setData({ marketingEntries: entries });
  },

  /**
   * 点击搜索
   */
  goSearch() {
    wx.navigateTo({
      url: '/pages/search/search'
    });
  },

  /**
   * 点击轮播图
   */
  onBannerTap(e) {
    const { url } = e.currentTarget.dataset;
    if (url) {
      wx.navigateTo({ url });
    }
  },

  /**
   * 点击分类
   */
  onCategoryTap(e) {
    const { id } = e.currentTarget.dataset;
    wx.navigateTo({
      url: `/pages/category/category?id=${id}`
    });
  },

  /**
   * 点击营销入口
   */
  onMarketingTap(e) {
    const { type } = e.currentTarget.dataset;
    const urlMap = {
      groupBuy: '/pages/marketing/group-buy/list',
      seckill: '/pages/marketing/seckill/list',
      bargain: '/pages/marketing/bargain/list',
      points: '/pages/marketing/points/mall'
    };

    const url = urlMap[type];
    if (url) {
      wx.navigateTo({ url });
    } else {
      wx.showToast({
        title: '功能开发中',
        icon: 'none'
      });
    }
  },

  /**
   * 前往商品列表
   */
  goProductList(e) {
    const { type } = e.currentTarget.dataset;
    wx.navigateTo({
      url: `/pages/category/category?type=${type}`
    });
  },

  /**
   * 分享
   */
  onShareAppMessage() {
    return {
      title: '发现好物，快来看看',
      path: '/pages/index/index',
      imageUrl: this.data.banners[0]?.imageUrl
    };
  },

  /**
   * 分享到朋友圈
   */
  onShareTimeline() {
    return {
      title: '发现好物，快来看看',
      query: '',
      imageUrl: this.data.banners[0]?.imageUrl
    };
  }
})

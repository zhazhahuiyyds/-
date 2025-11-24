/**
 * 商户状态管理
 */
import { getMerchantInfo, getMerchantConfig, getMerchantFeatures } from '../api/merchant.js';
import { getMerchantId, saveMerchantId } from '../utils/auth.js';
import { saveTheme } from '../config/theme.js';
import { STORAGE_KEY } from '../config/constants.js';

const merchantStore = {
  data: {
    merchantId: null,
    merchantInfo: null,
    config: null,
    features: {},
    themeConfig: null
  },

  /**
   * 初始化商户状态
   */
  async init(merchantId) {
    if (merchantId) {
      this.data.merchantId = merchantId;
      saveMerchantId(merchantId);
    } else {
      this.data.merchantId = getMerchantId();
    }

    if (this.data.merchantId) {
      await this.loadMerchantInfo();
      await this.loadMerchantConfig();
      await this.loadFeatures();
    }
  },

  /**
   * 加载商户信息
   */
  async loadMerchantInfo() {
    try {
      // 使用Mock数据（开发调试）
      const merchantInfo = {
        id: this.data.merchantId || '123456',
        merchantName: '测试商户',
        logo: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=200&h=200&fit=crop',
        status: 1
      };
      this.data.merchantInfo = merchantInfo;
      
      // 真实API（后端就绪后使用）
      // const merchantInfo = await getMerchantInfo(this.data.merchantId);
      // this.data.merchantInfo = merchantInfo;
      
      wx.setStorageSync(STORAGE_KEY.MERCHANT_CONFIG, merchantInfo);
    } catch (e) {
      console.error('加载商户信息失败:', e);
    }
  },

  /**
   * 加载商户配置
   */
  async loadMerchantConfig() {
    try {
      // 使用Mock数据（开发调试）
      const config = {
        themeConfig: {
          primaryColor: '#FF6B6B',
          secondaryColor: '#4ECDC4'
        }
      };
      this.data.config = config;
      
      // 真实API（后端就绪后使用）
      // const config = await getMerchantConfig(this.data.merchantId);
      // this.data.config = config;
      
      if (config.themeConfig) {
        this.data.themeConfig = config.themeConfig;
        saveTheme(config.themeConfig);
      }
    } catch (e) {
      console.error('加载商户配置失败:', e);
    }
  },

  /**
   * 加载功能配置
   */
  async loadFeatures() {
    try {
      // 使用Mock数据（开发调试）- 所有功能开启
      const features = {
        groupBuy: true,      // 拼团
        seckill: true,       // 秒杀
        bargain: true,       // 砍价
        points: true,        // 积分
        distribution: true,  // 分销
        coupon: true,        // 优惠券
        live: false,         // 直播
        community: true      // 社区
      };
      this.data.features = features;
      
      // 真实API（后端就绪后使用）
      // const features = await getMerchantFeatures(this.data.merchantId);
      // this.data.features = features;
    } catch (e) {
      console.error('加载功能配置失败:', e);
    }
  },

  /**
   * 检查功能是否启用
   */
  isFeatureEnabled(featureName) {
    return this.data.features[featureName] === true;
  },

  /**
   * 获取商户信息
   */
  getMerchantInfo() {
    return this.data.merchantInfo;
  },

  /**
   * 获取商户ID
   */
  getMerchantId() {
    return this.data.merchantId;
  },

  /**
   * 获取主题配置
   */
  getThemeConfig() {
    return this.data.themeConfig;
  },

  /**
   * 获取配置项
   */
  getConfig(key, defaultValue = null) {
    return this.data.config?.[key] ?? defaultValue;
  }
};

export default merchantStore;

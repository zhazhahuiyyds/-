/**
 * 主题配置
 * 商户可通过后台管理界面修改这些配置
 */

// 默认主题配置
export const DEFAULT_THEME = {
  // 主题色
  primaryColor: '#FF6B6B',
  secondaryColor: '#4ECDC4',
  successColor: '#51CF66',
  warningColor: '#FFD93D',
  dangerColor: '#FF6B6B',
  
  // 文字颜色
  textPrimary: '#333333',
  textSecondary: '#666666',
  textPlaceholder: '#999999',
  
  // 背景色
  bgPrimary: '#FFFFFF',
  bgSecondary: '#F5F5F5',
  bgDark: '#333333',
  
  // 边框
  borderColor: '#E5E5E5',
  borderRadius: '8rpx',
  
  // 阴影
  boxShadow: '0 2rpx 12rpx rgba(0,0,0,0.1)'
};

// 预设主题方案
export const THEME_PRESETS = {
  // 经典红色
  classic: {
    primaryColor: '#FF6B6B',
    secondaryColor: '#4ECDC4',
    name: '经典红色',
    cover: '/images/theme-classic.png'
  },
  
  // 清新绿色
  fresh: {
    primaryColor: '#51CF66',
    secondaryColor: '#FFD93D',
    name: '清新绿色',
    cover: '/images/theme-fresh.png'
  },
  
  // 优雅紫色
  elegant: {
    primaryColor: '#9775FA',
    secondaryColor: '#FF8787',
    name: '优雅紫色',
    cover: '/images/theme-elegant.png'
  },
  
  // 商务蓝色
  business: {
    primaryColor: '#4C6EF5',
    secondaryColor: '#15AABF',
    name: '商务蓝色',
    cover: '/images/theme-business.png'
  },
  
  // 温暖橙色
  warm: {
    primaryColor: '#FF922B',
    secondaryColor: '#FD7E14',
    name: '温暖橙色',
    cover: '/images/theme-warm.png'
  }
};

// 布局配置
export const LAYOUT_CONFIG = {
  // 首页布局模式
  homeLayout: 'grid',  // grid: 网格布局, list: 列表布局, waterfall: 瀑布流
  
  // 商品卡片样式
  productCardStyle: 'default',  // default: 默认, simple: 简约, detail: 详细
  
  // 导航栏配置
  navbar: {
    show: true,
    backgroundColor: '#FFFFFF',
    textColor: '#333333',
    showSearch: true,
    showCart: true
  },
  
  // TabBar配置
  tabbar: {
    show: true,
    backgroundColor: '#FFFFFF',
    selectedColor: '#FF6B6B',
    color: '#999999',
    items: [
      {
        pagePath: 'pages/index/index',
        text: '首页',
        iconPath: '/images/tabbar/home.png',
        selectedIconPath: '/images/tabbar/home-active.png'
      },
      {
        pagePath: 'pages/category/category',
        text: '分类',
        iconPath: '/images/tabbar/category.png',
        selectedIconPath: '/images/tabbar/category-active.png'
      },
      {
        pagePath: 'pages/cart/cart',
        text: '购物车',
        iconPath: '/images/tabbar/cart.png',
        selectedIconPath: '/images/tabbar/cart-active.png'
      },
      {
        pagePath: 'pages/user/user',
        text: '我的',
        iconPath: '/images/tabbar/user.png',
        selectedIconPath: '/images/tabbar/user-active.png'
      }
    ]
  },
  
  // 首页模块配置
  homeModules: [
    { type: 'banner', show: true, sort: 1 },
    { type: 'notice', show: true, sort: 2 },
    { type: 'category', show: true, sort: 3 },
    { type: 'activity', show: true, sort: 4 },
    { type: 'recommend', show: true, sort: 5 }
  ]
};

/**
 * 获取当前主题配置
 * @returns {Object} 主题配置对象
 */
export function getCurrentTheme() {
  try {
    const customTheme = wx.getStorageSync('theme_config');
    if (customTheme) {
      return { ...DEFAULT_THEME, ...customTheme };
    }
  } catch (e) {
    console.error('获取主题配置失败:', e);
  }
  return DEFAULT_THEME;
}

/**
 * 保存主题配置
 * @param {Object} theme - 主题配置对象
 */
export function saveTheme(theme) {
  try {
    wx.setStorageSync('theme_config', theme);
    return true;
  } catch (e) {
    console.error('保存主题配置失败:', e);
    return false;
  }
}

/**
 * 应用预设主题
 * @param {String} presetKey - 预设主题key
 */
export function applyPresetTheme(presetKey) {
  const preset = THEME_PRESETS[presetKey];
  if (preset) {
    const theme = {
      ...DEFAULT_THEME,
      primaryColor: preset.primaryColor,
      secondaryColor: preset.secondaryColor
    };
    return saveTheme(theme);
  }
  return false;
}

export default {
  DEFAULT_THEME,
  THEME_PRESETS,
  LAYOUT_CONFIG,
  getCurrentTheme,
  saveTheme,
  applyPresetTheme
};

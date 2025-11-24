/**
 * 商户相关API
 */
import request from '../utils/request.js';

/**
 * 获取商户信息
 */
export function getMerchantInfo(merchantId) {
  return request.get(`/merchant/${merchantId}`);
}

/**
 * 获取商户配置
 */
export function getMerchantConfig(merchantId) {
  return request.get(`/merchant/${merchantId}/config`);
}

/**
 * 更新商户配置
 */
export function updateMerchantConfig(merchantId, config) {
  return request.put(`/merchant/${merchantId}/config`, config);
}

/**
 * 更新主题配置
 */
export function updateThemeConfig(merchantId, theme) {
  return request.put(`/merchant/${merchantId}/theme`, theme);
}

/**
 * 获取商户统计数据
 */
export function getMerchantStats(merchantId) {
  return request.get(`/merchant/${merchantId}/stats`);
}

/**
 * 商户登录
 */
export function merchantLogin(username, password) {
  return request.post('/merchant/login', { username, password });
}

/**
 * 获取商户功能配置
 */
export function getMerchantFeatures(merchantId) {
  return request.get(`/merchant/${merchantId}/features`);
}

/**
 * 更新功能开关
 */
export function updateFeatures(merchantId, features) {
  return request.put(`/merchant/${merchantId}/features`, features);
}

export default {
  getMerchantInfo,
  getMerchantConfig,
  updateMerchantConfig,
  updateThemeConfig,
  getMerchantStats,
  merchantLogin,
  getMerchantFeatures,
  updateFeatures
};

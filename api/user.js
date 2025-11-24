/**
 * 用户相关API
 */
import request from '../utils/request.js';

/**
 * 微信登录
 */
export function wxLogin(code, userInfo) {
  return request.post('/user/login', { code, userInfo });
}

/**
 * 获取用户信息
 */
export function getUserInfo() {
  return request.get('/user/info');
}

/**
 * 更新用户信息
 */
export function updateUserInfo(userInfo) {
  return request.put('/user/profile', userInfo);
}

/**
 * 绑定手机号
 */
export function bindPhone(encryptedData, iv) {
  return request.post('/user/bind-phone', { encryptedData, iv });
}

/**
 * 获取用户积分记录
 */
export function getPointsHistory(page = 1, pageSize = 10) {
  return request.get('/user/points/history', { page, pageSize });
}

/**
 * 获取用户余额记录
 */
export function getBalanceHistory(page = 1, pageSize = 10) {
  return request.get('/user/balance/history', { page, pageSize });
}

/**
 * 获取用户优惠券
 */
export function getUserCoupons(status = null) {
  return request.get('/user/coupons', { status });
}

/**
 * 获取用户地址列表
 */
export function getAddressList() {
  return request.get('/user/address/list');
}

/**
 * 添加收货地址
 */
export function addAddress(address) {
  return request.post('/user/address/add', address);
}

/**
 * 更新收货地址
 */
export function updateAddress(addressId, address) {
  return request.put(`/user/address/${addressId}`, address);
}

/**
 * 删除收货地址
 */
export function deleteAddress(addressId) {
  return request.delete(`/user/address/${addressId}`);
}

/**
 * 设置默认地址
 */
export function setDefaultAddress(addressId) {
  return request.put(`/user/address/${addressId}/default`);
}

/**
 * 获取用户分销信息
 */
export function getDistributorInfo() {
  return request.get('/user/distributor/info');
}

/**
 * 申请成为分销员
 */
export function applyDistributor() {
  return request.post('/user/distributor/apply');
}

/**
 * 获取分销团队
 */
export function getDistributorTeam(level = null) {
  return request.get('/user/distributor/team', { level });
}

/**
 * 获取佣金记录
 */
export function getCommissionHistory(page = 1, pageSize = 10) {
  return request.get('/user/distributor/commission', { page, pageSize });
}

/**
 * 佣金提现
 */
export function withdrawCommission(amount) {
  return request.post('/user/distributor/withdraw', { amount });
}

/**
 * 获取收藏列表
 */
export function getFavorites(page = 1, pageSize = 10) {
  return request.get('/user/favorites', { page, pageSize });
}

/**
 * 添加收藏
 */
export function addFavorite(productId) {
  return request.post('/user/favorites/add', { productId });
}

/**
 * 取消收藏
 */
export function removeFavorite(productId) {
  return request.delete(`/user/favorites/${productId}`);
}

/**
 * 获取浏览历史
 */
export function getBrowseHistory(page = 1, pageSize = 10) {
  return request.get('/user/browse-history', { page, pageSize });
}

/**
 * 添加浏览记录
 */
export function addBrowseHistory(productId) {
  return request.post('/user/browse-history/add', { productId });
}

export default {
  wxLogin,
  getUserInfo,
  updateUserInfo,
  bindPhone,
  getPointsHistory,
  getBalanceHistory,
  getUserCoupons,
  getAddressList,
  addAddress,
  updateAddress,
  deleteAddress,
  setDefaultAddress,
  getDistributorInfo,
  applyDistributor,
  getDistributorTeam,
  getCommissionHistory,
  withdrawCommission,
  getFavorites,
  addFavorite,
  removeFavorite,
  getBrowseHistory,
  addBrowseHistory
};

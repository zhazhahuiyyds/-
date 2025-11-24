/**
 * 营销活动相关API
 */
import request from '../utils/request.js';

/**
 * ========== 优惠券 ==========
 */

/**
 * 获取优惠券列表
 */
export function getCouponList(status = null) {
  return request.get('/coupons', { status });
}

/**
 * 领取优惠券
 */
export function receiveCoupon(couponId) {
  return request.post(`/coupons/${couponId}/receive`);
}

/**
 * 获取可用优惠券（下单时）
 */
export function getAvailableCoupons(orderAmount) {
  return request.get('/coupons/available', { orderAmount });
}

/**
 * ========== 拼团 ==========
 */

/**
 * 获取拼团活动列表
 */
export function getGroupBuyList(status = 1, page = 1, pageSize = 10) {
  return request.get('/group-buy', { status, page, pageSize });
}

/**
 * 获取拼团活动详情
 */
export function getGroupBuyDetail(activityId) {
  return request.get(`/group-buy/${activityId}`);
}

/**
 * 发起拼团
 */
export function startGroupBuy(activityId, productId) {
  return request.post('/group-buy/start', { activityId, productId });
}

/**
 * 参与拼团
 */
export function joinGroupBuy(groupId) {
  return request.post(`/group-buy/${groupId}/join`);
}

/**
 * 获取拼团进度
 */
export function getGroupBuyProgress(groupId) {
  return request.get(`/group-buy/${groupId}/progress`);
}

/**
 * 获取我的拼团
 */
export function getMyGroupBuy(page = 1, pageSize = 10) {
  return request.get('/group-buy/my', { page, pageSize });
}

/**
 * ========== 秒杀 ==========
 */

/**
 * 获取秒杀活动列表
 */
export function getSeckillList(page = 1, pageSize = 10) {
  return request.get('/seckill', { page, pageSize });
}

/**
 * 获取秒杀活动详情
 */
export function getSeckillDetail(activityId) {
  return request.get(`/seckill/${activityId}`);
}

/**
 * 参与秒杀
 */
export function participateSeckill(activityId, productId) {
  return request.post('/seckill/participate', { activityId, productId });
}

/**
 * ========== 砍价 ==========
 */

/**
 * 获取砍价活动列表
 */
export function getBargainList(status = 1, page = 1, pageSize = 10) {
  return request.get('/bargain', { status, page, pageSize });
}

/**
 * 获取砍价活动详情
 */
export function getBargainDetail(activityId) {
  return request.get(`/bargain/${activityId}`);
}

/**
 * 发起砍价
 */
export function startBargain(activityId, productId) {
  return request.post('/bargain/start', { activityId, productId });
}

/**
 * 帮助砍价
 */
export function helpBargain(bargainId) {
  return request.post(`/bargain/${bargainId}/help`);
}

/**
 * 获取砍价进度
 */
export function getBargainProgress(bargainId) {
  return request.get(`/bargain/${bargainId}/progress`);
}

/**
 * 获取我的砍价
 */
export function getMyBargain(page = 1, pageSize = 10) {
  return request.get('/bargain/my', { page, pageSize });
}

/**
 * ========== 积分商城 ==========
 */

/**
 * 获取积分商品列表
 */
export function getPointsProducts(page = 1, pageSize = 10) {
  return request.get('/points/products', { page, pageSize });
}

/**
 * 积分兑换商品
 */
export function exchangePointsProduct(productId, quantity) {
  return request.post('/points/exchange', { productId, quantity });
}

/**
 * 获取积分兑换记录
 */
export function getPointsExchangeHistory(page = 1, pageSize = 10) {
  return request.get('/points/exchange-history', { page, pageSize });
}

/**
 * ========== 签到 ==========
 */

/**
 * 签到
 */
export function checkIn() {
  return request.post('/checkin/sign');
}

/**
 * 获取签到记录
 */
export function getCheckInHistory(year, month) {
  return request.get('/checkin/history', { year, month });
}

/**
 * 获取签到配置
 */
export function getCheckInConfig() {
  return request.get('/checkin/config');
}

/**
 * ========== 限时折扣 ==========
 */

/**
 * 获取限时折扣列表
 */
export function getDiscountList(page = 1, pageSize = 10) {
  return request.get('/discount', { page, pageSize });
}

/**
 * 获取限时折扣详情
 */
export function getDiscountDetail(activityId) {
  return request.get(`/discount/${activityId}`);
}

export default {
  // 优惠券
  getCouponList,
  receiveCoupon,
  getAvailableCoupons,
  
  // 拼团
  getGroupBuyList,
  getGroupBuyDetail,
  startGroupBuy,
  joinGroupBuy,
  getGroupBuyProgress,
  getMyGroupBuy,
  
  // 秒杀
  getSeckillList,
  getSeckillDetail,
  participateSeckill,
  
  // 砍价
  getBargainList,
  getBargainDetail,
  startBargain,
  helpBargain,
  getBargainProgress,
  getMyBargain,
  
  // 积分商城
  getPointsProducts,
  exchangePointsProduct,
  getPointsExchangeHistory,
  
  // 签到
  checkIn,
  getCheckInHistory,
  getCheckInConfig,
  
  // 限时折扣
  getDiscountList,
  getDiscountDetail
};

/**
 * 订单相关API
 */
import request from '../utils/request.js';

/**
 * 创建订单
 */
export function createOrder(orderData) {
  return request.post('/orders/create', orderData);
}

/**
 * 获取订单列表
 */
export function getOrderList(status = null, page = 1, pageSize = 10) {
  return request.get('/orders', { status, page, pageSize });
}

/**
 * 获取订单详情
 */
export function getOrderDetail(orderId) {
  return request.get(`/orders/${orderId}`);
}

/**
 * 支付订单
 */
export function payOrder(orderId, payType = 1) {
  return request.post(`/orders/${orderId}/pay`, { payType });
}

/**
 * 取消订单
 */
export function cancelOrder(orderId, reason) {
  return request.post(`/orders/${orderId}/cancel`, { reason });
}

/**
 * 确认收货
 */
export function confirmReceipt(orderId) {
  return request.post(`/orders/${orderId}/confirm`);
}

/**
 * 删除订单
 */
export function deleteOrder(orderId) {
  return request.delete(`/orders/${orderId}`);
}

/**
 * 申请退款
 */
export function applyRefund(orderId, refundData) {
  return request.post(`/orders/${orderId}/refund`, refundData);
}

/**
 * 查询物流信息
 */
export function getExpressInfo(orderId) {
  return request.get(`/orders/${orderId}/express`);
}

/**
 * 获取订单统计
 */
export function getOrderStats() {
  return request.get('/orders/stats');
}

/**
 * 计算订单金额
 */
export function calculateOrder(orderData) {
  return request.post('/orders/calculate', orderData);
}

/**
 * 核销订单（自提/到店）
 */
export function verifyOrder(orderId, verifyCode) {
  return request.post(`/orders/${orderId}/verify`, { verifyCode });
}

export default {
  createOrder,
  getOrderList,
  getOrderDetail,
  payOrder,
  cancelOrder,
  confirmReceipt,
  deleteOrder,
  applyRefund,
  getExpressInfo,
  getOrderStats,
  calculateOrder,
  verifyOrder
};

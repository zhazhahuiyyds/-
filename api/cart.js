/**
 * 购物车相关API
 */
import request from '../utils/request.js';

/**
 * 获取购物车列表
 */
export function getCartList() {
  return request.get('/cart/list');
}

/**
 * 添加到购物车
 */
export function addToCart(productId, specId, quantity) {
  return request.post('/cart/add', { productId, specId, quantity });
}

/**
 * 更新购物车商品数量
 */
export function updateCartQuantity(cartId, quantity) {
  return request.put(`/cart/${cartId}/quantity`, { quantity });
}

/**
 * 删除购物车商品
 */
export function removeFromCart(cartIds) {
  return request.post('/cart/remove', { cartIds });
}

/**
 * 清空购物车
 */
export function clearCart() {
  return request.post('/cart/clear');
}

/**
 * 选中购物车商品
 */
export function selectCartItem(cartId, selected) {
  return request.put(`/cart/${cartId}/select`, { selected });
}

/**
 * 全选/全不选
 */
export function selectAllCart(selected) {
  return request.put('/cart/select-all', { selected });
}

/**
 * 获取购物车数量
 */
export function getCartCount() {
  return request.get('/cart/count');
}

export default {
  getCartList,
  addToCart,
  updateCartQuantity,
  removeFromCart,
  clearCart,
  selectCartItem,
  selectAllCart,
  getCartCount
};

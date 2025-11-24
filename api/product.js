/**
 * 商品相关API
 */
import request from '../utils/request.js';
import { mockProducts, mockCategories, mockApiResponse } from '../utils/mock-data.js';

// 开发模式开关 - 改为true使用Mock数据，改为false使用真实API
const USE_MOCK = true;

/**
 * 获取商品列表
 */
export function getProductList(params) {
  if (USE_MOCK) {
    return mockApiResponse(mockProducts);
  }
  return request.get('/products', params);
}

/**
 * 获取商品详情
 */
export function getProductDetail(productId) {
  if (USE_MOCK) {
    const product = mockProducts.find(p => p.id === productId);
    return mockApiResponse(product || {});
  }
  return request.get(`/products/${productId}`);
}

/**
 * 搜索商品
 */
export function searchProducts(keyword, params = {}) {
  if (USE_MOCK) {
    const results = mockProducts.filter(p => 
      p.productName.includes(keyword)
    );
    return mockApiResponse(results);
  }
  return request.get('/products/search', { keyword, ...params });
}

/**
 * 获取分类列表
 */
export function getCategoryList(parentId = 0) {
  if (USE_MOCK) {
    return mockApiResponse(mockCategories);
  }
  return request.get('/categories', { parentId });
}

/**
 * 获取分类商品
 */
export function getCategoryProducts(categoryId, params = {}) {
  if (USE_MOCK) {
    return mockApiResponse(mockProducts);
  }
  return request.get(`/categories/${categoryId}/products`, params);
}

/**
 * 获取热门商品
 */
export function getHotProducts(limit = 10) {
  if (USE_MOCK) {
    return mockApiResponse(mockProducts.filter(p => p.isHot).slice(0, limit));
  }
  return request.get('/products/hot', { limit });
}

/**
 * 获取新品推荐
 */
export function getNewProducts(limit = 10) {
  if (USE_MOCK) {
    return mockApiResponse(mockProducts.filter(p => p.isNew).slice(0, limit));
  }
  return request.get('/products/new', { limit });
}

/**
 * 获取推荐商品
 */
export function getRecommendProducts(limit = 10) {
  if (USE_MOCK) {
    return mockApiResponse(mockProducts.filter(p => p.isRecommend).slice(0, limit));
  }
  return request.get('/products/recommend', { limit });
}

/**
 * 获取商品评价
 */
export function getProductReviews(productId, page = 1, pageSize = 10) {
  return request.get(`/products/${productId}/reviews`, { page, pageSize });
}

/**
 * 添加商品评价
 */
export function addProductReview(orderId, productId, review) {
  return request.post(`/products/${productId}/reviews`, { orderId, ...review });
}

/**
 * 获取商品规格
 */
export function getProductSpecs(productId) {
  return request.get(`/products/${productId}/specs`);
}

/**
 * 检查库存
 */
export function checkStock(productId, specId, quantity) {
  return request.post('/products/check-stock', { productId, specId, quantity });
}

export default {
  getProductList,
  getProductDetail,
  searchProducts,
  getCategoryList,
  getCategoryProducts,
  getHotProducts,
  getNewProducts,
  getRecommendProducts,
  getProductReviews,
  addProductReview,
  getProductSpecs,
  checkStock
};

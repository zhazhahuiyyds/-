/**
 * 认证相关工具函数
 */
import { STORAGE_KEY } from '../config/constants.js';

/**
 * 保存Token
 */
export function saveToken(token) {
  try {
    wx.setStorageSync(STORAGE_KEY.TOKEN, token);
    return true;
  } catch (e) {
    console.error('保存token失败:', e);
    return false;
  }
}

/**
 * 获取Token
 */
export function getToken() {
  try {
    return wx.getStorageSync(STORAGE_KEY.TOKEN);
  } catch (e) {
    console.error('获取token失败:', e);
    return null;
  }
}

/**
 * 移除Token
 */
export function removeToken() {
  try {
    wx.removeStorageSync(STORAGE_KEY.TOKEN);
    return true;
  } catch (e) {
    console.error('移除token失败:', e);
    return false;
  }
}

/**
 * 检查是否已登录
 */
export function isLoggedIn() {
  const token = getToken();
  return !!token;
}

/**
 * 保存用户信息
 */
export function saveUserInfo(userInfo) {
  try {
    wx.setStorageSync(STORAGE_KEY.USER_INFO, userInfo);
    return true;
  } catch (e) {
    console.error('保存用户信息失败:', e);
    return false;
  }
}

/**
 * 获取用户信息
 */
export function getUserInfo() {
  try {
    return wx.getStorageSync(STORAGE_KEY.USER_INFO);
  } catch (e) {
    console.error('获取用户信息失败:', e);
    return null;
  }
}

/**
 * 移除用户信息
 */
export function removeUserInfo() {
  try {
    wx.removeStorageSync(STORAGE_KEY.USER_INFO);
    return true;
  } catch (e) {
    console.error('移除用户信息失败:', e);
    return false;
  }
}

/**
 * 登出
 */
export function logout() {
  removeToken();
  removeUserInfo();
  
  // 跳转到登录页
  wx.reLaunch({
    url: '/pages/login/login'
  });
}

/**
 * 微信登录
 */
export function wxLogin() {
  return new Promise((resolve, reject) => {
    wx.login({
      success: (res) => {
        if (res.code) {
          resolve(res.code);
        } else {
          reject(new Error('获取code失败'));
        }
      },
      fail: reject
    });
  });
}

/**
 * 获取用户授权信息
 */
export function getUserProfile() {
  return new Promise((resolve, reject) => {
    wx.getUserProfile({
      desc: '用于完善用户资料',
      success: (res) => {
        resolve(res.userInfo);
      },
      fail: reject
    });
  });
}

/**
 * 检查用户授权状态
 */
export function checkAuthSetting(scope) {
  return new Promise((resolve) => {
    wx.getSetting({
      success: (res) => {
        resolve(res.authSetting[scope] || false);
      },
      fail: () => {
        resolve(false);
      }
    });
  });
}

/**
 * 打开授权设置
 */
export function openAuthSetting() {
  return new Promise((resolve, reject) => {
    wx.openSetting({
      success: resolve,
      fail: reject
    });
  });
}

/**
 * 保存商户ID
 */
export function saveMerchantId(merchantId) {
  try {
    wx.setStorageSync(STORAGE_KEY.MERCHANT_ID, merchantId);
    return true;
  } catch (e) {
    console.error('保存商户ID失败:', e);
    return false;
  }
}

/**
 * 获取商户ID
 */
export function getMerchantId() {
  try {
    return wx.getStorageSync(STORAGE_KEY.MERCHANT_ID);
  } catch (e) {
    console.error('获取商户ID失败:', e);
    return null;
  }
}

export default {
  saveToken,
  getToken,
  removeToken,
  isLoggedIn,
  saveUserInfo,
  getUserInfo,
  removeUserInfo,
  logout,
  wxLogin,
  getUserProfile,
  checkAuthSetting,
  openAuthSetting,
  saveMerchantId,
  getMerchantId
};

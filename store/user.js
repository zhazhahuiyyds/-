/**
 * 用户状态管理
 */
import { getUserInfo as fetchUserInfo } from '../api/user.js';
import { isLoggedIn, getUserInfo, saveUserInfo } from '../utils/auth.js';

const userStore = {
  data: {
    isLoggedIn: false,
    userInfo: null,
    points: 0,
    balance: 0,
    memberLevel: 0,
    distributorLevel: 0
  },

  /**
   * 初始化用户状态
   */
  init() {
    this.data.isLoggedIn = isLoggedIn();
    this.data.userInfo = getUserInfo();
  },

  /**
   * 设置用户信息
   */
  setUserInfo(userInfo) {
    this.data.userInfo = userInfo;
    this.data.isLoggedIn = true;
    this.data.points = userInfo.points || 0;
    this.data.balance = userInfo.balance || 0;
    this.data.memberLevel = userInfo.memberLevel || 0;
    this.data.distributorLevel = userInfo.distributorLevel || 0;
    saveUserInfo(userInfo);
  },

  /**
   * 刷新用户信息
   */
  async refreshUserInfo() {
    try {
      const userInfo = await fetchUserInfo();
      this.setUserInfo(userInfo);
      return userInfo;
    } catch (e) {
      console.error('刷新用户信息失败:', e);
      throw e;
    }
  },

  /**
   * 清除用户信息
   */
  clearUserInfo() {
    this.data.isLoggedIn = false;
    this.data.userInfo = null;
    this.data.points = 0;
    this.data.balance = 0;
    this.data.memberLevel = 0;
    this.data.distributorLevel = 0;
  },

  /**
   * 更新积分
   */
  updatePoints(points) {
    this.data.points = points;
    if (this.data.userInfo) {
      this.data.userInfo.points = points;
      saveUserInfo(this.data.userInfo);
    }
  },

  /**
   * 更新余额
   */
  updateBalance(balance) {
    this.data.balance = balance;
    if (this.data.userInfo) {
      this.data.userInfo.balance = balance;
      saveUserInfo(this.data.userInfo);
    }
  },

  /**
   * 获取用户信息
   */
  getUserInfo() {
    return this.data.userInfo;
  },

  /**
   * 检查是否登录
   */
  checkLogin() {
    return this.data.isLoggedIn;
  }
};

export default userStore;

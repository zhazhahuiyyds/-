/**
 * 网络请求封装
 */
import { API_BASE_URL, STORAGE_KEY } from '../config/constants.js';

class Request {
  constructor() {
    this.baseURL = API_BASE_URL;
    this.timeout = 10000;
    this.interceptors = {
      request: [],
      response: []
    };
  }

  /**
   * 添加请求拦截器
   */
  useRequestInterceptor(fn) {
    this.interceptors.request.push(fn);
  }

  /**
   * 添加响应拦截器
   */
  useResponseInterceptor(fn) {
    this.interceptors.response.push(fn);
  }

  /**
   * 获取请求头
   */
  getHeaders() {
    const headers = {
      'Content-Type': 'application/json'
    };

    // 添加Token
    try {
      const token = wx.getStorageSync(STORAGE_KEY.TOKEN);
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
    } catch (e) {
      console.error('获取token失败:', e);
    }

    // 添加商户ID
    try {
      const merchantId = wx.getStorageSync(STORAGE_KEY.MERCHANT_ID);
      if (merchantId) {
        headers['X-Merchant-Id'] = merchantId;
      }
    } catch (e) {
      console.error('获取商户ID失败:', e);
    }

    return headers;
  }

  /**
   * 核心请求方法
   */
  request(options) {
    return new Promise((resolve, reject) => {
      // 合并配置
      const config = {
        url: this.baseURL + options.url,
        method: options.method || 'GET',
        data: options.data || {},
        header: {
          ...this.getHeaders(),
          ...options.header
        },
        timeout: options.timeout || this.timeout
      };

      // 执行请求拦截器
      this.interceptors.request.forEach(fn => {
        fn(config);
      });

      // 发送请求
      wx.request({
        ...config,
        success: (res) => {
          // 执行响应拦截器
          this.interceptors.response.forEach(fn => {
            res = fn(res) || res;
          });

          // 统一处理响应
          this.handleResponse(res, resolve, reject);
        },
        fail: (err) => {
          this.handleError(err, reject);
        }
      });
    });
  }

  /**
   * 处理响应
   */
  handleResponse(res, resolve, reject) {
    const { statusCode, data } = res;

    // HTTP状态码判断
    if (statusCode !== 200) {
      return this.handleError({
        statusCode,
        errMsg: data.message || '请求失败'
      }, reject);
    }

    // 业务状态码判断
    if (data.code === 0) {
      resolve(data.data);
    } else {
      // 特殊错误码处理
      switch (data.code) {
        case 401:
          // token失效，跳转登录
          this.handleUnauthorized();
          break;
        case 403:
          wx.showToast({
            title: '无权限访问',
            icon: 'none'
          });
          break;
        default:
          wx.showToast({
            title: data.message || '请求失败',
            icon: 'none'
          });
      }
      reject(data);
    }
  }

  /**
   * 处理错误
   */
  handleError(err, reject) {
    console.error('请求错误:', err);

    let message = '网络请求失败';
    
    if (err.errMsg) {
      if (err.errMsg.includes('timeout')) {
        message = '请求超时，请检查网络';
      } else if (err.errMsg.includes('fail')) {
        message = '网络连接失败';
      }
    }

    wx.showToast({
      title: message,
      icon: 'none'
    });

    reject(err);
  }

  /**
   * 处理未授权
   */
  handleUnauthorized() {
    // 清除token
    wx.removeStorageSync(STORAGE_KEY.TOKEN);
    wx.removeStorageSync(STORAGE_KEY.USER_INFO);

    // 跳转登录页
    wx.showModal({
      title: '提示',
      content: '登录已过期，请重新登录',
      showCancel: false,
      success: () => {
        wx.reLaunch({
          url: '/pages/login/login'
        });
      }
    });
  }

  /**
   * GET请求
   */
  get(url, data = {}, options = {}) {
    // 将data转换为query参数
    if (Object.keys(data).length > 0) {
      const query = Object.keys(data)
        .map(key => `${key}=${encodeURIComponent(data[key])}`)
        .join('&');
      url = url + (url.includes('?') ? '&' : '?') + query;
    }

    return this.request({
      url,
      method: 'GET',
      ...options
    });
  }

  /**
   * POST请求
   */
  post(url, data = {}, options = {}) {
    return this.request({
      url,
      method: 'POST',
      data,
      ...options
    });
  }

  /**
   * PUT请求
   */
  put(url, data = {}, options = {}) {
    return this.request({
      url,
      method: 'PUT',
      data,
      ...options
    });
  }

  /**
   * DELETE请求
   */
  delete(url, data = {}, options = {}) {
    return this.request({
      url,
      method: 'DELETE',
      data,
      ...options
    });
  }

  /**
   * 文件上传
   */
  upload(url, filePath, formData = {}) {
    return new Promise((resolve, reject) => {
      wx.uploadFile({
        url: this.baseURL + url,
        filePath,
        name: 'file',
        formData,
        header: this.getHeaders(),
        success: (res) => {
          try {
            const data = JSON.parse(res.data);
            if (data.code === 0) {
              resolve(data.data);
            } else {
              reject(data);
            }
          } catch (e) {
            reject({ message: '数据解析失败' });
          }
        },
        fail: reject
      });
    });
  }

  /**
   * 下载文件
   */
  download(url) {
    return new Promise((resolve, reject) => {
      wx.downloadFile({
        url: this.baseURL + url,
        header: this.getHeaders(),
        success: resolve,
        fail: reject
      });
    });
  }
}

// 创建实例
const request = new Request();

// 添加请求拦截器 - 显示loading
request.useRequestInterceptor((config) => {
  if (config.showLoading !== false) {
    wx.showLoading({
      title: '加载中...',
      mask: true
    });
  }
});

// 添加响应拦截器 - 隐藏loading
request.useResponseInterceptor((res) => {
  wx.hideLoading();
  return res;
});

export default request;

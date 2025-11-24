/**
 * 数据验证工具函数
 */

/**
 * 验证手机号
 */
export function validatePhone(phone) {
  const reg = /^1[3-9]\d{9}$/;
  return reg.test(phone);
}

/**
 * 验证邮箱
 */
export function validateEmail(email) {
  const reg = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
  return reg.test(email);
}

/**
 * 验证身份证号
 */
export function validateIdCard(idCard) {
  const reg = /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/;
  return reg.test(idCard);
}

/**
 * 验证密码强度
 * @param {string} password - 密码
 * @returns {number} 0-弱 1-中 2-强
 */
export function validatePasswordStrength(password) {
  let strength = 0;
  
  if (password.length >= 8) strength++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
  if (/\d/.test(password)) strength++;
  if (/[^a-zA-Z0-9]/.test(password)) strength++;
  
  if (strength >= 3) return 2; // 强
  if (strength >= 2) return 1; // 中
  return 0; // 弱
}

/**
 * 验证URL
 */
export function validateUrl(url) {
  const reg = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/;
  return reg.test(url);
}

/**
 * 验证价格格式
 */
export function validatePrice(price) {
  const reg = /^(0|[1-9]\d*)(\.\d{1,2})?$/;
  return reg.test(price);
}

/**
 * 验证整数
 */
export function validateInteger(num) {
  const reg = /^-?\d+$/;
  return reg.test(num);
}

/**
 * 验证正整数
 */
export function validatePositiveInteger(num) {
  const reg = /^[1-9]\d*$/;
  return reg.test(num);
}

/**
 * 验证非负整数
 */
export function validateNonNegativeInteger(num) {
  const reg = /^\d+$/;
  return reg.test(num);
}

/**
 * 验证中文
 */
export function validateChinese(str) {
  const reg = /^[\u4e00-\u9fa5]+$/;
  return reg.test(str);
}

/**
 * 验证英文
 */
export function validateEnglish(str) {
  const reg = /^[a-zA-Z]+$/;
  return reg.test(str);
}

/**
 * 验证用户名（字母、数字、下划线）
 */
export function validateUsername(username) {
  const reg = /^[a-zA-Z0-9_]{4,16}$/;
  return reg.test(username);
}

/**
 * 验证银行卡号
 */
export function validateBankCard(cardNo) {
  const reg = /^[1-9]\d{9,29}$/;
  return reg.test(cardNo);
}

/**
 * 验证微信号
 */
export function validateWechatId(wechatId) {
  const reg = /^[a-zA-Z][-_a-zA-Z0-9]{5,19}$/;
  return reg.test(wechatId);
}

/**
 * 验证QQ号
 */
export function validateQQ(qq) {
  const reg = /^[1-9][0-9]{4,10}$/;
  return reg.test(qq);
}

/**
 * 表单验证器
 */
export class FormValidator {
  constructor(rules) {
    this.rules = rules;
    this.errors = {};
  }

  /**
   * 验证单个字段
   */
  validateField(field, value) {
    const rule = this.rules[field];
    if (!rule) return true;

    // 必填验证
    if (rule.required && !value) {
      this.errors[field] = rule.message || `${field}不能为空`;
      return false;
    }

    // 自定义验证函数
    if (rule.validator && typeof rule.validator === 'function') {
      const result = rule.validator(value);
      if (!result) {
        this.errors[field] = rule.message || `${field}验证失败`;
        return false;
      }
    }

    // 正则验证
    if (rule.pattern && !rule.pattern.test(value)) {
      this.errors[field] = rule.message || `${field}格式不正确`;
      return false;
    }

    // 最小长度
    if (rule.minLength && value.length < rule.minLength) {
      this.errors[field] = rule.message || `${field}长度不能小于${rule.minLength}`;
      return false;
    }

    // 最大长度
    if (rule.maxLength && value.length > rule.maxLength) {
      this.errors[field] = rule.message || `${field}长度不能大于${rule.maxLength}`;
      return false;
    }

    // 最小值
    if (rule.min !== undefined && parseFloat(value) < rule.min) {
      this.errors[field] = rule.message || `${field}不能小于${rule.min}`;
      return false;
    }

    // 最大值
    if (rule.max !== undefined && parseFloat(value) > rule.max) {
      this.errors[field] = rule.message || `${field}不能大于${rule.max}`;
      return false;
    }

    delete this.errors[field];
    return true;
  }

  /**
   * 验证所有字段
   */
  validate(data) {
    this.errors = {};
    let isValid = true;

    for (const field in this.rules) {
      if (!this.validateField(field, data[field])) {
        isValid = false;
      }
    }

    return isValid;
  }

  /**
   * 获取错误信息
   */
  getErrors() {
    return this.errors;
  }

  /**
   * 获取第一个错误信息
   */
  getFirstError() {
    const keys = Object.keys(this.errors);
    return keys.length > 0 ? this.errors[keys[0]] : null;
  }

  /**
   * 清空错误信息
   */
  clearErrors() {
    this.errors = {};
  }
}

export default {
  validatePhone,
  validateEmail,
  validateIdCard,
  validatePasswordStrength,
  validateUrl,
  validatePrice,
  validateInteger,
  validatePositiveInteger,
  validateNonNegativeInteger,
  validateChinese,
  validateEnglish,
  validateUsername,
  validateBankCard,
  validateWechatId,
  validateQQ,
  FormValidator
};

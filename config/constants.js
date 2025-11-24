/**
 * 常量配置文件
 */

// API基础地址（开发/生产环境）
export const API_BASE_URL = 'https://api.yourdomain.com/v1';

// 订单状态
export const ORDER_STATUS = {
  UNPAID: 1,           // 待支付
  PAID: 2,             // 待发货
  SHIPPED: 3,          // 待收货
  COMPLETED: 4,        // 已完成
  CANCELLED: 5,        // 已取消
  REFUNDING: 6,        // 退款中
  REFUNDED: 7          // 已退款
};

// 订单状态文本
export const ORDER_STATUS_TEXT = {
  [ORDER_STATUS.UNPAID]: '待支付',
  [ORDER_STATUS.PAID]: '待发货',
  [ORDER_STATUS.SHIPPED]: '待收货',
  [ORDER_STATUS.COMPLETED]: '已完成',
  [ORDER_STATUS.CANCELLED]: '已取消',
  [ORDER_STATUS.REFUNDING]: '退款中',
  [ORDER_STATUS.REFUNDED]: '已退款'
};

// 营销活动类型
export const MARKETING_TYPE = {
  NORMAL: 1,           // 普通
  GROUP_BUY: 2,        // 拼团
  SECKILL: 3,          // 秒杀
  BARGAIN: 4           // 砍价
};

// 营销活动类型文本
export const MARKETING_TYPE_TEXT = {
  [MARKETING_TYPE.NORMAL]: '普通购买',
  [MARKETING_TYPE.GROUP_BUY]: '拼团',
  [MARKETING_TYPE.SECKILL]: '秒杀',
  [MARKETING_TYPE.BARGAIN]: '砍价'
};

// 支付方式
export const PAY_TYPE = {
  WECHAT: 1,           // 微信支付
  BALANCE: 2           // 余额支付
};

// 会员等级
export const MEMBER_LEVEL = {
  NORMAL: 0,           // 普通用户
  BRONZE: 1,           // 青铜会员
  SILVER: 2,           // 白银会员
  GOLD: 3,             // 黄金会员
  PLATINUM: 4,         // 铂金会员
  DIAMOND: 5           // 钻石会员
};

// 会员等级文本
export const MEMBER_LEVEL_TEXT = {
  [MEMBER_LEVEL.NORMAL]: '普通用户',
  [MEMBER_LEVEL.BRONZE]: '青铜会员',
  [MEMBER_LEVEL.SILVER]: '白银会员',
  [MEMBER_LEVEL.GOLD]: '黄金会员',
  [MEMBER_LEVEL.PLATINUM]: '铂金会员',
  [MEMBER_LEVEL.DIAMOND]: '钻石会员'
};

// 分销等级
export const DISTRIBUTOR_LEVEL = {
  NONE: 0,             // 非分销员
  LEVEL_1: 1,          // 一级分销员
  LEVEL_2: 2,          // 二级分销员
  LEVEL_3: 3           // 三级分销员
};

// 优惠券类型
export const COUPON_TYPE = {
  FULL_REDUCTION: 1,   // 满减券
  DISCOUNT: 2,         // 折扣券
  VOUCHER: 3           // 代金券
};

// 商品状态
export const PRODUCT_STATUS = {
  ON_SALE: 1,          // 上架
  OFF_SALE: 2,         // 下架
  OUT_OF_STOCK: 3      // 库存不足
};

// 管理员角色
export const ADMIN_ROLE = {
  SUPER: 1,            // 超级管理员
  ADMIN: 2,            // 管理员
  SERVICE: 3           // 客服
};

// 商户状态
export const MERCHANT_STATUS = {
  NORMAL: 1,           // 正常
  FROZEN: 2,           // 冻结
  EXPIRED: 3           // 到期
};

// 本地存储Key
export const STORAGE_KEY = {
  TOKEN: 'user_token',
  USER_INFO: 'user_info',
  MERCHANT_ID: 'merchant_id',
  MERCHANT_CONFIG: 'merchant_config',
  CART: 'shopping_cart',
  SEARCH_HISTORY: 'search_history',
  THEME_CONFIG: 'theme_config'
};

// 分页配置
export const PAGE_SIZE = 10;

// 图片上传配置
export const UPLOAD_CONFIG = {
  MAX_SIZE: 5 * 1024 * 1024,  // 5MB
  ACCEPT_TYPES: ['image/jpeg', 'image/png', 'image/jpg', 'image/webp']
};

// 默认头像
export const DEFAULT_AVATAR = 'https://cdn.yourdomain.com/default-avatar.png';

// 分享配置
export const SHARE_CONFIG = {
  title: '发现好物，快来看看',
  imageUrl: '/images/share-logo.png'
};

export default {
  API_BASE_URL,
  ORDER_STATUS,
  ORDER_STATUS_TEXT,
  MARKETING_TYPE,
  MARKETING_TYPE_TEXT,
  PAY_TYPE,
  MEMBER_LEVEL,
  MEMBER_LEVEL_TEXT,
  DISTRIBUTOR_LEVEL,
  COUPON_TYPE,
  PRODUCT_STATUS,
  ADMIN_ROLE,
  MERCHANT_STATUS,
  STORAGE_KEY,
  PAGE_SIZE,
  UPLOAD_CONFIG,
  DEFAULT_AVATAR,
  SHARE_CONFIG
};

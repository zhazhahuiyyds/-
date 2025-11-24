# 开发指南

## 项目概述

这是一个多商户社交电商小程序SaaS平台，支持商户独立管理、主题定制、功能开关等强大特性。

## 已完成功能

### ✅ 核心架构
- [x] 项目目录结构
- [x] 配置文件（constants.js, theme.js）
- [x] 工具类（request.js, auth.js, validator.js, util.js）
- [x] 状态管理（user.js, merchant.js, cart.js）
- [x] API接口封装（merchant, user, product, order, cart, marketing）
- [x] 全局样式和组件
- [x] 应用生命周期管理
- [x] 多商户支持
- [x] 分包配置

### ✅ 数据库设计
- [x] 商户表结构
- [x] 用户表结构
- [x] 商品表结构
- [x] 订单表结构
- [x] 营销活动表结构
- [x] 完整的ER关系设计

### ✅ API接口设计
- [x] 商户相关接口
- [x] 用户相关接口
- [x] 商品相关接口
- [x] 订单相关接口
- [x] 购物车接口
- [x] 营销活动接口

## 开发进度

### 第一阶段：基础架构 ✅ 已完成
- ✅ 项目初始化
- ✅ 目录结构规划
- ✅ 核心配置文件
- ✅ 工具类开发
- ✅ API封装
- ✅ 状态管理
- ✅ 全局样式

### 第二阶段：用户端功能开发 🔄 进行中
- ⏳ 首页开发
- ⏳ 商品列表/详情
- ⏳ 购物车功能
- ⏳ 订单功能
- ⏳ 个人中心
- ⏳ 登录/注册

### 第三阶段：社交营销功能 ⏸️ 待开发
- ⏸️ 优惠券系统
- ⏸️ 拼团功能
- ⏸️ 砍价功能
- ⏸️ 秒杀功能
- ⏸️ 分销系统
- ⏸️ 积分商城
- ⏸️ 签到功能

### 第四阶段：商户管理后台 ⏸️ 待开发
- ⏸️ 商户登录
- ⏸️ 仪表盘
- ⏸️ 商品管理
- ⏸️ 订单管理
- ⏸️ 会员管理
- ⏸️ 营销配置
- ⏸️ 主题定制
- ⏸️ 功能开关

### 第五阶段：超级管理员平台 ⏸️ 待开发
- ⏸️ 商户管理
- ⏸️ 平台数据统计
- ⏸️ 系统配置

## 快速开始

### 1. 环境要求
- 微信开发者工具
- Node.js 14+
- 后端API服务

### 2. 安装依赖
```bash
# 本项目为微信原生小程序，无需安装npm依赖
# 如需使用npm包，请运行：
# npm install
```

### 3. 配置商户ID
在 `config/constants.js` 中配置API地址：
```javascript
export const API_BASE_URL = 'https://your-api-domain.com/v1';
```

### 4. 启动开发
1. 用微信开发者工具打开项目
2. 填写AppID
3. 开始开发

## 项目结构说明

```
small-cheng/
├── api/                    # API接口层
│   ├── merchant.js        # 商户接口
│   ├── user.js            # 用户接口
│   ├── product.js         # 商品接口
│   ├── order.js           # 订单接口
│   ├── cart.js            # 购物车接口
│   └── marketing.js       # 营销接口
│
├── config/                # 配置文件
│   ├── constants.js       # 常量定义
│   └── theme.js           # 主题配置
│
├── utils/                 # 工具函数
│   ├── request.js         # 网络请求
│   ├── auth.js            # 认证工具
│   ├── validator.js       # 数据验证
│   └── util.js            # 通用工具
│
├── store/                 # 状态管理
│   ├── merchant.js        # 商户状态
│   ├── user.js            # 用户状态
│   └── cart.js            # 购物车状态
│
├── pages/                 # 主包页面
│   ├── index/            # 首页
│   ├── category/         # 分类
│   ├── cart/             # 购物车
│   ├── user/             # 个人中心
│   ├── product/          # 商品
│   ├── order/            # 订单
│   ├── login/            # 登录
│   └── search/           # 搜索
│
├── subpackages/          # 分包
│   ├── marketing/        # 营销功能分包
│   ├── user/             # 用户功能分包
│   └── merchant/         # 商户管理分包
│
├── components/           # 公共组件
│   ├── product-card/     # 商品卡片
│   ├── order-item/       # 订单项
│   └── user-info/        # 用户信息
│
├── images/               # 图片资源
│   └── tabbar/          # TabBar图标
│
├── app.js                # 应用入口
├── app.json              # 应用配置
├── app.wxss              # 全局样式
│
├── README.md             # 项目说明
├── DEVELOPMENT.md        # 开发指南（本文件）
└── project-architecture.md # 架构设计文档
```

## 核心功能说明

### 1. 多商户支持
系统支持多个商户独立使用，每个商户拥有独立的：
- 商户ID和配置
- 商品数据
- 订单数据
- 会员数据
- 主题样式
- 功能开关

**初始化商户：**
```javascript
// 在 app.js 的 onLaunch 中
const merchantId = options.query.merchant_id || wx.getStorageSync('merchant_id');
await this.store.merchant.init(merchantId);
```

### 2. 状态管理
使用简单的全局状态管理，分为三个模块：

**用户状态（store/user.js）：**
```javascript
const app = getApp();
app.store.user.getUserInfo();       // 获取用户信息
app.store.user.checkLogin();        // 检查登录状态
app.store.user.refreshUserInfo();   // 刷新用户信息
```

**商户状态（store/merchant.js）：**
```javascript
const app = getApp();
app.store.merchant.getMerchantInfo();           // 获取商户信息
app.store.merchant.isFeatureEnabled('groupBuy'); // 检查功能是否启用
```

**购物车状态（store/cart.js）：**
```javascript
const app = getApp();
app.store.cart.addToCart(product);    // 添加到购物车
app.store.cart.getCartList();         // 获取购物车列表
app.store.cart.getTotalAmount();      // 获取总价
```

### 3. API调用
所有API调用都已封装，使用示例：

```javascript
import { getProductList, getProductDetail } from '../../api/product.js';

// 获取商品列表
const products = await getProductList({ page: 1, pageSize: 10 });

// 获取商品详情
const detail = await getProductDetail(productId);
```

### 4. 主题定制
商户可以自定义主题色和布局：

```javascript
import { saveTheme, applyPresetTheme } from '../../config/theme.js';

// 应用预设主题
applyPresetTheme('classic');

// 自定义主题
saveTheme({
  primaryColor: '#FF6B6B',
  secondaryColor: '#4ECDC4'
});
```

### 5. 功能开关
每个营销功能都可以独立开关：

```javascript
const app = getApp();

// 检查拼团功能是否启用
if (app.isFeatureEnabled('groupBuy')) {
  // 显示拼团功能
}

// 检查分销功能是否启用
if (app.isFeatureEnabled('distribution')) {
  // 显示分销功能
}
```

## 开发规范

### 1. 命名规范
- **文件/文件夹**：小写+连字符（kebab-case）
  - `product-card.js`
  - `user-info.wxml`
- **变量/函数**：驼峰命名（camelCase）
  - `getUserInfo()`
  - `productList`
- **常量**：大写+下划线（UPPER_SNAKE_CASE）
  - `ORDER_STATUS`
  - `API_BASE_URL`
- **组件**：小写+连字符（kebab-case）
  - `<product-card />`

### 2. 代码规范
```javascript
// ✅ 好的写法
const products = await getProductList({ page: 1, pageSize: 10 });

// ❌ 避免的写法
const products = await getProductList({page:1,pageSize:10})

// ✅ 使用 ES6+ 语法
const { userInfo, isLoggedIn } = app.store.user.data;

// ❌ 避免使用 var
var userInfo = app.store.user.data.userInfo;
```

### 3. 注释规范
```javascript
/**
 * 获取商品列表
 * @param {Object} params - 查询参数
 * @param {number} params.page - 页码
 * @param {number} params.pageSize - 每页数量
 * @returns {Promise<Array>} 商品列表
 */
export function getProductList(params) {
  return request.get('/products', params);
}
```

### 4. 错误处理
```javascript
// ✅ 统一的错误处理
try {
  const products = await getProductList();
} catch (error) {
  console.error('获取商品列表失败:', error);
  wx.showToast({
    title: '加载失败',
    icon: 'none'
  });
}

// ✅ API层已统一处理错误，无需每次都try-catch
const products = await getProductList(); // 错误会自动显示Toast
```

## 常见问题

### Q: 如何切换商户？
A: 通过扫码或链接参数传入merchant_id，系统会自动切换：
```
pages/index/index?merchant_id=123456
```

### Q: 如何添加新的API接口？
A: 在对应的api文件中添加函数：
```javascript
// api/product.js
export function getProductRecommend() {
  return request.get('/products/recommend');
}
```

### Q: 如何检查用户登录状态？
A: 使用全局方法：
```javascript
const app = getApp();
if (app.checkLogin()) {
  // 已登录
}
```

### Q: 如何自定义主题色？
A: 商户可以在后台管理系统中修改，或通过API更新配置。

## 后续开发计划

### 近期计划（1-2周）
1. 完成首页开发
2. 完成商品列表和详情页
3. 完成购物车功能
4. 完成订单流程

### 中期计划（3-4周）
1. 完成所有营销功能模块
2. 完成商户管理后台
3. 完成主题定制系统

### 长期计划（1-2月）
1. 完成超级管理员平台
2. 性能优化
3. 测试和bug修复
4. 上线发布

## 技术支持

如有问题，请查看：
1. `README.md` - 项目概述
2. `project-architecture.md` - 架构设计
3. 代码注释

## 更新日志

### v0.1.0 (2024-11-24)
- ✅ 初始化项目
- ✅ 完成核心架构搭建
- ✅ 完成API封装
- ✅ 完成状态管理
- ✅ 完成数据库设计
- ✅ 完成全局样式

---

持续更新中...

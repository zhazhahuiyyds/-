# 小程序调试完整指南

## 📋 目录
1. [快速启动](#快速启动)
2. [解决必要问题](#解决必要问题)
3. [使用Mock数据调试](#使用mock数据调试)
4. [常见错误处理](#常见错误处理)
5. [调试技巧](#调试技巧)
6. [性能优化](#性能优化)

---

## 🚀 快速启动

### 步骤1：打开项目
1. 启动**微信开发者工具**
2. 选择"导入项目"
3. 项目目录：`d:/small cheng`
4. 输入AppID（或使用测试号）
5. 点击"导入"

### 步骤2：基础设置
在开发者工具中进行以下设置：
- ✅ 勾选"不校验合法域名、web-view（业务域名）、TLS 版本以及 HTTPS 证书"
- ✅ 勾选"不校验合法域名"
- ✅ 打开调试器（Ctrl + Shift + I）

### 步骤3：点击编译
点击"编译"按钮，观察是否有错误。

---

## ⚠️ 解决必要问题

### 问题1：TabBar图标缺失 🔴 **必须解决**

**现象**：编译后TabBar不显示或报错

**临时解决方案A - 注释TabBar**（快速）
打开 `app.json`，临时注释掉TabBar配置：

```json
{
  "pages": [...],
  "window": {...},
  // 临时注释TabBar，等图标准备好再启用
  // "tabBar": {
  //   "color": "#999999",
  //   ...
  // },
  "permission": {...}
}
```

**临时解决方案B - 使用占位图**（推荐）

1. 在线生成简单图标：访问 https://www.iconfont.cn/
2. 下载8个图标（首页、分类、购物车、我的 各2个）
3. 放到 `images/tabbar/` 目录
4. 图标尺寸：81px × 81px

**永久解决方案**
找设计师设计专业图标或使用图标库。

---

### 问题2：API请求失败 🔴 **必须解决**

**现象**：控制台显示 `request:fail` 或网络错误

**解决方案：使用Mock数据**

我已经为您准备好了Mock数据系统。

#### 创建Mock数据文件

创建 `utils/mock-data.js`：

```javascript
/**
 * Mock数据 - 用于开发调试（无后端时使用）
 */

// Mock商品数据
export const mockProducts = [
  {
    id: 1,
    productName: '时尚运动鞋 透气舒适 男女同款',
    coverImage: 'https://via.placeholder.com/300x300/FF6B6B/FFFFFF?text=Product+1',
    price: 299.00,
    originalPrice: 599.00,
    sales: 1234,
    stock: 100,
    isHot: true,
    isNew: false,
    isRecommend: true
  },
  {
    id: 2,
    productName: '纯棉T恤 简约百搭 多色可选',
    coverImage: 'https://via.placeholder.com/300x300/4ECDC4/FFFFFF?text=Product+2',
    price: 89.00,
    originalPrice: 159.00,
    sales: 856,
    stock: 200,
    isHot: true,
    isNew: true,
    isRecommend: true
  }
  // ... 更多商品
];

// Mock分类数据
export const mockCategories = [
  { id: 1, name: '服饰', icon: 'https://via.placeholder.com/80/FF6B6B/FFF?text=服饰' },
  { id: 2, name: '鞋包', icon: 'https://via.placeholder.com/80/4ECDC4/FFF?text=鞋包' },
  { id: 3, name: '美妆', icon: 'https://via.placeholder.com/80/95E1D3/FFF?text=美妆' },
  { id: 4, name: '数码', icon: 'https://via.placeholder.com/80/F38181/FFF?text=数码' }
];

// 延迟函数，模拟网络请求
export function mockDelay(ms = 500) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Mock API响应
export async function mockApiResponse(data, delay = 500) {
  await mockDelay(delay);
  return data;
}
```

#### 修改API文件使用Mock数据

打开 `api/product.js`，添加Mock模式：

```javascript
import request from '../utils/request.js';
import { mockProducts, mockCategories, mockApiResponse } from '../utils/mock-data.js';

// 开发模式开关
const USE_MOCK = true; // 改为 false 使用真实API

/**
 * 获取热门商品
 */
export function getHotProducts(limit = 10) {
  if (USE_MOCK) {
    // Mock数据
    return mockApiResponse(mockProducts.filter(p => p.isHot).slice(0, limit));
  }
  // 真实API
  return request.get('/products/hot', { limit });
}

/**
 * 获取新品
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
 * 获取分类列表
 */
export function getCategoryList(parentId = 0) {
  if (USE_MOCK) {
    return mockApiResponse(mockCategories);
  }
  return request.get('/categories', { parentId });
}
```

#### 修改商户状态初始化

打开 `store/merchant.js`，添加Mock模式：

```javascript
/**
 * 加载商户信息
 */
async loadMerchantInfo() {
  try {
    // Mock数据（开发调试）
    const merchantInfo = {
      id: '123456',
      merchantName: '测试商户',
      logo: 'https://via.placeholder.com/200',
      status: 1
    };
    this.data.merchantInfo = merchantInfo;
    
    // 真实API（后端就绪后使用）
    // const merchantInfo = await getMerchantInfo(this.data.merchantId);
    // this.data.merchantInfo = merchantInfo;
    
    wx.setStorageSync(STORAGE_KEY.MERCHANT_CONFIG, merchantInfo);
  } catch (e) {
    console.error('加载商户信息失败:', e);
  }
},

/**
 * 加载功能配置
 */
async loadFeatures() {
  try {
    // Mock数据（开发调试）- 所有功能开启
    const features = {
      groupBuy: true,     // 拼团
      seckill: true,      // 秒杀
      bargain: true,      // 砍价
      points: true,       // 积分
      distribution: true, // 分销
      coupon: true,       // 优惠券
      live: false,        // 直播
      community: true     // 社区
    };
    this.data.features = features;
    
    // 真实API（后端就绪后使用）
    // const features = await getMerchantFeatures(this.data.merchantId);
    // this.data.features = features;
  } catch (e) {
    console.error('加载功能配置失败:', e);
  }
}
```

---

## 🎯 常见错误处理

### 错误1: "Module not found"

**错误信息**：
```
Module "xxx" is not defined
```

**原因**：导入路径错误或文件不存在

**解决方案**：
1. 检查import路径是否正确
2. 路径必须以 `./` 或 `../` 或 `/` 开头
3. 确认文件确实存在

**示例**：
```javascript
// ❌ 错误
import { getProductList } from 'api/product.js';

// ✅ 正确
import { getProductList } from '../../api/product.js';
```

---

### 错误2: "Component is not found"

**错误信息**：
```
Component is not found in path "xxx"
```

**原因**：组件路径配置错误

**解决方案**：
检查 `json` 文件中的组件路径

```json
{
  "usingComponents": {
    "product-card": "/components/product-card/product-card"
  }
}
```

---

### 错误3: "setData data should be an Object"

**错误信息**：
```
setData:fail data should be an Object
```

**原因**：setData参数格式错误

**解决方案**：
```javascript
// ❌ 错误
this.setData(products);

// ✅ 正确
this.setData({ products });
```

---

### 错误4: "Cannot read property of undefined"

**错误信息**：
```
Cannot read property 'xxx' of undefined
```

**原因**：访问了未定义的对象属性

**解决方案**：
```javascript
// ❌ 错误
const name = this.data.user.name;

// ✅ 正确 - 使用可选链
const name = this.data.user?.name;

// ✅ 正确 - 使用默认值
const name = this.data.user?.name || '未设置';
```

---

## 🔍 调试技巧

### 1. 使用console.log

在关键位置添加日志：

```javascript
async loadData() {
  console.log('=== 开始加载数据 ===');
  
  try {
    const products = await getHotProducts(10);
    console.log('热门商品:', products);
    
    this.setData({ hotProducts: products });
    console.log('数据设置成功');
  } catch (e) {
    console.error('加载失败:', e);
  }
  
  console.log('=== 数据加载完成 ===');
}
```

### 2. 使用断点调试

1. 在代码行号左侧点击，设置断点
2. 点击"调试"按钮（虫子图标）
3. 程序会在断点处暂停
4. 查看变量值、调用栈等

### 3. 使用wx.showToast快速调试

```javascript
// 快速查看变量值
wx.showToast({
  title: `商品数量: ${products.length}`,
  icon: 'none'
});
```

### 4. 查看网络请求

1. 打开"Network"面板
2. 查看所有网络请求
3. 检查请求参数和响应数据

### 5. 查看Storage

1. 打开"Storage"面板
2. 查看所有本地存储的数据
3. 可以手动修改测试

### 6. 模拟场景

```javascript
// 模拟用户登录
const app = getApp();
app.store.user.setUserInfo({
  id: 1,
  nickname: '测试用户',
  avatar: 'https://via.placeholder.com/200',
  memberLevel: 1,
  points: 1000
});

// 模拟购物车有商品
app.store.cart.addToCart({
  id: 1,
  productName: '测试商品',
  price: 99,
  quantity: 1
});
```

---

## 📊 性能优化调试

### 1. 查看页面性能

在开发者工具中：
1. 打开"性能监控"面板
2. 查看页面加载时间
3. 查看渲染时间
4. 查看内存使用

### 2. 优化建议

**减少setData调用：**
```javascript
// ❌ 不好 - 多次setData
this.setData({ hotProducts: data1 });
this.setData({ newProducts: data2 });
this.setData({ recommendProducts: data3 });

// ✅ 好 - 一次setData
this.setData({
  hotProducts: data1,
  newProducts: data2,
  recommendProducts: data3
});
```

**减少数据传输：**
```javascript
// ❌ 不好 - 传输大量数据
this.setData({ 
  allProducts: bigArray // 1000个商品
});

// ✅ 好 - 只传输需要的数据
this.setData({ 
  displayProducts: bigArray.slice(0, 10) // 只显示10个
});
```

---

## ✅ 调试检查清单

启动项目后，按此清单逐项检查：

### 基础功能
- [ ] 小程序能正常编译
- [ ] 首页能正常显示
- [ ] TabBar能正常显示和切换
- [ ] 轮播图能正常滚动
- [ ] 商品列表能正常显示

### 交互功能
- [ ] 点击商品能跳转（虽然详情页未开发）
- [ ] 下拉刷新能触发
- [ ] 上拉加载能触发
- [ ] Toast提示正常显示
- [ ] Loading动画正常

### 数据功能
- [ ] API请求成功（或Mock数据加载成功）
- [ ] 状态管理正常工作
- [ ] 本地存储正常读写
- [ ] 功能开关正常判断

### 控制台检查
- [ ] 无红色错误信息
- [ ] 无404请求
- [ ] 日志输出正常

---

## 🎬 完整调试流程示例

### 第1步：启动项目
```bash
# 打开微信开发者工具 -> 导入项目
```

### 第2步：解决TabBar问题
```json
// app.json - 临时注释TabBar
// "tabBar": { ... }
```

### 第3步：启用Mock数据
```javascript
// api/product.js
const USE_MOCK = true; // 开启Mock模式
```

### 第4步：初始化商户
```javascript
// app.js - onLaunch
const merchantId = '123456'; // 测试商户ID
```

### 第5步：编译运行
点击"编译"，查看首页是否正常显示

### 第6步：检查控制台
查看是否有错误，所有数据是否正常加载

### 第7步：测试交互
- 下拉刷新
- 上拉加载
- 点击商品
- 切换Tab

---

## 💡 高级调试技巧

### 1. 条件编译

```javascript
// 根据环境使用不同配置
const isDev = true; // 开发环境

if (isDev) {
  // 开发环境配置
  console.log('开发模式');
} else {
  // 生产环境配置
}
```

### 2. 自定义vconsole

```javascript
// app.js
onLaunch() {
  // 开发环境显示调试面板
  if (wx.getSystemInfoSync().platform === 'devtools') {
    console.log('=== 开发模式 ===');
  }
}
```

### 3. 真机调试

1. 点击"预览"生成二维码
2. 用手机扫码
3. 打开"调试"模式
4. 查看真机上的表现

---

## 📞 获取帮助

遇到问题时：
1. 查看控制台完整错误信息
2. 检查本调试指南的常见问题
3. 查看代码注释
4. 参考QUICKSTART.md快速启动指南

---

**祝调试顺利！** 🎉

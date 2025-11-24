# 快速启动指南

## 🚀 5分钟快速上手

本指南帮助您快速启动和使用多商户社交电商小程序。

## 前置要求

1. **微信开发者工具** - [下载地址](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)
2. **小程序AppID** - 在微信公众平台注册获取
3. **后端API服务** - 需要配套的后端API（可先使用Mock数据调试）

## 第一步：导入项目

1. 打开微信开发者工具
2. 选择"导入项目"
3. 选择项目目录：`d:/small cheng`
4. 填写AppID
5. 点击"导入"

## 第二步：配置API地址

打开 `config/constants.js`，修改API基础地址：

```javascript
// 开发环境
export const API_BASE_URL = 'http://localhost:3000/api/v1';

// 生产环境
// export const API_BASE_URL = 'https://api.yourdomain.com/v1';
```

## 第三步：配置商户ID（可选）

### 方式1：扫码进入（推荐）
生成小程序码，在URL参数中包含商户ID：
```
pages/index/index?merchant_id=123456
```

### 方式2：手动设置
在 `app.js` 的 `onLaunch` 中硬编码商户ID（仅用于开发调试）：
```javascript
onLaunch(options) {
  // 开发环境固定商户ID
  const merchantId = '123456'; // 改为你的商户ID
  await this.store.merchant.init(merchantId);
}
```

## 第四步：准备图标资源

在 `images/tabbar/` 目录下添加TabBar图标（尺寸：81px × 81px）：
- `home.png` / `home-active.png`
- `category.png` / `category-active.png`
- `cart.png` / `cart-active.png`
- `user.png` / `user-active.png`

**临时方案**：可以先使用占位图标，后续替换。

## 第五步：启动项目

1. 点击微信开发者工具的"编译"按钮
2. 首页应该成功加载
3. 检查控制台是否有错误

## Mock数据调试（无后端时）

如果暂时没有后端API，可以使用Mock数据：

### 1. 修改 `api/product.js`

```javascript
// 临时Mock数据（开发调试用）
export function getHotProducts(limit = 10) {
  // return request.get('/products/hot', { limit });
  
  // Mock数据
  return Promise.resolve([
    {
      id: 1,
      productName: '测试商品1',
      coverImage: 'https://via.placeholder.com/300',
      price: 99.00,
      originalPrice: 199.00,
      sales: 1234,
      isHot: true,
      isNew: false
    },
    {
      id: 2,
      productName: '测试商品2',
      coverImage: 'https://via.placeholder.com/300',
      price: 149.00,
      originalPrice: 299.00,
      sales: 567,
      isHot: true,
      isNew: true
    }
    // ... 更多商品
  ]);
}
```

### 2. 同样方式Mock其他接口

在各个API文件中，暂时返回Mock数据，等后端就绪后再切换回真实API调用。

## 常见问题

### Q1: 编译报错 "module not found"
**解决方案**：检查import路径是否正确，确保文件存在。

### Q2: TabBar不显示
**解决方案**：
1. 检查 `app.json` 中TabBar配置是否正确
2. 确保图标文件路径正确
3. 临时使用base64图标或注释掉TabBar配置

### Q3: 页面空白
**解决方案**：
1. 打开调试器查看控制台错误
2. 检查API是否返回数据
3. 使用Mock数据调试

### Q4: request:fail 网络错误
**解决方案**：
1. 检查API地址配置是否正确
2. 在微信开发者工具中勾选"不校验合法域名"
3. 使用Mock数据代替真实API

### Q5: 状态管理报错
**解决方案**：
1. 确保 `app.js` 正确导入了store模块
2. 检查store文件是否存在
3. 查看是否正确初始化

## 功能测试清单

启动成功后，依次测试以下功能：

### 首页
- [ ] 轮播图显示正常
- [ ] 公告栏滚动正常
- [ ] 分类导航可点击
- [ ] 营销活动入口显示（取决于功能开关）
- [ ] 商品列表显示正常
- [ ] 下拉刷新可用
- [ ] 上拉加载更多可用
- [ ] 点击商品跳转（虽然详情页未开发）

### TabBar
- [ ] 4个Tab可以切换
- [ ] 图标显示正常
- [ ] 激活状态正确

### 全局功能
- [ ] Toast提示正常
- [ ] Loading加载正常
- [ ] 页面跳转正常

## 开发建议

### 1. 按顺序开发页面
建议按以下顺序开发，保证业务流程完整：
1. 商品详情页
2. 购物车页
3. 登录页
4. 订单确认页
5. 订单列表页
6. 个人中心页

### 2. 使用组件
已提供 `product-card` 组件，可以复用：
```xml
<product-card product="{{item}}" />
```

### 3. 使用全局样式
使用已定义的全局样式类，保持UI一致性：
```xml
<view class="card flex-between">
  <text class="text-primary text-bold">¥99.00</text>
  <text class="text-secondary text-small">已售1234</text>
</view>
```

### 4. 使用工具函数
充分利用已封装的工具函数：
```javascript
import { formatMoney, formatRelativeTime } from '../../utils/util.js';

const price = formatMoney(99.999); // "100.00"
const time = formatRelativeTime('2024-11-24'); // "刚刚" 或 "2小时前"
```

### 5. API调用规范
```javascript
import { getProductDetail } from '../../api/product.js';

// 调用API（已自动处理loading和错误）
const product = await getProductDetail(productId);
```

## 主题定制测试

测试主题切换功能：

```javascript
// 在开发者工具控制台执行
const app = getApp();

// 应用预设主题
import { applyPresetTheme } from './config/theme.js';
applyPresetTheme('fresh'); // 清新绿色
applyPresetTheme('elegant'); // 优雅紫色
applyPresetTheme('business'); // 商务蓝色

// 自定义主题
import { saveTheme } from './config/theme.js';
saveTheme({
  primaryColor: '#FF1493',
  secondaryColor: '#FFD700'
});
```

## 功能开关测试

测试功能开关：

```javascript
// 在页面中检查功能是否启用
const app = getApp();

if (app.isFeatureEnabled('groupBuy')) {
  console.log('拼团功能已启用');
}

if (app.isFeatureEnabled('distribution')) {
  console.log('分销功能已启用');
}
```

## 多商户测试

测试多商户功能：

1. 修改URL参数，使用不同的merchant_id
2. 观察是否加载不同的商户配置
3. 检查主题和功能开关是否独立

```javascript
// 商户A
pages/index/index?merchant_id=10001

// 商户B
pages/index/index?merchant_id=10002
```

## 性能监控

在开发者工具中：
1. 打开"性能监控"面板
2. 查看页面加载时间
3. 查看网络请求耗时
4. 优化慢查询和大文件

## 下一步

完成基础调试后，可以：
1. 参考 `DEVELOPMENT.md` 了解开发规范
2. 参考 `project-architecture.md` 了解架构设计
3. 参考 `PROJECT-SUMMARY.md` 了解整体进度
4. 开始开发其他页面

## 获取帮助

遇到问题时：
1. 查看控制台错误信息
2. 检查文档中的常见问题
3. 查看代码注释
4. 联系开发团队

---

**祝您开发顺利！** 🎉

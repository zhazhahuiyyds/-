# 项目架构设计文档

## 1. 系统架构概览

### 1.1 整体架构
```
┌─────────────────────────────────────────────────────────────┐
│                        客户端层                               │
├─────────────────────────────────────────────────────────────┤
│  用户端小程序  │  商户管理端  │  超级管理员端                │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│                       API网关层                               │
├─────────────────────────────────────────────────────────────┤
│  身份认证  │  权限校验  │  请求路由  │  限流熔断              │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│                      业务服务层                               │
├─────────────────────────────────────────────────────────────┤
│ 商户服务 │ 商品服务 │ 订单服务 │ 用户服务 │ 营销服务         │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│                      数据存储层                               │
├─────────────────────────────────────────────────────────────┤
│  MySQL主库  │  MySQL从库  │  Redis缓存  │  OSS对象存储      │
└─────────────────────────────────────────────────────────────┘
```

## 2. 数据库设计

### 2.1 核心表结构

#### 平台级表（Platform Tables）

**merchants - 商户表**
```sql
CREATE TABLE merchants (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  merchant_code VARCHAR(32) UNIQUE NOT NULL COMMENT '商户编码',
  merchant_name VARCHAR(100) NOT NULL COMMENT '商户名称',
  logo VARCHAR(255) COMMENT 'Logo URL',
  contact_name VARCHAR(50) COMMENT '联系人',
  contact_phone VARCHAR(20) COMMENT '联系电话',
  email VARCHAR(100) COMMENT '邮箱',
  status TINYINT DEFAULT 1 COMMENT '状态：1-正常 2-冻结 3-到期',
  expire_time DATETIME COMMENT '到期时间',
  theme_config JSON COMMENT '主题配置',
  feature_config JSON COMMENT '功能配置',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_code (merchant_code),
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='商户表';
```

**merchant_admins - 商户管理员表**
```sql
CREATE TABLE merchant_admins (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  merchant_id BIGINT NOT NULL COMMENT '商户ID',
  username VARCHAR(50) NOT NULL COMMENT '用户名',
  password VARCHAR(255) NOT NULL COMMENT '密码(加密)',
  real_name VARCHAR(50) COMMENT '真实姓名',
  phone VARCHAR(20) COMMENT '手机号',
  role TINYINT DEFAULT 1 COMMENT '角色：1-超级管理员 2-管理员 3-客服',
  permissions JSON COMMENT '权限配置',
  status TINYINT DEFAULT 1 COMMENT '状态：1-正常 2-禁用',
  last_login_time DATETIME COMMENT '最后登录时间',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uk_merchant_username (merchant_id, username),
  INDEX idx_merchant (merchant_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='商户管理员表';
```

#### 商户级表（Merchant-specific Tables）

**users - 用户表**
```sql
CREATE TABLE users (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  merchant_id BIGINT NOT NULL COMMENT '商户ID',
  openid VARCHAR(64) UNIQUE NOT NULL COMMENT '微信OpenID',
  unionid VARCHAR(64) COMMENT '微信UnionID',
  nickname VARCHAR(100) COMMENT '昵称',
  avatar VARCHAR(255) COMMENT '头像',
  gender TINYINT COMMENT '性别：0-未知 1-男 2-女',
  phone VARCHAR(20) COMMENT '手机号',
  member_level TINYINT DEFAULT 0 COMMENT '会员等级',
  member_expire_time DATETIME COMMENT '会员到期时间',
  points INT DEFAULT 0 COMMENT '积分',
  balance DECIMAL(10,2) DEFAULT 0 COMMENT '余额',
  parent_id BIGINT COMMENT '推荐人ID',
  distributor_level TINYINT DEFAULT 0 COMMENT '分销等级',
  status TINYINT DEFAULT 1 COMMENT '状态：1-正常 2-冻结',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_merchant (merchant_id),
  INDEX idx_openid (openid),
  INDEX idx_parent (parent_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户表';
```

**categories - 商品分类表**
```sql
CREATE TABLE categories (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  merchant_id BIGINT NOT NULL COMMENT '商户ID',
  parent_id BIGINT DEFAULT 0 COMMENT '父分类ID',
  name VARCHAR(50) NOT NULL COMMENT '分类名称',
  icon VARCHAR(255) COMMENT '图标',
  sort INT DEFAULT 0 COMMENT '排序',
  status TINYINT DEFAULT 1 COMMENT '状态：1-显示 2-隐藏',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_merchant (merchant_id),
  INDEX idx_parent (parent_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='商品分类表';
```

**products - 商品表**
```sql
CREATE TABLE products (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  merchant_id BIGINT NOT NULL COMMENT '商户ID',
  category_id BIGINT COMMENT '分类ID',
  product_name VARCHAR(200) NOT NULL COMMENT '商品名称',
  cover_image VARCHAR(255) COMMENT '封面图',
  images JSON COMMENT '商品图片',
  video_url VARCHAR(255) COMMENT '视频URL',
  price DECIMAL(10,2) NOT NULL COMMENT '价格',
  original_price DECIMAL(10,2) COMMENT '原价',
  cost_price DECIMAL(10,2) COMMENT '成本价',
  stock INT DEFAULT 0 COMMENT '库存',
  sales INT DEFAULT 0 COMMENT '销量',
  description TEXT COMMENT '详情描述',
  specs JSON COMMENT '规格配置',
  status TINYINT DEFAULT 1 COMMENT '状态：1-上架 2-下架 3-库存不足',
  sort INT DEFAULT 0 COMMENT '排序',
  is_hot TINYINT DEFAULT 0 COMMENT '是否热卖',
  is_new TINYINT DEFAULT 0 COMMENT '是否新品',
  is_recommend TINYINT DEFAULT 0 COMMENT '是否推荐',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_merchant (merchant_id),
  INDEX idx_category (category_id),
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='商品表';
```

**orders - 订单表**
```sql
CREATE TABLE orders (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  merchant_id BIGINT NOT NULL COMMENT '商户ID',
  order_no VARCHAR(32) UNIQUE NOT NULL COMMENT '订单号',
  user_id BIGINT NOT NULL COMMENT '用户ID',
  total_amount DECIMAL(10,2) NOT NULL COMMENT '订单总额',
  discount_amount DECIMAL(10,2) DEFAULT 0 COMMENT '优惠金额',
  freight_amount DECIMAL(10,2) DEFAULT 0 COMMENT '运费',
  pay_amount DECIMAL(10,2) NOT NULL COMMENT '实付金额',
  pay_type TINYINT COMMENT '支付方式：1-微信支付 2-余额',
  pay_time DATETIME COMMENT '支付时间',
  status TINYINT DEFAULT 1 COMMENT '状态：1-待支付 2-待发货 3-待收货 4-已完成 5-已取消 6-退款中 7-已退款',
  receiver_name VARCHAR(50) COMMENT '收货人',
  receiver_phone VARCHAR(20) COMMENT '收货电话',
  receiver_address VARCHAR(255) COMMENT '收货地址',
  express_company VARCHAR(50) COMMENT '快递公司',
  express_no VARCHAR(50) COMMENT '快递单号',
  user_remark VARCHAR(255) COMMENT '用户备注',
  merchant_remark VARCHAR(255) COMMENT '商家备注',
  marketing_type TINYINT COMMENT '营销类型：1-普通 2-拼团 3-秒杀 4-砍价',
  marketing_id BIGINT COMMENT '营销活动ID',
  parent_order_id BIGINT COMMENT '父订单ID（分销）',
  commission_amount DECIMAL(10,2) DEFAULT 0 COMMENT '佣金金额',
  points_earned INT DEFAULT 0 COMMENT '获得积分',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_merchant (merchant_id),
  INDEX idx_user (user_id),
  INDEX idx_order_no (order_no),
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='订单表';
```

**order_items - 订单明细表**
```sql
CREATE TABLE order_items (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  order_id BIGINT NOT NULL COMMENT '订单ID',
  product_id BIGINT NOT NULL COMMENT '商品ID',
  product_name VARCHAR(200) NOT NULL COMMENT '商品名称',
  product_image VARCHAR(255) COMMENT '商品图片',
  spec_info VARCHAR(255) COMMENT '规格信息',
  price DECIMAL(10,2) NOT NULL COMMENT '单价',
  quantity INT NOT NULL COMMENT '数量',
  total_amount DECIMAL(10,2) NOT NULL COMMENT '小计',
  INDEX idx_order (order_id),
  INDEX idx_product (product_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='订单明细表';
```

### 2.2 营销功能表

**coupons - 优惠券表**
```sql
CREATE TABLE coupons (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  merchant_id BIGINT NOT NULL COMMENT '商户ID',
  coupon_name VARCHAR(100) NOT NULL COMMENT '优惠券名称',
  type TINYINT NOT NULL COMMENT '类型：1-满减券 2-折扣券 3-代金券',
  discount_type TINYINT COMMENT '折扣类型：1-金额 2-折扣',
  discount_value DECIMAL(10,2) COMMENT '折扣值',
  min_amount DECIMAL(10,2) DEFAULT 0 COMMENT '最低消费金额',
  total_quantity INT COMMENT '发行总量',
  remain_quantity INT COMMENT '剩余数量',
  per_user_limit INT DEFAULT 1 COMMENT '每人限领',
  start_time DATETIME COMMENT '开始时间',
  end_time DATETIME COMMENT '结束时间',
  status TINYINT DEFAULT 1 COMMENT '状态：1-进行中 2-已结束',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_merchant (merchant_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='优惠券表';
```

**group_buy_activities - 拼团活动表**
```sql
CREATE TABLE group_buy_activities (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  merchant_id BIGINT NOT NULL COMMENT '商户ID',
  product_id BIGINT NOT NULL COMMENT '商品ID',
  activity_name VARCHAR(100) NOT NULL COMMENT '活动名称',
  group_price DECIMAL(10,2) NOT NULL COMMENT '拼团价',
  original_price DECIMAL(10,2) NOT NULL COMMENT '原价',
  min_people INT NOT NULL COMMENT '成团人数',
  limit_time INT NOT NULL COMMENT '限时(小时)',
  stock INT COMMENT '库存',
  start_time DATETIME COMMENT '开始时间',
  end_time DATETIME COMMENT '结束时间',
  status TINYINT DEFAULT 1 COMMENT '状态：1-进行中 2-已结束',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_merchant (merchant_id),
  INDEX idx_product (product_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='拼团活动表';
```

**bargain_activities - 砍价活动表**
```sql
CREATE TABLE bargain_activities (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  merchant_id BIGINT NOT NULL COMMENT '商户ID',
  product_id BIGINT NOT NULL COMMENT '商品ID',
  activity_name VARCHAR(100) NOT NULL COMMENT '活动名称',
  original_price DECIMAL(10,2) NOT NULL COMMENT '原价',
  min_price DECIMAL(10,2) NOT NULL COMMENT '最低价',
  help_times INT NOT NULL COMMENT '帮砍次数',
  limit_time INT NOT NULL COMMENT '限时(小时)',
  stock INT COMMENT '库存',
  start_time DATETIME COMMENT '开始时间',
  end_time DATETIME COMMENT '结束时间',
  status TINYINT DEFAULT 1 COMMENT '状态：1-进行中 2-已结束',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_merchant (merchant_id),
  INDEX idx_product (product_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='砍价活动表';
```

**distributor_configs - 分销配置表**
```sql
CREATE TABLE distributor_configs (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  merchant_id BIGINT NOT NULL COMMENT '商户ID',
  level TINYINT NOT NULL COMMENT '分销等级',
  level_name VARCHAR(50) COMMENT '等级名称',
  commission_rate DECIMAL(5,2) NOT NULL COMMENT '佣金比例(%)',
  upgrade_condition JSON COMMENT '升级条件',
  status TINYINT DEFAULT 1 COMMENT '状态：1-启用 2-禁用',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_merchant (merchant_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='分销配置表';
```

## 3. API接口设计

### 3.1 接口规范

**基础URL**: `https://api.yourdomain.com/v1`

**请求Header**:
```
Authorization: Bearer <token>
X-Merchant-Id: <merchant_id>
Content-Type: application/json
```

**响应格式**:
```json
{
  "code": 0,
  "message": "success",
  "data": {},
  "timestamp": 1234567890
}
```

### 3.2 核心接口列表

#### 商户相关
- `POST /merchant/login` - 商户登录
- `GET /merchant/info` - 获取商户信息
- `PUT /merchant/config` - 更新商户配置
- `PUT /merchant/theme` - 更新主题配置

#### 用户相关
- `POST /user/login` - 用户登录
- `GET /user/info` - 获取用户信息
- `PUT /user/profile` - 更新用户资料
- `GET /user/points` - 获取积分记录

#### 商品相关
- `GET /products` - 商品列表
- `GET /products/:id` - 商品详情
- `GET /categories` - 分类列表

#### 订单相关
- `POST /orders` - 创建订单
- `GET /orders` - 订单列表
- `GET /orders/:id` - 订单详情
- `POST /orders/:id/pay` - 支付订单
- `POST /orders/:id/cancel` - 取消订单

#### 营销相关
- `GET /coupons` - 优惠券列表
- `POST /coupons/:id/receive` - 领取优惠券
- `GET /group-buy` - 拼团列表
- `POST /group-buy/:id/join` - 参与拼团
- `GET /bargain` - 砍价列表
- `POST /bargain/:id/help` - 帮助砍价

## 4. 功能模块设计

### 4.1 权限控制系统

**三级权限体系**:
1. **超级管理员** - 平台管理员，管理所有商户
2. **商户管理员** - 商户Owner，完全控制本商户
3. **子管理员/客服** - 受限权限，由商户管理员分配

**权限配置示例**:
```json
{
  "merchant": {
    "view": true,
    "edit": true,
    "delete": false
  },
  "product": {
    "view": true,
    "edit": true,
    "delete": true
  },
  "order": {
    "view": true,
    "edit": true,
    "refund": false
  },
  "marketing": {
    "view": true,
    "create": false,
    "edit": false
  }
}
```

### 4.2 主题配置系统

**可配置项**:
```json
{
  "primaryColor": "#FF6B6B",
  "secondaryColor": "#4ECDC4",
  "logoUrl": "https://...",
  "banners": [...],
  "layout": {
    "homeStyle": "grid",
    "showCategory": true,
    "showSearch": true
  },
  "tabbar": {
    "items": [...]
  }
}
```

### 4.3 功能开关系统

```json
{
  "features": {
    "groupBuy": true,
    "bargain": true,
    "distribution": true,
    "points": true,
    "coupon": true,
    "seckill": true,
    "live": false,
    "community": true
  }
}
```

## 5. 性能优化方案

### 5.1 缓存策略
- 商户配置缓存（Redis）
- 商品列表缓存（15分钟）
- 用户信息缓存（30分钟）

### 5.2 数据库优化
- 读写分离
- 分表策略（订单表按月分表）
- 索引优化

### 5.3 小程序优化
- 分包加载
- 图片懒加载
- 骨架屏
- 请求合并

## 6. 安全方案

### 6.1 数据安全
- 数据加密存储
- 敏感信息脱敏
- 商户数据隔离

### 6.2 接口安全
- JWT Token认证
- 签名验证
- 请求限流
- SQL注入防护

### 6.3 支付安全
- 微信支付官方SDK
- 订单验证
- 金额校验
- 异步通知验证

---

此文档将持续更新，记录项目架构演进过程。

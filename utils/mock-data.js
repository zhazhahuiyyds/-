/**
 * Mock数据 - 用于开发调试（无后端时使用）
 */

// Mock商品数据 - 使用真实图片
export const mockProducts = [
  {
    id: 1,
    productName: '时尚运动鞋 透气舒适 男女同款',
    coverImage: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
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
    coverImage: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
    price: 89.00,
    originalPrice: 159.00,
    sales: 856,
    stock: 200,
    isHot: true,
    isNew: true,
    isRecommend: true
  },
  {
    id: 3,
    productName: '休闲牛仔裤 弹力修身 舒适透气',
    coverImage: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop',
    price: 199.00,
    originalPrice: 399.00,
    sales: 567,
    stock: 150,
    isHot: false,
    isNew: true,
    isRecommend: true
  },
  {
    id: 4,
    productName: '双肩背包 大容量 防水耐磨',
    coverImage: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
    price: 159.00,
    originalPrice: 299.00,
    sales: 423,
    stock: 80,
    isHot: false,
    isNew: false,
    isRecommend: true
  },
  {
    id: 5,
    productName: '无线蓝牙耳机 降噪高音质',
    coverImage: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    price: 399.00,
    originalPrice: 799.00,
    sales: 2341,
    stock: 50,
    isHot: true,
    isNew: true,
    isRecommend: true
  },
  {
    id: 6,
    productName: '智能手环 运动监测 心率血压',
    coverImage: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400&h=400&fit=crop',
    price: 249.00,
    originalPrice: 499.00,
    sales: 1567,
    stock: 120,
    isHot: true,
    isNew: false,
    isRecommend: true
  },
  {
    id: 7,
    productName: '保温杯 304不锈钢 24小时保温',
    coverImage: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop',
    price: 79.00,
    originalPrice: 129.00,
    sales: 3456,
    stock: 300,
    isHot: true,
    isNew: false,
    isRecommend: false
  },
  {
    id: 8,
    productName: '床上四件套 纯棉舒适 多种花色',
    coverImage: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&h=400&fit=crop',
    price: 299.00,
    originalPrice: 599.00,
    sales: 892,
    stock: 60,
    isHot: false,
    isNew: true,
    isRecommend: false
  },
  {
    id: 9,
    productName: '笔记本电脑 轻薄便携 高性能',
    coverImage: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop',
    price: 4999.00,
    originalPrice: 6999.00,
    sales: 345,
    stock: 30,
    isHot: true,
    isNew: true,
    isRecommend: true
  },
  {
    id: 10,
    productName: '机械键盘 RGB背光 青轴',
    coverImage: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=400&fit=crop',
    price: 399.00,
    originalPrice: 699.00,
    sales: 678,
    stock: 100,
    isHot: false,
    isNew: false,
    isRecommend: true
  },
  {
    id: 11,
    productName: '太阳镜 防紫外线 时尚款',
    coverImage: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&h=400&fit=crop',
    price: 159.00,
    originalPrice: 299.00,
    sales: 445,
    stock: 180,
    isHot: false,
    isNew: true,
    isRecommend: true
  },
  {
    id: 12,
    productName: '智能手表 多功能运动手表',
    coverImage: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
    price: 899.00,
    originalPrice: 1599.00,
    sales: 892,
    stock: 65,
    isHot: true,
    isNew: true,
    isRecommend: true
  },
  {
    id: 13,
    productName: '香水 女士淡香 持久留香',
    coverImage: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=400&fit=crop',
    price: 299.00,
    originalPrice: 599.00,
    sales: 1234,
    stock: 90,
    isHot: true,
    isNew: false,
    isRecommend: true
  },
  {
    id: 14,
    productName: '拍立得相机 复古胶片相机',
    coverImage: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=400&fit=crop',
    price: 599.00,
    originalPrice: 999.00,
    sales: 567,
    stock: 45,
    isHot: false,
    isNew: true,
    isRecommend: true
  },
  {
    id: 15,
    productName: '帆布鞋 经典款 舒适透气',
    coverImage: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400&h=400&fit=crop',
    price: 189.00,
    originalPrice: 329.00,
    sales: 2145,
    stock: 200,
    isHot: true,
    isNew: false,
    isRecommend: true
  }
];

// Mock分类数据 - 使用真实图片
export const mockCategories = [
  { id: 1, name: '服饰', icon: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=150&h=150&fit=crop' },
  { id: 2, name: '鞋包', icon: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=150&h=150&fit=crop' },
  { id: 3, name: '美妆', icon: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=150&h=150&fit=crop' },
  { id: 4, name: '数码', icon: 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=150&h=150&fit=crop' },
  { id: 5, name: '家居', icon: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=150&h=150&fit=crop' },
  { id: 6, name: '食品', icon: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=150&h=150&fit=crop' },
  { id: 7, name: '母婴', icon: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=150&h=150&fit=crop' },
  { id: 8, name: '运动', icon: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=150&h=150&fit=crop' }
];

// Mock用户数据
export const mockUserInfo = {
  id: 1,
  openid: 'mock_openid_123456',
  nickname: '测试用户',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop',
  phone: '138****8888',
  memberLevel: 1,
  points: 1250,
  balance: 568.50,
  distributorLevel: 0
};

// Mock轮播图数据
export const mockBanners = [
  {
    id: 1,
    imageUrl: 'https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=750&h=400&fit=crop',
    linkUrl: ''
  },
  {
    id: 2,
    imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=750&h=400&fit=crop',
    linkUrl: ''
  },
  {
    id: 3,
    imageUrl: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=750&h=400&fit=crop',
    linkUrl: ''
  }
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

export default {
  mockProducts,
  mockCategories,
  mockUserInfo,
  mockBanners,
  mockDelay,
  mockApiResponse
};

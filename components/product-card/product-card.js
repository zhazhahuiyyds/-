// components/product-card/product-card.js
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    product: {
      type: Object,
      value: {}
    }
  },

  /**
   * 组件的初始数据
   */
  data: {

  },

  /**
   * 组件的方法列表
   */
  methods: {
    /**
     * 点击商品卡片
     */
    onTap() {
      const { product } = this.properties;
      
      // 触发父组件事件
      this.triggerEvent('tap', { product });
      
      // 跳转到商品详情
      wx.navigateTo({
        url: `/pages/product/detail/detail?id=${product.id}`
      });
    }
  }
})

// 编辑个人资料
Page({
  data: {
    userInfo: {},
    genderText: '保密',
    showGenderModal: false,
    showDatePicker: false
  },

  onLoad() {
    this.loadUserInfo();
  },

  /**
   * 加载用户信息
   */
  loadUserInfo() {
    const userInfo = wx.getStorageSync('userInfo') || {
      id: '10001',
      nickname: '游客用户',
      avatar: '/images/avatar-default.png',
      gender: 0,
      birthday: '',
      phone: '',
      email: '',
      isVip: false
    };

    const genderText = this.getGenderText(userInfo.gender);
    this.setData({ userInfo, genderText });
  },

  /**
   * 获取性别文字
   */
  getGenderText(gender) {
    const genderMap = {
      0: '保密',
      1: '男',
      2: '女'
    };
    return genderMap[gender] || '保密';
  },

  /**
   * 选择头像
   */
  chooseAvatar() {
    wx.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const tempFilePath = res.tempFilePaths[0];
        this.setData({
          'userInfo.avatar': tempFilePath
        });
        wx.showToast({
          title: '头像已更新',
          icon: 'success'
        });
      }
    });
  },

  /**
   * 编辑昵称
   */
  editNickname() {
    wx.showModal({
      title: '修改昵称',
      editable: true,
      placeholderText: '请输入昵称',
      content: this.data.userInfo.nickname,
      success: (res) => {
        if (res.confirm && res.content) {
          this.setData({
            'userInfo.nickname': res.content
          });
        }
      }
    });
  },

  /**
   * 选择性别
   */
  selectGender() {
    this.setData({ showGenderModal: true });
  },

  /**
   * 隐藏性别弹窗
   */
  hideGenderModal() {
    this.setData({ showGenderModal: false });
  },

  /**
   * 阻止冒泡
   */
  stopPropagation() {},

  /**
   * 选择性别值
   */
  selectGenderValue(e) {
    const gender = parseInt(e.currentTarget.dataset.value);
    const genderText = this.getGenderText(gender);
    
    this.setData({
      'userInfo.gender': gender,
      genderText,
      showGenderModal: false
    });
  },

  /**
   * 选择生日
   */
  selectBirthday() {
    this.setData({ showDatePicker: true });
    
    // 触发日期选择器
    setTimeout(() => {
      const query = wx.createSelectorQuery();
      query.select('picker').node();
      query.exec();
    }, 100);
  },

  /**
   * 生日改变
   */
  onBirthdayChange(e) {
    this.setData({
      'userInfo.birthday': e.detail.value,
      showDatePicker: false
    });
  },

  /**
   * 编辑手机号
   */
  editPhone() {
    wx.showModal({
      title: '绑定手机号',
      editable: true,
      placeholderText: '请输入手机号',
      content: this.data.userInfo.phone,
      success: (res) => {
        if (res.confirm && res.content) {
          // 简单验证手机号
          if (!/^1[3-9]\d{9}$/.test(res.content)) {
            wx.showToast({
              title: '手机号格式不正确',
              icon: 'none'
            });
            return;
          }
          this.setData({
            'userInfo.phone': res.content
          });
        }
      }
    });
  },

  /**
   * 编辑邮箱
   */
  editEmail() {
    wx.showModal({
      title: '绑定邮箱',
      editable: true,
      placeholderText: '请输入邮箱',
      content: this.data.userInfo.email,
      success: (res) => {
        if (res.confirm && res.content) {
          // 简单验证邮箱
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(res.content)) {
            wx.showToast({
              title: '邮箱格式不正确',
              icon: 'none'
            });
            return;
          }
          this.setData({
            'userInfo.email': res.content
          });
        }
      }
    });
  },

  /**
   * 保存用户信息
   */
  saveUserInfo() {
    const { userInfo } = this.data;
    
    // 保存到本地存储
    wx.setStorageSync('userInfo', userInfo);
    
    wx.showToast({
      title: '保存成功',
      icon: 'success',
      duration: 2000
    });
    
    // 延迟返回
    setTimeout(() => {
      wx.navigateBack();
    }, 2000);
  }
});

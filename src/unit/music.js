// src/unit/music.js
import Taro from '@tarojs/taro';

const music = {
  context: null,
  initialized: false,
  timer: {
    fall: null,
    start: null,
    rotate: null,
    move: null,
    over: null
  },
  
  init() {
    if (this.initialized) return;
    
    this.context = Taro.createInnerAudioContext();
    this.context.obeyMuteSwitch = false;
    this.context.src = 'https://fdfs.xmcdn.com/group69/M01/0D/F2/wKgMb13WvRni_AcXAAE-5JiIKVY590.m4a';
    
    this.context.onPlay(() => {
      console.log('开始播放')
    });
    
    this.context.onError((res) => {
      console.error(`音频错误: ${res.errMsg} (code: ${res.errCode})`);
    });
    
    this.initialized = true;
  },
  
  // 游戏开始
  start() {
    this.init();
    if (!this.context) return;
    
    if (!this.isEnabled()) return;
    
    const startTime = 3.722;
    const duration = 3.633;
    this.context.seek(startTime);
    this.context.play();
    
    // 清理之前的定时器
    if (this.timer.start) {
      clearTimeout(this.timer.start);
      this.timer.start = null;
    }
    
    this.timer.start = setTimeout(() => {
      this.context.stop();
      this.timer.start = null;
    }, duration * 1000);
  },
  
  // 消除行
  clear() {
    this.init();
    if (!this.context) return;
    
    if (!this.isEnabled()) return;
    
    this.context.seek(0.7675);
  },
  
  // 立即下落
  fall() {
    this.init();
    if (!this.context) return;
    
    if (!this.isEnabled()) return;
    
    const startTime = 1.2558;
    const duration = 0.3546;
    
    // 清理之前的定时器
    if (this.timer.fall) {
      clearTimeout(this.timer.fall);
      this.timer.fall = null;
    }
    
    this.context.seek(startTime);
    this.context.play();
    
    this.timer.fall = setTimeout(() => {
      this.context.stop();
      this.timer.fall = null;
    }, duration * 1000);
  },
  
  // 游戏结束
  gameover() {
    this.init();
    if (!this.context) return;
    
    if (!this.isEnabled()) return;
    
    const startTime = 8.128;
    const duration = 1.144;
    
    // 清理之前的定时器
    if (this.timer.over) {
      clearTimeout(this.timer.over);
      this.timer.over = null;
    }
    
    this.context.seek(startTime);
    this.context.play();
    
    this.timer.over = setTimeout(() => {
      this.context.stop();
      this.timer.over = null;
    }, duration * 1000);
  },
  
  // 旋转
  rotate() {
    this.init();
    if (!this.context) return;
    
    if (!this.isEnabled()) return;
    
    const startTime = 2.257;
    const duration = 0.281;
    
    // 清理之前的定时器
    if (this.timer.rotate) {
      clearTimeout(this.timer.rotate);
      this.timer.rotate = null;
    }
    
    this.context.seek(startTime);
    this.context.play();
    
    this.timer.rotate = setTimeout(() => {
      this.context.stop();
      this.timer.rotate = null;
    }, duration * 1000);
  },
  
  // 移动
  move() {
    this.init();
    if (!this.context) return;
    
    if (!this.isEnabled()) return;
    
    const startTime = 2.909;
    const duration = 0.24;
    
    // 清理之前的定时器
    if (this.timer.move) {
      clearTimeout(this.timer.move);
      this.timer.move = null;
    }
    
    this.context.seek(startTime);
    this.context.play();
    
    this.timer.move = setTimeout(() => {
      this.context.stop();
      this.timer.move = null;
    }, duration * 1000);
  },
  
  // 检查是否启用音乐
  isEnabled() {
    // 从 Redux 获取状态
    // 这里需要根据你的实际 Redux 结构修改
    try {
      const state = require('../store').default.getState();
      return state.music !== false;
    } catch (e) {
      console.warn('无法获取音乐状态，使用默认启用');
      return true;
    }
  },
  
  // 清理资源
  destroy() {
    if (this.context) {
      this.context.stop();
      this.context.destroy();
      this.context = null;
    }
    
    // 清理所有定时器
    Object.keys(this.timer).forEach(key => {
      if (this.timer[key]) {
        clearTimeout(this.timer[key]);
        this.timer[key] = null;
      }
    });
    
    this.initialized = false;
  }
};

// 导出为 ES 模块
export { music };
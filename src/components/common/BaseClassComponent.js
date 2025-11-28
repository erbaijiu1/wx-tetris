// src/components/common/BaseClassComponent.js
import React, { Component } from 'react';

function deepEqual(a, b) {
  // 1. 基本类型比较
  if (a === b) return true;
  
  // 2. 处理 null 和 undefined
  if (a == null || b == null) return false;
  
  // 3. 处理不同类型的对象
  if (typeof a !== typeof b) return false;
  
  // 4. 处理数组
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
      if (!deepEqual(a[i], b[i])) return false;
    }
    return true;
  }
  
  // 5. 处理普通对象
  if (typeof a === 'object' && typeof b === 'object') {
    const keysA = Object.keys(a);
    const keysB = Object.keys(b);
    
    if (keysA.length !== keysB.length) return false;
    
    for (const key of keysA) {
      if (!keysB.includes(key)) return false;
      if (!deepEqual(a[key], b[key])) return false;
    }
    
    return true;
  }
  
  // 6. 其他类型（如函数、日期等）直接比较
  return false;
}

class ImmutableBaseComponent extends Component {
  shouldComponentUpdate(nextProps, nextState) {
    const thisProps = this.props || {};
    const thisState = this.state || {};
    nextState = nextState || {};
    nextProps = nextProps || {};

    // 检查属性数量是否一致
    if (Object.keys(thisProps).length !== Object.keys(nextProps).length ||
        Object.keys(thisState).length !== Object.keys(nextState).length) {
      return true;
    }

    // 深度比较 props
    for (const key in nextProps) {
      if (!deepEqual(thisProps[key], nextProps[key])) {
        return true;
      }
    }

    // 深度比较 state
    for (const key in nextState) {
      if (!deepEqual(thisState[key], nextState[key])) {
        return true;
      }
    }

    return false;
  }
}

export default ImmutableBaseComponent;
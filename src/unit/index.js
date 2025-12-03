import { blockType } from './const';

// 随机获取下一个方块类型
export function getNextType() {
  const len = blockType.length;
  return blockType[Math.floor(Math.random() * len)];
}

// 方块是否能移动到指定位置
export function want(next, matrix) {
  const xy = next.xy;
  const shape = next.shape;
  const horizontal = shape[0].length; // ✅ 修复点：使用数组长度
  
  return shape.every((m, k1) => (
    m.every((n, k2) => {
      if (xy[1] < 0) { // left
        return false;
      }
      if (xy[1] + horizontal > 10) { // right
        return false;
      }
      if (xy[0] + k1 < 0) { // top
        return true;
      }
      if (xy[0] + k1 >= 20) { // bottom
        return false;
      }
      if (n) {
        // ✅ 修复点：使用普通数组索引
        return !matrix[xy[0] + k1][xy[1] + k2];
      }
      return true;
    })
  ));
}

// 是否达到消除状态
export function isClear(matrix) {
  const clearLines = [];
  matrix.forEach((m, k) => {
    // ✅ 修复点：使用普通数组方法
    if (m.every(n => !!n)) {
      clearLines.push(k);
    }
  });
  if (clearLines.length === 0) {
    return false;
  }
  return clearLines;
}

// 是否游戏结束
export function isOver(matrix) {
  // 检查第一行是否有方块
  return matrix[0].some(n => n);
}

// 获取当前等级
export function getLevel(lines) {
  return Math.floor(lines / 10) + 1;
}

// 获取当前速度
export function getSpeed(level) {
  return level > 6 ? 6 : level;
}
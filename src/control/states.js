import store from '../store';
import { want, isClear, isOver } from '../unit';
import actions from '../actions';
import { speeds, blankLine, blankMatrix, clearPoints, eachLines } from '../unit/const';
import { music } from '../unit/music';

const getStartMatrix = (startLines) => {
  const getLine = (min, max) => {
    const count = Math.floor(((max - min + 1) * Math.random()) + min);
    const line = [];
    for (let i = 0; i < count; i++) {
      line.push(1);
    }
    for (let i = 0, len = 10 - count; i < len; i++) {
      const index = Math.floor((line.length + 1) * Math.random());
      line.splice(index, 0, 0);
    }

    return [...line]; // 替换 List(line) 为普通数组
  };
  
  let startMatrix = []; // 替换 List([]) 为普通数组

  for (let i = 0; i < startLines; i++) {
    if (i <= 2) {
      startMatrix = [...startMatrix, getLine(5, 8)];
    } else if (i <= 6) {
      startMatrix = [...startMatrix, getLine(4, 9)];
    } else {
      startMatrix = [...startMatrix, getLine(3, 9)];
    }
  }
  
  for (let i = 0, len = 20 - startLines; i < len; i++) {
    startMatrix = [[...blankLine], ...startMatrix]; // 替换 unshift
  }
  
  return startMatrix;
};

const states = {
  fallInterval: null,

  start: () => {
    if (music.start) {
      music.start();
    }
    const state = store.getState();
    states.dispatchPoints(0);
    store.dispatch(actions.speedRun(state.speedStart)); // 替换 get
    const startLines = state.startLines; // 替换 get
    const startMatrix = getStartMatrix(startLines);
    store.dispatch(actions.matrix(startMatrix));
    store.dispatch(actions.moveBlock({ type: state.next })); // 替换 get
    store.dispatch(actions.nextBlock());
    states.auto();
  },

  auto: (timeout) => {
    const out = timeout < 0 ? 0 : timeout;
    let state = store.getState();
    let cur = state.cur; // 替换 get
    
    const fall = () => {
      state = store.getState();
      cur = state.cur; // 替换 get
      const next = cur.fall();
      if (want(next, state.matrix)) { // 替换 get
        store.dispatch(actions.moveBlock(next));
        states.fallInterval = setTimeout(fall, speeds[state.speedRun - 1]); // 替换 get
      } else {
        let matrix = state.matrix; // 替换 get
        const shape = cur && cur.shape;
        const xy = cur && cur.xy;
        
        if (shape && xy) {
          shape.forEach((m, k1) => {
            m.forEach((n, k2) => {
              if (n && xy[0] + k1 >= 0) {
                // 不可变更新行
                const line = [
                  ...matrix[xy[0] + k1].slice(0, xy[1] + k2),
                  1,
                  ...matrix[xy[0] + k1].slice(xy[1] + k2 + 1)
                ];
                
                // 不可变更新矩阵
                matrix = [
                  ...matrix.slice(0, xy[0] + k1),
                  line,
                  ...matrix.slice(xy[0] + k1 + 1)
                ];
              }
            });
          });
        }
        
        states.nextAround(matrix);
      }
    };
    
    clearTimeout(states.fallInterval);
    states.fallInterval = setTimeout(fall, out === undefined ? speeds[state.speedRun - 1] : out);
  },

  nextAround: (matrix, stopDownTrigger) => {
    clearTimeout(states.fallInterval);
    store.dispatch(actions.lock(true));
    store.dispatch(actions.matrix(matrix));
    if (typeof stopDownTrigger === 'function') {
      stopDownTrigger();
    }

    const addPoints = (store.getState().points + 10) + ((store.getState().speedRun - 1) * 2);

    states.dispatchPoints(addPoints);

    if (isClear(matrix)) {
      if (music.clear) {
        music.clear();
      }
      return;
    }
    if (isOver(matrix)) {
      if (music.gameover) {
        music.gameover();
      }
      states.overStart();
      return;
    }
    setTimeout(() => {
      store.dispatch(actions.lock(false));
      store.dispatch(actions.moveBlock({ type: store.getState().next }));
      store.dispatch(actions.nextBlock());
      states.auto();
    }, 100);
  },

  pause: (isPause) => {
    store.dispatch(actions.pause(isPause));
    if (isPause) {
      clearTimeout(states.fallInterval);
      return;
    }
    states.auto();
  },

  clearLines: (matrix, lines) => {
    const state = store.getState();
    let newMatrix = [...matrix]; // 创建副本
    
    lines.forEach(n => {
      newMatrix = [
        ...newMatrix.slice(0, n),
        ...newMatrix.slice(n + 1)
      ];
      newMatrix = [[...blankLine], ...newMatrix];
    });
    
    store.dispatch(actions.matrix(newMatrix));
    store.dispatch(actions.moveBlock({ type: state.next }));
    store.dispatch(actions.nextBlock());
    states.auto();
    store.dispatch(actions.lock(false));
    
    const clearLines = state.clearLines + lines.length;
    store.dispatch(actions.clearLines(clearLines));
    
    const addPoints = store.getState().points + clearPoints[lines.length - 1];
    states.dispatchPoints(addPoints);

    const speedAdd = Math.floor(clearLines / eachLines);
    let speedNow = state.speedStart + speedAdd;
    speedNow = speedNow > 6 ? 6 : speedNow;
    store.dispatch(actions.speedRun(speedNow));
  },

  overStart: () => {
    clearTimeout(states.fallInterval);
    store.dispatch(actions.lock(true));
    store.dispatch(actions.reset(true));
    store.dispatch(actions.pause(false));
  },

  overEnd: () => {
    store.dispatch(actions.matrix(blankMatrix));
    store.dispatch(actions.moveBlock({ reset: true }));
    store.dispatch(actions.reset(false));
    store.dispatch(actions.lock(false));
    store.dispatch(actions.clearLines(0));
  },

  dispatchPoints: (point) => {
    store.dispatch(actions.points(point));
    if (point > 0 && point > store.getState().max) {
      store.dispatch(actions.max(point));
    }
  },
};

export default states;
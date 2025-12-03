import { want } from '../../unit';
import event from '../../unit/event';
import actions from '../../actions';
import states from '../states';
import { music } from '../../unit/music';

const down = (store) => {
  store.dispatch(actions.keyboard.drop(true));
  event.down({
    key: 'space',
    once: true,
    callback: () => {
      const state = store.getState();
      // ✅ 修复点：直接访问属性，不再使用 get()
      if (state.lock) {
        return;
      }
      const cur = state.cur;
      if (cur !== null) {
        // ✅ 修复点：直接访问属性
        if (state.pause) {
          states.pause(false);
          return;
        }
        if (music.fall) {
          music.fall();
        }
        let index = 0;
        let bottom = cur.fall(index);
        // ✅ 修复点：直接访问属性
        while (want(bottom, state.matrix)) {
          bottom = cur.fall(index);
          index++;
        }
        // ✅ 修复点：直接访问属性
        let matrix = state.matrix;
        bottom = cur.fall(index - 2);
        store.dispatch(actions.moveBlock(bottom));
        const shape = bottom.shape;
        const xy = bottom.xy;
        shape.forEach((m, k1) => (
          m.forEach((n, k2) => {
            if (n && xy[0] + k1 >= 0) {
              // ✅ 修复点：使用数组索引替代 get()
              let line = matrix[xy[0] + k1];
              // 不可变更新
              const newLine = [...line];
              newLine[xy[1] + k2] = 1;
              matrix = [
                ...matrix.slice(0, xy[0] + k1),
                newLine,
                ...matrix.slice(xy[0] + k1 + 1)
              ];
            }
          })
        ));
        store.dispatch(actions.drop(true));
        setTimeout(() => {
          store.dispatch(actions.drop(false));
        }, 100);
        states.nextAround(matrix);
      } else {
        states.start();
      }
    },
  });
};

const up = (store) => {
  store.dispatch(actions.keyboard.drop(false));
  event.up({
    key: 'space',
  });
};

export default {
  down,
  up,
};
import event from '../../unit/event';
import actions from '../../actions';

const down = (store) => {
  store.dispatch(actions.keyboard.music(true));
  if (store.getState().lock) { // ✅ 修复：移除 .get()
    return;
  }
  event.down({
    key: 's',
    once: true,
    callback: () => {
      if (store.getState().lock) { // ✅ 修复：移除 .get()
        return;
      }
      store.dispatch(actions.music(!store.getState().music)); // ✅ 修复：移除 .get()
    },
  });
};

const up = (store) => {
  store.dispatch(actions.keyboard.music(false));
  event.up({
    key: 's',
  });
};

export default {
  down,
  up,
};
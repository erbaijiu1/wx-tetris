// src/reducers/index.js
import { combineReducers } from 'redux';
import pause from './pause';        // 会自动导入 pause/index.js
import music from './music';        // 会自动导入 music/index.js
import matrix from './matrix';      // 会自动导入 matrix/index.js
import next from './next';          // 会自动导入 next/index.js
import cur from './cur';            // 会自动导入 cur/index.js
import startLines from './startLines'; // 会自动导入 startLines/index.js
import max from './max';            // 会自动导入 max/index.js
import points from './points';      // 会自动导入 points/index.js
import speedStart from './speedStart'; // 会自动导入 speedStart/index.js
import speedRun from './speedRun';   // 会自动导入 speedRun/index.js
import lock from './lock';          // 会自动导入 lock/index.js
import clearLines from './clearLines'; // 会自动导入 clearLines/index.js
import reset from './reset';        // 会自动导入 reset/index.js
import drop from './drop';          // 会自动导入 drop/index.js
import keyboard from './keyboard';  // 会自动导入 keyboard/index.js

const rootReducer = combineReducers({
  pause,
  music,
  matrix,
  next,
  cur,
  startLines,
  max,
  points,
  speedStart,
  speedRun,
  lock,
  clearLines,
  reset,
  drop,
  keyboard,
});

export default rootReducer;
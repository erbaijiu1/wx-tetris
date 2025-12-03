import Taro from '@tarojs/taro'
import { View } from '@tarojs/components'
import propTypes from 'prop-types';
import BaseFunctionComponent from '../common/BaseFunctionComponent';
import Sbutton from './button';
import store from '../../store';
import todo from '../../control/todo';
import { i18n, lan } from '../../unit/const';
import './index.less';

const touchEventCatch = {};

const handleTouchStart = (key) => {
  touchEventCatch[key] = true;
  todo[key].down(store);
}

const handleTouchEnd = (key) => {
  todo[key].up(store);
}

const Keyboard = ({ keyboard = {} }) => {
  return (
    <View className='keyboard'>
      {/* 游戏区域按钮 */}
      <View className='game-buttons'>
        <View className='row'>
          <Sbutton
            color='blue'
            size='s1'
            label={i18n.left[lan]}
            arrow='translate(60rpx, -12rpx) rotate(270deg)'
            active={keyboard.left}
            onTouchStart={() => handleTouchStart('left')}
            onTouchEnd={() => handleTouchEnd('left')}
          />
          <Sbutton
            color='blue'
            size='s1'
            label={i18n.right[lan]}
            arrow='translate(-60rpx, -12rpx) rotate(90deg)'
            active={keyboard.right}
            onTouchStart={() => handleTouchStart('right')}
            onTouchEnd={() => handleTouchEnd('right')}
          />
        </View>
        
        <View className='row'>
          <Sbutton
            color='blue'
            size='s1'
            label={i18n.down[lan]}
            arrow='translate(0,-70rpx) rotate(180deg)'
            active={keyboard.down}
            onTouchStart={() => handleTouchStart('down')}
            onTouchEnd={() => handleTouchEnd('down')}
          />
          <Sbutton
            color='blue'
            size='s1'
            label={i18n.rotation[lan]}
            arrow='translate(0, 63rpx)'
            active={keyboard.rotate}
            onTouchStart={() => handleTouchStart('rotate')}
            onTouchEnd={() => handleTouchEnd('rotate')}
          />
        </View>
      </View>
      
      {/* 底部控制面板 */}
      <View className='control-panel'>
        <Sbutton
          color='green'
          size='s2'
          label={`${i18n.sound[lan]}(S)`}
          active={keyboard.music}
          onTouchStart={() => handleTouchStart('s')}
          onTouchEnd={() => handleTouchEnd('s')}
        />
        <Sbutton
          color='green'
          size='s2'
          label={`${i18n.pause[lan]}(P)`}
          active={keyboard.pause}
          onTouchStart={() => handleTouchStart('p')}
          onTouchEnd={() => handleTouchEnd('p')}
        />
        <Sbutton
          color='red'
          size='s2'
          label={`${i18n.reset[lan]}(R)`}
          active={keyboard.reset}
          onTouchStart={() => handleTouchStart('r')}
          onTouchEnd={() => handleTouchEnd('r')}
        />
      </View>
      
      {/* 操作提示 */}
      <Sbutton
        color='blue'
        size='s0'
        label={`${i18n.drop[lan]} (SPACE)`}
        active={keyboard.drop}
        onTouchStart={() => handleTouchStart('space')}
        onTouchEnd={() => handleTouchEnd('space')}
      />
    </View>
  );
}

Keyboard.propTypes = {
  keyboard: propTypes.object.isRequired,
};

export default BaseFunctionComponent(Keyboard);
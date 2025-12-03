import Taro from '@tarojs/taro'
import { View, Text } from '@tarojs/components'
import cn from 'classnames';
import propTypes from 'prop-types';
import BaseFunctionComponent from '../../common/BaseFunctionComponent';
import './index.less';

const style = {
  blue: 'blue',
  green: 'green',
  red: 'red',
  s0: 's0',
  s1: 's1',
  s2: 's2',
  position: 'position'
}

const Sbutton = (props) => {
  return (
    <View
      className={cn({ 
        'button': true, 
        [style[props.color]]: true, 
        [style[props.size]]: true 
      })}
      onTouchStart={props.onTouchStart}
      onTouchEnd={props.onTouchEnd}
    >
      <View className={cn({ 'active': props.active, 'i': true })} />
      { props.size === 's1' && <Text style={{ transform: `${props.arrow} scale(1,2)` }} className='em' /> }
      <View className={cn({ [style.position]: props.position, 'span': true })}>{props.label}</View>
    </View>
  );
}

Sbutton.propTypes = {
  color: propTypes.string.isRequired,
  size: propTypes.string.isRequired,
  label: propTypes.string.isRequired,
  position: propTypes.bool,
  arrow: propTypes.string,
  active: propTypes.bool.isRequired,
  onTouchStart: propTypes.func,
  onTouchEnd: propTypes.func,
  style: propTypes.object,
};

export default BaseFunctionComponent(Sbutton);
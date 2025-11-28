// src/components/music/index.js
import Taro from '@tarojs/taro'
import { View } from '@tarojs/components';
import cn from 'classnames';
import propTypes from 'prop-types';
import BaseFunctionComponent from '../common/BaseFunctionComponent';
import './index.less';

const style = {
  music: 'music',
  c: 'c'
}

const Music = (props) => { // 通过参数接收 props
  return (
    <View className={cn({ 
      bg: true, 
      [style.music]: true, 
      [style.c]: !props.data // 使用 props.data 而不是 this.props.data
    })} />
  );
}

Music.propTypes = {
  data: propTypes.bool.isRequired,
};

export default BaseFunctionComponent(Music);
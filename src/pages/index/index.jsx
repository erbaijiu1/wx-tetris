// src/pages/index/index.jsx
import { View } from '@tarojs/components'
import React, { Component } from 'react'
import { connect } from 'react-redux'
import propTypes from 'prop-types'
import classnames from 'classnames'
import Decorate from '../../components/decorate'
import Matrix from '../../components/matrix'
import Logo from '../../components/logo'
import Number from '../../components/number'
import Next from '../../components/next'
import Music from '../../components/music'
import Pause from '../../components/pause'
import Point from '../../components/point'
import Keyboard from '../../components/keyboard'
import { i18n, lan } from '../../unit/const'
import './index.less'

class Index extends Component {
  render() {
    const {
      pause,
      music,
      matrix,
      next,
      cur,
      speedStart,
      speedRun,
      startLines,
      clearLines,
      points,
      max,
      reset,
      drop,
      keyboard
    } = this.props

    return (
      <View className='app'>
        <View className={classnames({ 'rect': true, 'drop': drop })}>
          <Decorate />
          <View className='screen'>
            <View className='panel'>
              <Matrix
                matrix={matrix}
                cur={cur}
                reset={reset}
              />
              <Logo cur={!!cur} reset={reset} />
              <View className='state'>
                <Point cur={!!cur} point={points} max={max} />
                <View className='p'>{cur ? i18n.cleans[lan] : i18n.startLine[lan]}</View>
                <Number number={cur ? clearLines : startLines} />
                <View className='p'>{i18n.level[lan]}</View>
                <Number
                  number={cur ? speedRun : speedStart}
                  length={1}
                />
                <View className='p'>{i18n.next[lan]}</View>
                <Next data={next} />
                <View className='bottom'>
                  <Music data={music} />
                  <Pause data={pause} />
                  <Number time />
                </View>
              </View>
            </View>
          </View>
        </View>
        <Keyboard keyboard={keyboard} />
      </View>
    )
  }
}

const mapStateToProps = (state) => ({
  pause: state.get ? state.get('pause') : state.pause,
  music: state.get ? state.get('music') : state.music,
  matrix: state.get ? state.get('matrix') : state.matrix,
  next: state.get ? state.get('next') : state.next,
  cur: state.get ? state.get('cur') : state.cur,
  speedStart: state.get ? state.get('speedStart') : state.speedStart,
  speedRun: state.get ? state.get('speedRun') : state.speedRun,
  startLines: state.get ? state.get('startLines') : state.startLines,
  clearLines: state.get ? state.get('clearLines') : state.clearLines,
  points: state.get ? state.get('points') : state.points,
  max: state.get ? state.get('max') : state.max,
  reset: state.get ? state.get('reset') : state.reset,
  drop: state.get ? state.get('drop') : state.drop,
  keyboard: state.get ? state.get('keyboard') : state.keyboard,
})

// ✅ 修复点：matrix 类型改为 array
Index.propTypes = {
  music: propTypes.bool.isRequired,
  pause: propTypes.bool.isRequired,
  matrix: propTypes.array.isRequired, // ✅ 从 object 改为 array
  next: propTypes.string.isRequired,
  cur: propTypes.object,
  dispatch: propTypes.func.isRequired,
  speedStart: propTypes.number.isRequired,
  speedRun: propTypes.number.isRequired,
  startLines: propTypes.number.isRequired,
  clearLines: propTypes.number.isRequired,
  points: propTypes.number.isRequired,
  max: propTypes.number.isRequired,
  reset: propTypes.bool.isRequired,
  drop: propTypes.bool.isRequired,
  keyboard: propTypes.object.isRequired,
}

export default connect(mapStateToProps)(Index)
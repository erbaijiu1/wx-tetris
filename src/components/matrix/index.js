/* eslint-disable react/react-in-jsx-scope */
import { View, Text } from '@tarojs/components';
import classnames from 'classnames';
import propTypes from 'prop-types';
import BaseClassComponent from '../common/BaseClassComponent';
import { isClear } from '../../unit/';
import { fillLine, blankLine } from '../../unit/const';
import states from '../../control/states';
import './index.less';

const t = setTimeout;
export default class Matrix extends BaseClassComponent {
  state = {
    clearLines: false,
    animateColor: 2,
    isOver: false,
    overState: [],
    nextMatrix: null // 新增：存储下一次的矩阵状态
  };
  
  // ✅ 修复点：替换 componentWillReceiveProps
  static getDerivedStateFromProps(nextProps, prevState) {
    const clears = isClear(nextProps.matrix);
    const overs = nextProps.reset;
    
    // 返回状态更新
    return {
      clearLines: clears,
      isOver: overs,
      nextMatrix: nextProps.matrix // 存储新矩阵
    };
  }

  // ✅ 修复点：处理副作用
  componentDidUpdate(prevProps, prevState) {
    const { clearLines, isOver } = this.state;
    
    // 处理消除行动画
    if (clearLines && !prevState.clearLines) {
      this.clearAnimate(clearLines);
    }
    
    // 处理游戏结束
    if (!clearLines && isOver && !prevState.isOver) {
      this.over();
    }
  }
  
  getResult(props = this.props) {
    const cur = props.cur;
    const shape = cur && cur.shape;
    const xy = cur && cur.xy;

    let matrix = props.matrix;
    const clearLines = this.state.clearLines;
    
    if (clearLines) {
      const animateColor = this.state.animateColor;
      clearLines.forEach((index) => {
        matrix = [
          ...matrix.slice(0, index),
          Array(10).fill(animateColor),
          ...matrix.slice(index + 1)
        ];
      });
    } else if (shape) {
      shape.forEach((m, k1) => {
        m.forEach((n, k2) => {
          if (n && xy[0] + k1 >= 0) {
            let line = matrix[xy[0] + k1];
            let color;
            if (line[xy[1] + k2] === 1 && !clearLines) {
              color = 2;
            } else {
              color = 1;
            }
            line = [
              ...line.slice(0, xy[1] + k2),
              color,
              ...line.slice(xy[1] + k2 + 1)
            ];
            matrix = [
              ...matrix.slice(0, xy[0] + k1),
              line,
              ...matrix.slice(xy[0] + k1 + 1)
            ];
          }
        });
      });
    }
    return matrix;
  }
  
  clearAnimate(clearLines) {
    const anima = (callback) => {
      t(() => {
        this.setState({ animateColor: 0 });
        t(() => {
          this.setState({ animateColor: 2 });
          if (typeof callback === 'function') {
            callback();
          }
        }, 100);
      }, 100);
    };
    anima(() => {
      anima(() => {
        anima(() => {
          t(() => {
            states.clearLines(this.state.nextMatrix, clearLines);
          }, 100);
        });
      });
    });
  }
  
  over() {
    const matrix = this.getResult();
    this.setState({ overState: matrix });

    const exLine = (index) => {
      if (index <= 19) {
        const newOverState = [
          ...this.state.overState.slice(0, 19 - index),
          [...fillLine],
          ...this.state.overState.slice(20 - index)
        ];
        this.setState({ overState: newOverState });
      } else if (index >= 20 && index <= 39) {
        const newOverState = [
          ...this.state.overState.slice(0, index - 20),
          [...blankLine],
          ...this.state.overState.slice(index - 19)
        ];
        this.setState({ overState: newOverState });
      } else {
        states.overEnd();
      }
    };

    for (let i = 0; i <= 40; i++) {
      t(exLine.bind(null, i), 40 * (i + 1));
    }
  }
  
  render() {
    let matrix = [];
    if (this.state.isOver) {
      matrix = this.state.overState;
    } else {
      matrix = this.getResult() || [];
    }
    
    return (
      <View className='matrix'>
        {matrix.map((p, pIndex) => (
          <View key={pIndex} className='p'>
            {p.map((e, eIndex) => (
              <Text
                className={classnames({
                  c: e === 1,
                  d: e === 2,
                  b: true
                })}
                key={eIndex}
              />
            ))}
          </View>
        ))}
      </View>
    );
  }
}

Matrix.propTypes = {
  matrix: propTypes.array.isRequired,
  cur: propTypes.object,
  reset: propTypes.bool.isRequired,
};
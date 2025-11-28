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
    overState: [], // 使用普通数组代替 List([])
  };
  
  componentWillReceiveProps(nextProps) {
    const clears = isClear(nextProps.matrix);
    const overs = nextProps.reset;
    this.setState({
      clearLines: clears,
      isOver: overs,
    });
    if (clears && !this.state.clearLines) {
      this.clearAnimate(clears);
    }
    if (!clears && overs && !this.state.isOver) {
      this.over(nextProps);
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
        // 替换 matrix.set 为不可变更新
        matrix = [
          ...matrix.slice(0, index),
          Array(10).fill(animateColor),
          ...matrix.slice(index + 1)
        ];
      });
    } else if (shape) {
      shape.forEach((m, k1) => {
        m.forEach((n, k2) => {
          if (n && xy[0] + k1 >= 0) { // 使用 xy[0] 代替 xy.get(0)
            let line = matrix[xy[0] + k1];
            let color;
            if (line[xy[1] + k2] === 1 && !clearLines) { // 使用 line[index] 代替 line.get(index)
              color = 2;
            } else {
              color = 1;
            }
            // 不可变更新行
            line = [
              ...line.slice(0, xy[1] + k2),
              color,
              ...line.slice(xy[1] + k2 + 1)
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
    return matrix;
  }
  
  clearAnimate() {
    const anima = (callback) => {
      t(() => {
        this.setState({
          animateColor: 0,
        });
        t(() => {
          this.setState({
            animateColor: 2,
          });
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
            states.clearLines(this.props.matrix, this.state.clearLines);
          }, 100);
        });
      });
    });
  }
  
  over(nextProps) {
    let overState = this.getResult(nextProps);
    this.setState({
      overState,
    });

    const exLine = (index) => {
      if (index <= 19) {
        // 不可变更新行
        overState = [
          ...overState.slice(0, 19 - index),
          [...fillLine],
          ...overState.slice(20 - index)
        ];
      } else if (index >= 20 && index <= 39) {
        overState = [
          ...overState.slice(0, index - 20),
          [...blankLine],
          ...overState.slice(index - 19)
        ];
      } else {
        states.overEnd();
        return;
      }
      this.setState({
        overState,
      });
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
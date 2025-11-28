// src/app.jsx
import { Component } from 'react'
import { Provider } from 'react-redux'
import store from './store'
import './app.less'

class App extends Component {
  componentDidMount() {
    // 可以在这里进行初始化操作
    console.log('App mounted')
  }

  componentDidShow() {
    // 小程序端的生命周期
  }

  componentDidHide() {
    // 小程序端的生命周期
  }

  componentDidCatchError() {
    // 小程序端的生命周期
  }

  // this.props.children 将包含所有页面组件
  render() {
    return (
      <Provider store={store}>
        {this.props.children}
      </Provider>
    )
  }
}

export default App
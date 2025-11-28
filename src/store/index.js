// src/store/index.js
import { createStore, applyMiddleware, compose } from 'redux'
import thunkMiddleware from 'redux-thunk'
import rootReducer from '../reducers'

// 修复：确保在 Taro 环境中正确使用 __REDUX_DEVTOOLS_EXTENSION_COMPOSE__
const composeEnhancers =
  typeof window === 'object' &&
  window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ &&
  process.env.TARO_ENV === 'h5' ?   
    window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__({
      // Specify extension’s options like name, actionsBlacklist, actionsCreators, serialize...
    }) : compose

const middlewares = [
  thunkMiddleware
]

// 修复：确保在 H5 环境下才添加 logger
if (process.env.NODE_ENV === 'development' && process.env.TARO_ENV === 'h5') {
  middlewares.push(require('redux-logger').createLogger())
}

const enhancer = composeEnhancers(
  applyMiddleware(...middlewares)
)

function configStore() {
  const store = createStore(rootReducer, enhancer)
  return store
}

const store = configStore()

export default store
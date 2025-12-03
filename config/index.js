const config = {
  projectName: 'wx-tetris',
  date: '2019-11-13',
  designWidth: 750,
  deviceRatio: {
    '640': 2.34 / 2,
    '750': 1,
    '828': 1.81 / 2
  },
  sourceRoot: 'src',
  outputRoot: 'dist',
  framework: 'react',
  compiler: 'webpack5',
  plugins: [
    '@tarojs/plugin-framework-react',
    '@tarojs/plugin-platform-weapp',
    '@tarojs/plugin-platform-h5',
    '@tarojs/plugin-less',
  ],
  defineConstants: {},
  copy: {
    patterns: [],
    options: {}
  },
  mini: {
    postcss: {
      autoprefixer: {
        enable: true,
        config: {
          browsers: [
            'last 3 versions',
            'Android >= 4.1',
            'ios >= 8'
          ]
        }
      },
      pxtransform: {
        enable: true,
        config: {
          designWidth: 750,
          deviceRatio: {
            '640': 2.34 / 2,
            '750': 1,
            '828': 1.81 / 2
          },
          selectorBlackList: ['body', 'keyboard']
        }
      },
      url: {
        enable: true,
        config: {
          limit: 10240
        }
      },
      cssModules: {
        enable: false,
        config: {
          namingPattern: 'module',
          generateScopedName: '[name]__[local]___[hash:base64:5]'
        }
      }
    }
  },
  h5: {
    publicPath: '/',
    staticDirectory: 'static',
    postcss: {
      autoprefixer: {
        enable: true,
        config: {
          browsers: [
            'last 3 versions',
            'Android >= 4.1',
            'ios >= 8'
          ]
        }
      },
      pxtransform: {
        enable: true,
        config: {
          designWidth: 750,
          deviceRatio: {
            '640': 2.34 / 2,
            '750': 1,
            '828': 1.81 / 2
          }
        }
      },
      cssModules: {
        enable: false,
        config: {
          namingPattern: 'module',
          generateScopedName: '[name]__[local]___[hash:base64:5]'
        }
      }
    },
    webpackChain(chain, webpack) {
      // 添加 Webpack 配置解决视频组件警告
      chain.plugin('ignore-webpack-exports-warning').use(webpack.IgnorePlugin, [
        {
          resourceRegExp: /taro-video-core\.js/,
          contextRegExp: /node_modules\/@tarojs\/components\/dist\/components/,
          checkResource: (resource) => {
            return /You don't need `webpackExports`/.test(resource);
          }
        }
      ]);

      // 配置静态资源处理
      chain.module
        .rule('file')
        .test(/\.(png|jpe?g|gif|svg|woff|woff2|eot|ttf|otf)$/i)
        .use('file-loader')
          .loader('file-loader')
          .options({
            name: '[name].[ext]?[hash]'
          })
      
      // 确保解析 .jsx 文件
      chain.resolve.extensions
        .add('.js')
        .add('.jsx')
        .add('.ts')
        .add('.tsx')
    }
  }
}

module.exports = function (merge) {
  if (process.env.NODE_ENV === 'development') {
    return merge({}, config, require('./dev'))
  }
  return merge({}, config, require('./prod'))
}
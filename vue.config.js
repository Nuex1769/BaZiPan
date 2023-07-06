const { defineConfig } = require('@vue/cli-service')
// 压缩
const CompressionPlugin = require('compression-webpack-plugin')
module.exports = defineConfig({
  transpileDependencies: true,
  publicPath: '/h5/',
  lintOnSave: false,
  //去掉map文件
  productionSourceMap: false,
  configureWebpack: {
    plugins: [
      // 下面两项配置才是 compression-webpack-plugin 压缩配置
      // 压缩成 .gz 文件
      new CompressionPlugin({
        filename: '[path][base].gz',
        algorithm: 'gzip',
        test: /\.js$|\.css$|\.html$/,
        threshold: 10240,
        minRatio: 0.8
      })
    ]
  }
})

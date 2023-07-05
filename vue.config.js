const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  publicPath: '/h5/',
  lintOnSave: false,
  //去掉map文件
  productionSourceMap: false
})

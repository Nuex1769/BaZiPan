// import Vue from 'vue'
import Store from '@/store'
import { setToken } from './auth'

// 事件上报
const eventUpload = (params) => {
  console.log('eventUpload', params)
  if (isIos()) {
    window.webkit.messageHandlers.eventUpload.postMessage(JSON.stringify(params))
  } else {
    window.Android_Method.eventUpload(JSON.stringify(params))
  }
}

// 判断运行平台
const isIos = () => !!navigator.userAgent.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/)

// 防抖
const debounce = (fn, delay = 300) => {
  var timer
  return function () {
    var th = this
    var args = arguments
    if (timer) {
      clearTimeout(timer)
    }
    timer = setTimeout(function () {
      timer = null
      fn.apply(th, args)
    }, delay)
  }
}

// 请求app获取token
const requestAppSendMsg = (params) => {
  console.log('requestAppSendMsg', params)
  if (isIos()) {
    window.webkit.messageHandlers.iOSgetUserInfo.postMessage(JSON.stringify(params))
  } else {
    return window.Android_Method.getTokenInfo(JSON.stringify(params))
  }
}

// 设置请求头信息
const setQuestHeader = (val) => {
  console.log('val type============', typeof val, val)
  let userInfo = ''
  if (typeof val === 'string') {
    userInfo = JSON.parse(val)
  } else {
    userInfo = val
  }
  // console.log('val version============', userInfo.version)
  Store.commit('SET_VERSION', userInfo.version || '')
  if (userInfo.userId) {
    Store.commit('SET_USERID', userInfo.userId)
  }
  // 存储appId(包含渠道号等) 和 中文包名
  Store.commit('SET_APP_INFO', userInfo)
  if (userInfo.token) {
    setToken(userInfo.token)
  } else {
    // Toast('客户端错误，请联系管理员')
  }
}

// 页面跳转
const goAppMain = (params) => {
  if (isIos()) {
    window.webkit.messageHandlers.goAppMain.postMessage(JSON.stringify(params))
  } else {
    window.Android_Method.goAppMain(JSON.stringify(params))
  }
}

// 调起APP分享菜单
const shareMenu = (param) => {
  console.log(JSON.stringify(param))
  if (isIos()) {
    window.webkit.messageHandlers.shareMenu.postMessage(JSON.stringify(param))
  } else {
    window.Android_Method.shareMenu(JSON.stringify(param))
  }
}

// 外部浏览器打开
const openUrl = (loadurl) => {
  if (isIos()) {
    window.webkit.messageHandlers.openWebUrl.postMessage(loadurl)
  } else {
    window.Android_Method.openWebUrl(loadurl)
  }
}

const openWebViewUrl = (loadurl) => {
  if (isIos()) {
    window.webkit.messageHandlers.openWebViewUrl.postMessage(loadurl)
  } else {
    window.Android_Method.openWebViewUrl(loadurl)
  }
}

// 返回上一级app页面
const backApp = () => {
  if (isIos()) {
    window.webkit.messageHandlers.backApp.postMessage('')
  } else {
    window.Android_Method.backApp()
  }
}

// 通知app支付状态
const orderStatus = (status) => {
  console.log('orderStatus', status)
  if (isIos()) {
    window.webkit.messageHandlers.orderStatus.postMessage(status)
  } else {
    window.Android_Method.orderStatus(JSON.stringify(status))
  }
}

const iframeOpenUrl = (loadurl) => {
  let ifr = document.createElement('iframe')
  ifr.src = loadurl //app地址
  ifr.style.display = 'none'
  console.log(ifr)
  document.body.appendChild(ifr)
  window.setTimeout(function () {
    document.body.removeChild(ifr)
  }, 3000)
}

// 对比APP版本是否大于传入版本号(用于低版本不支持某些功能做兼容) 传入功能支持版本号 支持则返回true
const versionVerify = (iosVersion, androidVersion) => {
  if (isIos()) {
    console.log('ios', iosVersion, Store.state.version)
    return renewalFn(iosVersion, Store.state.version)
  } else {
    console.log('android', androidVersion, Store.state.version)
    return renewalFn(androidVersion, Store.state.version)
  }
}

// 版本号对比
const renewalFn = (banbenid, versionNumber) => {
  // banbenid = '1.1.1'  // 旧版本号即传入版本
  // versionNumber = '1.1.5'// 新版本号即当前版本

  //  将版本号拆分成数组，进行比较
  let oldArr = banbenid.split('.') // 旧版本号数组
  let newArr = versionNumber.split('.') // 新版本号数组

  // let maxL= Math.max(oldArr.length,newArr.length)
  let maxL = newArr.length //新版本号数组长度
  if (oldArr.length < maxL) {
    // 为了能正常的进行比较 如果上一个版本长度小于当前版本设置的长度，则给上一个版本的数组追加一个值为0的字符串
    oldArr.push('0')
  }
  // 将数组一一进行比较
  let index = 0,
    diff = 0
  while (index < maxL) {
    diff = parseInt(newArr[index]) > parseInt(oldArr[index]) ? 1 : parseInt(newArr[index]) == parseInt(oldArr[index]) ? 0 : -1
    if (diff != 0) {
      break
    }
    index++
  }
  if (diff > 0) {
    // 旧 < 新
    return true
  } else if (diff == 0) {
    // 旧 = 新
    return true
  } else {
    // 旧 > 新
    return false
  }
}

/**
     * 数字转整数 如 100000 转为10万
     * @param {需要转化的数} num
     * @param {需要保留的小数位数} point
     */
const tranNumber = (num, point) => {
  if (!num) {
    return "0";
  }
  let numStr = num && num.toString();
  // 十万以内直接返回
  if (numStr.length < 4) {
    return numStr;
  }
  //大于3位数是千 (以1000分割 1k以下全部显示)
  else if (numStr.length >= 4) {
    let decimal = numStr.substring(
      numStr.length - 3,
      numStr.length - 3 + point
    );
    return parseFloat(parseInt(num / 1000) + "." + decimal) + "k";
  }
}

export { tranNumber, isIos, openUrl, eventUpload, openWebViewUrl, backApp, orderStatus, requestAppSendMsg, setQuestHeader, versionVerify, debounce, iframeOpenUrl, goAppMain, shareMenu }

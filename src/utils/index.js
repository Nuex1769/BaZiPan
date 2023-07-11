// 判断运行平台
const isIos = () => !!navigator.userAgent.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/)
// 返回上一级app页面
const backApp = () => {
  if (isIos()) {
    window.webkit.messageHandlers.backApp.postMessage('')
  } else {
    window.Android_Method.backApp()
  }
}

const getWXColor = (type) => {
  let color = '#1e1e1e'
  switch (type) {
    case '金':
      color = '#f19a40'
      break
    case '木':
      color = '#41a137'
      break
    case '水':
      color = '#3e6ff7'
      break
    case '火':
      color = '#f5624c'
      break
    case '土':
      color = '#87724c'
      break
  }
  return color
}

export { isIos, backApp, getWXColor }

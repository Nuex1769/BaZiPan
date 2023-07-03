// 判断运行平台
const isIos = () => !!navigator.userAgent.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/);    
// 返回上一级app页面
const backApp = () => {
    if (isIos()) {
        window.webkit.messageHandlers.backApp.postMessage('')
    } else {
        window.Android_Method.backApp()
    }
}

export {
    isIos,
    backApp
}
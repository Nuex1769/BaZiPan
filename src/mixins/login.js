import { userTryLogin } from '@/api/user.js'
import { requestAppSendMsg, setQuestHeader, isIos } from '@/utils/utils'
import { setToken } from '@/utils/auth'

export default {
  created() {
    console.log('mixins created.')
    //
    if (this.$prot.NODE_ENV == 'development') {
      // this.getUserinfoTest()
      // this.init()
    } else {
      // this.init()
    }
  },

  methods: {
    // 内嵌APP登录
    init() {
      // 判断是外部还是APP内部请求对应获取OSS授权接口
      if (!window.webkit && !window.Android_Method) {
        return console.log('非app内部环境')
      }
      window['getUserInfoFromApp'] = (val) => {
        setQuestHeader(val)
        this.initData()
      }
      if (!isIos()) {
        let info = requestAppSendMsg({
          hideNavigationBar: 1, // 是否自定义导航栏
          title: '',
          statusBarDarkFont: 0 // 状态栏颜色是否为黑色
        })
        setQuestHeader(info)
        this.initData()
      } else {
        window['getUserInfoFromApp'] = (val) => {
          setQuestHeader(val)
          this.initData()
        }
        requestAppSendMsg({
          hideNavigationBar: 1, // 是否自定义导航栏
          title: '',
          statusBarDarkFont: 0 // 状态栏颜色是否为黑色
        })
      }
    },
    getUserinfoTest() {
      let data = {
        username: 18888888888, //18818295579 //16666666666 /18888880000 /18888881001 18888888888 13316559551
        captcha: 654321
      }
      userTryLogin(data).then((res) => {
        if (res.status === 'OK') {
          setToken(res.data.token)
          setQuestHeader({ userId: res.data.id, token: res.data.token })
          this.initData()
        } else {
          // this.$toast(res.msg);
        }
      })
    },

    initData() {
      console.error('定义initData方法')
    }
  }
}

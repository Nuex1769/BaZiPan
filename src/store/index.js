import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex)

export default new Vuex.Store({
  state: {
    version: '1.0.0',
    issues: null,
    appId: '',
    appName: '',
    appInfo: {},
    pageInfo: {
      verify: true
    },
    // 时间戳标识
    trackId: null,
    userId: '',
    submitParam: null,
    profileCount: ''
  },
  mutations: {
    SET_VERSION(state, version) {
      state.version = version
    },
    SET_ISSUES(state, issues) {
      state.issues = issues
    },
    SET_USERID(state, userId) {
      state.userId = userId
    },
    SET_APP_INFO(state, appInfo) {
      state.appId = appInfo.appId
      state.appName = appInfo.appName
      state.appInfo = appInfo
    },
    setSubmitParam(state, val) {
      state.submitParam = val
    },
    setPageInfo(state, val) {
      state.pageInfo = val
    },
    // 时间戳标识
    setTrackId(state, val) {
      state.trackId = val
    },
    // 案例档案数量
    setProfileCount(state, val) {
      state.profileCount = val
    }
  }
})

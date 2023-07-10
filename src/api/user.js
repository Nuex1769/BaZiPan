// eslint-disable-next-line camelcase
import $_http from './network'

// 登录
export const userTryLogin = (data) => {
  return $_http.post('/user/tryLogin', data)
}

// 未命名档案数查询
export const countByDefaultName = (data) => {
  return $_http.get('/user-profile/countByDefaultName', data)
}


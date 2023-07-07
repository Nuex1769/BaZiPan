// eslint-disable-next-line camelcase
import $_http from './network'

// 登录
export const userTryLogin = (data) => {
  return $_http.post('/user/tryLogin', data)
}

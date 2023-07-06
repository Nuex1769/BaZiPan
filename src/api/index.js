import $http from './network'

// 获取基本命盘设置
export const userBaziBasic = (data) => {
    return $http.get('/user/baziBasic', data)
}

// 设置基本命盘
export const useEditBaziBasic = (data) => {
    return $http.post('/user/editBaziBasic', data)
}

// 获取专业细盘设置
export const userBaziPro = (data) => {
    return $http.get('/user/baziPro', data)
}

// 设置专业细盘
export const userEditBaziPro = (data) => {
    return $http.post('/user/editBaziPro', data)
}

// 获取偏好设置
export const userPreference = (data) => {
    return $http.get('/user/preference', data)
}

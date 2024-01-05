// eslint-disable-next-line camelcase
import $_http from './zl_network'

// 文章详情
export const blessArticleDetail = (data) => {
    return $_http.get('/bless/article/detail', data)
}

// 获取档案信息
export const userProfileGet = (data) => {
    return $_http.get('/user/user-profile/get', data)
}

// 获取动态评论列表
export const blessArticleCommentList = (data) => {
    return $_http.get('/bless/article-comment/list', data)
}

// 老师池列表
export const userUserPoolTeachers = (data) => {
    return $_http.get("/user/user/poolTeacherList", data);
};
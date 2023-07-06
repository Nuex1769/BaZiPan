import axios from "axios";
import store from '../store'
import { getToken } from '@/utils/auth'
// import { Toast } from "vant";
import qs from "qs";

// create an axios instance
const service = axios.create({
  baseURL: process.env.VUE_APP_BASE_API, // url = base url + request url
  withCredentials: true, // send cookies when cross-domain requests
  timeout: 100000, // request timeout
  headers: {
    Accept: "application/json",
    "Content-Type": "application/x-www-form-urlencoded",
    "App-Id": `zl_app/WAP/1.0.0/main`,
  },
});

service.interceptors.request.use(
  (config) => {
    let tokenItem = getToken()
    if (tokenItem) {
      config.headers['Authorization'] = tokenItem
      console.log('store.state', store.state.appInfo);
      if (store.state.appInfo['App-Id']) {
        config.headers['App-Id'] = store.state.appInfo['App-Id']
      }
    }
    // 序列化
    config.data = qs.stringify(config.data, {
      arrayFormat: "repeat",
    });
    return config;
  },
  (error) => {
    console.log("拦截器前：", error); // for debug
    return Promise.reject(error);
  }
);

service.interceptors.response.use(
  async (response) => {
    const res = response.data;
    if (res.status != "OK") {
      // setTimeout(() => {
      //   Toast.clear();
      //   if (res.msg) {
      //     Toast(res.msg);
      //   }
      // });
    }
    return res;
  },
  (error) => {
    console.log("拦截器后：", error);
    let err = error.response && error.response.data;
    // setTimeout(() => {
    //   Toast.clear();
    //   if (err.status != "HANDLE" && err.msg) {
    //     Toast(err.msg);
    //   }
    // });
    return Promise.reject(err || error);
  }
);

// export default service

export default {
  get: (path = "", data = {}) => {
    return new Promise((resolve, reject) => {
      service
        .get(path, {
          params: data,
        })
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  post: (path = "", data = {}) => {
    return new Promise((resolve, reject) => {
      service
        .post(path, data)
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
};

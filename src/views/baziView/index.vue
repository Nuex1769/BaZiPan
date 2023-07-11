<template>
  <div class="bazi-page">
    <div class="page-header">
      <customHeader :bgColor="'#111111'" title="八字排盘" :isWhite="true" />
      <tab :value="activeTab" @change="onChange" />
    </div>
    <template v-if="userInfo">
      <!-- // 基本信息 -->
      <div class="page-main" v-show="activeTab === 1">
        <JiBen :dataObj="userInfo"></JiBen>
      </div>
      <!-- // 基本命盘 -->
      <div class="page-main" v-show="activeTab > 1">
        <ZhuanYe ref="zhuanyeRef" :baziDatas="baziData" :configData="configData" :userInfo="userInfo" :isDefault="isDefault" :zhuanyeData="zhuanyeData"></ZhuanYe>
      </div>
      <!-- // 专业细盘 -->
      <!-- <div class="page-main" v-show="activeTab === 3">
        <ZhuanYe :baziDatas="baziData" :configData="configData" :userInfo="userInfo" :zhuanyeData="zhuanyeData" :isEdit="isEdit"></ZhuanYe>
      </div> -->
    </template>
  </div>
</template>
<script>
import { Bazi } from '@/api/bazi'
import customHeader from '@/components/customHeader.vue'
import tab from './components/common/tab.vue'
import ZhuanYe from './components/zhuanye'
import JiBen from './components/jiben.vue'

import login from '@/mixins/login'

import { userPreference } from '@/api'
import { countByDefaultName } from '@/api/user'
export default {
  mixins: [login],
  components: {
    customHeader,
    tab,
    JiBen,
    ZhuanYe
  },
  data() {
    return {
      // 偏好设置
      configData: {},
      // 激活Tab
      activeTab: 3,
      userInfo: null, // 基本信息
      baziData: {}, // 基本命盘
      taiMingShen: {}, // 胎命身
      zhuanyeData: {}, // 专业排盘
      isDefault: false // 是否展示基本盘
    }
  },
  created() {
    this.isDefault = this.$route.query.isDefault ? true : false
    if (this.isDefault) {
      this.activeTab = 2
    } else {
      this.activeTab = 3
      // 滚动到顶部
      this.$nextTick(() => {
        this.$refs.zhuanyeRef.scrollDOM('info')
      })
    }
  },
  methods: {
    // 1 基本信息 2 基本命盘 3 专业细盘
    onChange(val) {
      this.activeTab = val
      if (val === 3) {
        this.isDefault = false
        this.$refs.zhuanyeRef.handleProConfig()
        // 滚动到排盘标题栏
        this.$nextTick(() => {
          this.$refs.zhuanyeRef.scrollDOM('bzHeader')
        })
      } else if (val === 2) {
        this.isDefault = true
        this.$refs.zhuanyeRef.handleJibenConfig()
        // 滚动到顶部
        this.$nextTick(() => {
          this.$refs.zhuanyeRef.scrollDOM('info')
        })
      }
    },
    // 获取案例数量
    getCountByDefaultName() {
      countByDefaultName().then((res) => {
        if (res.status == 'OK') {
          this.$store.commit('setProfileCount', res.data)
        }
      })
    },
    // 获取配置
    getConfig() {
      return new Promise((resolve, reject) => {
        userPreference()
          .then((res) => {
            if (res.status == 'OK') {
              this.configData = res.data
              resolve()
            } else {
              reject()
            }
          })
          .catch(() => {
            reject()
          })
      })
    },
    async initData() {
      // 未命名档案数查询
      this.getCountByDefaultName()
      // 拆解用户信息
      let info = {}
      if (this.$route.query.info) {
        info = JSON.parse(this.$route.query.info)
      }
      console.log('info', info, this.$route.query.info)
      let date = ''
      if (this.$prot.NODE_ENV == 'development') {
        date = this.splitTime(info.birthDateStr || '1998-5-1 12:00')
      } else {
        date = this.splitTime(info.birthDateStr)
      }
      let bazi = new Bazi(info.name || '', info.sex, Solar.fromYmdHms(date.Y, date.M, date.D, date.h, date.m, 0), info.longitude || null)
      // bazi.outputLiuyue = true; // 一并计算所有流月
      try {
        await this.getConfig()
      } catch (error) {
        console.log('获取接口信息失败')
      }
      // 返回120年大运
      if (this.configData.show120Years) {
        bazi.dayun120 = true
      }
      window.bazi = bazi
      let baziData = bazi.resolve()
      let mingPan = baziData['基本命盘']
      this.userInfo = baziData['基本信息']
      // 出生地址
      this.userInfo['出生地址'] = info.addressStr
      this.zhuanyeData = { ...baziData['专业细盘'], ...mingPan }
      this.taiMingShen = bazi.taiMingShen()
      let dayun = this.zhuanyeData['大运'][1]
      this.baziData = { ...mingPan, ...this.taiMingShen, 大运: dayun, 流年: dayun['流年'][0] }
      // 获取司令属性
      this.zhuanyeData['司令属性'] = this.userInfo['人元司令'].charAt(0)
      // 基本盘出生日期
      this.zhuanyeData['出生日期'] = +new Date(date.Y, date.M, date.D, date.h, date.m)

      console.log('专业盘：', this.zhuanyeData)
      console.log(baziData)
      console.log(bazi.taiMingShen())
    },
    // 拆解日期
    splitTime(times) {
      if (!times) {
        return {}
      }
      let dateTime = times.split(' ')
      let date = dateTime[0].split('-')
      let time = dateTime[1].split(':')
      return {
        Y: date[0],
        M: date[1],
        D: date[2],
        h: time[0],
        m: time[1]
      }
    }
  }
}
</script>
<style lang="scss" scoped>
.bazi-page {
  height: 100vh;
  display: flex;
  flex-direction: column;

  .page-header {
    flex: 0 0 auto;
  }

  .page-main {
    flex: 1;
    overflow-y: scroll;
  }
}
</style>

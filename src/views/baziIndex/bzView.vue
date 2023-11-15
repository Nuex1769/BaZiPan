<template>
  <div class="bazi-page">
    <div class="page-header">
      <customHeader :bgColor="'linear-gradient(98deg, #05E593 0%, #ABEE55 100%)'" title="排盘结果" :isWhite="true" :colorWhite="true" :customBack="true" @back="back" />
      <!-- <tab :value="activeTab" @change="onChange" /> -->
    </div>
    <div class="download-box">
      <div class="download-text">感谢使用真灵排盘，扫码下载真灵APP 体验更多功能哦～</div>
      <div class="download-btn" @click="download">下载APP</div>
    </div>
    <template v-if="userInfo">
      <!-- // 基本信息 -->
      <div class="page-main" v-show="activeTab === 1">
        <JiBen :dataObj="userInfo"></JiBen>
      </div>
      <!-- // 2基本命盘/3专业细盘 -->
      <div class="page-main" v-show="activeTab > 1">
        <ZhuanYe ref="zhuanyeRef" :baziDatas="baziData" :configData="configData" :userInfo="userInfo" :isDefault="isDefault" :zhuanyeData="zhuanyeData"></ZhuanYe>
      </div>
    </template>
  </div>
</template>
<script>
import { Bazi } from './bazi'
import customHeader from '@/components/customHeader.vue'
import tab from './components/common/tab.vue'
import ZhuanYe from './components/zhuanye'
import JiBen from './components/jiben.vue'

export default {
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
    }
    this.initData()
  },
  methods: {
    // 1 基本信息 2 基本命盘 3 专业细盘
    onChange(val) {
      this.activeTab = val
      if (val === 3) {
        this.isDefault = false
        // this.$refs.zhuanyeRef.handleProConfig()
        // 滚动到排盘标题栏
        this.$nextTick(() => {
          this.$refs.zhuanyeRef.scrollDOM('bzHeader')
        })
      } else if (val === 2) {
        this.isDefault = true
        // this.$refs.zhuanyeRef.handleJibenConfig()
        // 滚动到顶部
        this.$nextTick(() => {
          this.$refs.zhuanyeRef.scrollDOM('info')
        })
      }
    },
    download() {
      window.location = 'https://zhenlingcn.com/h5/'
    },
    initData() {
      // 拆解用户信息
      let info = {}
      if (this.$route.query.info) {
        info = JSON.parse(this.$route.query.info)
      }
      console.log('info', info, this.$route.query.info)
      let date = ''
      if (this.$prot.NODE_ENV == 'development') {
        date = this.splitTime(info['公历'] || '1998-5-1 12:00')
      } else {
        date = this.splitTime(info['公历'])
      }
      let bazi = new Bazi(info.name || '', info.sex, Solar.fromYmdHms(date.Y, date.M, date.D, date.h, date.m, date.s), info.longitude || null)
      // bazi.outputLiuyue = true; // 一并计算所有流月
      try {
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
      this.userInfo['出生地址'] = info.city
      this.userInfo['日期类型'] = info.calendarType
      this.userInfo['出生日期'] = info.calendarType + ' ' + info.birthDateStr

      this.zhuanyeData = { ...baziData['专业细盘'], ...mingPan }
      this.taiMingShen = bazi.taiMingShen()
      let dayun = this.zhuanyeData['大运'][1]
      this.baziData = { ...mingPan, ...this.taiMingShen, 大运: dayun, 流年: dayun['流年'][0] }
      // 获取司令属性
      this.zhuanyeData['司令属性'] = this.userInfo['人元司令'].charAt(0)
      // 基本盘出生日期
      this.zhuanyeData['出生日期'] = +new Date(date.Y, date.M, date.D, date.h, date.m)

      // console.log('专业盘：', this.zhuanyeData)
      // console.log(baziData)
      // console.log(bazi.taiMingShen())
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
        m: time[1],
        s: time[2] || 0
      }
    },
    back() {
      this.$router.back(-1)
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

.download-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #fff;
  padding: 16px 12px;
  box-sizing: border-box;
  border-bottom: 8px solid #f4f7f9;

  .download-btn {
    margin-left: 50px;
    width: 68px;
    height: 28px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #ffffff;
    text-align: center;
    font-family: 'PingFang SC';
    font-size: 12px;
    font-style: normal;
    font-weight: 500;
    border-radius: 30px;
    background: linear-gradient(90deg, #05e593 0%, #abee55 100%);
  }

  .download-text {
    color: #1b2543;
    font-family: 'PingFang SC';
    font-size: 14px;
  }
}
</style>

<template>
  <div class="bazi-page" :class="{ 'edit-page': isEdit }">
    <div class="page-header">
      <customHeader :bgColor="!isEdit ? '#111111' : '#ffffff'" title="八字排盘" :isWhite="!isEdit" />
      <tab :value="activeTab" @change="onChange" v-if="!isEdit" />
    </div>
    <template v-if="userInfo">
      <!-- // 基本信息 -->
      <div class="page-main" v-show="activeTab === 1">
        <JiBen :dataObj="userInfo"></JiBen>
      </div>
      <!-- // 基本命盘 -->
      <div class="page-main" v-show="activeTab === 2">
        <ZhuanYe :baziDatas="baziData" :configData="configData" :userInfo="userInfo" :isDefault="true" :zhuanyeData="zhuanyeData" :isEdit="isEdit"></ZhuanYe>
      </div>
      <!-- // 专业细盘 -->
      <div class="page-main" v-show="activeTab === 3">
        <ZhuanYe :baziDatas="baziData" :configData="configData" :userInfo="userInfo" :zhuanyeData="zhuanyeData" :isEdit="isEdit"></ZhuanYe>
      </div>
    </template>
  </div>
</template>
<script>
import { Bazi, Solar } from '@/api/bazi'
import customHeader from '@/components/customHeader.vue'
import tab from '@/components/tab.vue'
import ZhuanYe from './components/zhuanye'
import JiBen from './components/jiben.vue'

import login from '@/mixins/login'

import { userPreference } from '@/api'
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
      configData: {},
      // 激活Tab
      activeTab: 3,
      userInfo: null, // 基本信息
      baziData: {}, // 基本命盘
      taiMingShen: {}, // 胎命身
      zhuanyeData: {}, // 专业排盘
      isEdit: false // 是否展示开关
    }
  },
  created() {
    this.isEdit = this.$route.query.isEdit ? true : false
    if (this.$route.query.isDefault) {
      this.activeTab = 2
    } else {
      this.activeTab = 3
    }
  },
  methods: {
    // 1 基本信息 2 基本命盘 3 专业细盘
    onChange(val) {
      console.log(val)
      this.activeTab = val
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
      let info = this.$route.query.info
      console.log('info', info)
      if (info) {
        info = JSON.parse(info)
      }
      let bazi = new Bazi('', 0, Solar.fromYmdHms(1994, 1, 6, 12, 53, 0), 106.292473)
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
      this.zhuanyeData = { ...baziData['专业细盘'], ...mingPan }
      this.taiMingShen = bazi.taiMingShen()
      let dayun = this.zhuanyeData['大运'][1]
      this.baziData = { ...mingPan, ...this.taiMingShen, 大运: dayun, 流年: dayun['流年'][0] }
      // 获取司令属性
      this.zhuanyeData['司令属性'] = this.userInfo['人元司令'].charAt(0)
      // 假设个出生日期
      this.zhuanyeData['出生日期'] = +new Date(1994, 11, 11, 10, 40)
      console.log('专业盘：', this.zhuanyeData)
      console.log(baziData)
      console.log(bazi.taiMingShen())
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

.edit-page {
  background: #f5f6fa;
}
</style>

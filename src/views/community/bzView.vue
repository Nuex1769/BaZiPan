<template>
  <div class="bazi-page">
    <!-- <div class="page-header">
      <customHeader :bgColor="'linear-gradient(98deg, #05E593 0%, #ABEE55 100%)'" title="排盘结果" :isWhite="true" :hidePT="true" :colorWhite="true" :customBack="true" @back="back" />
    </div> -->
    <template v-if="userInfo">
      <!-- // 2基本命盘/3专业细盘 -->
      <div class="page-main" v-show="activeTab > 1">
        <ZhuanYe
          ref="zhuanyeRef"
          :articleDetailData="articleDetailData"
          :commentList="commentList"
          :baziDatas="baziData"
          :profileId="userProfileData.id"
          :configData="configData"
          :userInfo="userInfo"
          :isDefault="isDefault"
          :zhuanyeData="zhuanyeData"
        ></ZhuanYe>
      </div>
    </template>
  </div>
</template>
<script>
import { Bazi } from './bazi'
import { userProfileGet, blessArticleCommentList, blessArticleDetail } from '@/api/zl_page'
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
      userProfileData: {}, // 档案详情
      articleDetailData: {}, // 文章详情
      commentList: [], // 评论列表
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
    let query = this.$route.query
    let id = this.$route.params.id || query.articleId
    let profileId = this.$route.params.profileId || query.profileId
    this.getUserProfile(profileId)
    this.getCommentList(id)
    this.getBlessArticleDetail(id)
  },
  methods: {
    // 获取档案详情
    getUserProfile(id) {
      userProfileGet({ profileIds: id }).then((res) => {
        if (res.status == 'OK') {
          this.userProfileData = res.data[0]
          this.initData()
        }
      })
    },
    // 获取文章详情
    getBlessArticleDetail(id) {
      blessArticleDetail({ id }).then((res) => {
        if (res.status == 'OK') {
          this.articleDetailData = res.data
        }
      })
    },
    // 评论
    getCommentList(id) {
      let params = {
        articleId: id,
        'page.size': 5
      }
      blessArticleCommentList(params).then((res) => {
        if (res.status == 'OK') {
          this.commentList = res.data.list
        }
      })
    },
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

    initData() {
      let info = this.userProfileData
      // 拆解用户信息
      let date = ''
      date = this.splitTime(info['birthday'])
      let bazi = new Bazi(info.nickname || '', info.gender, Solar.fromYmdHms(date.Y, date.M, date.D, date.h, date.m, date.s), info.birthplaceLocation.lon || null)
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
      this.userInfo['出生地址'] = info.birthplace
      this.userInfo['日期类型'] = info.birthdayType_
      this.userInfo['出生日期'] = info.birthdayType_ + ' ' + this.timeFormat(this.userInfo['阳历'])

      this.zhuanyeData = { ...baziData['专业细盘'], ...mingPan }
      this.taiMingShen = bazi.taiMingShen()
      let dayun = this.zhuanyeData['大运'][1]
      this.baziData = { ...mingPan, ...this.taiMingShen, 大运: dayun, 流年: dayun['流年'][0] }
      // 获取司令属性
      this.zhuanyeData['司令属性'] = this.userInfo['人元司令'].charAt(0)
      // 基本盘出生日期
      this.zhuanyeData['出生日期'] = +new Date(date.Y, date.M, date.D, date.h, date.m)

      // console.log('专业盘：', this.zhuanyeData)
      console.log(baziData)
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
    timeFormat(time) {
      return time.substring(0, 17).replace('日', '日 ')
    },
    back() {
      this.$router.back(-1)
    }
  }
}
</script>
<style lang="scss" scoped>
p {
  margin: 0;
}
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

<template>
  <div class="bazi-view" :class="{ 'bazi-view-bg': !isDefault }">
    <div class="promulgator-box">
      <img class="promulgator-avatar" :src="articleDetailData.avatar" alt="" srcset="" />
      <div class="promulgator-info">
        <p class="promulgator-name">{{ articleDetailData.nickname }}</p>
        <p class="p-time">{{ articleDetailData.addTime_ }}</p>
      </div>
    </div>
    <div class="new-info-box">
      <div class="info-name">
        {{ userInfo['姓名'] || '案例' }}
        <img :src="userInfo['性别'] == '男' ? bIcon : gIcon" alt="" />
      </div>
      <div class="info-item">出生日期：{{ userInfo['出生日期'] }}</div>
      <div class="info-item">出生地点：{{ userInfo['出生地址'] }}</div>
      <div class="info-item">真太阳时：{{ userInfo['真太阳时'] }}</div>
    </div>
    <!-- 八字排盘 -->
    <div class="bazi">
      <!-- 八字排盘列标题 -->
      <div class="bz-header" id="bzHeader">
        <template v-for="(item, index) in bzList">
          <div class="bz-column" :class="{ sz: item == '年柱' && !isDefault }" :key="index">{{ item }}</div>
        </template>
      </div>
      <!-- 八字排盘行数据 -->
      <div class="bz-row">
        <template v-for="item in bzField">
          <!-- 主神等普通行样式 item.show对整行隐藏 -->
          <row v-if="item.view == 'row'" :isDefault="isDefault" :baziData="baziData" :bzList="bzList" :bzField="item" :key="item.field" @click="openDialog" />
          <!-- 天干地支 不可隐藏 -->
          <tgdz
            v-if="item.view == 'tgdz'"
            :baziConfigData="getBaziConfig"
            :configData="configData"
            :isDefault="isDefault"
            :showIcon="isDefault"
            :baziData="baziData"
            :userInfo="userInfo"
            :bzList="bzList"
            :bzField="item"
            :key="item.field"
          />
          <!-- 藏干等多行样式 item.show对整行隐藏 -->
          <cg
            v-if="item.view == 'cg'"
            :baziConfigData="getBaziConfig"
            :configData="configData"
            :isDefault="isDefault"
            :baziData="baziData"
            :bzList="bzList"
            :bzField="item"
            :key="item.field"
            @click="openDialog"
          />
        </template>
      </div>
    </div>
    <!-- 大运 -->
    <div v-show="!isDefault">
      <Dayun ref="dayunRef" :configData="configData" :dataObj="zhuanyeData" @change="dyChange" @openDialog="openDialog" />
    </div>
    <div class="community-box">
      <!-- 社区动态内容 -->
      <div class="community-content" :class="{ minPadding: topicList.length }">
        <p class="c-title">{{ articleDetailData.title }}</p>
        <div class="c-content" v-html="articleDetailData.content"></div>
        <div class="topic-box">
          <div class="topic" v-for="t in topicList" :key="t.id">{{ t.title_ }}</div>
        </div>
      </div>
      <!-- 评论 -->
      <div class="community-eval">
        <p class="eval-count">评论（{{ commentList.length }}）</p>
        <div class="eval-item" v-for="item in commentList" :key="item.id">
          <img class="e-avatar" :src="item.avatar" alt="" srcset="" />
          <div class="e-content">
            <div class="e-user-info">
              <div class="e-info">
                <span class="e-name">{{ item.nickname }}</span>
                <div class="teacher-icon" v-if="item.forTeacher">老师</div>
                <img class="auth" v-if="item.forTeacher" src="@/assets/img/community/auth-icon.png" alt="" srcset="" />
              </div>
              <div class="like-box" @click="download">
                <img class="like" src="@/assets/img/community/like-icon.png" alt="" srcset="" />
                <span class="like-count">{{ tranNumber(item.likeNum) }}</span>
              </div>
            </div>
            <div class="eval-content">{{ item.content }}</div>
            <div class="e-tool">
              <span>{{ item.addTime_ }}</span>
              <div v-if="item.forTeacher" @click="download(1)">马上咨询</div>
            </div>
          </div>
        </div>
        <div class="no-data" v-if="!commentList.length">
          <img src="@/assets/img/community/no-data.png" alt="" srcset="" />
          <span>还没有任何的评论呢～</span>
        </div>
      </div>
      <!-- 评论 -->
      <div class="eval-tool-box">
        <div class="eval-input" @click="download">写下评论...</div>
        <div class="e-tool-box">
          <div class="e-tool-item" @click="download">
            <img src="@/assets/img/community/like-icon.png" alt="" srcset="" />
            {{ tranNumber(articleDetailData.likeNum) }}
          </div>
          <div class="e-tool-item" @click="download">
            <img src="@/assets/img/community/msg-icon.png" alt="" srcset="" />
            {{ tranNumber(articleDetailData.commentNum) }}
          </div>
          <div class="e-tool-item" @click="download">
            <img src="@/assets/img/community/collect-icon.png" alt="" srcset="" />
            {{ tranNumber(articleDetailData.collectNum) }}
          </div>
        </div>
      </div>
    </div>

    <zxDialog ref="zxDialog"></zxDialog>
    <!-- toast -->
    <div class="toast-box" v-if="showMsg">
      <div class="toast-text">
        {{ msg }}
      </div>
    </div>
  </div>
</template>

<script>
import CSwitch from './common/switch.vue'
import row from './bz/row.vue'
import tgdz from './bz/tgdz.vue'
import cg from './bz/cg.vue'
import Dayun from './dayun'
import zxDialog from './dayun/components/dialog.vue'
import { tranNumber } from '@/utils/utils'
import { mapState } from 'vuex'
export default {
  components: {
    CSwitch,
    tgdz,
    row,
    cg,
    Dayun,
    zxDialog
  },
  props: {
    configData: {
      type: Object,
      default: () => {
        return {}
      }
    },
    articleDetailData: {
      type: Object,
      default: () => {
        return {}
      }
    },
    profileId: {
      type: Number | String,
      default: ''
    },
    commentList: {
      type: Array,
      default: () => {
        return []
      }
    },
    // 是否展示基本盘
    isDefault: {
      type: Boolean,
      default: false
    },
    // 用户信息
    userInfo: {
      type: Object,
      default: () => {
        return {}
      }
    },
    // 基本盘数据
    baziDatas: {
      type: Object,
      default: () => {
        return {}
      }
    },
    // 专业盘数据
    zhuanyeData: {
      type: Object,
      default: () => {
        return {}
      }
    }
  },
  data() {
    return {
      baziBasic: {}, // 基本盘配置
      baziPro: {}, // 专业盘配置
      baziData: this.baziDatas, // 基本盘数据
      isXiaoYun: false, // 是否为小运
      isShowTMS: false, // 是否展示胎命身
      showMonth: false, // 是否展示流月
      defaultList: ['时间', '年柱', '月柱', '日柱', '时柱'],
      bzList1: ['时间', '流年', '大运', '年柱', '月柱', '日柱', '时柱'],
      bzList3: ['时间', '流月', '流年', '大运', '年柱', '月柱', '日柱', '时柱'],
      bzList2: ['时间', '胎元', '命宫', '身宫', '年柱', '月柱', '日柱', '时柱'],
      bzField: [
        // isColo为是否展区分行颜色 view为组件名称 show为是否展示 click为是否可点击
        { label: '主星', field: 'zhuXing', isColor: true, view: 'row', show: true, click: true },
        { label: '天干', field: 'tg', view: 'tgdz', show: true },
        { label: '地支', field: 'dz', view: 'tgdz', show: true },
        { label: '藏干', field: 'cangGan', isColor: true, view: 'cg', show: true },
        // { label: '副星', field: 'fuXing', view: 'cg', show: true, click: true },
        { label: '星运', field: 'xingYun', isColor: true, view: 'row', show: true, click: true },
        { label: '自坐', field: 'ziZuo', view: 'row', show: true, click: true },
        { label: '空亡', field: 'kongWang', isColor: true, view: 'row', show: true },
        { label: '纳音', field: 'naYin', view: 'cg', show: true, click: true },
        { label: '神煞', field: 'shenSha', isColor: true, view: 'cg', show: true, click: true }
      ],
      showMsg: false,
      ms: '',
      city: '',
      timer: null,
      bIcon: require('@/assets/img/common/b-icon.png'),
      gIcon: require('@/assets/img/common/g-icon.png'),
      inviteCode: ''
    }
  },
  computed: {
    topicList() {
      return this.articleDetailData.topicList || []
    },
    // 切换展示对应列
    bzList() {
      if (this.isDefault) {
        return this.defaultList
      }
      // 判断是否展示胎命身、流月
      let baziArr = this.isShowTMS ? this.bzList2 : this.showMonth ? this.bzList3 : this.bzList1
      // 判断是否小运
      if (this.isXiaoYun) {
        let index = baziArr.indexOf('大运')
        baziArr[index] = '小运'
      }
      return baziArr
    },
    getBaziConfig() {
      if (this.isDefault) {
        return this.baziBasic
      } else {
        return this.baziPro
      }
    },
    ...mapState({
      profileCount: (state) => state.profileCount
    })
  },
  created() {
    this.inviteCode = this.$route.query.inviteCode || ''
  },
  methods: {
    download(consult) {
      if (consult) {
        window.location = `${this.$prot.VUE_APP_ZL_DOWNLOAD}?articleId=${this.articleDetailData.id}&profileId=${this.profileId}&type=bazi${this.inviteCode ? '&inviteCode=' + this.inviteCode : ''}`
      } else {
        window.location = `${this.$prot.VUE_APP_ZL_DOWNLOAD}${this.inviteCode ? '?inviteCode=' + this.inviteCode : ''}`
      }
    },
    tranNumber(num) {
      return tranNumber(num, 1)
    },
    scrollDOM(id) {
      window.location.href = '#' + id
    },
    // 大运流年点击事件
    dyChange(e) {
      console.log(e)
      this.isShowTMS = false
      if (e['流月']) {
        this.showMonth = true
      } else {
        this.showMonth = false
      }
      // 替换大运流年数据
      this.baziData = { ...this.baziData, ...e }
      //   判断小运
      if (e['大运'] && e['大运']['leftText'] == '小运') {
        this.baziData['小运'] = e['流年']['小运']
        this.isXiaoYun = true
      } else {
        this.isXiaoYun = false
      }
    },
    // 开启/关闭胎命身
    TMSSwitchChange(e) {
      this.isShowTMS = e
      console.log(e, this.isShowTMS)
    },
    // 主星等解释弹窗
    /*
     * val 点击的字
     * type 行标题
     */
    openDialog(val, type) {
      console.log(val, type)
      this.$refs.zxDialog.openModal(val, type)
    },
    timeFormat(time) {
      return time.substring(0, 17).replace('日', '日 ')
    },
    // 自定义toast 调用自定义showToast
    showToast(text) {
      if (this.timer) {
        clearTimeout(this.timer)
      }
      console.log('text', text)
      this.msg = text
      this.showMsg = true
      this.timer = setTimeout(() => {
        this.showMsg = false
        clearTimeout(this.timer)
      }, 1500)
    }
  }
}
</script>

<style lang="scss" scoped>
p {
  margin: 0;
}

.promulgator-box {
  display: flex;
  height: 44px;
  align-items: center;
  background: #fff;
  padding: 0 12px;
  box-sizing: border-box;

  .promulgator-avatar {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    margin-right: 8px;
  }

  .promulgator-name {
    color: #000000cc;
    font-size: 14px;
    font-weight: 500;
  }

  .p-time {
    color: #00000066;
    font-size: 10px;
  }
}

.new-info-box {
  margin-top: 8px;
  width: 100%;
  background: #fff;
  padding: 20px 12px 16px;
  box-sizing: border-box;
  margin-bottom: 15px;

  .info-name {
    color: #1b2543;
    font-size: 16px;
    font-weight: 600;
  }

  img {
    width: 14px;
    height: 14px;
    margin-left: 8px;
  }

  .info-item {
    margin-top: 4px;
    display: flex;
    align-items: center;
    color: #1b2543;
    font-size: 14px;
  }

  .info-item:first-child {
    margin-top: 8px;
  }
}

.bazi-view {
  min-height: 100%;
  padding-bottom: 82px;
}

.bazi-view-bg {
  background-color: #f5f7f9;
}

.reset-btn {
  margin-top: 15px;
  margin-bottom: 15px;
  margin-left: 15px;
  width: calc(100% - 30px);
  height: 60px;
  border-radius: 10px;
  background: #ffffffff;
  display: flex;
  justify-content: center;
  align-items: center;

  img {
    width: 24px;
    height: 24px;
    margin-right: 5px;
  }
}
.user-info {
  display: flex;
  height: 100px;
  background: rgba($color: #111111, $alpha: 0.9);
  padding: 0 20px 0 15px;
  box-sizing: border-box;

  .shenxiao {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    margin-right: 14px;

    img {
      width: 46px;
      height: 46px;
      border-radius: 50%;
      background: #fff;
    }

    span {
      margin-top: 5px;
      color: #d8d8d8;
      font-size: 12px;
      font-weight: 400;
    }
  }

  .info {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    overflow: hidden;

    info {
      width: 100%;
      color: #d8d8d8;
      font-size: 16px;
      font-weight: 500;
      letter-spacing: 3px;
      white-space: nowrap;
      text-overflow: ellipsis;
      overflow: hidden;
    }
    .qkz {
      color: #d8d8d8;
      font-size: 12px;
      font-weight: 400;
    }

    .birthday1,
    .birthday2 {
      color: #d8d8d8ff;
      font-size: 12px;
      font-weight: 400;
    }

    .birthday1 {
      margin-top: 8px;
    }
    .birthday2 {
      margin-top: 4px;
    }
  }

  .switch {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-end;
    color: #d8d8d8ff;
    font-size: 14px;
    font-weight: 500;

    span {
      margin-bottom: 10px;
    }
  }
}

.bz-header {
  display: flex;
  height: 36px;
  align-items: center;
  background: #fff;

  .bz-column {
    position: relative;
    flex: 1;
    height: 100%;
    color: #1b2543;
    font-size: 12px;
    font-weight: 400;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .bz-column:first-child {
    color: #abb2c8;
  }

  .bazi-switch:last-child {
    flex: 0 0 53px;
    // margin-right: 15px;
    padding-right: 15px;
    box-sizing: border-box;
  }

  .sz::after {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    width: 1px;
    height: 100%;
    background: rgba($color: #000000, $alpha: 0.1);
  }
}

.toast-box {
  position: fixed;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  z-index: 999;

  .toast-text {
    position: absolute;
    top: 45%;
    left: 50%;
    transform: translateX(-50%);
    max-width: 200px;
    min-height: 35px;
    background-color: rgba(76, 76, 76, 0.9);
    border-radius: 10px;
    color: #fff;
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    padding: 10px 25px;
    box-sizing: border-box;
    font-size: 12px;
  }
}

.download-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #fff;
  padding: 16px 12px;
  box-sizing: border-box;

  .download-btn {
    margin-left: 50px;
    // width: 68px;
    height: 28px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #ffffff;
    text-align: center;
    font-family: 'PingFang SC';
    white-space: nowrap;
    font-size: 12px;
    font-style: normal;
    font-weight: 500;
    border-radius: 30px;
    padding: 5px 10px;
    background: linear-gradient(90deg, #05e593 0%, #abee55 100%);
  }

  .download-text {
    color: #1b2543;
    font-family: 'PingFang SC';
    font-size: 14px;
  }
}

.community-box {
  background: #ffffff;
}

.community-content {
  padding: 16px;
  box-sizing: border-box;

  .c-title {
    color: #1b2543;
    font-size: 18px;
    font-weight: 500;
    margin-bottom: 12px;
  }

  .c-content {
    color: #1b2543;
    font-size: 16px;
    font-weight: 400;
    white-space: pre-wrap;
  }

  .topic-box {
    margin-top: 8px;
    display: flex;
    align-items: center;
    flex-wrap: wrap;

    .topic {
      white-space: nowrap;
      color: #1b2543;
      font-size: 14px;
      padding: 6px 16px;
      border-radius: 32px;
      background: #f4f7f9;
      margin-right: 10px;
      margin-bottom: 10px;
    }

    .topic:last-child {
      margin-right: 0;
    }
  }
}

.minPadding {
  padding: 16px 16px 6px;
}

.community-eval {
  padding: 16px 16px 42px;
  box-sizing: border-box;

  .eval-count {
    color: #1b2543;
    font-size: 16px;
    font-weight: 600;
  }

  .eval-item {
    padding: 12px 0 15px;
    display: flex;
    border-bottom: 1px solid #f8f8f8;

    .e-avatar {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      margin-right: 8px;
    }

    .e-content {
      flex: 1;
    }

    .e-user-info {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .e-info {
      display: flex;
      align-items: center;
    }

    .e-name {
      color: #7c8191;
      font-size: 14px;
    }

    .teacher-icon {
      margin-left: 4px;
      color: #ffffff;
      font-size: 9px;
      font-weight: 500;
      background: #ff9900;
      border-radius: 14px;
      padding: 2px 4px;
    }

    .auth {
      margin-left: 4px;
      width: 55px;
      height: 16px;
    }

    .like-box {
      display: flex;
      align-items: center;
    }

    .like {
      width: 18px;
      height: 18px;
    }

    .like-count {
      margin-left: 4px;
      color: #000000cc;
      font-size: 12px;
      font-weight: 500;
    }
  }

  .eval-item:last-child {
    border: none;
    padding-bottom: 0;
  }
}

.e-tool {
  margin-top: 4px;
  display: flex;
  align-items: center;
  justify-content: space-between;

  span {
    color: #0000004d;
    font-size: 12px;
  }

  div {
    padding: 8px 12px;
    border-radius: 32px;
    background: linear-gradient(90deg, #ff6d9e 0%, #ff5469 100%);
    color: #ffffff;
    font-size: 12px;
    font-weight: 600;
  }
}

.eval-tool-box {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 84px;
  padding: 8px 16px 42px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #ffffff;

  .eval-input {
    color: #abb2c8;
    font-size: 12px;
    flex: 0 0 128px;
    height: 34px;
    border-radius: 34px;
    background: #f3f4f8;
    display: flex;
    align-items: center;
    padding-left: 16px;
    box-sizing: border-box;
  }

  .e-tool-box {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
  }

  .e-tool-item {
    display: flex;
    align-items: center;
    margin-left: 20px;
    color: #1b2543;
    font-size: 14px;
    font-weight: 500;

    img {
      width: 24px;
      height: 24px;
      margin-right: 4px;
    }
  }

  .e-tool-item:first-child {
    margin-left: 0;
  }
}

.no-data {
  padding: 30px 0;
  width: 100%;
  height: 240px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  img {
    width: 180px;
    height: 180px;
  }

  span {
    margin-top: 5px;
    font-size: 14px;
    color: #00000033;
  }
}
</style>

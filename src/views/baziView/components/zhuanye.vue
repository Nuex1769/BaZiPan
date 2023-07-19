<template>
  <div class="bazi-view" :class="{ 'bazi-view-bg': !isDefault }">
    <!-- 重置按钮 -->
    <div class="reset-btn" v-if="isEdit" @click="reset">
      <img src="@/assets/img/common/reset-icon.png" alt="" srcset="" />
      {{ isDefault ? '重置基本盘面设置' : '重置专业细盘设置' }}
    </div>
    <!-- 用户信息 -->
    <div class="user-info" id="info" v-else>
      <div class="shenxiao">
        <img :src="require(`@/assets/img/12/${userInfo['生肖']}.png`)" alt="" />
        <span>{{ userInfo['生肖'] }}</span>
      </div>
      <div class="info">
        <p class="user-name">
          {{ userInfo['姓名'] || '案例' + profileCount }}
        </p>
        <p class="birthday1">
          农历：{{ userInfo['农历'] }}
          <span class="qkz">({{ userInfo['性别'] == '男' ? '乾造' : '坤造' }})</span>
        </p>
        <p class="birthday2">阳历：{{ userInfo['真太阳时'] }}</p>
      </div>
      <div class="switch" v-show="!isDefault">
        <span>胎命身</span>
        <CSwitch v-model="isShowTMS" @change="TMSSwitchChange" sizeType="default" />
      </div>
    </div>
    <!-- 八字排盘 -->
    <div class="bazi">
      <!-- 八字排盘列标题 -->
      <div class="bz-header" id="bzHeader">
        <template v-for="(item, index) in bzList">
          <div class="bz-column" :class="{ sz: item == '年柱' && !isDefault, 'bazi-switch': isEdit }" :key="index">{{ item }}</div>
        </template>
        <!-- 编辑模式增加开关占位符 -->
        <div class="bz-column bazi-switch" v-if="isEdit"></div>
      </div>
      <!-- 八字排盘行数据 -->
      <div class="bz-row">
        <template v-for="item in bzField">
          <!-- 主神等普通行样式 item.show对整行隐藏 -->
          <row
            v-if="item.view == 'row' && (isEdit || item.show)"
            :isDefault="isDefault"
            :isEdit="isEdit"
            :baziData="baziData"
            :bzList="bzList"
            :bzField="item"
            :key="item.field"
            @switchChange="switchChange"
            @click="openDialog"
          />
          <!-- 天干地支 不可隐藏 -->
          <tgdz
            v-if="item.view == 'tgdz'"
            :baziConfigData="getBaziConfig"
            :configData="configData"
            :isDefault="isDefault"
            :showIcon="isDefault"
            :isEdit="isEdit"
            :baziData="baziData"
            :userInfo="userInfo"
            :bzList="bzList"
            :bzField="item"
            :key="item.field"
          />
          <!-- 藏干等多行样式 item.show对整行隐藏 -->
          <cg
            v-if="item.view == 'cg' && (isEdit || item.show)"
            :baziConfigData="getBaziConfig"
            :configData="configData"
            :isDefault="isDefault"
            :isEdit="isEdit"
            :baziData="baziData"
            :bzList="bzList"
            :bzField="item"
            :key="item.field"
            @switchChange="switchChange"
            @click="openDialog"
          />
        </template>
      </div>
    </div>
    <!-- 大运 -->
    <div v-show="!isDefault">
      <Dayun ref="dayunRef" :isEdit="isEdit" :configData="configData" :dataObj="zhuanyeData" @change="dyChange" @openDialog="openDialog" @switchChange="switchChange" />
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
import { mapState } from 'vuex'
import { userBaziBasic, useEditBaziBasic, userBaziPro, userEditBaziPro } from '@/api'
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
    // 是否展示基本盘
    isDefault: {
      type: Boolean,
      default: false
    },
    // 是否展示开关
    isEdit: {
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
        { label: '主星', field: 'zhuXing', isColor: true, view: 'row', show: false, click: true },
        { label: '天干', field: 'tg', view: 'tgdz', show: false },
        { label: '地支', field: 'dz', view: 'tgdz', show: false },
        { label: '藏干', field: 'cangGan', isColor: true, view: 'cg', show: false },
        { label: '副星', field: 'fuXing', view: 'cg', show: false, click: true },
        { label: '星运', field: 'xingYun', isColor: true, view: 'row', show: false, click: true },
        { label: '自坐', field: 'ziZuo', view: 'row', show: false, click: true },
        { label: '空亡', field: 'kongWang', isColor: true, view: 'row', show: false },
        { label: '纳音', field: 'naYin', view: 'cg', show: false, click: true },
        { label: '神煞', field: 'shenSha', isColor: true, view: 'cg', show: false, click: true }
      ],
      showMsg: false,
      ms: '',
      timer: null
    }
  },
  computed: {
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
      } else {
        let index = baziArr.indexOf('小运')
        if (index >= 0) {
          baziArr[index] = '大运'
        }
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
    this.getConfig()
  },
  mounted() {
    if (!this.isDefault && !this.isEdit) {
      setTimeout(() => {
        this.scrollDOM('bzHeader')
      }, 100)
    }
  },
  methods: {
    scrollDOM(id) {
      window.location.href = '#' + id
    },
    // 处理基本命盘配置
    handleJibenConfig() {
      console.log('handleJibenConfig')
      this.bzField.forEach((item) => {
        // item.field != 'shenSha' &&
        if (!this.baziBasic[item.field]) {
          item.show = false
        } else {
          item.show = true
        }
      })
    },
    // 处理专业细盘配置
    handleProConfig() {
      console.log('handleProConfig')
      this.bzField.forEach((item) => {
        if (!this.baziPro[item.field]) {
          item.show = false
        } else {
          item.show = true
        }
      })
      console.log('this.baziPro', this.bzField)
      this.$refs.dayunRef.handleConfig(this.baziPro)
    },
    // 获取配置
    getConfig() {
      // 获取基本盘配置
      userBaziBasic().then((res) => {
        if (res.status == 'OK') {
          this.baziBasic = res.data
          // 遍历配置设置隐藏
          if (!this.isDefault) {
            return
          }
          this.handleJibenConfig()
        }
      })
      // 获取专业盘配置
      userBaziPro().then((res) => {
        if (res.status == 'OK') {
          this.baziPro = res.data
          // 遍历配置设置隐藏
          if (this.isDefault) {
            return
          }
          this.handleProConfig()
        }
      })
    },
    // 设置开关接口
    setConfig(label, open) {
      let param = {
        label,
        open: open ? 1 : 0
      }
      if (this.isDefault) {
        useEditBaziBasic(param)
      } else {
        userEditBaziPro(param)
      }
    },
    // 重置开关设置接口
    reset() {
      console.log('重置')
      this.bzField.forEach((item) => {
        item.show = true
      })

      if (this.isDefault) {
        useEditBaziBasic({ reset: 1 }).then((res) => {
          if (res.status == 'OK') {
            this.showToast('设置成功')
          }
        })
      } else {
        this.$refs.dayunRef.reset()
        userEditBaziPro({ reset: 1 }).then((res) => {
          if (res.status == 'OK') {
            this.showToast('设置成功')
          }
        })
      }
    },
    // 大运流年点击事件
    dyChange(e) {
      this.isShowTMS = false
      if (e['流月'] && this.configData['liuYue']) {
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
    // 排盘开关
    switchChange(val) {
      console.log('val', val)
      this.setConfig(val.bzField.field, val.status)
      let array = this.bzField
      for (let index = 0; index < array.length; index++) {
        let item = array[index]
        if (item.label == val.label) {
          item.show = val.status
          this.$set(this.bzField, index, item)
        }
      }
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

    .user-name {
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
  background: #d8bf8f;

  .bz-column {
    position: relative;
    flex: 1;
    height: 100%;
    color: #1e1e1e;
    font-size: 12px;
    font-weight: 600;
    display: flex;
    align-items: center;
    justify-content: center;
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
</style>

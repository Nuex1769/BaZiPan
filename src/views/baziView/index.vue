<template>
  <div class="bazi-page">
    <div class="page-header">
      <customHeader bgColor="#111111" title="八字排盘" :isWhite="true" />
      <tab @change="onChange" />
    </div>
    <!-- // 八字 -->
    <div class="page-main" v-show="activeTab === 2">
      <div class="user-info">
        <div class="shenxiao">
          <img :src="require(`@/assets/img/12/${userInfo['生肖']}.png`)" alt="" />
          <span>{{ userInfo['生肖'] }}</span>
        </div>
        <div class="info">
          <p class="user-name">
            {{ userInfo['姓名'] }}
            <span>（{{ userInfo['性别'] == '男' ? '乾造' : '坤造' }}）</span>
          </p>
          <p class="birthday1">农历：{{ userInfo['农历'] }}</p>
          <p class="birthday2">阳历：{{ userInfo['农历'] }}</p>
        </div>
        <div class="switch">
          <span>胎命身</span>
          <CSwitch v-model="isShowTMS" @change="onSwitchChange" sizeType="default" />
        </div>
      </div>
      <div class="bazi">
        <div class="bz-header">
          <template v-for="(item, index) in bzList">
            <div class="bz-column" :class="{ sz: item == '年柱', 'bazi-switch': isEdit }" :key="index">{{ item }}</div>
          </template>
        </div>
        <div class="bz-row">
          <template v-for="item in bzField">
            <row v-if="item.view == 'row'" :isEdit="isEdit" :baziData="baziData" :bzList="bzList" :bzField="item" :key="item.field" />
            <tgdz v-if="item.view == 'tgdz'" :isEdit="isEdit" :baziData="baziData" :userInfo="userInfo" :bzList="bzList" :bzField="item" :key="item.field" />
            <cg v-if="item.view == 'cg'" :isEdit="isEdit" :baziData="baziData" :bzList="bzList" :bzField="item" :key="item.field" />
          </template>
        </div>
      </div>
      <!-- 大运 -->
      <Dayun :isEdit="isEdit" :dataObj="zhuanyeData" v-if="zhuanyeData['大运']" @change="dyChange" />
    </div>
    <!-- // 基本信息 -->
    <div class="page-main" v-show="activeTab === 1">
      <JiBen :dataObj="userInfo"></JiBen>
    </div>
  </div>
</template>
<script>
import { Bazi, Solar } from '@/api/bazi'
import customHeader from '@/components/customHeader.vue'
import CSwitch from '@/components/switch.vue'
import tab from '@/components/tab.vue'
import row from '@/components/bz/row.vue'
import tgdz from '@/components/bz/tgdz.vue'
import cg from '@/components/bz/cg.vue'
import Dayun from './components/dayun'
import JiBen from './components/jiben.vue'
export default {
  components: {
    customHeader,
    CSwitch,
    tgdz,
    tab,
    row,
    cg,
    Dayun,
    JiBen
  },
  data() {
    return {
      // 激活Tab
      activeTab: 2,
      userInfo: {}, // 基本信息
      baziData: {}, // 基本命盘
      taiMingShen: {}, // 胎命身
      zhuanyeData: {}, // 专业排盘
      isXiaoYun: false, // 是否为小运
      isEdit: false, // 是否展示开关
      isShowTMS: true, // 是否展示胎命身
      showMonth: false, // 是否展示流月
      bzList1: ['时间', '流年', '大运', '年柱', '月柱', '日柱', '时柱'],
      bzList3: ['时间', '流月', '流年', '大运', '年柱', '月柱', '日柱', '时柱'],
      bzList2: ['时间', '胎元', '命宫', '身宫', '年柱', '月柱', '日柱', '时柱'],
      bzField: [
        // isColo展区分行颜色 view为组件名称
        { label: '主星', field: 'zx', isColor: true, view: 'row' },
        { label: '天干', field: 'tg', view: 'tgdz' },
        { label: '地支', field: 'dz', view: 'tgdz' },
        { label: '藏干', field: 'cg', isColor: true, view: 'cg' },
        { label: '副星', field: 'fx', view: 'cg' },
        { label: '星运', field: 'xy', isColor: true, view: 'row' },
        { label: '自坐', field: 'zz', view: 'row' },
        { label: '空亡', field: 'kw', isColor: true, view: 'row' },
        { label: '纳音', field: 'ny', view: 'cg' }
      ]
    }
  },
  computed: {
    bzList() {
      let arr = [...this.bzList1]
      // 编辑模式增加开关占位符
      if (this.isEdit) {
        arr.push('')
      }
      // 判断是否展示胎命身、流月
      let baziArr = this.isShowTMS ? this.bzList2 : this.showMonth ? this.bzList3 : arr
      // 判断是否小运
      if (this.isXiaoYun) {
        let index = baziArr.indexOf('大运')
        baziArr[index] = '小运'
      }
      return baziArr
    }
  },
  created() {
    let bazi = new Bazi('张三', 0, Solar.fromYmdHms(1994, 1, 6, 12, 53, 0), 106.292473)
    // bazi.outputLiuyue = true; // 一并计算所有流月
    window.bazi = bazi
    let baziData = bazi.resolve()
    let mingPan = baziData['基本命盘']
    this.userInfo = baziData['基本信息']
    this.zhuanyeData = { ...baziData['专业细盘'], ...baziData }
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
  },
  methods: {
    // 1 基本信息 2 基本命盘 3 专业细盘
    onChange(val) {
      console.log(val)
      this.activeTab = val
    },
    // 大运流年事件
    dyChange(e) {
      if (e['流月']) {
        this.showMonth = true
      } else {
        this.showMonth = false
      }
      if (e['大运'] && e['大运']['leftText'] == '小运') {
        this.isXiaoYun = true
      } else {
        this.isXiaoYun = false
      }
      // 替换大运流年数据
      this.baziData = { ...this.baziData, ...e }
    },
    // 开启/关闭胎命身
    onSwitchChange(e) {
      console.log(e, this.isShowTMS)
      if (!e) {
        this.isEdit = true
      }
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

    .user-name {
      color: #d8d8d8;
      font-size: 16px;
      font-weight: 500;
      letter-spacing: 3px;
    }
    .user-name span {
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
    font-weight: 500;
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
</style>

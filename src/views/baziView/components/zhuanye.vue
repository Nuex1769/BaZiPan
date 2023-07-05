<template>
  <div>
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
      <div class="switch" v-show="!isDefault">
        <span>胎命身</span>
        <CSwitch v-model="isShowTMS" @change="onSwitchChange" sizeType="default" />
      </div>
    </div>
    <div class="bazi">
      <div class="bz-header">
        <template v-for="(item, index) in bzList">
          <div class="bz-column" :class="{ sz: item == '年柱' && !isDefault, 'bazi-switch': isEdit }" :key="index">{{ item }}</div>
        </template>
      </div>
      <div class="bz-row">
        <template v-for="item in bzField">
          <row v-if="item.view == 'row' && item.show" :isDefault="isDefault" :isEdit="isEdit" :baziData="baziData" :bzList="bzList" :bzField="item" :key="item.field" @openDialog="openDialog" />
          <tgdz
            v-if="item.view == 'tgdz' && item.show"
            :isDefault="isDefault"
            :showIcon="isDefault"
            :isEdit="isEdit"
            :baziData="baziData"
            :userInfo="userInfo"
            :bzList="bzList"
            :bzField="item"
            :key="item.field"
          />
          <cg v-if="item.view == 'cg' && item.show" :isDefault="isDefault" :isEdit="isEdit" :baziData="baziData" :bzList="bzList" :bzField="item" :key="item.field" />
        </template>
      </div>
    </div>
    <!-- 大运 -->
    <Dayun :isEdit="isEdit" :dataObj="zhuanyeData" v-if="zhuanyeData['大运'] && !isDefault" @change="dyChange" @openDialog="openDialog" />
    <zxDialog ref="zxDialog"></zxDialog>
  </div>
</template>

<script>
import CSwitch from '@/components/switch.vue'
import row from '@/components/bz/row.vue'
import tgdz from '@/components/bz/tgdz.vue'
import cg from '@/components/bz/cg.vue'
import Dayun from './dayun'
import zxDialog from './dayun/components/dialog.vue'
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
      baziData: this.baziDatas,
      isXiaoYun: false, // 是否为小运
      isShowTMS: false, // 是否展示胎命身
      showMonth: false, // 是否展示流月
      defaultList: ['时间', '年柱', '月柱', '日柱', '时柱'],
      bzList1: ['时间', '流年', '大运', '年柱', '月柱', '日柱', '时柱'],
      bzList3: ['时间', '流月', '流年', '大运', '年柱', '月柱', '日柱', '时柱'],
      bzList2: ['时间', '胎元', '命宫', '身宫', '年柱', '月柱', '日柱', '时柱'],
      bzField: [
        // isColo展区分行颜色 view为组件名称
        { label: '主星', field: 'zx', isColor: true, view: 'row', show: true },
        { label: '天干', field: 'tg', view: 'tgdz', show: true },
        { label: '地支', field: 'dz', view: 'tgdz', show: true },
        { label: '藏干', field: 'cg', isColor: true, view: 'cg', show: true },
        { label: '副星', field: 'fx', view: 'cg', show: true },
        { label: '星运', field: 'xy', isColor: true, view: 'row', show: true },
        { label: '自坐', field: 'zz', view: 'row', show: true },
        { label: '空亡', field: 'kw', isColor: true, view: 'row', show: true },
        { label: '纳音', field: 'ny', view: 'cg', show: true },
        { label: '神煞', field: 'ss', isColor: true, view: 'cg', show: true }
      ]
    }
  },
  computed: {
    bzList() {
      if (this.isDefault) {
        return this.defaultList
      }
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
    if (!this.isDefault) {
      this.bzField[this.bzField.length - 1].show = false
    }
  },
  methods: {
    // 大运流年事件
    dyChange(e) {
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
    onSwitchChange(e) {
      this.isShowTMS = e
      console.log(e, this.isShowTMS)
    },
    // 主星解释弹窗
    openDialog(val) {
      console.log(val)
      this.$refs.zxDialog.openModal()
    }
  }
}
</script>

<style lang="scss" scoped>
p {
  margin: 0;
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

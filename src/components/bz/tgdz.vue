<template>
  <div class="bazi-row" :class="{ 'singular-row': bzField.isColor, 'bazi-icon': showIcon }">
    <div class="bazi-item" v-if="bzList.length">
      {{ bzField.label }}
    </div>
    <template v-for="(item, index) in bzList">
      <!-- 判断年柱增加分隔线 -->
      <!-- 判断第一个展示行标题 -->
      <!-- item为列 label为字段 -->
      <div class="bazi-item tgdz-item" :class="{ sz: item == '年柱' && !isDefault }" :style="{ color: baziColor(baziData, item, bzField.label) }" :key="index" v-if="index > 0 && baziData[item]">
        {{ getTGDZ(baziData, item, bzField.label) }}
        <img v-if="showIcon" :src="baziIcon(baziData, item, bzField.label)" alt="" />
      </div>
    </template>
    <!-- 天干地支不需要开关，这里作为占位符 -->
    <div class="bazi-item bazi-switch" v-if="isEdit">
      <!-- <CSwitch @change="onChange" /> -->
    </div>
  </div>
</template>

<script>
import CSwitch from '@/components/switch.vue'
import { wx } from '@/api/bazi'
export default {
  components: {
    CSwitch
  },
  props: {
    // 配置数据
    configData: {
      type: Object,
      default: () => {
        return {}
      }
    },
    // 八字配置
    baziConfigData: {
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
    userInfo: {
      type: Object,
      default: () => {
        return {}
      }
    },
    baziData: {
      type: Object,
      default: () => {
        return {}
      }
    },
    isEdit: {
      type: Boolean,
      default: false
    },
    showIcon: {
      type: Boolean,
      default: false
    },
    bzField: {
      type: Object,
      default: () => {
        return {}
      }
    },
    bzList: {
      type: Array,
      default: () => {
        return []
      }
    },
    rowTitle: {
      type: String,
      default: '主星'
    },
    isRowColor: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      //   baziData: bazi['基本命盘'],
    }
  },
  created() {
    // console.log(this.userInfo)
  },
  methods: {
    //   获取乾坤造天干地支
    getTGDZ(data, item, label) {
      // 四柱取乾造或坤造 四柱以外 取天干地支
      if (item.indexOf('柱') === -1) {
        // console.log(item, label, data[item][label], '!!!!')
        return data[item][label][0]
      }
      let field = this.userInfo['性别'] == '男' ? '乾造' : '坤造'
      if (!data[item][field]) {
        return ''
      }
      if (label == '天干') {
        return data[item][field][0]
      }
      if (label == '地支') {
        return data[item][field][1]
      }
    },
    // 获取八字五行属性
    baziColor(data, item, label) {
      let zi = this.getTGDZ(data, item, label)
      let type = wx(zi)
      let color = '#1e1e1e'
      // 开关设置四柱颜色
      if (!this.configData.siZhuColor) {
        return color
      }
      switch (type) {
        case '金':
          color = '#DCAD50'
          break
        case '木':
          color = '#569C52'
          break
        case '水':
          color = '#7D9FF8'
          break
        case '火':
          color = '#D14F49'
          break
        case '土':
          color = '#907051'
          break
      }
      return color
    },
    // 获取五行属性图标
    baziIcon(data, item, label) {
      let zi = this.getTGDZ(data, item, label)
      let type = wx(zi)
      let icon = ''
      switch (type) {
        case '金':
          icon = require(`@/assets/img/wuxing/${!this.configData.siZhuColor ? 'l' : ''}j.png`)
          break
        case '木':
          icon = require(`@/assets/img/wuxing/${!this.configData.siZhuColor ? 'l' : ''}m.png`)
          break
        case '水':
          icon = require(`@/assets/img/wuxing/${!this.configData.siZhuColor ? 'l' : ''}s.png`)
          break
        case '火':
          icon = require(`@/assets/img/wuxing/${!this.configData.siZhuColor ? 'l' : ''}h.png`)
          break
        case '土':
          icon = require(`@/assets/img/wuxing/${!this.configData.siZhuColor ? 'l' : ''}t.png`)
          break
      }
      return icon
    }
    // onChange(e) {
    //   console.log(e)
    // }
  }
}
</script>

<style lang="scss" scoped>
.bazi-row {
  width: 100%;
  height: 40px;
  display: flex;
  align-items: center;
  background: #fff;

  .bazi-item {
    position: relative;
    flex: 1;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    color: #1e1e1e;
    font-size: 12px;
    font-weight: 500;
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

  .bazi-switch {
    flex: 0 0 53px;
    justify-content: center;
    align-items: flex-end;
    padding-right: 15px;
    box-sizing: border-box;
  }

  .tgdz-item {
    color: #1e1e1e;
    font-size: 20px;
    font-weight: bold;

    img {
      width: 12px;
      height: 12px;
    }
  }
}

.bazi-icon {
  height: 54px;
}

.singular-row {
  background: #f8f7f4;
}
</style>

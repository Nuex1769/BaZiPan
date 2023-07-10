<template>
  <!-- 专业细盘不展示神煞 -->
  <div
    class="bazi-row"
    v-if="isDefault || (!isDefault && bzField.field != 'shenSha')"
    :class="{ 'singular-row': bzField.isColor, 'ny-row': bzField.field == 'naYin', 'ss-row': bzField.field == 'shenSha' }"
  >
    <div class="bazi-item" v-if="bzList.length">
      {{ bzField.label }}
    </div>
    <template v-for="(item, index) in bzList">
      <!-- 判断年柱增加分隔线 -->
      <!-- 判断第一个展示行标题 -->
      <div class="bazi-item" :class="{ sz: item == '年柱' && !isDefault }" :key="index" v-if="index > 0 && baziData[item]">
        <template v-if="baziData[item]['藏干']">
          <!-- 藏干 -->
          <template v-if="bzField.field == 'cangGan' && bzField.show">
            <div :style="{ color: baziColor(cg[1]) }" v-for="(cg, i) in baziData[item]['藏干']" :key="'cg' + i" @click="clickEvent(`${cg[0]}${cg[1]}`)">
              {{ `${cg[0]}${cg[1]}` }}
            </div>
          </template>
          <!-- 副星从藏干中取 -->
          <template v-if="bzField.field == 'fuXing' && bzField.show">
            <div :style="{ color: baziColor() }" v-for="(cg, i) in baziData[item]['藏干']" :key="'fx' + i" @click="clickEvent(cg[2])">
              {{ `${cg[2]}` }}
            </div>
          </template>
        </template>
        <!-- 纳音 -->
        <template v-if="bzField.field == 'naYin' && baziData[item]['纳音'] && bzField.show">
          <div :style="{ color: baziColor(baziData[item]['纳音'][2]) }" @click="clickEvent(baziData[item]['纳音'])">{{ baziData[item]['纳音'] }}</div>
        </template>
        <!-- 神煞 -->
        <template v-if="bzField.field == 'shenSha' && bzField.show">
          <div :style="{ color: baziColor('土') }" v-for="(ss, i) in baziData[item][bzField.label]" :key="'ss' + i" @click="clickEvent(ss)">{{ ss }}</div>
        </template>
      </div>
    </template>
    <div class="bazi-item bazi-switch" v-if="isEdit">
      <CSwitch v-model="bzField.show" @change="onChange" />
    </div>
  </div>
</template>

<script>
import CSwitch from '@/components/switch.vue'
export default {
  components: {
    CSwitch
  },
  props: {
    // 偏好配置数据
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
      default: true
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
    isRowColor: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {}
  },
  created() {
    // console.log(this.baziData)
  },
  methods: {
    baziColor(type) {
      let color = '#1e1e1e'
      // 开关设置藏干纳音颜色
      if (!this.configData.cangGanColor) {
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
    onChange(e) {
      console.log(e, this.bzField.label)
      this.$emit('switchChange', { bzField: this.bzField, status: e })
    },
    // 点击事件
    clickEvent(val) {
      if (!this.bzField.click) {
        return
      }
      this.$emit('click', val, this.bzField.label)
    }
  }
}
</script>

<style lang="scss" scoped>
.bazi-row {
  width: 100%;
  height: 72px;
  display: flex;
  align-items: center;
  background: #fff;

  .bazi-item {
    padding: 10px 0;
    box-sizing: border-box;
    position: relative;
    flex: 1;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: center;
    color: #1e1e1e;
    font-size: 12px;
    font-weight: 500;

    // div {
    //   width: 100%;
    //   height: 100%;
    //   display: flex;
    //   align-items: center;
    //   justify-content: center;
    // }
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
    align-items: flex-end;
    padding-right: 15px;
    box-sizing: border-box;
  }

  .tgdz-item {
    color: #1e1e1e;
    font-size: 20px;
    font-weight: 500;

    img {
      width: 12px;
      height: 12px;
    }
  }
}

.bazi-icon {
  height: 54px;
}

.ny-row {
  height: 36px;
}

.ss-row {
  position: relative;
  height: auto;
  align-items: flex-start;
  // margin-bottom: 44px;

  .bazi-item {
    height: 100%;
  }
}

.singular-row {
  background: #f8f7f4;
}
</style>

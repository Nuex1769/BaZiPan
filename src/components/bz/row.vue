<template>
  <div class="bazi-row" :class="{ 'singular-row': bzField.isColor }">
    <div class="bazi-item" v-if="bzList.length">
      {{ bzField.label }}
    </div>
    <template v-for="(item, index) in bzList">
      <!-- 判断年柱增加分隔线 -->
      <!-- 判断第一个展示行标题 -->
      <!-- 判断不存在的值，取胎身命数据 -->
      <!-- item为列 label为字段 -->
      <div class="bazi-item" :class="{ sz: item == '年柱' && !isDefault }" :key="index" v-if="index > 0 && baziData[item]">
        <template v-if="bzField.label == '主星' && bzField.show">
          <div v-if="item.indexOf('柱') < 0" @click="zhuXingClick(baziData[item]['天干'][2])">
            {{ baziData[item]['天干'][2] }}
          </div>
          <div v-else @click="zhuXingClick(baziData[item][bzField.label])">{{ baziData[item][bzField.label] }}</div>
        </template>
        <div v-else-if="bzField.show" @click="zhuXingClick(baziData[item][bzField.label])">{{ baziData[item][bzField.label] }}</div>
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
    return {}
  },
  created() {
    // console.log(this.baziData)
  },
  methods: {
    onChange(e) {
      console.log(e, this.bzField.label)
      this.$emit('switchChange', { bzField: this.bzField, status: e })
    },
    // 点击事件
    zhuXingClick(val) {
      if (!this.bzField.click || val == '元男' || val == '元女') {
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
  height: 36px;
  display: flex;
  align-items: center;
  background: #fff;

  .bazi-item {
    position: relative;
    flex: 1;
    height: 100%;
    display: flex;
    justify-content: center;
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
    justify-content: flex-end;
    align-items: center;
    padding-right: 15px;
    box-sizing: border-box;
  }
}

.singular-row {
  background: #f8f7f4;
}
</style>

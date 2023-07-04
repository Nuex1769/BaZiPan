<template>
  <div class="bazi-row" :class="{ 'singular-row': bzField.isColor, 'ny-row': bzField.field == 'ny' }">
    <div class="bazi-item" v-if="bzList.length">
      {{ bzField.label }}
    </div>
    <template v-for="(item, index) in bzList">
      <div class="bazi-item" :class="{ sz: item == '年柱' }" :key="index" v-if="index > 0 && baziData[item]">
        <!-- {{ baziData[item][bzField.label] }} -->
        <template v-if="baziData[item][bzField.label] && bzField.field != 'ny'">
          <span :style="{ color: baziColor(cg[1]) }" v-for="(cg, i) in baziData[item][bzField.label]" :key="i">
            {{ cg[2] }}
          </span>
        </template>
        <template v-else-if="baziData[item][bzField.label]">
          <span :style="{ color: baziColor('火') }">{{ baziData[item][bzField.label] }}</span>
        </template>
      </div>
      <div class="bazi-item" :class="{ sz: item == '年柱' }" :key="index" v-else-if="index > 0 && tsmData[item]">
        <!-- {{ tsmData[item][bzField.label] }} -->
        <template v-if="tsmData[item][bzField.label] && bzField.field != 'ny'">
          <span :style="{ color: baziColor(cg[1]) }" v-for="(cg, i) in tsmData[item][bzField.label]" :key="i">
            {{ cg[2] }}
          </span>
        </template>
        <template v-else-if="tsmData[item][bzField.label]">
          <span :style="{ color: baziColor('水') }">{{ tsmData[item][bzField.label] }}</span>
        </template>
      </div>
    </template>
    <div class="bazi-item bazi-switch" v-if="isEdit">
      <CSwitch @change="onChange" />
    </div>
  </div>
</template>

<script>
import CSwitch from '@/components/switch.vue'
import bazi from '@/utils/bazi.json'
export default {
  components: {
    CSwitch
  },
  props: {
    // baziData: {
    //   type: Object,
    //   default: () => {
    //     return {}
    //   }
    // },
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
      baziData: bazi['基本命盘'],
      tsmData: bazi['专业命盘']
    }
  },
  created() {
    console.log(this.baziData)
  },
  methods: {
    baziColor(type) {
      let color = '#1e1e1e'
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
      console.log(e)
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

.singular-row {
  background: #f8f7f4;
}
</style>
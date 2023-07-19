<template>
  <div class="info_view">
    <div class="info_row" v-for="(item, index) in infoArr" :key="index">
      <div class="row_label">{{ item.label }}</div>
      <div class="row_value">{{ dataObj[item.key] || (item.key == '姓名' ? '案例' + profileCount : '') }}</div>
    </div>
  </div>
</template>

<script>
import { mapState } from 'vuex'
export default {
  props: {
    dataObj: {
      type: Object,
      default: () => ({})
    }
  },
  computed: {
    ...mapState({
      profileCount: (state) => state.profileCount
    })
  },
  data() {
    return {
      infoArr: [
        { label: '姓名', value: '', key: '姓名' },
        { label: '性别', value: '', key: '性别' },
        { label: '农历', value: '', key: '农历' },
        { label: '生肖', value: '', key: '生肖' },
        { label: '真太阳时', value: '', key: '真太阳时' },
        { label: '出生地址', value: '', key: '出生地址' },
        { label: '人元司令', value: '', key: '人元司令' },
        { label: '出生节气', value: '', key: '出生节气' },
        { label: '胎元', value: '', key: '胎元' },
        { label: '空亡', value: '', key: '空亡' },
        // { label: '命宫', value: '', key: '命宫' },
        { label: '胎息', value: '', key: '胎息' },
        { label: '身宫', value: '', key: '身宫' }
        // { label: '命卦', value: '', key: '命卦' }
      ]
    }
  }
}
</script>

<style lang="scss" scoped>
.info_view {
  width: 100%;
  padding-top: 10px;

  .info_row {
    width: 100%;
    padding: 9px 15px 9px 0;
    box-sizing: border-box;
    display: flex;

    &:nth-child(2n) {
      background-color: #f6f8fa;
    }

    .row_label {
      width: 99px;
      padding-left: 15px;
      font-size: 14px;
      font-weight: 500;
      flex: none;
    }

    .row_value {
      color: #333333ff;
      font-size: 14px;
      font-weight: 400;
    }
  }
}
</style>

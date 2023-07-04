<template>
  <div class="info_view">
    <div class="info_row" v-for="(item, index) in infoArr" :key="index">
      <div class="row_label">{{ item.label }}</div>
      <div class="row_value">{{ item.value }}</div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      infoArr: [
        {
          label: '姓名',
          value: '张三',
          key: 'name'
        },
        { label: '性别', value: '男', key: 'name' },
        { label: '农历', value: '1992年12月12日2时00分', key: 'name' },
        { label: '生肖', value: '龙', key: 'name' },
        { label: '真太阳时', value: '张三', key: 'name' },
        { label: '出生地址', value: '张三', key: 'name' },
        { label: '人元司令', value: '张三', key: 'name' },
        { label: '出生节气', value: '大雪后24天12小时，小寒前4天12小时， 大雪：1992-12-07 11：20， 小寒：1993-01-05 11：20', key: 'name' },
        { label: '胎元', value: '张三', key: 'name' },
        { label: '空亡', value: '张三', key: 'name' },
        { label: '命宫', value: '张三', key: 'name' },
        { label: '胎息', value: '张三', key: 'name' },
        { label: '身宫', value: '张三', key: 'name' },
        { label: '命卦', value: '张三', key: 'name' }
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

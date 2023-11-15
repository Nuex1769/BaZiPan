<template>
  <van-popup class="popup-page" v-model="show" round position="bottom" :style="{ height: '98.6vw' }">
    <div class="picker-box">
      <van-picker ref="myPicker" show-toolbar visible-item-count="3" item-height="14.933vw" :columns="columns" @change="onChange" @confirm="onConfirm">
        <template #default>
          <p class="title1">设置出生时间</p>
          <div class="tab-box">
            <div class="tab-item" :class="{ 's-tab': selectCheck }" @click="selectChange(true)">公历</div>
            <div class="tab-item" :class="{ 's-tab': !selectCheck }" @click="selectChange(false)">农历</div>
          </div>
        </template>
      </van-picker>
      <div class="t-btn-box">
        <button @click="submit">确定</button>
      </div>
    </div>
  </van-popup>
</template>

<script>
import { getYearList, getLunarMonthList, getLunarDayList, hourList, minuteList, solarMonthList, getSolarDayList, getSolarTimeStr } from '@/assets/js/lunarDate'
import VanPopup from 'vant/lib/popup'
import 'vant/lib/popup/style'
import VanPicker from 'vant/lib/picker'
import 'vant/lib/picker/style'
export default {
  components: { VanPopup, VanPicker },
  data() {
    return {
      show: false,
      selectCheck: true, // true 公历 false 农历
      columns: [],
      year: 0,
      month: 0
    }
  },
  created() {
    // 初始化时间
    // let now = new Date()
    let nowYear = 1990 // now.getFullYear()
    let nowMonth = 1 // now.getMonth() + 1
    let nowDay = 1 // now.getDate()
    // 限制的生成年时间最小范围
    let minyear = 1920
    // 初始化选择
    this.year = nowYear
    this.month = nowMonth
    let YearList = getYearList(minyear)
    let DayList = getSolarDayList(this.year, Math.abs(this.month))

    // 年 月 日 时 分
    this.columns = [
      {
        values: YearList,
        defaultIndex: YearList.findIndex((el) => nowYear === el.value)
      },
      {
        values: solarMonthList,
        defaultIndex: solarMonthList.findIndex((el) => nowMonth === el.value)
      },
      {
        values: DayList,
        defaultIndex: DayList.findIndex((el) => nowDay === el.value)
      },
      { values: hourList },
      { values: minuteList }
    ]
  },
  methods: {
    open(selectCheck) {
      setTimeout(() => {
        this.selectCheck = selectCheck
        if (!selectCheck) {
          this.selectChange(false)
        }
      }, 100)

      this.show = true
    },
    close() {
      this.show = false
    },

    submit() {
      this.$refs.myPicker.confirm()
    },
    // 改变公历农历
    selectChange(val) {
      this.selectCheck = val
      if (this.selectCheck) {
        this.$refs.myPicker.setColumnValues(1, solarMonthList)
        // 闰月是负数，需要处理下
        this.$refs.myPicker.setColumnValues(2, getSolarDayList(this.year, Math.abs(this.month)))
      } else {
        this.$refs.myPicker.setColumnValues(1, getLunarMonthList(this.year))
        this.$refs.myPicker.setColumnValues(2, getLunarDayList(this.year, this.month))
      }
      this.$emit('selectChange', val)
    },
    onConfirm(values) {
      console.log(values, this.year, this.month)
      let data = {
        type: this.selectCheck ? 0 : 1
      }
      data.date = values[0].text + values[1].text + values[2].text + ' ' + values[3].text + values[4].text

      if (!this.selectCheck) {
        data['公历'] = getSolarTimeStr(values[0].value, values[1].value, values[2].value, values[3].value, values[4].value)
      } else {
        data['公历'] =
          values[0].value +
          '-' +
          (values[1].value > 9 ? values[1].value : '0' + values[1].value) +
          '-' +
          (values[2].value > 9 ? values[2].value : '0' + values[2].value) +
          ' ' +
          (values[3].value > 9 ? values[3].value : '0' + values[3].value) +
          ':' +
          (values[4].value > 9 ? values[4].value : '0' + values[4].value) +
          ':00'
      }

      console.log(values, data)
      this.$emit('confirm', data)
      this.show = false
    },
    onChange(picker, values, index) {
      // 获取到年
      this.year = values[0].value
      this.month = values[1].value
      // 判断是公历还是农历
      if (this.selectCheck) {
        if (index === 1) {
          picker.setColumnValues(2, getSolarDayList(this.year, Math.abs(this.month)))
        }
      } else {
        if (index === 0) {
          picker.setColumnValues(1, getLunarMonthList(this.year))
          picker.setColumnValues(2, getLunarDayList(this.year, this.month))
        }
        if (index === 1) {
          picker.setColumnValues(2, getLunarDayList(this.year, this.month))
        }
      }
      let date = values[0].text + values[1].text + values[2].text + ' ' + values[3].text + values[4].text
      console.log(values, date)
    },
    onCancel() {
      this.$toast('取消')
    }
  }
}
</script>

<style lang="scss" scoped>
// 时间选择器穿透样式
.picker-box ::v-deep .van-picker__toolbar {
  height: 115px !important;
  flex-direction: column !important;
  justify-content: flex-start !important;
}
.picker-box ::v-deep .van-picker-column {
  z-index: 3;
}
.picker-box ::v-deep .van-ellipsis {
  color: #00000066;
  font-size: 14px;
  font-weight: 400;
}
.picker-box ::v-deep .van-picker-column__item--selected {
  .van-ellipsis {
    color: #000000ff;
    font-size: 14px;
    font-weight: 500;
  }
}
.picker-box ::v-deep .van-picker__frame {
  background: #f3f4f8ff;
  z-index: 1 !important;
  left: 0 !important;
  right: 0 !important;
}

.picker-box {
  .title1 {
    text-align: center;
    margin-top: 24px;
    color: #000000cc;
    font-size: 16px;
    font-weight: 500;
  }

  .title2 {
    text-align: center;
    margin-top: 8px;
    color: #00000066;
    font-size: 12px;
    font-weight: 400;
  }

  .tab-box {
    display: flex;
    justify-content: center;
    width: 152px;
    height: 30px;
    margin: 0 auto;
    border-radius: 32px;
    border: 1px solid #05e593;
    background: #fff;
    padding: 2px;
    box-sizing: border-box;

    .tab-item {
      color: #00000066;
      font-size: 14px;
      font-weight: 400;
      flex: 1;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .s-tab {
      flex: 1;
      border-radius: 32px;
      background: #05e593;
      color: #fff;
      font-size: 14px;
      font-weight: 500;
    }
  }
}

.t-btn-box {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 110px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff;

  button {
    width: 335px;
    height: 50px;
    border-radius: 50px;
    opacity: 1;
    background: linear-gradient(90deg, #05e593 0%, #abee55 100%);
    // background: #2bfff2ff;
    display: flex;
    align-items: center;
    justify-content: center;
    // color: #000000cc;
    color: #fff;
    font-size: 16px;
    font-weight: bold;
    border: none;
    outline: none;
  }
}
</style>
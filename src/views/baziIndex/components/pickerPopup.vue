<template>
  <van-popup class="popup-page" v-model="show" round position="bottom" :style="{ height: '78.8889vw' }">
    <div class="picker-default">
      <van-area key="city" :area-list="areaList" visible-item-count="3" item-height="56px" @change="cityChange">
        <template #title>
          <p class="title1">你出生在哪里？</p>
        </template>
      </van-area>
    </div>
    <div class="t-btn-box">
      <button @click="submit">确定</button>
    </div>
  </van-popup>
</template>

<script>
import areaList from '@/assets/areaList.json'
import VanPopup from 'vant/lib/popup'
import 'vant/lib/popup/style'
import VanArea from 'vant/lib/area'
import 'vant/lib/area/style'
export default {
  components: {
    VanPopup,
    VanArea
  },
  data() {
    return {
      areaList,
      show: false,
      city: { name: '北京市-北京市-东城区', code: 110101, cityCode: 110100, parentId: 110000 }
    }
  },
  methods: {
    cityChange(e, v, i) {
      console.log(e, v, i)
      if (!v) return
      let area = []
      v.forEach((item) => {
        area.push(item.name)
      })
      let areaStr = area.join('-')
      if (areaStr.length > 14) {
        area.splice(2, 0, '\n')
      }
      areaStr = area.join('-').replace('-\n', '\n')
      this.city = { name: areaStr, code: v[2].code, cityCode: v[1].code, parentId: v[0].code }
    },
    submit() {
      this.close()
      this.$emit('confirm', this.city)
    },
    open() {
      this.show = true
    },
    close() {
      this.show = false
    }
  }
}
</script>

<style lang="scss" scoped>
// 其他选择器穿透样式
.picker-default ::v-deep .van-picker__toolbar {
  height: 58px !important;
  flex-direction: column !important;
  justify-content: flex-start !important;
}
.picker-default ::v-deep .van-picker__cancel {
  display: none;
}
.picker-default ::v-deep .van-picker__confirm {
  display: none;
}
.picker-default ::v-deep .van-picker-column {
  z-index: 3;
}
.picker-default ::v-deep .van-ellipsis {
  color: #00000066;
  font-size: 14px;
  font-weight: 400;
}
.picker-default ::v-deep .van-picker-column__item--selected {
  .van-ellipsis {
    color: #000000ff;
    font-size: 14px;
    font-weight: 500;
  }
}
.picker-default ::v-deep .van-picker__frame {
  background: #f3f4f8ff;
  z-index: 1 !important;
  left: 0 !important;
  right: 0 !important;
}

.picker-default .title1 {
  text-align: center;
  margin-top: 24px;
  color: #000000cc;
  font-size: 16px;
  font-weight: 500;
}

.picker-default .title2 {
  margin-top: 8px;
  text-align: center;
  color: #00000066;
  font-size: 12px;

  span {
    color: #3fb5ffff;
    font-size: 12px;
  }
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
    margin: 16px auto 0 auto;
    background: #f3f4f8;
    border-radius: 32px;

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
      background: #2bfff2ff;
      color: #000000cc;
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

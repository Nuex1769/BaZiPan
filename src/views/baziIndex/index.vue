<template>
  <div class="bz-page">
    <div class="main">
      <div class="name-input">
        <input type="text" maxlength="10" placeholder="请输入昵称" />
      </div>
      <div class="select-box">
        <div class="select-item">
          <div class="s-item" :class="{ 's-active': sexType === 1 }" @click="sexChange(1)">男</div>
          <div class="s-item" :class="{ 's-active': sexType === 2 }" @click="sexChange(2)">女</div>
        </div>
        <div class="c-select-item">
          <div class="s-item" :class="{ 's-active': calendarType === 1 }" @click="calendarChange(1)">公历</div>
          <div class="s-item" :class="{ 's-active': calendarType === 2 }" @click="calendarChange(2)">农历</div>
        </div>
      </div>
      <div class="item-box" @click="showCalendar">
        <div>出生时间</div>
        <div>
          <span class="placeholder" v-if="!time">请选择出生时间</span>
          <span class="value" v-else>{{ time }}</span>
        </div>
      </div>
      <div class="item-box" @click="showPicker">
        <div>出生地址</div>
        <div>
          <span class="placeholder" v-if="!city">请选择出生地址</span>
          <span class="value" v-else>{{ city }}</span>
        </div>
      </div>
      <div class="info-box">
        <div class="info-item">
          <span>真太阳时：</span>
          1999-12-23 23:22
        </div>
        <div class="mt-10 info-item">
          <span>地址经纬：</span>
          北纬30.4 东经30.4
        </div>
      </div>
      <div class="save-switch">
        <div>保存到档案</div>
        <div>
          <van-switch v-model="checked" size="22" active-color="#05E593" inactive-color="#c8c9cc" />
        </div>
      </div>
    </div>
    <div class="submit-btn" @click="openView">开始排盘</div>
    <calendar ref="calendar" @confirm="calendarConfirm" />
    <pickerPopup ref="pickerPopup" @confirm="cityConfirm" />
  </div>
</template>

<script>
import calendar from './components/calendar.vue'
import pickerPopup from './components/pickerPopup.vue'
import VanSwitch from 'vant/lib/switch'
import 'vant/lib/switch/style'
export default {
  components: {
    VanSwitch,
    calendar,
    pickerPopup
  },
  data() {
    return {
      checked: false,
      sexType: 1,
      calendarType: 1,
      time: '',
      city: ''
    }
  },
  methods: {
    sexChange(index) {
      this.sexType = index
    },
    calendarChange(index) {
      this.calendarType = index
    },
    showCalendar() {
      this.$refs.calendar.open()
    },
    showPicker() {
      this.$refs.pickerPopup.open()
    },
    calendarConfirm(e) {
      console.log('calendarConfirm', e)
      this.time = e['公历']
    },
    cityConfirm(e) {
      console.log('cityConfirm', e)
      this.city = e.name
    },
    openView() {
      this.$router.push('/bazi/bzView')
    }
  }
}
</script>

<style lang="scss">
.bz-page {
  width: 100%;
  height: 100vh;
  background: url('@/assets/img/bz-page-bg.png') no-repeat center top #f4f7f9;
  background-size: 100% 220px;
  padding: 190px 16px 0;
  box-sizing: border-box;
}

.main {
  width: 100%;
  //   height: 300px;
  border-radius: 12px;
  background: #fff;
  padding: 16px 16px 13px;
  box-sizing: border-box;

  .name-input input {
    width: 100%;
    height: 50px;
    border-radius: 8px;
    border: 1px solid #05e593;
    padding-left: 16px;
    font-size: 16px;
    box-sizing: border-box;
  }

  .name-input input::placeholder {
    color: #abb2c8;
    font-size: 16px;
  }
}

.select-box {
  margin-top: 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;

  .select-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 112px;
    height: 32px;
    border-radius: 16px;
    border: 1px solid #05e593;
    background: #fff;
    padding: 2px;
    box-sizing: border-box;

    .s-item {
      flex: 1;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 16px;
      background: #fff;
      color: #7c8191;
      font-size: 14px;
      font-weight: 500;
    }

    .s-active {
      background: #05e593;
      color: #fff;
    }
  }

  .c-select-item {
    padding: 2px;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 112px;
    height: 32px;
    border-radius: 16px;
    border: 1px solid #05e593;
    background: #fff;

    .s-item {
      flex: 1;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 16px;
      background: #fff;
      color: #7c8191;
      font-size: 14px;
      font-weight: 500;
    }

    .s-active {
      background: #05e593;
      color: #fff;
    }
  }
}

.item-box {
  margin-top: 5px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: url('@/assets/img/common/arrow-icon.png') no-repeat right center;
  background-size: 16px 16px;
  border-bottom: 1px solid #edf0f2;
  padding: 20px 16px 20px 0;

  .placeholder {
    color: #abb2c8;
    font-size: 14px;
  }

  .value {
    font-size: 14px;
    color: #1e1e1e;
  }
}

.item-box:last-child {
  margin-top: 0;
  border: none;
}

.submit-btn {
  //   position: fixed;
  //   bottom: 122px;
  //   left: 50%;
  //   transform: translateX(-50%);
  margin: 92px auto 0 auto;
  width: 311px;
  height: 50px;
  border-radius: 50px;
  background: linear-gradient(90deg, #05e593 0%, #abee55 100%);
  color: #ffffff;
  font-size: 16px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
}

.info-box {
  width: 311px;
  height: 70px;
  flex-shrink: 0;
  border-radius: 8px;
  background: #f4f7f9;
  padding: 10px 12px;
  box-sizing: border-box;

  .info-item {
    display: flex;
    align-items: center;
    color: #1b2543;
    font-size: 14px;

    span {
      color: #7c8191;
      font-size: 14px;
    }
  }
}

.save-switch {
  margin-top: 17px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.mt-10 {
  margin-top: 10px;
}
</style>
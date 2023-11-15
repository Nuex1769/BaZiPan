<template>
  <div class="bz-page">
    <div class="main">
      <div class="name-input">
        <input v-model="name" type="text" maxlength="10" placeholder="请输入姓名" />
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
          {{ tys }}
        </div>
        <div class="mt-10 info-item">
          <span>地址经纬：</span>
          北纬{{ latitude }} 东经{{ longitude }}
        </div>
      </div>
      <!-- <div class="save-switch">
        <div>保存到档案</div>
        <div>
          <van-switch v-model="checked" size="22" active-color="#05E593" inactive-color="#c8c9cc" />
        </div>
      </div> -->
    </div>
    <div class="submit-btn" @click="openView">开始排盘</div>
    <calendar ref="calendar" @confirm="calendarConfirm" @selectChange="selectChange" />
    <pickerPopup ref="pickerPopup" @confirm="cityConfirm" />
  </div>
</template>

<script>
import { taiyangshi } from './bazi'
import calendar from './components/calendar.vue'
import pickerPopup from './components/pickerPopup.vue'
import VanSwitch from 'vant/lib/switch'
import 'vant/lib/switch/style'
import response from '@/assets/response.json'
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
      name: '',
      time: '',
      city: '未知地区-北京',
      longitude: '120.00',
      latitude: '39.00',
      tys: '',
      cityData: {},
      calendarData: {}
    }
  },
  created() {
    this.time = '1990-01-01 00:00'
    this.getTime()
  },
  methods: {
    sexChange(index) {
      this.sexType = index
    },
    selectChange(type) {
      this.calendarType = type ? 1 : 2
    },
    calendarChange(index) {
      this.calendarType = index
      this.showCalendar()
    },
    showCalendar() {
      let calendarType = this.calendarType === 1
      this.$refs.calendar.open(calendarType)
    },
    showPicker() {
      this.$refs.pickerPopup.open()
    },
    calendarConfirm(e) {
      this.time = e['date']
      this.calendarData = e
      let date = this.splitTime(e['公历'])
      this.tys = taiyangshi(Solar.fromYmdHms(date.Y, date.M, date.D, date.h, date.m, date.s), this.longitude)
    },
    getTime() {
      // 获取当前北京时间的时间戳（单位为毫秒）
      let stamp = new Date(1990, 0, 1).getTime() + 8 * 60 * 60 * 1000
      // 格式化北京时间为"YYYY-MM-DD HH:mm:ss"
      let beijingTime = new Date(stamp).toISOString().replace(/T/, ' ').replace(/\..+/, '').substring(0, 19)
      this.tys = beijingTime
      return beijingTime
    },
    // 拆解日期
    splitTime(times) {
      if (!times) {
        return {}
      }
      let dateTime = times.split(' ')
      let date = dateTime[0].split('-')
      let time = dateTime[1].split(':')
      return {
        Y: date[0],
        M: date[1],
        D: date[2],
        h: time[0],
        m: time[1],
        s: time[2] || 0
      }
    },
    cityConfirm(e) {
      console.log('cityConfirm', e, response)
      this.cityData = e
      this.city = e.name
      for (let index = 0; index < response.data.length; index++) {
        let item1 = response.data[index]
        if (item1.id != e.parentId) continue
        for (let j = 0; j < item1.children.length; j++) {
          let item2 = item1.children[j]
          if (item2.id != e.cityCode) continue
          console.log(item2)
          for (let k = 0; k < item2.children.length; k++) {
            let item3 = item2.children[k]
            if (item3.id != e.code) continue
            this.longitude = item3.location.lon.toFixed(2)
            this.latitude = item3.location.lat.toFixed(2)
          }
        }
      }

      let date = this.splitTime(this.calendarData['公历'] || this.time)
      this.tys = taiyangshi(Solar.fromYmdHms(date.Y, date.M, date.D, date.h, date.m, date.s), this.longitude)
    },
    openView() {
      if (!this.name) {
        return this.$Toast('请输入姓名！')
      }
      let data = {
        name: this.name,
        birthDateStr: this.time,
        sex: this.sexType === 1 ? 1 : 0,
        longitude: this.longitude,
        city: this.city,
        calendarType: this.calendarType === 1 ? '公历' : '农历',
        公历: this.calendarData['公历'] || this.time
      }
      this.$router.push('/bazi/bzView?info=' + JSON.stringify(data))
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
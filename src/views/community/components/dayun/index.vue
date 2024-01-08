<template>
  <div class="page_view">
    <!-- 起运 -->
    <div class="qiyun_view" v-if="bzField['起运'].show">
      <div class="left_view">
        <div>
          起运:
          <span v-show="bzField['起运'].show">{{ dataObj['起运'] }}</span>
        </div>
        <div>
          交运:
          <span v-show="bzField['起运'].show">{{ dataObj['交运'] }}</span>
        </div>
      </div>
      <div class="right_view">
        <div class="user_info" v-show="bzField['起运'].show">
          <div class="user_age">{{ userAge }}岁</div>
          <div>
            司令：
            <span v-if="dataObj['司令属性']" :style="{ color: baziColor(dataObj['司令属性']) }">{{ dataObj['司令属性'] }}</span>
          </div>
        </div>
        <img src="@/assets/img/community/today_icon.png" v-show="bzField['起运'].show" @click="initDayun" />
      </div>
    </div>
    <!-- // 大运 -->
    <div class="list_box" v-if="bzField['大运'].show">
      <div class="list_ul" v-show="bzField['大运'].show">
        <div class="list_title">
          <span>大</span>
          <span>运</span>
        </div>
        <div class="list_li" @click="selectDayun(index)" v-for="(item, index) in dayunData" :key="index">
          <div class="il_header" :class="{ a_li: index === dayunSelect }">
            <div class="header_top">{{ item['年份'] }}</div>
            <div class="header_bottom">{{ item['虚岁'] }}</div>
          </div>
          <div class="li_content" :class="{ active_li: index === dayunSelect }">
            <div class="content_top">
              <div class="top_left" :class="{ 'white-text': item.leftText == '小运' }">
                <template v-if="item.leftText != '小运'">
                  <span :style="{ color: baziColor(item.leftText[0]) }">
                    {{ item.leftText[0] }}
                  </span>
                  <span :style="{ color: baziColor(item.leftText[1]) }">
                    {{ item.leftText[1] }}
                  </span>
                </template>
                <template v-else>
                  {{ item.leftText }}
                </template>
              </div>
              <div class="top_right" v-if="item.rightText">{{ item.rightText }}</div>
            </div>
            <!-- <div class="content_bottom">辛巳</div> -->
          </div>
        </div>
      </div>
    </div>
    <!-- 流年 -->
    <div class="list_box" v-if="bzField['流年'].show">
      <div class="list_ul" v-show="bzField['流年'].show">
        <div class="list_title">
          <span>流</span>
          <span>年</span>
        </div>
        <div class="list_li" @click="selectLiunian(index)" v-for="(item, index) in liunianData" :key="index">
          <div class="il_header" :class="{ a_li: index === liunianSelect }">
            <div class="header_top">{{ item['年份'] }}</div>
            <!-- <div class="header_bottom">1~7岁</div> -->
          </div>
          <div class="li_content" :class="{ active_li: index === liunianSelect }">
            <div class="content_top">
              <div class="top_left">
                <span :style="{ color: baziColor(item.leftText[0]) }">
                  {{ item.leftText[0] }}
                </span>
                <span :style="{ color: baziColor(item.leftText[1]) }">
                  {{ item.leftText[1] }}
                </span>
                <!-- {{ item.leftText }} -->
              </div>
              <div class="top_right" v-if="item.rightText">{{ item.rightText }}</div>
            </div>
            <div class="content_bottom">{{ item.bottomText }}</div>
          </div>
        </div>
      </div>
    </div>
    <!-- 流月 -->
    <div class="list_box" v-if="bzField['流月'].show">
      <div class="list_ul" v-show="bzField['流月'].show">
        <div class="list_title">
          <span>流</span>
          <span>月</span>
        </div>
        <div class="list_li" @click="selectLiuyue(index)" v-for="(item, index) in liuyueData" :key="index">
          <div class="il_header" :class="{ a_li: index === liuyueSelect }">
            <div class="header_top">{{ item['节令'] }}</div>
            <div class="h_bottom">{{ item['日期'] }}</div>
          </div>
          <div class="li_content" :class="{ active_li: index === liuyueSelect }">
            <div class="content_top">
              <div class="top_left">
                <span :style="{ color: baziColor(item.topText[0]) }">
                  {{ item.topText[0] }}
                </span>
                <span :style="{ color: baziColor(item.topText[1]) }">
                  {{ item.topText[1] }}
                </span>
                <!-- {{ item.topText }} -->
              </div>
            </div>
            <div class="content_bottom liuyue-bottom">{{ item.bottomText }}</div>
          </div>
        </div>
      </div>
    </div>
    <!-- 四柱神煞 -->
    <div class="detail_view" v-if="bzField['四柱神煞'].show && showShenSha">
      <div class="detail_title">
        <span>四柱神煞</span>
      </div>
      <div class="detail_content" v-show="bzField['四柱神煞'].show">
        <div class="content_row" v-for="(item, index) in siZhuShenSha" :key="index">
          <div class="row_title">{{ sizhushenshaTitle(index) }}</div>
          <div class="row_list">
            <div class="list_item" @click="openDialog(k)" v-for="(k, kindex) in item.list" :key="kindex">{{ k }}</div>
          </div>
        </div>
      </div>
    </div>
    <!-- 大运神煞 -->
    <div class="detail_view" v-if="bzField['大运神煞'].show && showShenSha">
      <div class="detail_title">
        <span>大运神煞</span>
      </div>
      <div class="detail_content" v-show="bzField['大运神煞'].show">
        <div class="content_row" v-for="(item, index) in daYunShenSha" :key="index">
          <div class="row_title">{{ item.name }}</div>
          <div class="row_list">
            <div class="list_item" @click="openDialog(k)" v-for="(k, kindex) in item.list" :key="kindex">{{ k }}</div>
          </div>
        </div>
      </div>
    </div>
    <!-- 流年神煞 -->
    <div class="detail_view" v-if="bzField['流年神煞'].show && showShenSha">
      <div class="detail_title">
        <span>流年神煞</span>
      </div>
      <div class="detail_content" v-show="bzField['流年神煞'].show">
        <div class="content_row" v-for="(item, index) in liuNianShenSha" :key="index">
          <div class="row_title">{{ item.name }}</div>
          <div class="row_list">
            <div class="list_item" @click="openDialog(k)" v-for="(k, kindex) in item.list" :key="kindex">{{ k }}</div>
          </div>
        </div>
      </div>
    </div>
    <!-- 流月神煞 -->
    <div class="detail_view" v-if="liuYueShenSha.length && bzField['流月神煞'].show && showShenSha">
      <div class="detail_title">
        <span>流月神煞</span>
      </div>
      <div class="detail_content" v-show="bzField['流月神煞'].show">
        <div class="content_row" v-for="(item, index) in liuYueShenSha" :key="index">
          <div class="row_title">{{ item.name }}</div>
          <div class="row_list">
            <div class="list_item" @click="openDialog(k)" v-for="(k, kindex) in item.list" :key="kindex">{{ k }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import CSwitch from '../common/switch.vue'
import { wx } from '@/api/bazi'

export default {
  components: {
    CSwitch
  },
  props: {
    configData: {
      type: Object,
      default: () => ({})
    },
    dataObj: {
      type: Object,
      default: () => ({})
    },
    showShenSha: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      // 选中的大运
      dayunSelect: 0,
      dayunItem: {},
      // 选中的流年
      liunianSelect: 0,
      liunianItem: {},
      // 流月
      liuyueSelect: null,
      liuyueItem: {},
      // 四柱神煞
      siZhuShenSha: [],
      // 开关
      bzField: {
        起运: { show: true, field: 'qiYun' },
        大运: { show: true, field: 'daYun' },
        流年: { show: true, field: 'liuNian' },
        流月: { show: true, field: 'liuYue' },
        四柱神煞: { show: true, field: 'siZhuShenSha' },
        大运神煞: { show: true, field: 'daYunShenSha' },
        流年神煞: { show: true, field: 'liuNianShenSha' },
        流月神煞: { show: true, field: 'liuYueShenSha' }
      }
    }
  },
  computed: {
    // 计算年纪
    userAge() {
      let userYear = new Date(this.dataObj['出生日期']).getFullYear()
      let selectYear = this.liunianItem['年份']
      return selectYear - userYear + 1
    },
    // 大运
    dayunData() {
      return this.dataObj['大运']
        ? this.dataObj['大运'].map((el) => {
            // 左侧文字
            if (el['天干'] instanceof Array) {
              el.leftText = el['天干'][0] + el['地支'][0]
              el.rightText = el['天干'][3] + el['地支'][3]
            } else {
              el.leftText = el['天干'] + el['地支']
            }
            return el
          })
        : []
    },
    // 流年
    liunianData() {
      console.log('流年:', this.dayunItem)
      return this.dayunItem['流年']
        ? this.dayunItem['流年'].map((el) => {
            // 左侧文字
            if (el['天干'] instanceof Array) {
              el.leftText = el['天干'][0] + el['地支'][0]
              el.rightText = el['天干'][3] + el['地支'][3]
            } else {
              el.leftText = el['天干'] + el['地支']
            }
            el.bottomText = el['小运']['天干'][0] + el['小运']['地支'][0]
            return el
          })
        : []
    },
    // 流月
    liuyueData() {
      let selectYear = this.liunianItem['年份']
      let liuyueData = window.bazi.liuyue(selectYear)
      return liuyueData
        ? liuyueData.map((el) => {
            el.topText = el['天干'][0] + el['地支'][0]
            el.bottomText = el['天干'][3] + el['地支'][3]
            return el
          })
        : []
    },
    // 大运神煞
    daYunShenSha() {
      let daYunShenSha = []
      this.dayunData.forEach((el) => {
        if (el['神煞']) {
          daYunShenSha.push({
            name: el.leftText,
            list: [...el['神煞']]
          })
        }
      })
      return daYunShenSha
    },
    // 流年神煞
    liuNianShenSha() {
      return [
        {
          name: this.liunianItem.leftText,
          list: [...this.liunianItem['神煞']]
        }
      ]
    },
    // 流月神煞
    liuYueShenSha() {
      return this.liuyueSelect || this.liuyueSelect === 0
        ? [
            {
              name: this.liuyueItem.topText,
              list: [...this.liuyueItem['神煞']]
            }
          ]
        : []
    }
  },
  created() {
    this.initDayun()
    this.initSiZhuShenSha()
  },
  methods: {
    sizhushenshaTitle(index) {
      switch (index) {
        case 0:
          return '年柱'
        case 1:
          return '月柱'
        case 2:
          return '日柱'
        case 3:
          return '时柱'
      }
    },
    // 开关事件
    onChange(e, val) {
      console.log(e, val)
      this.$emit('switchChange', { bzField: val, status: e })
    },
    // 初始化大运
    initDayun() {
      // 初始化
      const year = new Date().getFullYear()
      const month = new Date().getMonth() + 1

      // 找到流年下标
      // eslint-disable-next-line no-unused-vars
      let findLiuNian = 0
      // 获取默认大运年份
      let findYear = this.dayunData.findIndex((el) => {
        let isNow = el['流年'].some((kl, kIndex) => {
          if (year === kl['年份']) {
            findLiuNian = kIndex
            return true
          }
        })
        if (isNow) {
          return true
        }
      })
      // let findYear = this.dayunData.findIndex((el) => year === el['年份'])
      this.dayunSelect = findYear >= 0 ? findYear : 0
      this.dayunItem = this.dayunData[this.dayunSelect]
      this.liunianSelect = findLiuNian
      this.liunianItem = this.liunianData[this.liunianSelect]

      // 找到流月对应月份
      let findLiuYue = this.liuyueData.findIndex((el) => {
        let elMonth = el['日期'].split('/')[0]
        return month + '' == elMonth
      })
      this.liuyueSelect = findLiuYue >= 0 ? findLiuYue : null

      // 判断当前日期小于第一个节气立春的日期，则选中的年份-1
      const day = new Date().getDate()
      let firstMonth = this.liuyueData[0]
      let firstTime = { m: firstMonth['日期'].split('/')[0], d: firstMonth['日期'].split('/')[1] }
      if (month < firstTime.m || (month == firstTime.m && day < firstTime.d)) {
        if (this.liunianSelect > 0) {
          this.liunianSelect = this.liunianSelect - 1
          this.liunianItem = this.liunianData[this.liunianSelect]
        } else {
          this.liuyueSelect = null
        }
      }

      this.liuyueItem = this.liuyueSelect !== null ? this.liuyueData[this.liuyueSelect] : {}
      this.$emit('change', {
        大运: this.dayunItem,
        流年: this.liunianItem,
        流月: this.liuyueSelect !== null ? this.liuyueData[this.liuyueSelect] : false
      })
      console.log('初始化：', {
        大运: this.dayunItem,
        流年: this.liunianItem,
        流月: this.liuyueSelect !== null ? this.liuyueData[this.liuyueSelect] : false
      })
    },
    // 生成四柱神煞
    initSiZhuShenSha() {
      let sortArr = ['年柱', '月柱', '日柱', '时柱']
      let siZhuShenSha = []
      sortArr.forEach((key) => {
        let el = this.dataObj[key]
        let item = {
          name: el['坤造'] || el['乾造'], // 女 、 男 不同
          list: [...el['神煞']]
        }
        siZhuShenSha.push(item)
      })
      this.siZhuShenSha = siZhuShenSha
      // console.log('生成四柱神煞', siZhuShenSha)
    },
    // 获取八字五行属性
    baziColor(zi) {
      let type = wx(zi)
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
    // 选择大运
    selectDayun(index) {
      this.dayunSelect = index
      this.dayunItem = this.dayunData[this.dayunSelect]
      // 重置流年
      this.liunianSelect = 0
      this.liunianItem = this.liunianData[this.liunianSelect]
      // 重置流月
      this.liuyueSelect = null
      this.liuyueItem = {}
      this.$emit('change', {
        大运: this.dayunItem,
        流年: this.liunianItem,
        流月: false
      })
      console.log('选择大运：', {
        大运: this.dayunItem,
        流年: this.liunianItem,
        流月: false
      })
    },
    // 选择流年
    selectLiunian(index) {
      this.liunianSelect = index
      this.liunianItem = this.liunianData[this.liunianSelect]
      // 重置流月
      this.liuyueSelect = null
      this.liuyueItem = {}
      this.$emit('change', {
        大运: this.dayunItem,
        流年: this.liunianItem,
        流月: false
      })
      console.log('选择流年：', {
        大运: this.dayunItem,
        流年: this.liunianItem,
        流月: false
      })
    },
    // 选择流月
    selectLiuyue(index) {
      // 重置流月
      this.liuyueSelect = index
      this.liuyueItem = this.liuyueData[this.liuyueSelect]
      this.$emit('change', {
        大运: this.dayunItem,
        流年: this.liunianItem,
        流月: this.liuyueSelect || this.liuyueSelect === 0 ? this.liuyueItem : false
      })
      console.log('选择流月：', {
        大运: this.dayunItem,
        流年: this.liunianItem,
        流月: this.liuyueSelect || this.liuyueSelect === 0 ? this.liuyueItem : false
      })
    },
    // 打开弹窗
    openDialog(val) {
      this.$emit('openDialog', val, '神煞')
    }
  }
}
</script>

<style lang="scss" scoped>
.page_view {
  // padding-bottom: 82px;

  .qiyun_view {
    margin: 16px 0;
    width: 375px;
    height: 49px;
    background: #fff;

    padding: 10px 15px;
    box-sizing: border-box;
    display: flex;
    justify-content: space-between;

    .left_view {
      color: #1e1e1eff;
      font-size: 12px;
      font-weight: 400;
      line-height: 12px;

      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .right_view {
      display: flex;
      align-items: center;
      text-align: right;
      color: #1e1e1eff;
      font-size: 12px;
      font-weight: 400;
      line-height: 12px;

      .qiyun-switch {
        margin-left: 10px;
      }

      .user_info {
        margin-right: 10px;

        .user_age {
          margin-bottom: 5px;
        }
      }

      img {
        display: block;
        width: 22px;
        height: 24px;
      }
    }
  }

  .list_box {
    margin-bottom: 15px;

    .list_title {
      // width: 100%;
      // height: 36px;
      // line-height: 36px;
      width: 37px;
      min-width: 37px;
      background-color: #fff;
      // padding: 0 15px;
      // box-sizing: border-box;
      color: #1e1e1eff;
      font-size: 14px;
      font-weight: 500;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      border-right: 1px solid #f4f7f9;
    }
    // 列表盒子
    .list_ul {
      width: 100%;
      //   height: 120px;
      overflow: hidden;
      overflow-x: scroll;
      display: flex;
      background-color: #fff;
      // 子项
      .list_li {
        width: 38px;
        min-width: 25px;
        height: 100%;
        display: flex;
        flex-direction: column;
        // 头部
        .il_header {
          height: 40px;
          width: 100%;
          // background-color: #f7f6f1;

          display: flex;
          justify-content: center;
          align-items: center;
          flex-direction: column;

          .header_top {
            color: #abb2c8;
            font-size: 11px;
            font-weight: 400;
            line-height: 11px;
          }

          .h_bottom {
            font-size: 11px;
            color: #1b2543;
          }

          .header_bottom {
            color: #abb2c8;
            font-size: 11px;
            font-weight: 400;
            line-height: 11px;
            margin-top: 6px;
          }
        }

        // 尾部
        .li_content {
          padding-bottom: 8px;
          //   padding-top: 12px;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          align-items: center;
          flex: 1;

          .content_top {
            flex: 1;
            display: flex;
            justify-content: center;
            padding-top: 10px;
            .top_left {
              color: #1e1e1eff;
              font-size: 16px;
              font-weight: 600;
              display: inline-block;
              flex: 0;
              margin-right: 1px;
            }

            .top_right {
              // color: #d14f49ff;
              color: #1b2543;
              font-size: 12px;
              font-weight: 500;
              line-height: 22px;
              display: inline-block;
              flex: 0;
            }
          }

          .content_bottom {
            // color: #999999ff;
            color: #1b2543;
            font-size: 11px;
            font-weight: 400;
            line-height: 11px;
            margin-top: 8px;
          }

          .liuyue-bottom {
            color: #d14f49 !important;
            font-weight: 500;
          }
        }

        // 选中颜色
        .active_li {
          // background-color: #d2b787;
          background-color: #1b2543;

          .white-text {
            color: #fff !important;
          }

          .content_bottom {
            // color: #1e1e1e;
            color: #fff;
          }

          .top_right {
            color: #fff !important;
          }

          .liuyue-bottom {
            color: #fff !important;
          }
        }

        .a_li {
          .header_top {
            color: #1b2543;
            font-weight: 500;
          }
          .header_bottom {
            color: #1b2543;
            font-weight: 500;
          }
        }
      }
    }
  }

  .detail_view {
    width: 100%;
    background-color: #fff;
    margin-bottom: 15px;

    .detail_title {
      width: 100%;
      height: 36px;
      line-height: 36px;
      padding: 0 15px;
      box-sizing: border-box;
      color: #1e1e1eff;
      font-size: 14px;
      font-weight: 500;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .content_row {
      display: flex;
      padding: 13px 15px 3px 0;
      box-sizing: border-box;
      font-size: 14px;
      font-weight: 500;

      .row_title {
        width: 58px;
        text-align: center;
        flex: none;
        color: #333333;
      }

      .row_list {
        display: flex;
        flex-wrap: wrap;

        .list_item {
          color: #7c8191;
          margin-right: 12px;
          margin-bottom: 10px;
          font-weight: 400;
        }
      }
    }
  }
}
</style>

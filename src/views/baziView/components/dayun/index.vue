<template>
  <div class="page_view">
    <!-- 起运 -->
    <div class="qiyun_view" @click="openDialog">
      <div class="left_view">
        <div>起运: {{ dataObj['起运'] }}</div>
        <div>交运: {{ dataObj['交运'] }}</div>
      </div>
      <div class="right_view">
        <div class="user_info">
          <div class="user_age">35岁</div>
          <div>
            司令：
            <span>癸</span>
          </div>
        </div>
        <img src="@/assets/img/bazi/today_icon.png" />
        <div class="qiyun-switch" v-if="isEdit">
          <CSwitch />
        </div>
      </div>
    </div>
    <!-- // 大运 -->
    <div class="list_box">
      <div class="list_title">
        <span>大运</span>
        <div class="qiyun-switch" v-if="isEdit">
          <CSwitch sizeType="middle" />
        </div>
      </div>
      <div class="list_ul">
        <div class="list_li" v-for="i in 20" :key="i">
          <div class="il_header">
            <div class="header_top">1995</div>
            <div class="header_bottom">1~7岁</div>
          </div>
          <div class="li_content" :class="{ active_li: i === 2 }">
            <div class="content_top">
              <div class="top_left">小运</div>
              <div class="top_right">伤伤</div>
            </div>
            <!-- <div class="content_bottom">辛巳</div> -->
          </div>
        </div>
      </div>
    </div>
    <!-- 流年 -->
    <div class="list_box">
      <div class="list_title">
        <span>流年</span>
        <div class="qiyun-switch" v-if="isEdit">
          <CSwitch sizeType="middle" />
        </div>
      </div>
      <div class="list_ul">
        <div class="list_li" v-for="i in 20" :key="i">
          <div class="il_header">
            <div class="header_top">2021</div>
            <!-- <div class="header_bottom">1~7岁</div> -->
          </div>
          <div class="li_content" :class="{ active_li: i === 2 }">
            <div class="content_top">
              <div class="top_left">小运</div>
              <div class="top_right">伤伤</div>
            </div>
            <div class="content_bottom">辛巳</div>
          </div>
        </div>
      </div>
    </div>
    <!-- 流月 -->
    <div class="list_box">
      <div class="list_title">
        <span>流月</span>
        <div class="qiyun-switch" v-if="isEdit">
          <CSwitch sizeType="middle" />
        </div>
      </div>
      <div class="list_ul">
        <div class="list_li" v-for="i in 20" :key="i">
          <div class="il_header">
            <div class="header_top">2/4</div>
            <div class="header_bottom">立春</div>
          </div>
          <div class="li_content" :class="{ active_li: i === 2 }">
            <div class="content_top">
              <div class="top_left">小运</div>
              <!-- <div class="top_right">伤伤</div> -->
            </div>
            <div class="content_bottom">辛巳</div>
          </div>
        </div>
      </div>
    </div>
    <!-- 四柱 -->
    <div class="detail_view" v-for="l in 3" :key="l">
      <div class="detail_title">
        <span>四柱神煞</span>
        <div class="qiyun-switch" v-if="isEdit">
          <CSwitch sizeType="middle" />
        </div>
      </div>
      <div class="detail_content">
        <div class="content_row" v-for="k in 3" :key="k">
          <div class="row_title">年柱</div>
          <div class="row_list">
            <div class="list_item" v-for="i in 6" :key="i">天乙贵人</div>
          </div>
        </div>
      </div>
    </div>
    <!-- 弹窗 -->
    <MyDialog ref="MyDialog" />
  </div>
</template>

<script>
import MyDialog from './components/dialog.vue'
import CSwitch from '@/components/switch.vue'

export default {
  components: {
    MyDialog,
    CSwitch
  },
  props: {
    isEdit: {
      type: Boolean,
      default: false
    },
    dataObj: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      isShow: false
    }
  },
  methods: {
    openDialog() {
      this.$refs.MyDialog.openModal()
    }
  }
}
</script>

<style lang="scss" scoped>
.page_view {
  background-color: #f5f7f9;
  padding-bottom: 82px;

  .qiyun_view {
    width: 375px;
    height: 49px;
    background: #f6f8faff;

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

        span {
          color: #7d9ff8;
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
      width: 100%;
      height: 36px;
      line-height: 36px;
      background-color: #fff;
      padding: 0 10px 0 15px;
      box-sizing: border-box;
      color: #1e1e1eff;
      font-size: 14px;
      font-weight: 500;
      display: flex;
      align-items: center;
      justify-content: space-between;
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
        width: 37.5px;
        min-width: 37.5px;
        height: 100%;
        display: flex;
        flex-direction: column;
        // 头部
        .il_header {
          height: 40px;
          width: 100%;
          background-color: #f7f6f1;

          display: flex;
          justify-content: center;
          align-items: center;
          flex-direction: column;

          .header_top {
            color: #999999ff;
            font-size: 11px;
            font-weight: 400;
            line-height: 11px;
          }

          .header_bottom {
            color: #1e1e1eff;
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
              color: #d14f49ff;
              font-size: 12px;
              font-weight: 500;
              line-height: 22px;
              display: inline-block;
              flex: 0;
            }
          }

          .content_bottom {
            color: #999999ff;
            font-size: 11px;
            font-weight: 400;
            line-height: 11px;
            margin-top: 8px;
          }
        }

        // 选中颜色
        .active_li {
          background-color: #d2b787;

          .content_bottom {
            color: #1e1e1e;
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
      padding: 0 10px 0 15px;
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
          color: #907051;
          margin-right: 12px;
          margin-bottom: 10px;
        }
      }
    }
  }
}
</style>

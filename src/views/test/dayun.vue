<template>
  <div class="page_view">
    <!-- // 大运 -->
    <div class="list_box">
      <div class="list_title">大运</div>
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
            <div class="content_bottom">辛巳</div>
          </div>
        </div>
      </div>
    </div>
    <!-- 流年 -->
    <div class="list_box">
      <div class="list_title">流年</div>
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
      <div class="list_title">流月</div>
      <div class="list_ul">
        <div class="list_li" v-for="i in 20" :key="i">
          <div class="il_header">
            <div class="header_top">2021</div>
            <div class="header_bottom">立春</div>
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
    <!-- 四柱 -->
  </div>
</template>

<script>
export default {}
</script>

<style lang="scss" scoped>
.page_view {
  background-color: #f5f7f9;

  .list_box {
    margin-bottom: 15px;

    .list_title {
      width: 100%;
      height: 36px;
      line-height: 36px;
      background-color: #fff;
      padding: 0 15px;
      box-sizing: border-box;

      color: #1e1e1eff;
      font-size: 14px;
      font-weight: 500;
    }
    // 列表盒子
    .list_ul {
      width: 100%;
      height: 120px;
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
            margin-bottom: 6px;
          }

          .header_bottom {
            color: #1e1e1eff;
            font-size: 11px;
            font-weight: 400;
            line-height: 11px;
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
            padding-top: 10px;
            .top_left {
              color: #1e1e1eff;
              font-size: 16px;
              font-weight: 600;
              display: inline-block;
              flex: 0;
              margin-right: 1px;
              margin-top: -1px; // 视觉上对齐
            }

            .top_right {
              color: #d14f49ff;
              font-size: 12px;
              font-weight: 500;
              display: inline-block;
              flex: 0;
            }
          }

          .content_bottom {
            color: #999999ff;
            font-size: 11px;
            font-weight: 400;
            line-height: 11px;
          }
        }

        // 选中颜色
        .active_li {
          background-color: #d2b787;
        }
      }
    }
  }
}
</style>

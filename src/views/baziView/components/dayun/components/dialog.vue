<template>
  <div class="dialog-wrap">
    <div class="dialog-cover" v-if="isShow"></div>
    <transition name="drop">
      <div class="dialog-content" v-if="isShow">
        <div class="view_box">
          <!-- 固定头部 -->
          <div class="dialog_header">
            <!-- 关闭按钮 -->
            <img class="close_icon" @click="closeModal" src="@/assets/img/bazi/close_icon.png" />
            <div class="title">{{ dataInfo.name }}</div>
          </div>
          <!-- // 滚动 -->
          <div class="content_box">
            <!-- // 类型 1-->
            <template v-if="type === 1">
              <!-- 说明 -->
              <div class="qa_box">
                <div class="qa_title">说明</div>
                <div class="qa_detail">{{ dataInfo.shuoming }}</div>
              </div>
              <!-- 古诀 -->
              <div class="qa_box">
                <div class="qa_title">古诀</div>
                <div class="qa_detail">{{ dataInfo.gujue }}</div>
              </div>
              <!-- 十神功能 -->
              <div class="qa_box">
                <div class="qa_title">十神功能</div>
                <div class="qa_detail">{{ dataInfo.shishen }}</div>
              </div>
            </template>
            <!-- // 类型 2 -->
            <template v-if="type === 2">
              <!-- 诗诀 -->
              <div class="qa_box">
                <div class="qa_title">诗诀</div>
                <div class="qa_detail">{{ dataInfo.shijue }}</div>
              </div>
              <!-- 查法 -->
              <div class="qa_box">
                <div class="qa_title">查法</div>
                <div class="qa_detail">{{ dataInfo.chafa }}</div>
              </div>
            </template>
            <!-- // 类型 3 -->
            <template v-if="type === 3">
              <!-- 说明 -->
              <div class="qa_box">
                <div class="qa_title">说明</div>
                <div class="qa_detail">{{ dataInfo.shuoming }}</div>
              </div>
              <!-- shuJi1 -->
              <div class="qa_box">
                <div class="qa_title">《渊海子平》</div>
                <div class="qa_detail">{{ dataInfo.shuJi1 }}</div>
              </div>
              <!-- shuJi2 -->
              <div class="qa_box">
                <div class="qa_title">《三命通会》</div>
                <div class="qa_detail">{{ dataInfo.shuJi2 }}</div>
              </div>
              <!-- shuJi3 -->
              <div class="qa_box">
                <div class="qa_title">《李虚中命书》</div>
                <div class="qa_detail">{{ dataInfo.shuJi3 }}</div>
              </div>
            </template>
            <!-- // 类型 4 -->
            <template v-if="type === 4">
              <!-- 说明 -->
              <div class="qa_box">
                <div class="qa_title">说明</div>
                <div class="qa_detail">{{ dataInfo.shuoming }}</div>
              </div>
              <!-- 诗诀 -->
              <div class="qa_box">
                <div class="qa_title">古诀</div>
                <div class="qa_detail">{{ dataInfo.gujue }}</div>
              </div>
              <!-- 查法 -->
              <div class="qa_box">
                <div class="qa_title">查法</div>
                <div class="qa_detail">{{ dataInfo.chafa }}</div>
              </div>
            </template>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
import { zhuXing as zhuXingData, xingYun as xingYunData, naYin as naYinData, shenSha as shenShaData } from '@/assets/js/baziData'
export default {
  data() {
    return {
      isShow: false,
      scrollTop: undefined, // 距离顶端的值
      className: 'modalOpen', // 类名

      // 类型
      // 1. 主星、副星， 2. 星运、自坐， 3. 纳音， 4. 神煞
      type: 1,
      dataInfo: {}
    }
  },
  methods: {
    // 打开弹层 要做的事
    afterOpen() {
      this.scrollTop = document.scrollingElement.scrollTop
      document.body.classList.add(this.className)
      document.body.style.top = `-${this.scrollTop}px`
    },
    //弹层关闭之前 要做的事
    beforeClose() {
      document.body.classList.remove(this.className)
      document.scrollingElement.scrollTop = this.scrollTop
    },
    // 打开弹窗
    openModal(val, type) {
      this.type = this.checkType(val, type)

      this.isShow = true
      this.afterOpen()
    },
    // 关闭弹窗
    closeModal() {
      this.isShow = false
      this.beforeClose()
    },
    checkType(val, type) {
      switch (type) {
        case '主星':
        case '副星':
          this.dataInfo = zhuXingData.find((el) => el.name === val) || {}
          return 1
        case '星运':
        case '自坐':
          this.dataInfo = xingYunData.find((el) => el.name === val) || {}
          return 2
        case '纳音':
          this.dataInfo = naYinData.find((el) => el.name === val) || {}
          return 3
        case '神煞':
          this.dataInfo = shenShaData.find((el) => el.name === val) || {}
          return 4
      }
    }
  }
}
</script>
<style scoped lang="scss">
.drop-enter-active {
  transition: all 0.2s ease;
}
.drop-leave-active {
  transition: all 0.3s ease;
}
.drop-enter {
  opacity: 0;
  transform: scale(0);
}
.drop-leave-active {
  opacity: 0;
  transform: scale(0);
}
.dialog-wrap {
  position: fixed;
  width: 100%;
  height: 100%;
}
.dialog-cover {
  background: #000;
  opacity: 0.6;
  position: fixed;
  z-index: 998;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}
.dialog-content {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 999;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0 40px;
  box-sizing: border-box;
}
.dialog-close {
  position: absolute;
  right: 5px;
  top: 5px;
  width: 20px;
  height: 20px;
  text-align: center;
  cursor: pointer;
}
.dialog-close:hover {
  color: #4fc08d;
}

.view_box {
  width: 100%;
  border-radius: 16px;
  padding-bottom: 25px;
  background: #ffffffff;
  position: relative;

  .dialog_header {
    position: relative;

    .close_icon {
      width: 24px;
      height: 24px;
      position: absolute;
      top: 15px;
      right: 15px;
    }
    .title {
      color: #1e1e1eff;
      font-size: 16px;
      font-weight: 600;
      text-align: center;
      padding-top: 25px;
      padding-bottom: 25px;
    }
  }

  .content_box {
    max-height: 548px;
    overflow: scroll;

    .qa_box {
      padding: 0 20px;
      box-sizing: border-box;
      margin-bottom: 10px;
      .qa_title {
        color: #333333ff;
        font-weight: 600;
        line-height: 22px;
        font-size: 14px;
      }
      .qa_detail {
        color: #333333ff;
        font-weight: 400;
        line-height: 22px;
        font-size: 12px;
        white-space: pre-line;
      }
    }
  }
}
</style>

<style>
.modalOpen {
  position: fixed;
  width: 100%;
}
</style>

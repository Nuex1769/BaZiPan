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
            <!-- 诗决 -->
            <div class="qa_box">
              <div class="qa_title">诗决</div>
              <div class="qa_detail">{{ dataInfo.shijue }}</div>
            </div>
            <!-- 查法 -->
            <div class="qa_box">
              <div class="qa_title">查法</div>
              <div class="qa_detail">{{ dataInfo.chafa }}</div>
            </div>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
export default {
  data() {
    return {
      isShow: false,
      scrollTop: undefined, // 距离顶端的值
      className: 'modalOpen', // 类名
      dataInfo: {
        name: '长生',
        shijue: '长生管取命长荣，时日重临主性灵；\n更得吉时相会遇，少年及第入王庭。\n长生若也得相逢，生下须招祖业隆；\n父母妻儿无克陷，安然享福保初终。\n\n ——《渊海子平》',
        chafa:
          '以日干查四地支\n\n甲日见亥、乙日见午、丙日见寅、丁日见酉、戊日见寅、己日见酉、庚日见巳、辛日见子、壬日见申、癸日见卯。以日干查四地支\n\n甲日见亥、乙日见午、丙日见寅、丁日见酉、戊日见寅、己日见酉、庚日见巳、辛日见子、壬日见申、癸日见卯。以日干查四地支\n\n甲日见亥、乙日见午、丙日见寅、丁日见酉、戊日见寅、己日见酉、庚日见巳、辛日见子、壬日见申、癸日见卯。以日干查四地支\n\n甲日见亥、乙日见午、丙日见寅、丁日见酉、戊日见寅、己日见酉、庚日见巳、辛日见子、壬日见申、癸日见卯。以日干查四地支\n\n甲日见亥、乙日见午、丙日见寅、丁日见酉、戊日见寅、己日见酉、庚日见巳、辛日见子、壬日见申、癸日见卯。'
      }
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
    openModal() {
      this.isShow = true
      this.afterOpen()
    },
    // 关闭弹窗
    closeModal() {
      this.isShow = false
      this.beforeClose()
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
  z-index: 5;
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
  z-index: 10;
  display: flex;
  justify-content: center;
  align-items: center;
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
  width: 295px;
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

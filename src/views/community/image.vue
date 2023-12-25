<template>
  <div class="bazi-view">
    <div class="promulgator-box">
      <img class="promulgator-avatar" src="https://img01.yzcdn.cn/vant/cat.jpeg" alt="" srcset="" />
      <div class="promulgator-info">
        <p class="promulgator-name">孟先生随笔</p>
        <p class="p-time">2023.7.11 12:23:34</p>
      </div>
    </div>
    <div class="community-box">
      <div class="image-swiper">
        <div class="swiper-container">
          <div class="swiper-wrapper">
            <div class="swiper-slide" v-for="(item, index) in 3" :key="index">
              <img v-if="index > 0" src="https://img01.yzcdn.cn/vant/cat.jpeg" alt="" />
              <img v-else src="https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/dev1x8.jpg" alt="" />
            </div>
          </div>
          <div class="swiper-pagination"></div>
        </div>
      </div>
      <!-- 社区动态内容 -->
      <div class="community-content">
        <p class="c-title">动态标题排盘讨论</p>
        <p class="c-content">各位老师帮忙看一下呗～ 动态内容动态内容动态内容动态内容 动态内容动态内容</p>
        <div class="topic-box">
          <div class="topic">#论盘</div>
        </div>
      </div>
      <!-- 评论 -->
      <div class="community-eval">
        <p class="eval-count">评论（20）</p>
        <div class="eval-item" v-for="item in 3" :key="item">
          <img class="e-avatar" src="https://img01.yzcdn.cn/vant/cat.jpeg" alt="" srcset="" />
          <div class="e-content">
            <div class="e-user-info">
              <div class="e-info">
                <span class="e-name">小米</span>
                <div class="teacher-icon">老师</div>
                <img class="auth" src="@/assets/img/community/auth-icon.png" alt="" srcset="" />
              </div>
              <div class="like-box">
                <img class="like" src="@/assets/img/community/like-icon.png" alt="" srcset="" />
                <span class="like-count">0</span>
              </div>
            </div>
            <div class="eval-content">我愿将歌化作风，聆听朗朗的春声。我愿将歌化作风，聆听朗朗的春声。我愿将歌化作风，聆听朗朗的春声。</div>
            <div class="e-tool">
              <span>2分钟前</span>
              <div>马上咨询</div>
            </div>
          </div>
        </div>
      </div>
      <!-- 评论 -->
      <div class="eval-tool-box">
        <div class="eval-input">写下评论...</div>
        <div class="e-tool-box">
          <div class="e-tool-item">
            <img src="@/assets/img/community/like-icon.png" alt="" srcset="" />
            222
          </div>
          <div class="e-tool-item">
            <img src="@/assets/img/community/msg-icon.png" alt="" srcset="" />
            222
          </div>
          <div class="e-tool-item">
            <img src="@/assets/img/community/collect-icon.png" alt="" srcset="" />
            222
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Swiper from 'swiper'

export default {
  data() {
    return {
      taskSwiper: null,
      bIcon: require('@/assets/img/common/b-icon.png'),
      gIcon: require('@/assets/img/common/g-icon.png')
    }
  },
  created() {},
  mounted() {
    this.taskSwiper = new Swiper('.swiper-container', {
      watchSlidesProgress: true,
      watchSlidesVisibility: true,
      pagination: '.swiper-pagination',
      paginationType: 'bullets'
    })
  },
  methods: {
    download() {
      window.location = 'https://zhenlingcn.com/h5/'
    },
    onSwiper(swiper) {
      console.log(swiper)
    },
    onSlideChange() {
      console.log('slide change')
    }
  }
}
</script>

<style lang="scss" scoped>
p {
  margin: 0;
}

.swiper-pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  height: auto;
  z-index: 3;

  ::v-deep .swiper-pagination-bullet {
    display: inline-block;
    width: 5px;
    height: 5px;
    background: #ebebeb;
    border-radius: 50%;
    margin-left: 4px;
  }

  :v-deep .swiper-pagination-bullet:first-child {
    margin-left: 0;
  }

  ::v-deep .swiper-pagination-bullet-active {
    background: #05e593;
  }
}

.swiper-container {
  width: 100%;
  height: auto;
  overflow: hidden;
  -webkit-overflow-scrolling: touch;
}
.swiper-wrapper {
  width: 100%;
  height: auto;
  display: flex;
}
.swiper-slide {
  flex: 0 0 100%;
  display: flex;
  align-items: center;
  width: 100%;
  height: 100%;

  img {
    width: 100%;
    height: 420px;
    object-fit: scale-down;
  }
}

.promulgator-box {
  display: flex;
  height: 44px;
  align-items: center;
  background: #fff;
  padding: 0 12px;
  box-sizing: border-box;

  .promulgator-avatar {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    margin-right: 8px;
  }

  .promulgator-name {
    color: #000000cc;
    font-size: 14px;
    font-weight: 500;
  }

  .p-time {
    color: #00000066;
    font-size: 10px;
  }
}

.community-box {
  background: #ffffff;
}

.community-content {
  padding: 16px;
  box-sizing: border-box;

  .c-title {
    color: #1b2543;
    font-size: 18px;
    font-weight: 500;
    margin-bottom: 12px;
  }

  .c-content {
    color: #1b2543;
    font-size: 16px;
    font-weight: 400;
    white-space: pre-wrap;
  }

  .topic-box {
    margin-top: 8px;
    display: flex;
    align-items: center;

    .topic {
      color: #1b2543;
      font-size: 14px;
      padding: 6px 16px;
      border-radius: 32px;
      background: #f4f7f9;
    }
  }
}

.community-eval {
  padding: 16px 16px 90px;
  box-sizing: border-box;

  .eval-count {
    color: #1b2543;
    font-size: 16px;
    font-weight: 600;
  }

  .eval-item {
    padding: 12px 0 15px;
    display: flex;
    border-bottom: 1px solid #f8f8f8;

    .e-avatar {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      margin-right: 8px;
    }

    .e-user-info {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .e-info {
      display: flex;
      align-items: center;
    }

    .e-name {
      color: #7c8191;
      font-size: 14px;
    }

    .teacher-icon {
      margin-left: 4px;
      color: #ffffff;
      font-size: 9px;
      font-weight: 500;
      background: #ff9900;
      border-radius: 14px;
      padding: 2px 4px;
    }

    .auth {
      margin-left: 4px;
      width: 55px;
      height: 16px;
    }

    .like-box {
      display: flex;
      align-items: center;
    }

    .like {
      width: 18px;
      height: 18px;
    }

    .like-count {
      margin-left: 4px;
      color: #000000cc;
      font-size: 12px;
      font-weight: 500;
    }
  }

  .eval-item:last-child {
    border: none;
  }
}

.e-tool {
  margin-top: 4px;
  display: flex;
  align-items: center;
  justify-content: space-between;

  span {
    color: #0000004d;
    font-size: 12px;
  }

  div {
    padding: 8px 12px;
    border-radius: 32px;
    background: linear-gradient(90deg, #ff6d9e 0%, #ff5469 100%);
    color: #ffffff;
    font-size: 12px;
    font-weight: 600;
  }
}

.eval-tool-box {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 84px;
  padding: 8px 16px 42px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #ffffff;

  .eval-input {
    color: #abb2c8;
    font-size: 12px;
    flex: 0 0 128px;
    height: 34px;
    border-radius: 34px;
    background: #f3f4f8;
    display: flex;
    align-items: center;
    padding-left: 16px;
    box-sizing: border-box;
  }

  .e-tool-box {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
  }

  .e-tool-item {
    display: flex;
    align-items: center;
    margin-left: 20px;
    color: #1b2543;
    font-size: 14px;
    font-weight: 500;

    img {
      width: 24px;
      height: 24px;
      margin-right: 4px;
    }
  }

  .e-tool-item:first-child {
    margin-left: 0;
  }
}
</style>

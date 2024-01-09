<template>
  <div class="bazi-view">
    <div class="promulgator-box">
      <img class="promulgator-avatar" :src="detailData.avatar" alt="" srcset="" />
      <div class="promulgator-info">
        <p class="promulgator-name">{{ detailData.nickname }}</p>
        <p class="p-time">{{ detailData.addTime_ }}</p>
      </div>
    </div>
    <div class="community-box">
      <div class="image-swiper">
        <div class="swiper-container">
          <div class="swiper-wrapper">
            <div class="swiper-slide" v-for="item in mediaUrls" :key="item">
              <img :src="item" alt="" />
            </div>
          </div>
          <div class="swiper-pagination" v-if="mediaUrls.length > 1"></div>
        </div>
      </div>
      <!-- 社区动态内容 -->
      <div class="community-content" :class="{ minPadding: topicList.length }">
        <p class="c-title">{{ detailData.title }}</p>
        <p class="c-content" v-html="detailData.content"></p>
        <div class="topic-box">
          <div class="topic" v-for="t in topicList" :key="t.id">{{ t.title_ }}</div>
        </div>
      </div>
      <!-- 评论 -->
      <div class="community-eval">
        <p class="eval-count">评论（{{ commentList.length }}）</p>
        <div class="eval-item" v-for="item in commentList" :key="item.id">
          <img class="e-avatar" :src="item.avatar" alt="" srcset="" />
          <div class="e-content">
            <div class="e-user-info">
              <div class="e-info">
                <span class="e-name">{{ item.nickname }}</span>
                <div class="teacher-icon" v-if="item.forTeacher">老师</div>
                <img class="auth" v-if="item.forTeacher" src="@/assets/img/community/auth-icon.png" alt="" srcset="" />
              </div>
              <div class="like-box" @click="download">
                <img class="like" src="@/assets/img/community/like-icon.png" alt="" srcset="" />
                <span class="like-count">{{ tranNumber(item.likeNum) }}</span>
              </div>
            </div>
            <div class="eval-content">{{ item.content }}</div>
            <div class="e-tool">
              <span>{{ item.addTime_ }}</span>
              <div v-if="item.forTeacher" @click="download(1)">马上咨询</div>
            </div>
          </div>
        </div>
        <div class="no-data" v-if="!commentList.length">
          <img src="@/assets/img/community/no-data.png" alt="" srcset="" />
          <span>还没有任何的评论呢～</span>
        </div>
      </div>
      <!-- 评论 -->
      <div class="eval-tool-box">
        <div class="eval-input" @click="download">写下评论...</div>
        <div class="e-tool-box">
          <div class="e-tool-item" @click="download">
            <img src="@/assets/img/community/like-icon.png" alt="" srcset="" />
            {{ tranNumber(detailData.likeNum) }}
          </div>
          <div class="e-tool-item" @click="download">
            <img src="@/assets/img/community/msg-icon.png" alt="" srcset="" />
            {{ tranNumber(detailData.commentNum) }}
          </div>
          <div class="e-tool-item" @click="download">
            <img src="@/assets/img/community/collect-icon.png" alt="" srcset="" />
            {{ tranNumber(detailData.collectNum) }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Swiper from 'swiper'
import { tranNumber } from '@/utils/utils'
import { blessArticleDetail, blessArticleCommentList } from '@/api/zl_page'
export default {
  data() {
    return {
      taskSwiper: null,
      detailData: {},
      mediaUrls: [],
      topicList: [],
      commentList: [],
      inviteCode: ''
    }
  },
  created() {
    let query = this.$route.query
    let id = this.$route.params.id || query.articleId
    this.inviteCode = query.inviteCode || ''
    this.getBlessArticleDetail(id)
    this.getCommentList(id)
  },
  methods: {
    getBlessArticleDetail(id) {
      blessArticleDetail({ id }).then((res) => {
        if (res.status == 'OK') {
          this.detailData = res.data
          this.mediaUrls = res.data.mediaUrls
          this.topicList = res.data.topicList || []
          new Swiper('.swiper-container', {
            pagination: '.swiper-pagination',
            observer: true, //修改swiper自己或子元素时，自动初始化swiper
            observeParents: true //修改swiper的父元素时，自动初始化swiper
          })
        }
      })
    },
    // 评论
    getCommentList(id) {
      let params = {
        articleId: id,
        'page.size': 5
      }
      blessArticleCommentList(params).then((res) => {
        if (res.status == 'OK') {
          this.commentList = res.data.list
        }
      })
    },
    tranNumber(num) {
      return tranNumber(num, 1)
    },
    download(consult) {
      if (consult) {
        window.location = `${this.$prot.VUE_APP_ZL_DOWNLOAD}?articleId=${this.detailData.id}&type=image${this.inviteCode ? '&inviteCode=' + this.inviteCode : ''}`
      } else {
        window.location = `${this.$prot.VUE_APP_ZL_DOWNLOAD}${this.inviteCode ? '?inviteCode=' + this.inviteCode : ''}`
      }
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
  margin-top: 8px;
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
  margin-bottom: 8px;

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
    flex-wrap: wrap;

    .topic {
      white-space: nowrap;
      color: #1b2543;
      font-size: 14px;
      padding: 6px 16px;
      border-radius: 32px;
      background: #f4f7f9;
      margin-right: 10px;
      margin-bottom: 10px;
    }

    .topic:last-child {
      margin-right: 0;
    }
  }
}

.minPadding {
  padding: 16px 16px 6px;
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

    .e-content {
      flex: 1;
    }

    .e-user-info {
      width: 100%;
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

.no-data {
  padding: 30px 0;
  width: 100%;
  height: 240px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  img {
    width: 180px;
    height: 180px;
  }

  span {
    margin-top: 5px;
    font-size: 14px;
    color: #00000033;
  }
}
</style>

<template>
  <div class="video-page">
    <video
      v-if="videoUrl"
      ref="video"
      preload
      @ended="ended"
      @pause="onPause"
      @play="onPlay"
      @canplay="canplay"
      @playing="playing"
      @waiting="waiting"
      @timeupdate="playerTimeupdate"
      @click="player"
      :src="videoUrl"
      :poster="videoUrl + '?x-oss-process=video/snapshot,t_1,f_png,w_0,h_0,ar_auto,m_fast'"
    ></video>
    <div class="loading-box" v-if="loading">
      <van-loading type="spinner" />
    </div>
    <div class="play-btn" v-else-if="paused" @click="player"></div>
    <div class="video-tool" @click="download">
      <div class="tool-item">
        <img src="@/assets/img/community/ico_pl-normal.png" alt="" />
        <span>{{ tranNumber(detailData.collectNum) }}</span>
      </div>
      <div class="tool-item">
        <img src="@/assets/img/community/ico_love.png" alt="" />
        <span>{{ tranNumber(detailData.likeNum) }}</span>
      </div>
      <div class="tool-item">
        <img src="@/assets/img/community/ico_comments.png" alt="" />
        <span>{{ tranNumber(detailData.commentNum) }}</span>
      </div>
      <div class="tool-item">
        <img src="@/assets/img/community/ico_share.png" alt="" />
        <span>分享</span>
      </div>
    </div>
    <div class="progress-box">
      <div class="progress" :style="{ width: progress }"></div>
    </div>
    <!-- <div class="author-info-box">
      <img :src="detailData.avatar" alt="" />
      <div class="author-info">
        <p class="author-name">{{ detailData.nickname }}</p>
        <p class="author-introduce">{{}}</p>
      </div>
      <div class="attention-btn">去看看</div>
    </div> -->
    <div class="video-info">
      <div class="video-content">
        <div class="author-avatar">
          <img :src="detailData.avatar" alt="" />
          <p>{{ detailData.nickname }}</p>
        </div>
        <div class="introduce-box">
          <p class="introduce" v-html="detailData.content"></p>
          <span class="unfold" v-if="detailData.content && detailData.content.length > 20" @click="download">展开</span>
        </div>
      </div>
      <div class="eval-input" @click="download">写下评论...</div>
    </div>
    <div class="top-overlay"></div>
    <div class="bottom-overlay"></div>
  </div>
</template>

<script>
import { Loading } from 'vant'
import { blessArticleDetail } from '@/api/zl_page'
import { tranNumber } from '@/utils/utils'
import { isIos } from '@/utils'

export default {
  components: {
    vanLoading: Loading
  },
  data() {
    return {
      detailData: {},
      paused: true,
      duration: 0, // 总时长
      currentTime: 0, // 当前播放时长
      videoUrl: '',
      loading: true,
      inviteCode: ''
    }
  },
  created() {
    let query = this.$route.query
    let id = this.$route.params.id || query.articleId
    this.inviteCode = this.$route.query.inviteCode || ''
    this.getBlessArticleDetail(id)
  },
  computed: {
    progress() {
      let p = parseInt((this.currentTime / this.duration) * 100) + '%'
      return p
    }
  },
  methods: {
    // 获取详情
    getBlessArticleDetail(id) {
      blessArticleDetail({ id }).then((res) => {
        if (res.status == 'OK') {
          this.detailData = res.data
          this.detailData.content = this.removeTags(this.detailData.content)
          this.videoUrl = res.data.mediaUrls[0]
          if (isIos()) {
            setTimeout(() => {
              this.$refs.video.load()
              this.loading = false
            }, 200)
          }
        }
      })
    },
    // 取html字符串的第一段文字
    removeTags(str) {
      if (str.indexOf('/>') >= 0) {
        let str2 = str.split('/>')[0]
        str2 = str2 + '/>'
        return str2.replace(/<[^>]+>/g, '') // 使用正则表达式将所有HTML/XML标签替换为空字符串
      } else {
        return str
      }
    },
    // 当浏览器可以开始播放音频/视频时触发。
    canplay() {
      console.log('canplay')
      // 获取总时长
      this.duration = this.$refs.video.duration
      this.loading = false
    },
    // 当音频/视频在因缓冲而暂停或停止后已就绪时触发。
    playing() {
      this.loading = false
    },
    // 当视频由于需要缓冲下一帧而停止时触发。
    waiting() {
      this.loading = true
    },
    // 控制播放暂停
    player() {
      let paused = this.$refs.video.paused
      console.log(paused)
      if (paused) {
        this.$refs.video.play()
      } else {
        this.$refs.video.pause()
      }
      // this.paused = !paused
    },
    onPause() {
      this.paused = true
    },
    onPlay() {
      this.paused = false
    },
    // 播放中
    playerTimeupdate() {
      this.currentTime = this.$refs.video.currentTime
    },
    // 播放结束
    ended() {
      this.paused = true
    },
    tranNumber(num) {
      return tranNumber(num, 1)
    },
    download(consult) {
      if (consult) {
        window.location = `${this.$prot.VUE_APP_ZL_DOWNLOAD}?articleId=${this.detailData.id}&type=video${this.inviteCode ? '&inviteCode=' + this.inviteCode : ''}`
      } else {
        window.location = `${this.$prot.VUE_APP_ZL_DOWNLOAD}${this.inviteCode ? '?inviteCode=' + this.inviteCode : ''}`
      }
    }
  }
}
</script>

<style lang="scss">
p {
  margin: 0;
}

.play-btn {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translateX(-50%) translateY(-50%);
  width: 48px;
  height: 48px;
  background: url('@/assets/img/community/play-btn.png') no-repeat center;
  background-size: 100% 100%;
}

.loading-box {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translateX(-50%) translateY(-50%);
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.video-page {
  width: 100%;
  height: 100%;
  overflow: hidden;

  video {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: scale-down;
    background: #000000;
  }
}

.video-tool {
  position: absolute;
  right: 0;
  bottom: 0;
  width: 60px;
  height: 100%;
  padding-right: 16px;
  padding-bottom: 173px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  z-index: 3;

  .tool-item {
    margin-top: 24px;
    display: flex;
    flex-direction: column;
    align-items: center;

    img {
      width: 36px;
      height: 36px;
    }

    span {
      margin-top: 4px;
      font-size: 14px;
      font-weight: 500;
      color: #ffffff;
    }
  }

  .tool-item:first-child {
    margin-top: 0;
  }
}

.progress-box {
  width: 100%;
  height: 1px;
  position: absolute;
  bottom: 84px;
  left: 0;
  background: rgba($color: #ffffff, $alpha: 0.12);
  z-index: 3;

  .progress {
    width: 0;
    height: 1px;
    background: rgba($color: #ffffff, $alpha: 0.2);
  }
}

.video-info {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 84px;
  background: rgba($color: #000000, $alpha: 0.4);
  padding: 8px 16px 42px;
  box-sizing: border-box;
  z-index: 3;

  .eval-input {
    position: absolute;
    top: 8px;
    left: 16px;
    width: calc(100% - 32px);
    display: flex;
    align-items: center;
    padding-left: 16px;
    box-sizing: border-box;
    height: 34px;
    border-radius: 34px;
    background: #ffffff1f;
    color: rgba($color: #ffffff, $alpha: 0.5);
    font-size: 12px;
  }
}

.author-info-box {
  width: 263px;
  height: 72px;
  border-radius: 8px;
  background: #00000080;
  display: flex;
  align-items: center;
  padding: 0 12px 0 8px;
  box-sizing: border-box;
  position: absolute;
  bottom: 193px;
  left: 16px;

  img {
    width: 56px;
    height: 56px;
    border-radius: 8px;
    margin-right: 8px;
  }

  .author-info {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;

    .author-name {
      color: #ffffff;
      font-size: 14px;
      font-weight: 500;
    }

    .author-introduce {
      color: rgba($color: #ffffff, $alpha: 0.5);
      font-size: 11px;
      text-overflow: -o-ellipsis-lastline;
      overflow: hidden; //溢出内容隐藏
      text-overflow: ellipsis; //文本溢出部分用省略号表示
      display: -webkit-box; //特别显示模式
      -webkit-line-clamp: 2; //行数
      line-clamp: 2;
      -webkit-box-orient: vertical; //盒子中内容竖直排列
      word-break: break-all;
    }
  }

  .attention-btn {
    flex: 0 0 60px;
    height: 29px;
    border-radius: 40px;
    background: #05e593;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #ffffff;
    font-size: 12px;
    font-weight: 500;
  }
}

.video-content {
  position: relative;
  transform: translateY(calc(-100% - 20px));

  .author-avatar {
    display: flex;
    align-items: center;
    margin-bottom: 12px;

    img {
      width: 35px;
      height: 35px;
      border: 1px solid #fff;
      margin-right: 8px;
      border-radius: 50%;
    }

    p {
      color: #ffffff;
      font-size: 16px;
      font-weight: 500;
    }
  }

  .introduce-box {
    display: flex;
    align-items: center;
  }

  .introduce {
    white-space: nowrap;
    max-width: 258px;
    display: inline-block;
    color: #ffffff;
    font-size: 14px;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .unfold {
    color: #05e593;
    font-size: 14px;
    font-weight: 600;
  }
}

.top-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 148px;
  background: #00000063;
  backdrop-filter: blur(10px);
}

.bottom-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 193px;
  background: #00000063;
  backdrop-filter: blur(10px);
  z-index: 1;
}
</style>
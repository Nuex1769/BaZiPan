<template>
  <div class="video-page">
    <video src="https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/uni-app-video-courses.mp4"></video>
    <div class="video-tool">
      <div class="tool-item">
        <img src="@/assets/img/community/ico_pl-normal.png" alt="" />
        <span>222</span>
      </div>
      <div class="tool-item">
        <img src="@/assets/img/community/ico_love.png" alt="" />
        <span>222</span>
      </div>
      <div class="tool-item">
        <img src="@/assets/img/community/ico_comments.png" alt="" />
        <span>222</span>
      </div>
      <div class="tool-item">
        <img src="@/assets/img/community/ico_share.png" alt="" />
        <span>222</span>
      </div>
    </div>
    <div class="progress-box">
      <div class="progress"></div>
    </div>
    <div class="author-info-box">
      <img src="https://img01.yzcdn.cn/vant/cat.jpeg" alt="" />
      <div class="author-info">
        <p class="author-name">欧阳二狗</p>
        <p class="author-introduce">个人介绍的文案资深命理师，易学世家个人介绍的文案资深命理师，易学世家</p>
      </div>
      <div class="attention-btn">去看看</div>
    </div>
    <div class="video-info">
      <div class="video-content">
        <div class="author-avatar">
          <img src="https://img01.yzcdn.cn/vant/cat.jpeg" alt="" />
          <p>欧阳二狗</p>
        </div>
        <p class="introduce">你的一生运势如何?未来几年是否会发财...</p>
        <span class="unfold">展开</span>
      </div>
      <div class="eval-input">写下评论...</div>
    </div>
  </div>
</template>

<script>
export default {}
</script>

<style lang="scss">
p {
  margin: 0;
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
  background: #ffffff1f;

  .progress {
    width: 20%;
    height: 1px;
    background: #ffffff33;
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

  .introduce {
    display: inline;
    color: #ffffff;
    font-size: 14px;
  }

  .unfold {
    color: #05e593;
    font-size: 14px;
    font-weight: 600;
  }
}
</style>
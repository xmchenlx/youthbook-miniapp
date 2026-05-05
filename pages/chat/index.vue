<template>
  <view class="base-box">
    <van-nav-bar fixed
                 left-text=""
                 left-arrow
                 @clickLeft="onClickLeft"
                 customStyle="background-color:transparent"
                 :border='false' />
    <view class="header-container">
      <view class="header">
        <text class="title-text">瞬间定格</text>
        <text class="title-sub-text">当时只道是寻常</text>

        <i class="iconfont icon-a-ziyuan149 btn-icon header-icon"></i>
      </view>
    </view>
    <view class="user-know-box"
          v-if="isShowUserKnow">
      <!-- <view class="title">注意</view> -->
      <button class="btn"
              @click="isShowUserKnow=!isShowUserKnow">×</button>
      <text>
        🔔🔔这里是收集了以往「群聊瞬间」的版块，内容基于真实记录有所改动！在浏览之前，请您悉知：板块中可能藏着各种小彩蛋，你可以尽情的去尝试触发它，除了让你想起曾经的瞬间，他不会对你现有的任何东西产生影响，请放心阅读🥰
      </text>
    </view>
    <view class="content-container">

      <view v-if="isLoading||errorText.length"
            class="loading-box">
        <van-loading v-if="isLoading"
                     vertical>正在拉取以前的群聊瞬间列表</van-loading>
        <van-empty v-if="errorText.length"
                   :description="errorText"></van-empty>
      </view>
      <van-row gutter='24'
               class="chat-list"
               v-else>
        <van-col :span='24'
                 v-for="(item,index) in dataList"
                 :key="item.id"
                 class="chat-item-wrapper">
          <view class="chat-item"
                @click="handleGoDetailPage(item)"
                :class="{lock:item.status!=1}"
                :style="{ animationDelay: `${index / 10 + 1}s` }">
            <view style="padding: 10rpx;">
              <image fit="cover"
                     style="border-radius: 12rpx;width: 200rpx;height: 100%"
                     :src="getImageUrl(item.chatHeadImagePath)"
                     mode="aspectFill"></image>
            </view>
            <view class="text-box">
              <text class="number-back">CHAT MEMORIES</text>
              <text class="title">{{item.chat_title}}</text>
              <text class="date">{{item.chat_time}}</text>
              <text class="desc"></text>
            </view>
          </view>
        </van-col>
        <van-col :span="24">
          <van-divider contentPosition="center">暂时就发现这些瞬间啦!</van-divider>
        </van-col>
      </van-row>

    </view>

  </view>

</template>

<script>
import mixinBasicPage from '@/pages/mixins/basicPage'
import mixins from '../mixins.js'
import db from '../../utils/db/index'
export default {
  mixins: [mixins, mixinBasicPage],
  data() {
    return {
      dataList: [],
      isShowUserKnow: true,
    }
  },
  mounted() {
    this.loadChatListData()
  },
  methods: {
    getImageUrl(filename) {
      return `http://classzone.forever1303.top/chathead/${filename}`
    },
    loadChatListData() {
      // get('/activity/chatInfo/list', {
      // 	pageNum: 1,
      // 	pageSize: 1000,
      // 	isDisplayed:1
      // })
      db.chat_info
        .getChatInfoList()
        .then((res) => {
          console.log('res', res)
          this.dataList = res.data.rows
          if (res.data.rows.length == 0) {
            this.errorText = '暂时没有可阅览的群聊信息，下次再来吧！'
          }
        })
        .catch((e) => {
          this.errorText = e.message
        })
        .finally(() => {
          this.isLoading = false
        })
    },
    onClickLeft() {
      // uni.navigateTo({
      // 	url: '/pages/video/index',
      // })
      uni.navigateBack()
    },
    handleGoDetailPage(item) {
      if (item.status != 1) {
        uni.vibrateLong({})
        uni.showToast({
          icon: 'none',
          title: '该瞬间暂未开放，敬请期待！',
          duration: 4000,
        })
      } else {
        uni.vibrateShort({})
        uni.navigateTo({
          url: '/pages/chatMessage/index?data=' + JSON.stringify(item),
        })
      }
    },
  },
}
</script>

<style scoped lang="scss">
@import url(../mixin.css);
@import './index.scss';
$theme-first: #fbed96;
$theme-second: #abecd6;
</style>
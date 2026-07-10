<template>
	<view class="video-detail-container">
		<van-nav-bar fixed left-text="返回" left-arrow @clickLeft="onClickLeft" customStyle="background-color:transparent"
			:border='false' />
		<view v-if="isLoading||errorText.length" class="loading-box">
			<van-loading v-if="isLoading" vertical>正在拉取文章数据</van-loading>
			<van-empty v-if="errorText.length" :description="errorText"></van-empty>
		</view>
		<view v-else>
			<view class="header">
				<view class="info cell-back">
					<text class="title">{{articleObj.title}}</text>
					<!-- <text>{{articleObj.coverImage}}</text> -->
				</view>
				<van-image width="100%" height="100%" fit='cover' v-if="articleObj.coverImage"
					:src="articleObj.coverImage" class="cover-image" />
			</view>

			<view class="cell-back">
				<view class="content" v-html="articleObj.content" />
				<view class="copy">
					{{articleObj.tags}}
				</view>
			</view>
			<view class="video-container">
				<view class="wave-box cell-back">
					<view class="wave"></view>
					
				</view>
				<!-- 视频号 -->
				<view class="cd-box">
					<van-image @click="handlePlayVideo" class="cd-cover" width="100" height="100" round fit="cover"
						:src="cdCoverUrl" />
					<!-- <view>
						<view class="title">2016毕业纪念光碟</view>
						<view class="title">2023全新剪辑</view>
					</view> -->
					<!-- <channel-video :feedId="feedId" :finderUserName="finderUserName" @error="binderror"></channel-video> -->
					<!-- <button class="play-btn" type="primary" @click="handlePlayVideo">播放2023光碟重置视频</button> -->
				</view>
				<text class="play-btn-tip">轻触封面，将引导您前往微信视频号观看相应视频~</text>

			</view>
		</view>
	</view>
</template>

<script>
		import mixinBasicPage from '@/pages/mixins/basicPage'
	import mixins from '../mixins.js'
	import db from '@/utils/db'
	export default {
		mixins: [mixins,mixinBasicPage],
		data() {
			return {
				cdCoverUrl: 'https://i.loli.net/2021/05/21/hPnIejsKBOvZMlV.jpg',
				articleObj: {},
				parentObj: {
					id: null
				},
				feedId: 'export/UzFfAgtgekIEAQAAAAAAjq02aVC0aQAAAAstQy6ubaLX4KHWvLEZgBPE2qJUClkKSMaCzNPgMJooFL_EcfJnq6damfFdpGI8',
				finderUserName: 'sphmkbfMCP8KhsX'
			}
		},
		mounted() {
			// 不在 mounted 直接请求，因为 onLoad 里会设置 id
		},
		onLoad: function(options) {
			this.parentObj.id = options.id
			// 在 onLoad 里触发数据拉取，确保 id 可用
			this.getData()
		},
		methods: {
			handlePlayVideo() {
				uni.vibrateShort({

				})
				let {
					feedId,
					finderUserName
				} = this
				wx.openChannelsActivity({
					feedId,
					finderUserName
				})
			},
			binderror(e) {
				console.log(e)
			},
			onClickLeft() {
				// uni.navigateTo({
				// 	url: '/pages/video/index',
				// })
				try{
					uni.navigateBack()
				}catch{
					uni.navigateTo({url:'/home'})
				}
			},
			async getData() {
				const { id } = this.parentObj
				if (!id) {
					uni.showToast({
						title: '获取ID失败',
						icon: 'error'
					})
					uni.navigateTo({
						url: '/pages/video/index',
					})
					return false
				}
				try{
					const res = await db.articles.getArticleDetail(id)
					this.articleObj = (res && res.data && res.data.data) ? res.data.data : {}
					// 增加阅读量（节流：1 小时内不重复 +1）
					try{
						const storageKey = 'articleClickTimestamps'
						const tsMap = uni.getStorageSync(storageKey) || {}
						const last = tsMap[id]
						const now = Date.now()
						const THROTTLE = 1000 * 60 * 60 // 1 hour
						if (!last || (now - last) > THROTTLE) {
							const ok = await db.articles.incrementArticleClick(id)
							if (ok) {
								// 本地更新展示的 clickCount
								this.articleObj.clickCount = (this.articleObj.clickCount || 0) + 1
								tsMap[id] = now
								try{ uni.setStorageSync(storageKey, tsMap) }catch(e){}
							}
						}
					}catch(e){
						console.warn('更新阅读量失败', e)
					}
				}catch(e){
					this.errorText = e.message || '获取文章详情失败'
				}finally{
					this.isLoading = false
				}
			}
		}
	}
</script>

<style scoped lang="scss">
	@import url(../mixin.css);
	@import url(./wave.css);
	$themeColor: #ff9f18;
	$secondColor: #fbb465;
	$headerHeight: 650rpx;

	.video-detail-container {
		width: 100%;
		height: 100vh;
		overflow-x: hidden;

		.play-btn {
			display: block;
			width: 500rpx;
		}

		.play-btn-tip {
			font-size: 20rpx;
			text-align: center;
			display: block;
			color: #eaeaea;
		}

		.header {
			position: relative;
			width: 100%;
			height: $headerHeight;
			.cover-image {
				z-index: -1;
				position: absolute;
				width: 100%;
				height: 100%;
				top: 0;
				left: 0;

			}

			.info {
				position: absolute;
				bottom: 0;
				text-align: center;
				z-index: 99;
				display: flex;
				justify-content: center;
				width: 100%;
				
				// padding: 10rpx 0;

				.title {
					font-size: 50rpx;
					text-align: center;
					font-weight: bold;
					padding: 0 20rpx;
					color: $themeColor;
					
				}
			}

			&::after {
				content: '';
			width: 100%;
				height: 100%;
				position: absolute;
				top: 0;
				left: 0;
				background-image: linear-gradient(180deg, transparent 0%, #ffffff 90%);
			}
		}

		.content {
			display: block;
			min-height: calc(100vh - 400rpx - $headerHeight);
			margin: 0 30rpx;
			padding: 60rpx 20rpx;
			font-weight: 100 !important;
			font-size: 30rpx;
			text-indent: 2em;
			line-height: 50rpx;
			// background-color: lighten($themeColor, 25%);
			border-radius: 10rpx;
			// border: 2rpx solid $themeColor;
			color: darken($themeColor, 30%);
			position: relative;
			
		}

		.copy {
			color: gray;
			padding: 0 50rpx;
		}

		.video-container {
			// height: 200rpx;
			background-color: $secondColor;
			padding-bottom: 100rpx;
			position: relative;
			

			// &::before {
			// 	width: 100%;
			// 	height: 100px;
			// 	position: absolute;
			// 	background: radial-gradient(100% 57% at top, #0000 100%, $secondColor 100.5%) no-repeat;
			// 	background-size: 50% 100%;
			// 	top: -150rpx;
			// 	background-position: 0 100%;
			// 	background-repeat: no-repeat;
			// 	content: "";
			// }

			// &:after {
			// 	width: 100%;
			// 	height: 100px;
			// 	position: absolute;
			// 	background: radial-gradient(100% 57% at top, $secondColor 100%, #0000 100.5%) no-repeat;
			// 	background-size: 50% 100%;
			// 	top: -150rpx;
			// 	background-position: 0 100%;
			// 	background-repeat: no-repeat;
			// 	transform: rotateX(180deg);
			// 	content: "";
			// 	left: 50%;
			// 	padding: 0 20rpx;
			// }

			.cd-box {
			width: 100%;
				height: 100%;
				//padding: 30rpx 50rpx 0 50rpx;
				display: flex;
                justify-content: center;

				.cd-cover {
					animation: xuan-zhuan 5s infinite linear;
					// border: 1px solid red;
				}

				.title {
					font-size: 50rpx;
					font-weight: bold;
					color: white;
				}
			}
		}
	}
.cell-back{
	background: linear-gradient(90deg, lighten($themeColor, 40%) 5%, transparent 0), linear-gradient( lighten($themeColor, 40%) 5%, transparent 0);
	       background-size: 20px 20px;
		   &::before{
		   	content: '';
		   	position: absolute;
		   	top: 0rpx;
		   	width: 100%;
		   	height: 20rpx;
			
		   	background-image: linear-gradient(0deg, transparent 0%, #ffffff 90%);
		   }
}

	@keyframes xuan-zhuan {
		0% {
			transform: rotateZ(0deg);
		}

		100% {
			transform: rotateZ(360deg);
		}
	}
	
	.wave-box {
	  // position: absolute;
	     width: 100%;
	     height: 150rpx;
	     // padding: 5px;
	     // border: 5px solid rgb(118, 218, 255);
	     // top: 50%;
	     // left: 50%;
	     // transform: translate(-50%, -50%);
	     overflow: hidden;
	 }
	 .wave {
	     position: relative;
	     width: 250%;
	     height: 150rpx;
	     background-color:$secondColor;
	  
	     &::before,
	     &::after{
	         content: "";
	         position: absolute;
	         width: 170vw;
	         height: 200vw;
	         top: -340rpx;
	         left: 50vw;
	         background-color: rgba(255, 255, 255, .4);
	         border-radius: 45%;
	         transform: translate(-50%, -70%) rotate(0);
	         animation: rotate 6s linear infinite;
	         z-index: 1;
	     }
	     
	     &::after {
	         border-radius: 47%;
	         background-color: rgba(255, 255, 255, .9);
	         transform: translate(-50%, -70%) rotate(0);
	         animation: rotate 10s linear -5s infinite;
	         z-index: 2;
	     }
	 }
</style>

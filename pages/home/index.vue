<template>

	<view class="home-box">
		<view class="head-back" />
		<view class="home">
			<head-box />

			<view style="position: relative;">
				<picture-card ref="pc" class="card" style="z-index: 100;" />
			</view>
			<view class="notice-box">
				<van-notice-bar mode="link" @click="readNotice" v-if="noticeMsg.length" left-icon="volume-o" scrollable
					style="margin:0 100rpx" :text="noticeMsg" />
			</view>
			<day-countdown class="card" />
			<Entrance class="card menu-card" ref="et" />
			<!-- 消息提示 -->
			<van-overlay :show="isOverlayShow" @click="onClickHide" :lock-scroll='false'>
				<view class="notice-wrapper">
					<view class="notice-pane">
						<view class="content">
							<view class="title big-title">站点公告</view>
							<view class="desc">{{noticeMsg}}</view>
						</view>
						<view class="back">
							<view class="ball ball-1" />
							<view class="ball ball-2" />
							<view class="ball ball-3" />
						</view>
						<view class="close-tip">-轻触任意空白区域关闭弹框-</view>
					</view>
				</view>
			</van-overlay>
		</view>
	</view>
</template>

<script>
	import mixinBasicPage from '@/pages/mixins/basicPage'
	import headBox from './head/head.vue'
	import pictureCard from './pictureCard/index.vue'
	import dayCountdown from './dayCountdown/index.vue'
	import Entrance from './Entrance/index.vue'
	import {
		get
} from '@/utils/request.js'
    import {getConfig} from '@/utils/dbconfig.js'
	export default {
		mixins: [mixinBasicPage],
		data() {
			return {
				noticeMsg: '',
				loading: true,
				isOverlayShow: false,
			};
		},
		onShow() {
			if (!this.loading) {
				this.handleLoadNotice();
				this.$refs.et.handLoadState()
				this.$refs.pc.init()
			}
			// uni.showToast({
			// 	title:'欢迎回来'
			// })
		},
		components: {
			pictureCard,
			dayCountdown,
			headBox,
			Entrance
		},
		mounted() {
			this.handleLoadNotice()
		},
		methods: {
			onClickHide() {
				this.isOverlayShow = false
			},
			readNotice() {
				this.isOverlayShow = true
			},
			handleLoadNotice() {
				this.loading = true
				getConfig('mini_notice').then(res => {
					this.noticeMsg = res.config_value
				}).catch(e => {
					uni.showToast({
						title: e.message,
						icon: 'none'
					})
				}).finally(() => {
					this.loading = false
				})
			}
		}
	}
</script>

<style lang="scss">




	.home-box {
		position: relative;
		height: 100vh;
		overflow: auto;

		.head-back {
			content: '';
			position: absolute;
			background-image: linear-gradient(0deg, transparent 0%, #abdcff 50%, #027cd3 100%);
			border-bottom-left-radius: 5%;
			border-bottom-right-radius: 5%;
			height: 400rpx;
			width: 100%;
			top: 0;

		}

		.home {
			left: 0%;
			width: 100%;
			background-color: #f1f1f1;

			.card {
				background-color: white;
				width: calc(100% - 60rpx);
				display: inline-block;
				padding: 20rpx;
				margin: 30rpx;
				border-radius: 12rpx;
				border: 1px solid #eaeaea;
				box-sizing: border-box;
			}

			.menu-card {
				width: 100%;
				margin: 0;
				border-radius: 36rpx 36rpx 0 0;
				padding: 0 10rpx;
				padding-top: 20rpx;
				border: 0;
			}
		}

	}

	.notice-box {
		display: block;
		margin: 0 30rpx;
		border-radius: 12rpx;
		overflow: hidden;
		line-height: 0;
	}

	.notice-wrapper {
		height: 100%;
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: center;

	}

	.notice-pane {
		background: #ffffff;
		width: 500rpx;
		height: 600rpx;
		border-radius: 10rpx;
		position: relative;
		overflow: hidden;
		$theme-color: #027cd3;

		.content {
			padding: 20rpx 40rpx;
			height: 100%;
			overflow: auto;
			position: absolute;
			z-index: 10;
            .big-title{
                font-family: 'logofont';
            }

			.title {
				font-weight: 100;
				font-size: 50rpx;
				text-align: center;
				text-shadow: 1rpx 1rpx 8rpx $theme-color;
				color: #ffffff;
				letter-spacing: 4rpx;
			}

			.desc {
				font-weight: 100;
				color: darken($theme-color, 10%);
				line-height: 40rpx;
				height: calc(100% - 170rpx);
				overflow: auto;
			}
		}

		.close-tip {
			position: absolute;
			z-index: 100;
			bottom: 0;
			text-align: center;
			font-size: 20rpx;
			color: #b3b3b3;
			margin: 10rpx 0;
			width: 100%;
		}


		.back {

			position: absolute;
			width: 100%;
			height: 100%;
			z-index: 0;
			background-color: lighten($theme-color, 50%);

			.ball {
				position: absolute;
				background-color: lighten($theme-color, 35%);
				border-radius: 50%;
				filter: blur(90rpx);
			}

			.ball-1 {
				bottom: -150rpx;
				right: 0;
				width: 200rpx;
				height: 200rpx;
			}

			.ball-2 {
				bottom: 20rpx;
				left: -300rpx;
				width: 400rpx;
				height: 400rpx;
			}

			.ball-3 {
				top: 50rpx;
				right: -200rpx;
				width: 300rpx;
				height: 300rpx;
			}
		}

	}
</style>
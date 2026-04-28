<template>
	<view>
		<view class="header">
			<text class="title-text">瞬间定格</text>
			<!-- <view class="question-btn">
				这是什么?
			</view> -->
			<!-- <text>轻触任意片段卡片查阅群聊消息</text> -->
		</view>
		<view v-if="isLoading||errorText.length" class="loading-box">
			<van-loading v-if="isLoading" vertical>正在拉取以前的群聊瞬间列表</van-loading>
			<van-empty v-if="errorText.length" :description="errorText"></van-empty>
		</view>
		<!-- <van-row class="chat-list" gutter='16'>
			<van-col class="chat-item" :span='12' v-for="(item,index) in dataList" :key="item.id"
				@click="handleGoDetailPage(item)" :class="{lock:item.status!=1}"
				:style="{ animationDelay: `${index / 10 + 1.5}s` }">
				<image    style="width: 100%;height: 300upx;display: block;" :src="getImageUrl(item.chatHeadImagePath)" fit='cover'></image>
				<view class="text-box">
					<text class="number-back">CHAT MEMORIES</text>
					<text class="title">{{item.chatTitle}}</text>
					<text class="date">{{item.chatTime}}</text>
					<text class="desc"></text>
				</view>
			</van-col>
		</van-row> -->
		<van-row gutter='24' class="chat-list">
			<van-col :span='24' v-for="(item,index) in dataList" :key="item.id" class="chat-item-wrapper">
				<!-- <view class="lock-tip" v-if="item.status!=1">
					<i class="iconfont icon-unlock-fill"></i>
					该章节暂未开放
				</view> -->
				<view class="chat-item" @click="handleGoDetailPage(item)" :class="{lock:item.status!=1}"
					:style="{ animationDelay: `${index / 10 + 1.5}s` }">
					<view style="padding: 10upx;">
						<image   fit="cover" style="border-radius: 12upx;width: 200upx;height: 100%" :src="getImageUrl(item.chatHeadImagePath)"
							mode="aspectFill"></image>
					</view>
					<view class="text-box">
						<text class="number-back">CHAT MEMORIES</text>
						<text class="title">{{item.chatTitle}}</text>
						<text class="date">{{item.chatTime}}</text>
						<text class="desc"></text>
					</view>
				</view>
			</van-col>
		</van-row>
		<van-divider contentPosition="center">暂时就发现这些瞬间啦!</van-divider>
	</view>
</template>

<script>
	import mixinBasicPage from '@/pages/mixins/basicPage'
	import mixins from '../mixins.js'
	import {
		get
	} from '../../utils/request.js'
	export default {
		mixins: [mixins, mixinBasicPage],
		data() {
			return {
				dataList: []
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
				get('/activity/chatInfo/list', {
					pageNum: 1,
					pageSize: 1000,
					isDisplayed:1
				}).then(res => {
					this.dataList = res.data.rows
					if (res.data.rows.length == 0) {
						this.errorText = '暂时没有可阅览的群聊信息，下次再来吧！'
					}

				}).catch(e => {
					this.errorText = e.message
				}).finally(() => {
					this.isLoading = false
				})
			},
			handleGoDetailPage(item) {
				if (item.status != 1) {
					uni.vibrateLong({

					})
					uni.showToast({
						icon: 'none',
						title: '抱歉，该章节暂未正式发布，敬请期待！',
						duration: 4000
					})

				} else {
					uni.vibrateShort({

					})
					uni.navigateTo({
						url: '/pages/chatMessage/index?data=' + JSON.stringify(item),
					})
				}
			}
		}
	}
</script>

<style scoped lang="scss">
	@import url(../mixin.css);
	$theme-first: #fbed96;
	$theme-second: #abecd6;



	.chat-list {
		border-radius: 10upx;
		display: block;
		width: calc(100% - 40upx);
		padding: 0 20upx;

		.lock {
			filter: brightness(0.6);
			display: grid;
			position: relative;

			&::before {
				content: '敬请期待！';
				filter: brightness(2);
				transform: rotateZ(-20deg);
				color: white;
				border: 1upx dashed white;
				display: inline-block;
				justify-content: center;
				position: absolute;
				right: 50upx;
				bottom: 30upx;
				font-size: 30upx;
				z-index: 100;
			}
		}

		.chat-item-wrapper {
			position: relative;
			height: 500upx;

			.lock-tip {
				position: absolute;
				z-index: 100;
				display: grid;
				align-items: center;
				justify-content: center;
				height: 500upx;
				color: white;
				width: 300upx;
				left: -338upx;
				text-align: center;

				i {
					font-size: 80upx;
					display: block;
				}
			}

			$cardBack:#deecad;
			$cardFont:#FFFFFF;
			.chat-item {
				height: 200upx;
				margin: 10upx 0;
				// background-color: $cardBack;
				background-image: linear-gradient(135deg,$theme-first -10%,$theme-second 110%);
				border-radius: 12upx;
				overflow: hidden;
				display: flex;
				width: 100%;
				opacity: 0;
				animation: fade-move-up-in 1.5s forwards cubic-bezier(0.075, 0.82, 0.165, 1);
				animation-iteration-count: 1;

				.text-box {
					padding: 20upx 10upx;
					position: relative;

					.number-back {
						position: absolute;
						font-style: italic;
						font-size: 40upx;
						top: 10upx;
						color: #ffffff;
						font-weight: bold;
						opacity: .2;
					}

					.title {
						display: block;
						color: $cardFont;
						font-size: 35upx;
						text-shadow: 0 0 5upx darken( $cardBack, 50%);
						font-weight: 900;
					}

					.date {
						display: block;
						margin-top: 10upx;
						font-size: 25upx;
						color: $cardFont;
						text-shadow: 0 0 5upx darken( $cardBack, 50%);
						// text-shadow: 2upx 2upx 2upx #587a6e;
					}

					.desc {
						display: block;
						color: #ffffff;
					}
				}
			}
		}
	}



	.header {
		width: 100%;
		// height:350rpx;
		height: 100vh;
		background-image: linear-gradient(1deg, $theme-first, $theme-second);
		animation: page-in 1s forwards ease-in;
		animation-delay: .5s;
		animation-iteration-count: 1;
		position: relative;

		.question-btn {
			position: absolute;
			left: 0;
			bottom: 0;
			background-color: white;
			border-radius: 40upx;
			padding: 10upx 20upx;
			margin: 20upx;
			color: #909090;
		}

		.title-text {
			font-size: 60upx;
			display: grid;
			color: white;
			height: 100%;
			font-weight: bold;
			opacity: 0;
			font-style: italic;
			align-content: center;
			justify-content: space-around;
			align-items: center;
			animation: fade-move-up 1.5s forwards cubic-bezier(0.075, 0.82, 0.165, 1);
			// animation-delay:1s ;
			animation-iteration-count: 1;
		}
	}

	@keyframes fade-move-up-in {
		0% {
			transform: translateY(50px);
			opacity: 0;
		}

		100% {
			transform: translateY(0);
			opacity: 1;
		}
	}


	@keyframes page-in {
		0% {
			height: 100vh;
			background-image: linear-gradient(0deg, $theme-first, $theme-second);
		}

		100% {
			height: 350rpx;
			background-image: linear-gradient(350deg, $theme-first, $theme-second);
		}

		// @for $i from 1 through 99 {
		//   #{$i}% {
		//     // background-image:linear-gradient(1deg * #{$i}/180,$theme-first,$theme-second);
		// 	height: calc((100vh - 350upx) / 100  * 100-#{$i});
		//   }
		// }
	}

	@keyframes fade-move-up {
		0% {
			opacity: 0;
			transform: translateY(200upx);
		}

		100% {
			opacity: 1;
			transform: translateY(0upx);
		}
	}
</style>
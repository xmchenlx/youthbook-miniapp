<template>
	<view class="welcome-container">
		<view class="head">
			<Logo class="welcome-logo" />
			<!-- <text class="logo">青春这本书2023</text> -->
			<!-- <van-image :show-loading="false" fit="contain" width="300" height="250" src="https://s2.loli.net/2023/08/03/WcPhdYTDzaO45q6.png"></van-image> -->
		</view>
		<view class="desc slogan">{{ sloganText }}</view>
		<van-button
			v-if="!isMaintenance"
			:class="{ button: true, animate: !loading && !errorText.length }"
			:disabled="errorText.length"
			:loading="loading"
			:loading-text="loadingText"
			@click="gotoHome"
		>
			{{ enterSiteText }}
		</van-button>
		<view v-else class="maintenance-box">
			<view class="maintenance-text">{{ maintenanceText }}</view>
			<van-button class="button retry-button" plain hairline @click="retryInit">{{ retryText }}</van-button>
		</view>
		<view>
			{{ errorText }}
		</view>
		<view class="back">
			<view class="ball ball-1" />
			<view class="ball ball-2" />
			<view class="ball ball-3" />
		</view>
	</view>
</template>

<script>
	import mixinBasicPage from '@/pages/mixins/basicPage'
import Logo from '../common/Logo/index.vue'
    import { getConfig } from '@/utils/dbconfig.js'

	import {
		get
	} from '../../utils/request.js'

	export default {
		mixins: [mixinBasicPage],
		components: {
			Logo
		},
		data() {
			return {
				loading: true,
				errorText: '',
				circles: [],
				sloganText: '\u6625\u5929\u662f\u4e00\u5e74\u7684\u9752\u6625\uff0c\u9752\u6625\u662f\u751f\u547d\u7684\u6625\u5929',
				loadingText: '\u6b63\u5728\u51c6\u5907',
				enterSiteText: '\u8fdb\u5165\u7ad9\u70b9',
				maintenanceText: '\u7ef4\u62a4\u4e2d\uff0c\u7a0d\u540e\u518d\u8bd5\u5427',
				retryText: '\u91cd\u65b0\u5c1d\u8bd5',
				isMaintenance: false,
				initTimer: null,
				initRequestId: 0
			}
		},
		mounted() {
			this.initPage()

			// uni.loadFontFace({
			//   family: 'logofont',
			//   source: 'url("https://classzone.forever1303.top/logofont.ttf")',
			//   success() {
			// 	  console.log('success')
			//   }
			// })
		},
		beforeDestroy() {
			this.clearInitTimer()
		},
		methods: {
			clearInitTimer() {
				if (this.initTimer) {
					clearTimeout(this.initTimer)
					this.initTimer = null
				}
			},
			initPage() {
				const requestId = ++this.initRequestId
                let isMaintenance = false
				this.clearInitTimer()
				this.loading = true
				this.errorText = ''
				this.isMaintenance = false

				this.initTimer = setTimeout(() => {
					if (requestId !== this.initRequestId) {
						return
					}

					this.loading = false
					this.errorText = ''
				}, 10000)

                getConfig('sys.site.open').then((res) => {
					if (requestId !== this.initRequestId) {
						return
                    }

                    if (res.config_value) {
                        isMaintenance = res.config_value === false
                    }

					this.clearInitTimer()
					this.errorText = ''
					this.isMaintenance = isMaintenance
				}).catch(e => {
					if (requestId !== this.initRequestId) {
						return
					}

					this.clearInitTimer()
					this.isMaintenance = false
					this.errorText = '\u54ce\u5440\uff0c\u670d\u52a1\u5668\u7761\u7740\u4e86\uff0c\u7b49\u4e00\u4f1a\u513f\u518d\u6765\u5427 ' + e.message
				}).finally(() => {
					if (requestId !== this.initRequestId) {
						return
					}

					if (!this.isMaintenance) {
						this.loading = false
					}
				})
			},
			retryInit() {
				this.initPage()
			},
			gotoHome() {
				uni.redirectTo({
					url: '/pages/home/index'
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	/* @import '../../static/font/index.scss'; */
	@import './index.scss';
	@import './button.scss';

	@font-face {
		font-family: 'sloganfont';
		src: url("https://classzone.forever1303.top/sloganfont.ttf");
	}

	.slogan {
		font-family: 'sloganfont';
		font-size: 35rpx;
		bottom: 50rpx;
		position: absolute;
		/* transform: rotateZ(-10deg); */
	}

	.head {
		display: grid;
		justify-content: center;
	}

	.welcome-logo {
		transform: scale(.6);
		margin-top: 150rpx;
	}

	.maintenance-box {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
	}

	.maintenance-text {
		margin-bottom: 20rpx;
		font-size: 30rpx;
		color: #666;
	}

	.retry-button {
		min-width: 280rpx;
	}
</style>
<style scoped lang="scss">
	@keyframes particleAnimation {
		0% {
			opacity: 1;
			transform: scale(1);
		}

		100% {
			opacity: 0;
			transform: scale(1.5);
		}
	}

	.particle-button {
		position: relative;
		padding: 10px 20px;
		background-color: #3498db;
		color: white;
		border: none;
		cursor: pointer;
		overflow: hidden;
		border-radius: 8px;
	}

	.particle-button::before {
		content: "";
		position: absolute;
		width: 10px;
		height: 10px;
		background-color: #a7daff;
		border-radius: 50%;
		opacity: 0;
		animation: particleAnimation 0.5s ease-out;
	}

	.particle-button:active::before {
		animation-play-state: running;
		animation-delay: 0.1s;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		animation-timing-function: cubic-bezier(0.18, 0.89, 0.32, 1.28);
	}
</style>

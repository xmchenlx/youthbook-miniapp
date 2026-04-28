<template>
	<view class="welcome-container">
		<view class='head'>
			<Logo class="welcome-logo" />
			<!-- <text class="logo">青春这本书123</text> -->
			<!-- <van-image :show-loading='false' fit='contain' width="300" height="250" src='https://s2.loli.net/2023/08/03/WcPhdYTDzaO45q6.png'></van-image> -->
		</view>
		<view class="desc slogan">春天是一年的青春，青春是生命的春天</view>
		<van-button :class="{'button':true, 'animate':!loading&&!errorText.length}" :disabled="errorText.length"  :loading="loading" loading-text="正在准备"
			@click='gotoHome'>进入站点</van-button>
			<view>
				{{errorText}}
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
	import {
		get
	} from '../../utils/request.js'
	export default {
		mixins: [mixinBasicPage],
		data() {
			return {
				loading: true,
				errorText:'',
				circles: []
			}
		},
		components: {
			Logo
		},
		mounted() {
			get('/system/config/configKey/test').then(()=>{
				this.errorText = ''
			}).catch(e=>{
				this.errorText =  '哎呀，服务器睡着了，等一会儿再来吧' + e.message
			}).finally(() => {
				this.loading = false
			})


			// uni.loadFontFace({
			//   family: 'logofont',
			//   source: 'url("https://classzone.forever1303.top/logofont.ttf")',
			//   success() {
			// 	  console.log('success')
			//   }
			// })
		},
		methods: {
			gotoHome() {
				uni.redirectTo({
					url: '/pages/home/index'
				})
			}
		}
	}
</script>

<style lang='scss' scoped>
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
</style>
<style scoped lang='scss'>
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
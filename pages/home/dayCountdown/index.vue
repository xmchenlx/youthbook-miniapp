<template>
	<view>
		<van-loading v-if="isLoading">正在随机获取事件</van-loading>
		<view v-if="countdownDate">
			<van-row gutter="20">
				<van-col :span="4"  >
					<img style="width: 100rpx;height: 100rpx;" src="/static/todayNews.jpg"/>
				</van-col>
				<van-col :span="20"  >
					<view>距「{{countdownName}}」已过去</view>
					<countdown :datetime="countdownDate" ref="countdown" />
				</van-col>
			</van-row>
		</view>
	</view>
</template>

<script>
	import db from '@/utils/db'
	import countdown from './countdown.vue'
	// import uniCountdown from '@dcloudio/uni-ui/lib/uni-count-down/uni-count-down';
	export default {
		data() {
			return {
				isLoading:true,
				countdownName: '找到对象',
				countdownDate: undefined
			};
		},
		components: {
			// uniCountdown,
			countdown
		},
		methods: {
			async loadRandomDate() {
				this.isLoading = true
				try{
					const event = await db.class_events.getRandomClassEvent()
					if(event){
						this.countdownName = event.eventName || this.countdownName
						this.countdownDate = event.eventDate || this.countdownDate
					} else {
						uni.showToast({ title: '没有找到事件', icon: 'none' })
					}
				}catch(e){
					uni.showToast({ title: e.message || '获取事件失败', icon: 'none' })
				}finally{
					this.isLoading = false
				}
			},
		},
		mounted() {
			setTimeout(()=>{
				this.loadRandomDate()
			},1000)
		}
	}
</script>

<style lang="scss">
	// .day-countdown{
	// 	display: inline-block;
	// 	margin: 6rpx 0;
	// 	background-color: white;
	// 	padding:50rpx 24rpx;
	// 	display: flex;
	// 	flex-direction: row;
	// 	justify-content: flex-start;
	// 	.icon{
	// 		width: 15%;
	// 		margin-right: 2%;
	// 	}
	// 	.content{
	// 		width:85%;
	// 	}
	// }

</style>

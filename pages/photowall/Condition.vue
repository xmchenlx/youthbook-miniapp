<template>
	<view>
		<van-popup round position="top" custom-style="height: 50%" :show="show" @close='onClose' lock-scroll>
			<view class="_wrapper">
				<view>条件查询</view>
				
				<view>
					<view>人物标签</view>
					<input v-model="personTag" placeholder="输入任意人物名作为检索关键词"/>
				</view>
				<view>
					<view>场景标签</view>
					<template>
						<van-tag v-for="(tag,index) in environmentTagList" :key="index" class="e-tag">{{tag}}</van-tag>
					</template>
					<input v-model="environmentTag"  placeholder="输入任意场景/年份/活动名作为检索关键词"/>
				</view>
				<view>
					<van-button>重置</van-button>
					<van-button @click="handleConfirm">确定</van-button>
				</view>
			</view>
		</van-popup>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				show: false,
				personTag:'',
				environmentTagList:[
					'2013年',
					'2014年',
					'2015年',
					'2016年',
					'值周',
					'兄弟班',
					'电商社',
					'爱心节',
					'运动会',
					'跨元旦',
					'圣诞节',
					'高考',
					'毕业聚餐',
					'后来的我们'
				],
				environmentTag:'',
				selectEnviromentTag:[]
				
			}
		},
		methods: {
			open() {
				this.personTag=''
				this.environmentTag=''
				this.selectEnviromentTag=[]
				this.show = true
				console.log(11,this.show)
			},
			onClose() {
				this.show = false
			},
			handleConfirm(){
				let data={
					personTag:this.personTag,
					environmentTag:[this.environmentTag].join(',')
				}
				this.$emit('onSearch',data)
				this.onClose() 
			}
		}
	}
</script>

<style scoped lang='scss'>
	._wrapper{
		padding-top: 50rpx;
		input{
			margin: 20rpx 0;
			padding:0 15rpx;
			height: 60rpx;
			background-color: #f1f1f1;
			border-radius: 10rpx;
			font-size: 30rpx;
			font-weight: 100;
		}
		.e-tag{
			margin:10rpx 15rpx;
		}
	}
</style>
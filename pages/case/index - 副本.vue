<template>
	<view>
		<view class="header">
			<text class="title-text">三班大事记</text>
		</view>
		 <view v-if="isLoading||errorText.length" class="loading-box">
					<van-loading v-if="isLoading" vertical>正在拉取事件数据</van-loading>
					<van-empty v-if="errorText.length" :description="errorText"></van-empty>
				</view>
		<van-steps
		v-else
		  :steps="cases"
		  :active="cases.length-1"
		  direction="vertical"
		  inactive-color="#7dc9ff"
		  active-color="#7dc9ff"
		  active-icon="smile"
		>
		</van-steps
		>
	</view>
</template>

<script>	
import mixinBasicPage from '@/pages/mixins/basicPage'
	import mixins from '../mixins.js'
	import { get } from '../../utils/request.js'
	export default{
		mixins:[mixins,mixinBasicPage],
		data(){
			return{
				isLoading:true,
				active:'',
				cases:[]
			}
		},
		mounted(){
			this.handleLoadCases()
		},
		methods:{
			handleLoadCases(){
				this.isLoading=true
				get('/activity/classevents/list',{pageNum:1,pageSize:1000},{}).then(res=>{
					this.cases= res.data.rows.map(row=>{
						let data = {
							text:row.eventName,
							date:row.eventDate,
							desc:row.eventRemark
						}
						return data
					}).concat({text:'未来',desc:'当下亦或未来，有梦亦有青春.....'})	
					if(res.data.rows==0){
						this.errorText = '未查询到数据，下次再来吧！'
					}
				}).catch(e=>{
					this.errorText = e.message
				}).finally(()=>{
					this.isLoading=false
				})
			}
		}
	}
</script>

<style scoped lang="scss">
	@use "sass:math";
	@import url(../mixin.css);
	
	.base-box{
		width: 100%;
		height: 100%;
	}
	$theme-first:#abdcff;
	$theme-second:#0396ff;
	.header{
		width: 100%;
		// height:350rpx;
		height: 100vh;
		background-image:linear-gradient(1deg,$theme-first,$theme-second);
		animation: page-in 1s forwards ease-out;
		animation-delay: .5s;
		animation-iteration-count: 1;
		.title-text{
			font-size: 60rpx;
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
			animation-delay:1s ;
			animation-iteration-count: 1;
		}
	}
	
	@keyframes page-in{
		0%{
			height: 100vh;
			background-image:linear-gradient(1deg,$theme-first,$theme-second);
		}
		100%{
			height:350rpx;
			background-image:linear-gradient(350deg,$theme-first,$theme-second);
		}
		@for $i from 1 through 99 {
		  #{$i}% {
    $alpha: math.div(100 - $i, 100);  // 0.99 → 0.01
       background-image: linear-gradient(
         135deg,
         rgba($theme-first, $alpha),  // 透明度变化
         $theme-second
       );
		   height: calc((100vh - 350rpx) / 100  * 100 - #{$i});
		  }
		}
	}
	
	@keyframes fade-move-up{
		0%{
			opacity: 0;
			transform: translateY(200rpx);
		}
		100%{
			opacity: 1;
			transform: translateY(0rpx);
		}
	}
</style>
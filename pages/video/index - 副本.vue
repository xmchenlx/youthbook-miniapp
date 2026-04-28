<template>
	<view>
		<view class="header">
			<text class="title-text">光碟重置</text>
		</view>
		 <view v-if="isLoading||errorText.length" class="loading-box">
			<van-loading v-if="isLoading" vertical>正在拉取文章数据</van-loading>
			<van-empty v-if="errorText.length" :description="errorText"></van-empty>
		</view>
		<view class="chat-list" >
			<view @click="handleGoDetailPage(item)" class="chat-item" :class="{lock:item.status!=1}" :style="{ animationDelay: `${index / 10 + 1.5}s` }" v-for="(item,index) in dataList" :key="item.id">
				<text class="number-back">VIDEO ZONE</text>
				<text class="title">{{item.title}}</text>
				<!-- <text class="date">{{item.chatTime}}</text> -->
				<van-divider/>
				<text class="desc">{{item.summary}}</text>
				<van-image fit="cover" :src="item.coverImage" class="cover-image"/>
			<van-divider/>
			<text class="info">阅读：{{item.clickCount}} | 时间：{{item.createdAt}}</text>
			</view>
		</view>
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
				dataList:[]
			}
		},
		mounted(){
			this.loadChatListData()
		},
		methods:{
			loadChatListData(){
				get('/activity/articles/list',{pageNum:1,pageSize:1000}).then(res=>{
					this.dataList = res.data.rows
					if(res.data.rows.length==0){
						this.errorText = '暂时没有可阅览的群聊信息，下次再来吧！'
					}
					
				}).catch(e=>{
					this.errorText = e.message
				}).finally(()=>{
					this.isLoading=false
				})
			},
			handleGoDetailPage(item){
				if(item.status!=1){
					uni.vibrateLong({
						
					})
					uni.showToast({
						icon:'none',
						title:'该篇章暂未正式上线，敬请期待！',
						duration:4000
					})
				}else{
					uni.navigateTo({
						url:'/pages/videoDetail/index?id='+item.id,
					})
				}
			}
		}
	}
</script>

<style scoped lang="scss">
	@import url(../mixin.css);
	$themeColor:#eed83b;
	$secondColor:#fbb465;
	// #eed83b,#fbb465
	
	.chat-list{
		border-radius: 10rpx;
		
		padding: 20rpx 40rpx;
		.lock{
		filter: grayscale(.8);
		display: grid;
		position: relative;
					&::after{
						content:'敬请期待！';
						transform: rotateZ(-20deg);
						    color: white;
							font-weight: bold;
							border:1rpx dashed white;
						    display: inline-block;
						    justify-content: center;
							position: absolute;
							right: 50rpx;
							bottom: 20rpx;
							font-size: 35rpx;
							
						 
						
						
					}
				}
		.chat-item{
			width: calc(100% - 80rpx);
			min-height: 300rpx;
			padding: 20rpx 40rpx;
			margin: 10rpx 0;
			background-image: linear-gradient(90deg,   $secondColor 60%,transparent  102% );
			border-radius: 10rpx;
			display: inline-block;
			overflow: hidden;
			opacity: 0;
		    animation: fade-move-up-in 1.5s forwards cubic-bezier(0.075, 0.82, 0.165, 1);
		    animation-iteration-count: 1;
			position: relative;
			.cover-image{
				position: absolute;
				right: 0;
				top: 0;
				background-image: linear-gradient(90deg,  $secondColor 60%,transparent  102% );
				height: 100%;
				width: 350rpx;
				z-index:-1;
				&::before{
					content: '';
					height: 100%;
					width: 100%;
					position: absolute;
					z-index: 1;
					background-image: linear-gradient(90deg,$secondColor,transparent);
				}
			}
			.number-back{
				position: absolute;
				font-style: italic;
				font-size: 55rpx;
				top: 10rpx;
				color:#ffffff;
				font-weight: bold;
				opacity: .2;
				
			}
			.title{
				display: block;
				color: white;
				font-size: 45rpx;
				text-shadow: 2rpx 2rpx 2rpx $secondColor;
				font-weight: bold;
			}
			.date{
				display: block;
				font-size: 20rpx;
				color:#ffffff;
			}
			.desc{
				display: block;
				width:75%;
				min-height: 100rpx;
				font-size: 25rpx;
				color:#ffffff;
			}
			.info{
				color:#ffffff;
				font-size: 20rpx;
			}
		}
		
	}

	.header{
		width: 100%;
		// height:350rpx;
		height: 100vh;
		background-image:linear-gradient(1deg,$secondColor,$secondColor);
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
			background-image:linear-gradient(1deg,$secondColor,$secondColor);
		}
		100%{
			height:350rpx;
			background-image:linear-gradient(350deg,$themeColor,$secondColor);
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
	
	::v-deep.van-image{
		width: 100%;
		height: 100%;
	}
</style>
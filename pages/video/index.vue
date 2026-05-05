<template>
	<view class="base-box">
		<van-nav-bar fixed left-text="" left-arrow @clickLeft="onClickLeft" customStyle="background-color:transparent"
			:border='false' />
		<view class="header-container">
			<view class="header">
				<text class="title-text">光碟重置</text>
				<text class="title-sub-text">青春是呼啸而过的诗，相机是为它落款的注脚。按下播放键，回到我们的那年夏天</text>
	
				<i class="header-icon iconfont icon-shipin btn-icon " ></i>
			</view>
		</view>
		<view class="content-container">
	
			<view v-if="isLoading||errorText.length" class="loading-box">
				<van-loading v-if="isLoading" vertical>正在拉取文章数据</van-loading>
				<van-empty v-if="errorText.length" :description="errorText"></van-empty>
			</view>
			<view class="chat-list" v-else>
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
		
	</view>
 
</template>

<script>
		import mixinBasicPage from '@/pages/mixins/basicPage'
	import mixins from '../mixins.js'
	import db from '@/utils/db'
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
			async loadChatListData(){
				try{
					const res = await db.articles.getArticleList({})
					this.dataList = (res && res.data && res.data.rows) ? res.data.rows : []
					if(this.dataList.length==0){
						this.errorText = '暂时没有可阅览的文章，下次再来吧！'
					}
				}catch(e){
					this.errorText = e.message || '获取文章失败'
				}finally{
					this.isLoading=false
				}
			},
			onClickLeft() {
				// uni.navigateTo({
				// 	url: '/pages/video/index',
				// })
				uni.navigateBack()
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
					// use absolute path with leading slash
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
	@import './index.scss';


	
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
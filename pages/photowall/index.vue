<template>
	<view>
		<van-nav-bar fixed left-text="返回" left-arrow custom-style='padding-bottom:20rpx' @clickLeft="onClickLeft">
			<view slot="title">
				后黑板照片墙
				<van-button type='primary' @click='handleOpenCondition' size='mini' style="margin: 0 5rpx;">筛选</van-button>
			</view>
		</van-nav-bar>
		<view v-if="list.length>0">
			<view class="safe-header waterfall">
				<uv-waterfall ref="waterfall" v-model="list" left-gap="10" right-gap="10" column-gap="8"
					@changeList="changeList">
					<!-- 第一列数据 -->
					<template v-slot:list1>
						<!-- 为了磨平部分平台的BUG，必须套一层view -->
						<view>
							<view v-for="(item, index) in list1" :key="item.photoId" class="waterfall-item" @click="handleViewPhotoDetail(item)">
								<view class="waterfall-item__image" style="width:100%;height:auto">
									<image :src="item.fileUrl" mode="widthFix" style="width:100%;height: 100%"></image>
								</view>
								<view class="waterfall-item__ft">
									<view class="waterfall-item__ft__title">
										<van-tag>{{getPersonInfo(item.personTag)}}
										</van-tag>
										<van-tag>{{getEnviromentInfo(item.environmentTag)}}
										</van-tag>
										
									</view>
									<view class="waterfall-item__ft__desc uv-line-2">
									<view style="color:gray;font-size: 20rpx;">
										<i class="iconfont icon-xihuan" style="display: inline;padding:0 10rpx;font-size: 20rpx;" />
										{{item.likeCount}}
										<i class="iconfont icon-cangpeitubiao_kejianyuedurenshu" style="display: inline;padding:0 10rpx;font-size: 20rpx;"></i>
										{{item.downloadCount}}</view>
									</view>
								</view>
							</view>
						</view>
					</template>
					<!-- 第二列数据 -->
					<template v-slot:list2>
						<!-- 为了磨平部分平台的BUG，必须套一层view -->
						<view>
							<view v-for="(item, index) in list2" :key="item.photoId" class="waterfall-item" @click="handleViewPhotoDetail(item)">
								<view class="waterfall-item__image">
									<image :src="item.fileUrl" mode="widthFix" style="width:100%;height: 100%"></image>
								</view>
								<view class="waterfall-item__ft">
									<view class="waterfall-item__ft__title">
										<van-tag>{{getPersonInfo(item.personTag)}}
										</van-tag>
										<van-tag>{{getEnviromentInfo(item.environmentTag)}}
										</van-tag>
									</view>
									<view class="waterfall-item__ft__desc uv-line-2">
									<view style="color:gray;font-size: 20rpx;">
										<i class="iconfont icon-xihuan" style="display: inline;padding:0 10rpx;font-size: 20rpx;" />
										{{item.likeCount}}
										<i class="iconfont icon-cangpeitubiao_kejianyuedurenshu" style="display: inline;padding:0 10rpx;font-size: 20rpx;"></i>
										{{item.downloadCount}}</view>
									</view>
								</view>
							</view>
						</view>
					</template>
				</uv-waterfall>
				<!-- 加载更多组件 -->
				<uv-load-more :status="loadStatus"></uv-load-more>

				<!-- 条件 -->
			</view>
			<van-divider hairline contentPosition="center">黑历史也是有尽头的</van-divider>
		</view>
		<view v-else  class="loading-box">
			<van-empty  description='暂未找到相关结果'>
				
			</van-empty>
		</view>
		<Condition ref="Condition" @onSearch="onSearch" />
	</view>
</template>
<script>
	import Condition from './Condition.vue'
	import {
		guid
	} from '@/uni_modules/uv-ui-tools/libs/function/index.js'
	import {
		get,post
	} from '../../utils/request.js'
	import mixinBasicPage from '@/pages/mixins/basicPage'
	export default {
		mixins: [mixinBasicPage],
		data() {
			return {
				list: [], // 瀑布流全部数据
				list1: [], // 瀑布流第一列数据
				list2: [], // 瀑布流第二列数据
				loadStatus: 'loadmore',
				pageSize: 20,
				pageNum: 0,
				total:0,
				searchParams:{}
			}
		},
		components: {
			Condition
		},
		async onLoad() {
			const {
				data
			} = await this.loadClassmateImageData();
			this.list = data;
		},
		methods: {
			getEnviromentInfo(personTag){
				if(personTag&&personTag.indexOf(',')>-1){
					return `${personTag.split(',')[0]}等${personTag.split(',').length}场景`
				}else{
					return personTag
				}
			},
			getPersonInfo(personTag){
				if(personTag&&personTag.indexOf(',')>-1){
					return `${personTag.split(',')[0]}等${personTag.split(',').length}人`
				}else{
					return personTag
				}
			},
			handleViewPhotoDetail(row){
				console.log('133',row)
				uni.navigateTo({
					url:'/pages/photoDetail/index?id='+row.photoId
				})
			},
			onClickLeft() {
				uni.navigateBack()
			},
			handleOpenCondition() {
				this.$refs.Condition.open()
			},
			reset() {
				this.list = [] // 瀑布流全部数据
				this.list1 = [] // 瀑布流第一列数据
				this.list2 = [] // 瀑布流第二列数据
				this.pageSize = 20
				this.pageNum = 0
				this.total=0
			},
			async onSearch(params) {
				this.searchParams=params
				this.reset()
				const {
					data
				} = await this.loadClassmateImageData(params);
				this.list = data;
			},
			// 触底加载更多
			async onReachBottom() {
				if (this.loadStatus == 'loadmore') {
					console.log('this.total',this.total,'this.list.length',this.list.length)
					if(this.total == this.list.length){
						return false
					}
					this.loadStatus = 'loading';
					const {
						data,total
					} = await this.loadClassmateImageData(this.searchParams);
					this.total+=total
					this.list.push.apply(this.list, data);
					this.loadStatus = 'loadmore';
				}
			},
			// 这点非常重要：e.name在这里返回是list1或list2，要手动将数据追加到相应列
			changeList(e) {
				this[e.name].push(e.value);
			},
			handleIncreaseViewCount(sids){
				get(`/activity/photoWall/`).then(res=>{
					console.log('浏览量增加',res.data)
				})
			},
			/**
			 * 添加浏览量
			 * @param {Object} ids
			 */
			addViewInfo(ids){
				post(`/activity/photoWall/addViews/${ids.toString()}`).then(res=>{
					console.log('浏览量增加',res.data)
				})
			},
			loadClassmateImageData(searchParams = {}) {
				this.pageNum++
				let {
					pageNum,
					pageSize
				} = this
				let _this = this
				return new Promise((resolve) => {
					get('/activity/photoWall/list', {
						pageNum,
						pageSize,
						...searchParams
					}).then(res => {
						let addViewIds = []
						res.data.rows.map(row=>{
							addViewIds.push(row.photoId)
						})
						_this.addViewInfo(addViewIds)
						
						resolve({
							data: res.data.rows,
							total:res.data.total
						})
						
					})
				})

			},
			// 模拟的后端数据
			getData() {
				return new Promise((resolve) => {
					const imgs = [
						'https://cdn.uviewui.com/uview/album/1.jpg',
						'https://cdn.uviewui.com/uview/album/2.jpg',
						'https://cdn.uviewui.com/uview/album/3.jpg',
						'https://cdn.uviewui.com/uview/album/4.jpg',
						'https://cdn.uviewui.com/uview/album/5.jpg',
						'https://cdn.uviewui.com/uview/album/6.jpg',
						'https://cdn.uviewui.com/uview/album/7.jpg',
						'https://cdn.uviewui.com/uview/album/8.jpg',
						'https://cdn.uviewui.com/uview/album/9.jpg',
						'https://cdn.uviewui.com/uview/album/10.jpg',
					];
					let list = [];
					const doFn = (i) => {
						const randomIndex = Math.floor(Math.random() * 10);
						return {
							id: guid(),
							allowEdit: i == 0,
							image: imgs[randomIndex],
							title: i % 2 == 0 ? `(${this.list.length + i + 1})体验uv-ui框架` :
								`(${this.list.length + i +1})uv-ui支持多平台`,
							desc: i % 2 == 0 ? `(${this.list.length + i + 1})欢迎使用uv-ui，uni-app生态专用的UI框架` :
								`(${this.list.length + i})开发者编写一套代码， 可发布到iOS、Android、H5、以及各种小程序`
						}
					};
					// 模拟异步
					setTimeout(() => {
						for (let i = 0; i < 20; i++) {
							list.push(doFn(i));
						}
						resolve({
							data: list
						});
					}, 200)
				})
			}
		}
	}
</script>
<style>
	page {
		background: #f1f1f1;
	}
</style>
<style scoped lang="scss">
	$show-lines: 1;
	@import '@/uni_modules/uv-ui-tools/libs/css/variable.scss';
	@import url(../mixin.css);
	.safe-header {
		margin-top: 200rpx;
	}

	.waterfall-item {
		width: calc(50vw - 40rpx);
		overflow: hidden;
		margin-top: 10px;
		border-radius: 6px;
	}

	.waterfall-item__ft {
		padding: 20rpx;
		background: #fff;
		margin:0;

margin-top: -5rpx;
		&__title {
			margin-bottom: 10rpx;
			line-height: 48rpx;
			font-weight: 700;

			.value {
				width: 100%;
				font-size: 20rpx;
				overflow: hidden;
				white-space: nowrap;
				overflow: hidden;
				text-overflow: ellipsis;
				// font-size: 32rpx;
				color: #303133;
			}
		}

		&__desc .value {
			font-size: 28rpx;
			color: #606266;
		}

		&__btn {
			padding: 10px 0;
		}
	}

	.p-tag {
		margin: 0 5rpx;
	}
</style>
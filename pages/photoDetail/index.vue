<template>
	<view>
		<image mode='widthFix' style="width: 100%;" :src="photoObj.fileUrl" @click="handlePreviewImage()"></image>
		<!-- <van-row>
			<view>照片名称：{{photoObj.title||'暂无参数'}}</view>
			<view>拍摄于：{{photoObj.showTime||'暂无参数'}}</view>
			<view>人物：{{photoObj.personTag||'暂无参数'}}</view>
			<view>环境/场景：{{photoObj.environmentTag||'暂无参数'}}</view>
			<view>拍摄者：{{photoObj.shotBy||'暂无参数'}}</view>
			<view>喜欢数：{{photoObj.likeCount||'暂无参数'}}</view>
			<view>浏览量：{{photoObj.downloadCount||'暂无参数'}}</view>
		</view> -->
		<view class="info-container">
			<view v-for="item in photoInfoList" :key="item.key">
				<van-row gutter='12'>
					<van-col :span='5' class="title">{{item.name}}</van-col>
					<van-col :span='19' class="info">
						<template v-if="['personTag','environmentTag'].includes(item.key) && item.value">
							<van-tag :color='getColor(item.key)' size="large" class="name-tag"
								v-for='(name) in item.value.split(",")' :key="name">{{name}}</van-tag>
						</template>
						<text v-else>{{item.value}}</text>
					</van-col>
				</van-row>
			</view>

		</view>
		<view class="btn-box">
			<van-button color='linear-gradient(135deg,#f54ea2,#ff7676)' block @click='handleLikePhoto()' ref="likebtn"
				id="likebtn">
				<i class="iconfont icon-xihuan" style="display: inline;padding:0 10rpx;" />
				匿名点赞
			</van-button>
			<!-- 点赞特效 -->
			<like-effect ref="likeEffect" />
		</view>
	</view>
</template>

<script>
	import {
		get
	} from '../../utils/request.js'
	import LikeEffect from './LikeEffect.vue'
	export default {
		data() {
			return {
				photoObj: {},
				dict: {
					title: '照片名称',
					shotBy: '照片来源',
					shotTime: '拍摄于',
					downloadCount: '浏览数',
					likeCount: '点赞数',
					personTag: '人物',
					environmentTag: '场景',
				}
			}
		},
		components: {
			LikeEffect
		},
		onLoad: function(options) {
			console.log(options)
			// this.photoObj.id = (options.id)
			this.getPhotoInfo(options.id)
		},
		computed: {


			photoInfoList() {
				let {
					photoObj,
					dict
				} = this, res = []
				for (let key in dict) {
					res.push({
						key,
						name: dict[key],
						value: photoObj[key]
					})
				}
				return res
			}
		},
		methods: {
			getPhotoInfo(id) {
				get('/activity/photoWall/' + id).then(res => {
					this.photoObj = res.data.data
				})
			},
			getColor(key) {
				if (key == 'personTag') {
					return '#f2826a'
				} else {
					return '#e2b0ff'
				}
			},
			handlePreviewImage() {
				let {
					fileUrl
				} = this.photoObj
				wx.previewImage({
					urls: [fileUrl], //需要预览的图片http链接列表，多张的时候，url直接写在后面就行了
					current: '', // 当前显示图片的http链接，默认是第一个
					success: function(res) {},
					fail: function(res) {},
					complete: function(res) {},
				})
			},
			async handleLikePhoto() {
				let likeList = await (uni.getStorageSync('likeList'))
				console.log(likeList)
				if(likeList && likeList.length){
					likeList = JSON.parse(likeList)
				}else{
					likeList=[]
				}
				 
				let {
					photoId
				} = this.photoObj
				let isLikeExist = false
				if (!likeList) {
					likeList = [photoId]
				} else if (likeList && !likeList.includes(photoId)) {
					likeList.push(photoId)
				} else {
					isLikeExist = true
				}

				await uni.setStorageSync("likeList", JSON.stringify(likeList))
				let toastText = ''
				if (isLikeExist) {
					toastText = '已经点过赞啦，屏幕要戳坏了！'
				} else {
					get(`/activity/photoWall/tags/${this.photoObj.photoId}`).then(res=>{
					})
					toastText = '点赞成功！'
					this.photoObj.likeCount++
				}
				uni.showToast({
					title: toastText,
					icon: 'none'
				})





				// if(!likeList || (likeList && likeList.indexOf())){
				// 	likeList=[photoId]
				// 	uni.setStorageSync('likeList',likeList)
				// 	uni.showToast({
				// 		title:'点赞成功！',
				// 		icon:'none'
				// 	})
				// }else{
				// 	if()
				// 	likeList.push()
				// }
				// uni.setStorageSync("")

				const query = uni.createSelectorQuery();
				query.select('#likebtn').boundingClientRect((rect) => {
					if (rect) {
						let x = rect.left + Math.random() * 20
						this.submitLike(x, rect.top)
					} else {
						console.log('Element not found or hidden');
					}
				}).exec();
			},
			submitLike(x, y) {
				//显示点赞特效
				this.$refs.likeEffect.addLike({
					left: x, //位置X
					top: y //位置Y
				})
			}

		}
	}
</script>

<style scoped lang='scss'>
	.info-container {
		width: calc(100% - 40rpx);
		padding: 0 20rpx;
		margin-bottom: 50rpx;

		.title {
			color: #949494;
			text-align: right;
		}

		.name-tag {
			margin: 0 10rpx;
		}

		.info {
			font-size: 35rpx;
		}
	}

	.btn-box {
		display: grid;
		justify-content: center;
	}
</style>
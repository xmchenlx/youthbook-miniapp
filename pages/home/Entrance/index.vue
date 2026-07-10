<template>
	<view class="entrance-components">
		<!-- <van-row class="menu-margin"> -->
			<!-- <van-col gutter='0'> -->
				<view @click="gotoPage('')" class="d-1 menu-button back-shine-blue " v-if="photoMission.open">
					<!-- <image class="position-img" src="../../../static/tabbar/about_cur.png"></image> -->
					<view >
						<view class="title">限时：照片当事人过目任务</view>
						<view class="desc-text">限时功能，当事人审核的照片最终会放到照片墙上哦！</view>
						<view class="desc-text">开放时间：{{photoMission.beginDate}}~{{photoMission.endDate}}</view>
					</view>
				</view>
			<!-- </van-col> -->
		<!-- </van-row> -->
		<van-row gutter="12" class="menu-margin">
			<van-col :span="13">
				<view @click="gotoPage('case')" class="d-1 menu-button back-blue " :class="{'lock':lockStatus.case}">
					<!-- <image class="position-img" src="../../../static/tabbar/about_cur.png"></image> -->
					<p class="title">三班大事记</p>
					<van-row >
						<van-col span='14'>
							<p class="desc-text">大事小事都知道</p>
						</van-col>
						<van-col span='10'>
							<i class="iconfont icon-jiangbei- btn-icon" style="font-size: 200rpx;margin:-25rpx 0 0 -20rpx"></i>
						</van-col>
						</van-row>
				</view>
			</van-col>
			<van-col :span="11">
				<view @click="gotoPage('chat')" class="d-2 menu-button back-light-blue" :class="{'lock':lockStatus.chat}">
					<!-- <image class="position-img" src="../../../static/tabbar/about_cur.png"></image> -->
					<view >
						<p class="title">瞬间定格</p>
						<van-row>
							<van-col span='14'>
								<p class="desc-text">当时只道是寻常</p>
								<!-- <p class="desc-text">*本版块内容基于现实有所改编</p> -->
							</van-col>
							<van-col span='10'>
								<i class="iconfont icon-a-ziyuan149 btn-icon " style="font-size: 200rpx;margin:-25rpx 0 0 -20rpx"></i>
							</van-col>
						</van-row>
					</view>
				</view>
			</van-col>
			
		</van-row> 
		<van-row class="menu-margin" gutter="12">
			<van-col :span="10">
				<view class="small-line">
						<view @click="gotoPage('video')" class="d-3 menu-button  back-pink" :class="{'lock':lockStatus.video}">
							<!-- <image class="position-img" src="../../../static/tabbar/about_cur.png"></image> -->
							<p class="title">光碟重置</p>
							<van-row >
								<van-col span='20'>
									<p class="desc-text">按下播放键，回到我们的那年夏天</p>
								</van-col>
								<van-col span='4'>
									<i class="iconfont icon-shipin btn-icon " style="font-size: 80rpx;margin:2vh 0 0 -50rpx"></i>
								</van-col>
							</van-row>
						</view>
					</view>
			</van-col>
			<van-col :span="14">
				<view @click="gotoPage('photowall')" class="d-5 menu-button back-gin" :class="{'lock':lockStatus.photowall}">
					<!-- <image class="position-img" src="../../../static/tabbar/about_cur.png"></image> -->
					<p class="title">后黑板照片墙</p>
					<van-row >
						<van-col span='14'>
							<p class="desc-text">我们的故事，从未擦除</p>
						</van-col>
						<van-col span='10'>
							<i class="iconfont icon-24gf-photoAlbum btn-icon "  style="font-size: 200rpx;margin:0 0 0 -20rpx"></i>
						</van-col>
					</van-row>
				</view>
			</van-col>
		</van-row>
		<van-row gutter="12" >
			<van-col :span='12'>
				<view @click="gotoPage('qaa')" class="d-7 menu-button size-small back-gin" :class="{'lock':lockStatus.qaa}">
					<!-- <image class="position-img" src="../../../static/tabbar/about_cur.png"></image> -->
						<p class="title">专题Q&A</p>
						<van-row >
						<van-col span='16'>
							<p class="desc-text">疑问反馈都点我！</p>
						</van-col>
						<van-col span='8'>
							<i class="iconfont icon-24gf-photoAlbum btn-icon "  style="font-size: 150rpx;margin:0 0 0 0"></i>
						</van-col>
					</van-row>
				</view>
			</van-col>
			<van-col :span='12'>
				<view @click="gotoPage('staff')" class="d-3 menu-button size-small back-violet-full" :class="{'lock':lockStatus.staff}">
					<!-- <image class="position-img" src="../../../static/tabbar/about_cur.png"></image> -->
						<p class="title">STAFF</p>
						<van-row>
						<van-col span='14'><p class="desc-text">专题参与名单</p></van-col>
						<van-col span='10'><i class="iconfont icon-duiwu btn-icon " style="font-size: 150rpx;margin:0 0 0 0"></i></van-col>
					</van-row>
				</view>
			</van-col>
		</van-row>
		<!-- <van-row class="menu-margin">
			<van-col :span="24">
				<view @click="gotoPage('change')" class="d-4 menu-button size-small back-orange" :class="{'lock':lockStatus.staff}">
						<p class="title">崭新的明天</p>
						<van-row>
						<van-col span='14'><p class="desc-text">你猜猜十年后，校园内的一角一落都变化了多少？</p></van-col>
						<van-col span='10'><i class="iconfont icon-duiwu btn-icon " style="font-size: 150rpx;margin:0 0 0 0"></i></van-col>
					</van-row>
				</view>
			</van-col>
		</van-row> -->

		<!-- 底部法律/协议入口 -->
		<view class="legal-links">
			<view class="legal-link" @click="gotoLegal('privacy')">隐私政策</view>
			<view class="legal-link" @click="gotoLegal('agreement')">用户使用协议</view>
		</view>

	</view>
</template>

<script>
import { get } from '@/utils/request.js'
            import { getConfig } from '@/utils/dbconfig.js'
 
	export default{
		data(){
			return{
				lockStatus:{
					case:true,
					chat:true,
					video:true,
					photowall:true,
					staff:true,
					qaa:true
				},
				photoMission:{
					open:false,
					beginDate:'',
					endDate:'',
					desc:''
				}
			}
		
		},
mounted(){
	//
	setTimeout(()=>{
		 this.handLoadState()
	},2000)
},
		methods:{
			async handLoadState(){
				try{
				uni.showLoading({
				  title: '查询入口信息中'
				});
				// 获取入口
				await getConfig('mini-entran-all').then(res=>{
					this.lockStatus = (res.config_value)
				})
				// 获取限时任务开放信息
				// await get('/system/config/configKey/photoMission').then(res=>{
				// 	this.photoMission = JSON.parse(res.data.msg)
				// })
				await uni.hideLoading()
				}catch{
					uni.showToast({
						title:'服务器睡着了，待会再重试吧！',
						icon:'none',
						duration:5000
					})
				}
			},
			old_handLoadState(){
				let nameSet = ['case','chat','video','photowall','staff']
				let queue=[]
				nameSet.map(name=>{
				  let mission=	get(`/system/config/configKey/mini_entrance_lock_${name}`).then(res=>{
						this.lockStatus[name]=res.data.msg =='true'?true:false
					})
					queue.push(mission)
				})
				Promise.all(queue)
			},
			setTokenInfo(){
				if(!this.token.length){
					this.$store.dispatch('setToken','')
				}
			},
			gotoPage(plateName){
				let dict={
					staff:'/pages/staff/index',
					chat:'/pages/chat/index',
					case:'/pages/case/index',
					photowall:'/pages/questionBoard/index',
					video:'/pages/video/index',
					qaa:'/pages/qaa/index'
				}
				if(this.lockStatus[plateName]){
					uni.showToast({
						icon:"none",
						title:'该版块暂未开放!',
						duration:3000
					})
					uni.vibrateLong({
						
					})
					return false
				}
				uni.vibrateShort({
					
				})
				uni.navigateTo({
					url:dict[plateName]
				})
			},
			gotoLegal(type){
				const dict = {
					privacy: '/pages/misc/privacy/index',
					agreement: '/pages/misc/agreement/index'
				}
				uni.navigateTo({ url: dict[type] })
			},
			// gotoStaff(){
			// 	if(this.lockStatus.staff){
			// 			uni.showToast({
			// 				icon:"none",
			// 				title:'该版块暂未开放，敬请期待！',
			// 				duration:3000
			// 			})
			// 			return false
			// 	}
			// 	uni.navigateTo({
			// 		url:'/pages/staff/index'
			// 	})
			// }
		}
	}
</script>


<style scoped lang="scss">

.entrance-components{
		padding: 20rpx 20rpx;
		.menu-margin{
			display: inline-block;
			margin: 6rpx 0;
		}
		.btn-icon{
			color:white;
			opacity: .5;
			
			
		}
		.icon-large{
			font-size: 270rpx;
			// bottom: -50rpx;
			// right: -50rpx;
		}
		.icon-small{
			font-size: 80rpx;
			    bottom: 0;
			    right: 0;
		}
		
.menu-button{
	height: 10vh;
	border: 1rpx solid #e8e8e8;
	border-radius: 15rpx;
	position: relative;
	overflow:hidden;
	padding: 20rpx;
	display:grid;
	position: relative;
	transform: scale(0);
	animation: fade-zoom-in 1s forwards cubic-bezier(.37,.66,.53,.88);
	animation-iteration-count: 1;
	
.title{
	font-family: 'logofont' ;
	margin: 0;
	color: #ffffff;
	font-size: 3vh;
	letter-spacing: 1rpx;
	transform: scaleY(1.3);
}
	.desc-text{
		color: #ffffff;
		margin-top: 20rpx;
		font-size: 1.5vh;
		font-weight: 300;
	}
}
.size-small{
	height: 130rpx !important;
	
}
.back-pink{
	background-image: linear-gradient(135deg,#eed83b,#fbb465);
	text-shadow: 2rpx 2rpx 5rpx #df8c47;
}
.back-violet{
	background-image: linear-gradient(135deg,#e2b0ff,#9f44d3);
	text-shadow: 2rpx 2rpx 5rpx #9f44d3;
}
.back-blue{
	background-image:linear-gradient(135deg,#abdcff,#0396ff);
	text-shadow: 2rpx 2rpx 5rpx #0396ff;
}
.back-violet-full{
	background-image:linear-gradient(135deg,#4776e6,#8e54e9);
	text-shadow: 2rpx 2rpx 5rpx #8e54e9;
}
.back-orange{
	background-image:linear-gradient(135deg,#f7ff00,#db36a4);
	text-shadow: 2rpx 2rpx 5rpx #db850d;
}
.back-light-blue{
	background-image:linear-gradient(135deg,#a6ccac, #f5eacc);
	text-shadow: 2rpx 2rpx 6rpx #689082;
}
.back-shine-blue{
	background-image:linear-gradient(135deg,#1c92d2,#f2fcfe);
	text-shadow: 2rpx 2rpx 5rpx #f2fcfe;
}
.back-gin{
	background-image:linear-gradient(135deg,#7f7fd5,#86a8e7,#91eae4);
	text-shadow: 2rpx 2rpx 5rpx #6f8cbf;
}
.lock{
	filter: grayscale(1);
	display: grid;
// &::after{
// 	content:'暂未开放';
// 	border:5rpx dashed #ffffff;
// 	height: 80rpx;
// 	width: 100%;
// 	transform: rotateZ(-20deg);
// 	    color: white;
// 	    display: grid;
// 	    justify-content: center;
// 	color:white;
	 
	
	
// }
}
.back-photo-wall{
	background-image:linear-gradient(135deg,#fdc830,#f37335);
	text-shadow: 2rpx 2rpx 2rpx #f37335;
	height: 360rpx;
}
.position-img{
	position: absolute;
	right:0;
	bottom: 0;
	
}

.small-line{
	// height: 400rpx;
	display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-content: space-between;
}
}


@keyframes fade-zoom-in {
	  0% {
		  transform: scale(0);
	  }

	  100% {
	    transform: scale(1);
	  }
	}

@for $i from 1 through 50 {
  .d-#{$i} {
    animation-delay: 0.1s * $i !important;
  }
}

.legal-links{
	margin-top: 30rpx;
	display:flex;
	justify-content:center;
	gap: 30rpx;
}
.legal-link{
	color:#9b9b9b;
	font-size:24rpx;
	text-align:center;
}
</style>
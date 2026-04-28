<template>
	<view class="question-board">
		<!-- <view style="position: absolute;">{{tmp_err}}</view> -->
		<view class="lock-box basic-box" v-if="status==1">
			<view class="header">
				没有权限
				<view class="icon">
					<i style="font-size: 150rpx;" class="iconfont icon-unlock-fill"/>
				</view>
			</view>
			<view class="content"> 
				<view class="desc">该版块内含超千张的回忆照片，因此，我们设置了一定的门槛来证明您是三班生活的参与者。</view>
				<view class="desc">
					本次，我们将从以往生活中发生的事情中随机抽取{{filterQuestions.length}}件事情或知识作为题目。
					您本次需要累计答对{{rightCountLine}}题即可生成权限。
				</view>
				<view class="btn-area">
					<van-button class="btn" block type="primary" size="small" @click="handleToQuestion">好的</van-button>
					<!-- <van-button class="btn" block type="default" size="small" @click>回到首页</van-button> -->
					<text class="invite-btn" @click="handleOpenInvitePane">我有邀请码</text>
				</view>
			</view>
		</view>
		<!-- 答题面板 -->
		<view class="question-box basic-box" v-if="status==2">
			<view class="header">
				生活回顾
				<view class="icon">
					<view class="right-number">{{rightCount}}/{{rightCountLine}}</view>
					<i style="font-size: 150rpx;" class="iconfont icon-unlock-fill"/>
				</view>
			</view>
			<view class="content">
				 <view>
				     <view>
				         {{currentIdx+1}})
						 <van-tag>{{typeDict[currentQuestion.type]}}</van-tag>
					 
						 <text>{{currentQuestion.question}}</text>
						 <!-- {{currentQuestion.image}} -->
				     </view>
				        <image  mode="widthFix" 
						:src="mergeImageSrc(currentQuestion.image)" 
						@click="handlePreviewImage(mergeImageSrc(currentQuestion.image))"
						style="width: 100%"
				     	v-if="currentQuestion.image " 
						/>
					 <view class="options-box">
						 <view :class="{'opt-right':currentQuestion.isWrite && currentQuestion.isRight && currentQuestion.ro=='a','opt-wrong':currentQuestion.isWrite && !currentQuestion.isRight && currentQuestion.ans=='a'}"  @click="handleWrite('a')">
							 A. {{currentQuestion.oa}}
						 </view>
						 <view :class="{'opt-right':currentQuestion.isWrite && currentQuestion.isRight && currentQuestion.ro=='b','opt-wrong':currentQuestion.isWrite && !currentQuestion.isRight && currentQuestion.ans=='b'}" @click="handleWrite('b')">
							 B. {{currentQuestion.ob}}
						 </view>
						 <view :class="{'opt-right':currentQuestion.isWrite && currentQuestion.isRight && currentQuestion.ro=='c','opt-wrong':currentQuestion.isWrite && !currentQuestion.isRight && currentQuestion.ans=='c'}" @click="handleWrite('c')">
							 C. {{currentQuestion.oc}}
						 </view>
						 <view :class="{'opt-right':currentQuestion.isWrite && currentQuestion.isRight && currentQuestion.ro=='d','opt-wrong':currentQuestion.isWrite && !currentQuestion.isRight && currentQuestion.ans=='d'}" @click="handleWrite('d')">
							 D. {{currentQuestion.od}}
						 </view>
					 </view>
										 <view v-show="currentQuestion.isWrite">
										     <van-button type="primary" size='small' @click="handleNext()">下一题</van-button>
										 </view>
				     				     <view v-show="currentQuestion.isWrite" class="height:200rpx;overflow:auto">
											 <van-viewider dashed/>
				     				         <van-tag>答案解释</van-tag>
				     				         <view v-if="currentQuestion.isShowAnswer == 1">
				     				             <view>
				     				                 正确答案是{{currentQuestion.ro.toUpperCase()}}、{{currentQuestion['o'+currentQuestion.ro]}}
				     				             </view>
				     				             <view class="analysis-box" v-html="currentQuestion.analysisContent"  v-if="currentQuestion.isShowAnalysis == 1 && currentQuestion.analysisContent&&currentQuestion.analysisContent.length">
				     				              
				     				             </view>
				     				         </view>
				     				         <view v-else>该题目暂时不开放答案</view>
				     				     </view>
				    
				 </view>
			</view>
		</view>
		<!-- 答题结果 -->
		<view class="info-box basic-box" v-if="status==3">
			<view class="header">
				回顾结束
				<view class="icon">
					<i style="font-size: 150rpx;" class="iconfont icon-unlock-fill"/>
				</view>
			</view>
			<view class="content _wrapper">
				<view class="result-box">
					<!-- 通过 -->
					<view class=" success" v-if="currentSource==2">
						<i class="iconfont icon-check-circle-fill icon"/>
						<view><strong>啊~同学！</strong></view>
						<view>当前已累正确{{rightCount}}题。将为您生成访问权限。</view>
						<view class="desc">该权限将存储在您设备本地缓存中，若后续设备的缓存被清理，可能需要您重新答题获取权限。</view>
						<van-button class="btn" type='primary' @click="inviteAccess()">我知道了</van-button>
					</view>
					<view class="warning" v-if="currentSource==1">
						<i class="iconfont icon-check-circle-fill icon"/>
						<view><strong>暂未通过</strong></view>
						<view>当前回答了{{currentIdx}}题,答对{{rightCount}}题，根据规则，本次无法为您生成照片墙访问权限。目前每日答题次数不设限，您可再次尝试。</view>
						<van-button class="btn" block type="primary" size="small" @click="handleToHome">返回首页</van-button>
					</view>
				</view>
				
				
				
				
				
				<!-- <view>
					<view class="desc">当前回答了{{currentIndex+1}},答对{{rightCount}}题，根据规则，本次无法为您生成照片墙访问权限。</view>
				</view>
				<view class="desc">该版块主要面向核心师生开放。为了证明您是三班生活的参与者，需要您完成下述要求才能前往版块。</view>
				<view class="desc">
					我们专门设计了一套题库，涵盖了三班生活日常、知识储备（初中）、知识储备（扩展），面板会从中随机抽取二十题。您本次需要累计答对{{rightCountLine}}题即可生成权限。
				</view>
				<view class="btn-area">
					<text class="invite-btn" @click="handleOpenInvitePane">我有邀请码</text>
				</view> -->
			</view>
		</view>
		<!-- 哟请吗 -->
		<van-popup round  :show="isOverlayShow " closeable position="bottom" @close="handleCloseOverlay" >
			<view class="_wrapper">
				<view v-if="inviteCheckStatus!=2">
					请填入下发的邀请码：
					<input :disabled="isLoading" class="input" v-model="inviteCode"/>
					<van-button :loading="isLoading" block type='primary' @click='handleCheckInviteCode'>核验</van-button>
				</view>
				<view class="result-box ">
					<!-- 通过 -->
					<view class="success" v-if="inviteCheckStatus==2">
						<i class="iconfont icon-check-circle-fill icon"/>
						<view><strong>邀请码核验通过！</strong></view>
						<view>请暂时不要删除邀请码来源的信件，若站点核验记录被清理，活动期间您可重复核验（特殊说明除外）。</view>
						<van-button class="btn" type='primary' @click="inviteAccess()">我知道了</van-button>
					</view>
					<view class="warning" v-if="[3,4].includes(inviteCheckStatus)">
						<i class="iconfont icon-check-circle-fill icon"/>
						<view><strong>核验出错了</strong></view>
						<view>您提供的邀请码不存在，或者该邀请码已过期。</view>
					</view>
				</view>
			</view>
		</van-popup>
	</view>

</template>

<script>
	const testAxios =(data) =>{
				return new Promise((resolve,reject)=>{
					setTimeout(()=>{
						if(data.inviteCode == '12345'){
							resolve({data:2})
						}else{
							resolve({data:3})
						}
					},2000)
				})
			}
			
	import question from './mixins/question.js'
	export default {
		mixins:[question],
		data() {
			return {
				isAccess: false,
				typeDict:{
					'normal':'生活日常',
					'know':'知识储备',
					'easy':'送分题',
					'difficult':'困难'
				},
				isOverlayShow:false,
				tmp_err:'err:',
				inviteCode:'',
				isLoading:false,
				inviteCheckStatus:0,
				status:0,
				statusDict:{
					0:'无',
					1:'没有权限',
					2:'答题',
					3:'结果'
				},
				inviteCheckStatusDict:{
					0:'未校验',
					1:'等待返回',
					2:'通过',
					3:'失败',
					4:'过期'
				}
			}
		},
		
		mounted() {
			uni.showLoading({
				title: '查询记录中'
			})
			this.init()
			// this.getTestJson()
			this.loadQuestionData()
		},
		methods: {
			mergeImageSrc(url){
				if(url && url.length){
					if(url.indexOf('data:image')>-1 || url.indexOf('http')>-1){
						return url
					}else{
						return `https://kudo.forever1303.top/${url}`
					}
				}
				return url
			},
			inviteAccess(){
				uni.setStorageSync('photowallAccess',true)
				uni.redirectTo({
					url: '/pages/photowall/index'
				})
			},
			handleCloseOverlay(){
				this.inviteCode=''
				this.inviteCheckStatus=0
				this.isOverlayShow=false
			},
			
			handleCheckInviteCode(){
				let {inviteCode}=this
				this.isLoading=true
				uni.showLoading({
					title:'核验中'
				})
				testAxios({inviteCode}).then(res=>{
					this.inviteCheckStatus=res.data
				}).finally(()=>{
					this.isLoading=false
					setTimeout(()=>{
						uni.hideLoading()
					},500)
				})
			},
			handleToQuestion(){
				this.status=2
			},
			handlePreviewImage(image){
			 
				wx.previewImage({
					urls: [image], //需要预览的图片http链接列表，多张的时候，url直接写在后面就行了
					current: '', // 当前显示图片的http链接，默认是第一个
					success: function(res) {},
					fail: function(res) {},
					complete: function(res) {},
				})
			},
			handleToHome(){
				uni.redirectTo({
					url: '/pages/home/index'
				})
			},
			async init() {
				let flag = await uni.getStorageSync('photowallAccess')
				setTimeout(()=>{
					uni.hideLoading()
				},500)
				console.log('flag', flag)
				if (flag) {
					uni.showToast({
						title:'权限核对成功',
						icon:'success',
						duration:3000.
					})
					setTimeout(()=>{
						 this.access()
					},1000)
				} else {
					this.status=1
					uni.showToast({
						title: '无有效权限',
						icon: 'error',
						duration: 3000
					})
				}
			},
			access() {
				uni.redirectTo({
					url: '/pages/photowall/index'
				})
			},
			handleOpenInvitePane(){
				this.isOverlayShow=true
			},
		}
	}
</script>

<style scoped lang='scss'>
	@import './index.scss';
	@import './question.scss';
</style>
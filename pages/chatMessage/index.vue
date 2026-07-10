<template>
	<view class="chat-message-page">
		<view v-if="isLoading||errorText.length" class="loading-box">
			<van-loading v-if="isLoading" vertical>时光回溯ing...</van-loading>
			<van-empty v-if="errorText.length" :description="errorText"></van-empty>
		</view>
		<scroll-view :scroll-y="true" :scroll-top="viewScrollTop" class="chat-container">
			<view id='cc'>
				<view class="chat-item" :style="{ animationDelay: item.newPush?'0.5s':`${index / 7 + 0.5}s` }"
					v-for="(item,index) in chatInfoList" :key="item.id">
					<!-- 灰色提示框 -->
					<view v-if="item.message_type == 'tip'" class="tip-box">
						<view class="tip" v-html='item.message_content'>
						</view>
					</view>
					<!-- 左泡泡 -->
					<view v-else-if="item.message_type == 'text' && item.bubble_alignment =='0'" class="left-bubble-box">
						<view class="user-icon">
							<UserIcon :name='item.sender_name'></UserIcon>
						</view>
						<view class="content">
							<text class="name">{{item.sender_name}}</text>
							<view class="bubble" v-html="item.message_content"></view>
						</view>
					</view>
					<!-- 右泡泡 -->
					<view v-else-if="item.message_type == 'text' && item.bubble_alignment=='1'" class="right-bubble-box">
						<view class="user-icon">
							<UserIcon :name='item.sender_name'></UserIcon>
						</view>
						<view class="content">
							<!-- <text class="name">{{item.sender_name}}</text> -->
							<view class="bubble" v-html="item.message_content"></view>
						</view>


					</view>
					<!-- 语音 -->
					<view v-else-if="item.message_type == 'voice'" class="left-bubble-box">
						<view class="user-icon">
							<UserIcon :name='item.sender_name'></UserIcon>
						</view>
						<view class="content">
							<text class="name">{{item.sender_name}}</text>
							<view class="bubble" @click="handlePlayTalk(item.message_content.split('#')[0],index)">
								<view class="voice">
									<text class="tip">轻触播放 {{item.message_content.split('#')[1]}}″</text>
									<i class="icon iconfont icon-voice1" />
								</view>
								<view class="is-read-flag">
									<view v-if="item.isVoiceRead">已听</view>
									<view v-else class="unread-point"></view>
								</view>
							</view>
						</view>
					</view>
					<!-- 图片 -->
					<view v-else-if="item.message_type == 'picture'" class="left-bubble-box">
						<view class="user-icon">
							<UserIcon :name='item.sender_name'></UserIcon>
						</view>
						<view class="content">
							<text class="name">{{item.sender_name}}</text>
							<view class="image" @click="handlePreviewImage(item.message_content)">
								<van-image lazy-load width="100" height="100" fit='contain'
									:src='getPicture(item.message_content)'></van-image>
							</view>
						</view>
					</view>
					<!-- 红包redpack -->
					<view v-else-if="item.message_type == 'redpack'" class="left-bubble-box">
						<view class="user-icon">
							<UserIcon :name='item.sender_name'></UserIcon>
						</view>
						<view class="content " @click="handleOpenRedPack(item)">
							<text class="name">{{item.sender_name}}</text>
							<van-row class="redpack">
								<van-col :span="20" class="desc">
									<view class="large">恭喜发财，喜气洋洋</view>
									<view class="medium">赶紧点击拆开吧</view>
								</van-col>
								<van-col :span='4'>
									<van-icon class="icon" name="cash-on-deliver" />
								</van-col>

							</van-row>
						</view>
					</view>
				</view>
			</view>

				</scroll-view>
				<view class="input-container">
						<van-row class="grids">
							<van-col :span='20'>
								<input class="input" v-model="inputText" placeholder="别怪我没提醒你,回顾时光不要随便发言~" />
							</van-col>
							<van-col :span='4'>
								<!-- <van-icon class="icon" name="add-o" /> -->
								<van-button size="small" class="btn" @click='handlePushChat'>发送</van-button>
							</van-col>
						</van-row>
					</view>
				
		<van-popup :show="redpackshow" @close="onClose">
			<view class="redpack-view">
				<view>来晚了，红包已派完</view>
				<view>￥<text class="money">{{redpackObj.money.toFixed(2)}}</text></view>
				<view>红包已被{{redpackObj.sender_name}}领走咯</view>
			</view>
		</van-popup>
		<!-- <audio ref="audio" :src="audioUrl"></audio> -->
	</view>
</template>

<script>

	const innerAudio = uni.createInnerAudioContext();
	innerAudio.onPlay(() => {
		console.log('start play')
	})
	innerAudio.onError((res) => {
		console.log(res.errMsg);
		console.log(res.errCode);
	});
	import mixinBasicPage from '@/pages/mixins/basicPage'
	import mixins from '../mixins.js'
import db from '../../utils/db/index'
import { getSmmsUrlSync, getSmmsUrl } from '@/utils/smms.js'

	import UserIcon from './UserIcon.vue'
	export default {
		mixins: [mixins, mixinBasicPage],
		components: {
			UserIcon
		},
		data() {
			return {
				chatInfoList: [],
				parentObj: {
					id: null
				},
				inputText: '',
				res: null,
				errorText: '',
				redpackObj: {
					sender_name: '',
					money: 50,
				},
				redpackshow: false,
				audioUrl: '',
				viewScrollTop: 0,
			}
		},
		onLoad: function(options) {
			console.log('222',JSON.parse(options.data))
			this.parentObj = JSON.parse(options.data)
		},
		mounted() {
            this.loadData()
			uni.setNavigationBarTitle({
				title: this.parentObj.chat_room_name
			})
			innerAudio.autoplay = true
			innerAudio.src = ''
			innerAudio.pause()
		},
		methods: {
			handlePushChat() {
				if (!this.inputText.length) {
					return false
				}
				let tipData = {
					message_type: 'tip',
					newPush: true,
					message_content: '就知道你忍不住发言，但你的这条消息不会传达到过去'
				}
				let textData = {
					message_type: 'text',
					sender_name: 'defaultChatIcon',
					message_content: this.inputText,
					newPush: true,
					bubble_alignment: '1',

				}
				this.chatInfoList.push(textData)
				this.chatInfoList.push(tipData)
				this.inputText = ''
				// setTimeout(()=>{
				// 	let cha = document.getElementById('chatContainer')
				// 	cha.scrollTop =cha.scrollHeight;
				// },300)
				// this.$forceUpdate()

				// this.$nextTick(()=>{
				// 	const cc =this.$refs.abc
				// 	console.log(cc)
				// if(cc){
				// 	cc.scrollTo({
				// 		bottom:0,
				// 		behavior: 'smooth'
				// 	})
				// }
				// })


				const query = uni.createSelectorQuery().in(this);
				query.select('#cc').boundingClientRect(res => {
					console.log(res, '---res')
					let newbottom = res.bottom + res.height
					this.viewScrollTop = newbottom + 1500
					// uni.pageScrollTo({
					//     duration: 100,// 过渡时间
					//     scrollTop: newbottom+1000,// 滚动的实际距离
					// })
				}).exec();


			},
			getUserIcon(name) {
				let url = `https://classzone.forever1303.top/chaticon/${encodeURI(name)}.jpg`
				return url
			},
			handlePreviewImage(content=''){
				let url = this.getPicture(content)
				wx.previewImage({
				urls: [url], //需要预览的图片http链接列表，多张的时候，url直接写在后面就行了
				current: '', // 当前显示图片的http链接，默认是第一个
				success: function(res) {},
				fail: function(res) {},
				complete: function(res) {},
				})
			},
			getPicture(content = '') {
				if (!content.length) {
					return ''
				}
				let arr = content.split('/')
				let dict = {
					'bq': 'emoticon',
					'pic': 'chatpicture'
                }
                console.log('arr[1]',arr[1], getSmmsUrlSync(arr[1]))
                return getSmmsUrlSync(arr[1])
				//return `https://classzone.forever1303.top/${dict[arr[0]]}/${arr[1]}`
			},
			handleOpenRedPack(item) {
				let obj = item.message_content.replace(/\<?p\>/gi, '').split('#')
				this.redpackObj = {
					sender_name: obj[2]||item.sender_name,
					money: parseInt(obj[0])
				}
				this.redpackshow = true
			},
			onClose() {
				this.redpackshow = false
			},

            loadData() {
                console.log('loadData',this.parentObj)
				let {
					id
				} = this.parentObj
				if (!id) {
					uni.showToast({
						title: '获取ID失败',
						icon: 'error'
					})
					return false
				}
				// get('/activity/chatmessages/list', {
				// 	pageNum: 1,
				// 	pageSize: 1000,
				// 	chatSegmentId: id,
				// 	sort: 'ASC'
                // })
            let data = {chat_segment_id: id}
                db.chat_messages.getChatMessageList(data)
                    .then(res => {
					this.chatInfoList = res
					this.printMsg()
				}).catch(e => {
					this.errorText = e.message
				}).finally(() => {
					this.isLoading = false
				})
			},
			/**
			 * 播放语音
			 * @param {Object} fileName
			 */
            handlePlayTalk(fileName, index) {
                uni.showToast({ title: '功能暂未开放',icon: 'none', duration: 1000 })
                return false

				// this.chatInfoList[index]['isVoiceRead']=true
				this.$set(this.chatInfoList[index], 'isVoiceRead', true)
				uni.vibrateShort()

				let urlPrefix = 'https://classzone.forever1303.top/chattalk/chat'
				let p = `${this.parentObj.id}/${fileName.replace(/\<?p\>/gi,'')}`

				if (innerAudio.src == `${urlPrefix}${encodeURI(p)}`) {
					// 判断是否播放中
					if (innerAudio.paused) {
						// 暂停则播放
						innerAudio.play()
					} else {
						// 播放则暂停
						innerAudio.pause()
					}
				} else {
					uni.showToast({
						title: '正在加载语音',
						icon: 'none',
						duration: 1000
					})
					// this.audioUrl = `${urlPrefix}${encodeURI(p)}`
					innerAudio.src = `${urlPrefix}${encodeURI(p)}`;
					innerAudio.play()
				}



			},
			printMsg() {
				let finalHtml = '';
				for (var i = 0; i < this.chatInfoList.length; i++) {
					let msgItem = this.chatInfoList[i]

					if (msgItem.message_type == 'tip') {
						let p = '<tr><td colspan="3">'
						p += '<p class="tipBubbles">' + msgItem.message_content + '</p></td></tr>'
						// setTimeout(() => {
						// this.printDelay(p)
						finalHtml += p
						continue;
					}

					let trTemplate = `<tr #isImport#>
							<td>#td1#</td>
							<td #style#>#td2#</td>
							<td>#td3#</td>
						</tr>`
					let userIcon = '',
						content = '';
					let pi = '';

					// userIcon = '<img class="usericon" src="./img/user_icon/' + msgItem.sender_name + '.jpg" />'
					content += '<p class="talkname">' + msgItem.sender_name + '</p>'
					if (msgItem.message_type == 'text') {
						content += '<p class="lBuubles">' + msgItem.message_content + '</p>'

					} else if (msgItem.message_type == 'img') {
						content += '<img class="biaoqing" src="./img/' + msgItem.message_content + '" />'
					} else if (msgItem.message_type == 'video') {
						content += `<div class="lBuubles" onclick="handleOpenVideo('${msgItem.message_content}')">
								<h5>轻触图片以查看视频</h5>
								<img class="pic video" src="${base64ImgObj[msgItem.message_content]}"></img>
							</div>`
					} else if (msgItem.message_type == 'talk') {
						// content += '<img class="talkBubbles" onClick="readAudio(' + msgItem.index + ')" src="./img/talkBubbles.jpg"/><span class="tbSpan">3</span>'
						content += '<span class="redCircle" id="talkRedCircle_' + msgItem.index + '">●</span>'
					} else if (msgItem.message_type == 'base64img') {
						content += '<img class="biaoqing" src="' + base64ImgObj[msgItem.message_content] + '" />'
					}


					// pi += '</td></tr>'
					trTemplate = trTemplate.replace('#td2#', content)
					let isImportFlag = msgItem.isImport ? ' class="import-box"' : ""

					trTemplate = trTemplate.replace('#isImport#', isImportFlag)
					if (msgItem.dire && msgItem.dire == 'r') {
						trTemplate = trTemplate.replace('#style#', ' style="text-align:right;" ')
						trTemplate = trTemplate.replace('lBuubles', 'rBuubles')
						trTemplate = trTemplate.replace('#td1#', '')
						trTemplate = trTemplate.replace('#td3#', userIcon)
					} else {
						trTemplate = trTemplate.replace('#style#', '')
						trTemplate = trTemplate.replace('#td1#', userIcon)
						trTemplate = trTemplate.replace('#td3#', '')
					}
					pi += trTemplate
					// let rndTime = Math.random() * 500 + (800 * i)
					// var t = 700 * i + rndTime
					finalHtml += pi
				}
				// console.log('finalHtml',finalHtml)
				setTimeout(() => {
					// this.$refs.msgView.innerHTML=finalHtml
					this.res = finalHtml
				}, 1000)
				// document.getElementById('msgView').innerHTML = finalHtml
				// })
			}

		}
	}
</script>

<style scoped>
	@import url(./index.css);
	@import url(../mixin.css);
</style>

<style scoped lang="scss">
	$theme-color: #10b6f2;

	.input-container {
		position: absolute;
		width: 100%;
		background-color: #dcdcdc;
		bottom: 0;
		left: 0;
		height: 100rpx;

		.grids {
			display: grid;
			align-items: center;
			padding: 0 20rpx;

			.input {
				margin: 20rpx 0;
				padding: 0 15rpx;
				height: 60rpx;
				background-color: #ffffff;
				border-radius: 10rpx;
				font-size: 20rpx;
				font-weight: 100;
			}

			.btn {
				margin-top: 20rpx;
				padding: 0 15rpx;
				display: block;

			}

			.icon {
				font-size: 50rpx;
				display: block;
				height: 100%;
				color: gray;
				padding-top: 11rpx;
			}
		}
	}

	.redpack-view {
		width: 400rpx;
		height: 500rpx;
		padding: 70rpx;
		background-color: #fe3851;
		color: #ffdc97;

		.money {
			font-size: 100rpx;
		}
	}

	.chat-message-page {
		background-image: linear-gradient(#abe7eb, #e3d8bc);
		height: 100vh;
		width: calc(100% - 40rpx);
		padding-top: 10rpx;
		padding: 0 40rpx;
		.chat-container {
			// padding: 0 40rpx;
			width: 100%;
			font-size: 20rpx;
			// height: calc(100% - 100rpx);
			height: calc(100% - 100rpx);
			// width: calc(100% - 80rpx);
			overflow: auto;
			.chat-item {
				padding-right: 40rpx;
                margin-top: 12rpx;
				opacity: 0;
				animation: fade-move-up-in 1.5s forwards cubic-bezier(0.075, 0.82, 0.165, 1);
				animation-iteration-count: 1;

				.tip-box {
					display: grid;
					justify-content: center;

					.tip {
						background-color: rgba(159, 159, 159, 0.5);
						display: inline-block;
						padding: 10rpx 20rpx;
						border-radius: 10rpx;
						color: white;
						text-shadow: 1px 1px 5px #848484;
						margin: 10rpx 0;
						max-width: 80vw;
					}
				}

				.left-bubble-box {
					width: 100%;
					display: flex;
					flex: 1;

					.user-icon {
						width: 60rpx;
						height: 60rpx;
						border-radius: 30%;
						// background-color: gray;
						// overflow: ;
					}

					.content {
						width: calc(80% - 100rpx);
						padding: 0 22rpx;

						.name {
							display: block;
							    color: #ffffff;
							    text-shadow: 0rpx 0rpx 4rpx #595959;;

						}

						.redpack {
							margin: 10rpx 0;
							padding: 15rpx 30rpx;
							border-radius: 30rpx;
							width: 250rpx;
							height: 110rpx;
							background-color: #da3800;
							display: inline-block;
							position: relative;
							// overflow: hidden;

							.icon {
								color: #fde7cf;
								font-size: 60rpx;
							}

							.desc {
								color: #fde7cf;

								.large {
									font-size: 22rpx;
								}

								.medium {
									font-size: 18rpx;
								}
							}

							&::before {
								content: "";
								width: 0;
								height: 0;
								border-right: 15rpx solid #da3800;
								border-top: 15rpx solid transparent;
								border-bottom: 15rpx solid transparent;
								position: absolute;
								top: -2rpx;
								left: -3rpx;
								transform: rotateZ(18deg);
								border-right-width: 15rpx;
								border-right-style: solid;
								border-right-color: #da3800;
								border-top-width: 2rpx;
								border-top-style: solid;
								border-top-color: transparent;
								border-bottom-width: 21rpx;
								border-bottom-style: solid;
								border-bottom-color: transparent;
							}

							&::after {
								content: 'OO红包';
								width: 240rpx;
								border-radius: 0 0 30rpx 30rpx;
								height: 25rpx;
								background-color: #ffffff;
								position: absolute;
								left: 0;
								color: #a2a2a2;
								bottom: 0;
								padding: 10rpx 35rpx;


							}
						}

						// $bubble-color:rgb(117, 151, 199);
						$bubble-color: #ffffff;

						.bubble {
							margin: 10rpx 0;
							padding: 15rpx 30rpx;
							border-radius: 30rpx;
							min-width: 60rpx;
							min-height: 30rpx;
							background-color: $bubble-color;
							display: inline-block;
							position: relative;
							font-size: 25rpx;

							.is-read-flag {
								position: absolute;
								right: -40rpx;
								color: gray;
								font-size: 15rpx;
								top: 10rpx;

								.unread-point {
									background: red;
									width: 10rpx;
									height: 10rpx;
									border-radius: 50%;
								}
							}

							&::before {
								content: "";
								width: 0px;
								height: 0px;
								border-right: 15px solid $bubble-color;
								border-top: 15px solid transparent;
								border-bottom: 15px solid transparent;
								position: absolute;
								top: -2px;
								left: -6px;
								transform: rotateZ(18deg);
								border-right-width: 15px;
								border-right-style: solid;
								border-right-color: $bubble-color;
								border-top-width: 2px;
								border-top-style: solid;
								border-top-color: transparent;
								border-bottom-width: 21px;
								border-bottom-style: solid;
								border-bottom-color: transparent;
							}

							.voice {

								.tip,
								.icon {
									display: inline;
									color: gray;
								}

								.tip {
									width: 150rpx;
								}

								.icon {
									width: 50rpx;
								}

								padding:0 !important;
								width: 200rpx;
								display: flex;
								align-items: baseline;
							}
						}
					}
				}


				.right-bubble-box {
					width: calc(100% - 0rpx);
					display: flex;
					flex: 1;
					flex-direction: row-reverse;

					.user-icon {
						width: 60rpx;
						height: 60rpx;
						border-radius: 30%;
						// background-color: gray;
						// overflow: ;
					}

					.content {
						width: calc(80% - 100rpx);
						padding: 0 22rpx;
						text-align: right;

						.name {
							display: block;

						}

						.redpack {
							margin: 10rpx 0;
							padding: 15rpx 30rpx;
							border-radius: 30rpx;
							width: 250rpx;
							height: 110rpx;
							background-color: #da3800;
							display: inline-block;
							position: relative;
							// overflow: hidden;

							.icon {
								color: #fde7cf;
								font-size: 60rpx;
							}

							.desc {
								color: #fde7cf;

								.large {
									font-size: 22rpx;
								}

								.medium {
									font-size: 18rpx;
								}
							}

							&::before {
								content: "";
								width: 0;
								height: 0;
								border-right: 15rpx solid #da3800;
								border-top: 15rpx solid transparent;
								border-bottom: 15rpx solid transparent;
								position: absolute;
								top: -2rpx;
								rightt: -3rpx;
								transform: rotateZ(18deg);
								border-right-width: 15rpx;
								border-right-style: solid;
								border-right-color: #da3800;
								border-top-width: 2rpx;
								border-top-style: solid;
								border-top-color: transparent;
								border-bottom-width: 21rpx;
								border-bottom-style: solid;
								border-bottom-color: transparent;
							}

							&::after {
								content: 'OO红包';
								width: 240rpx;
								border-radius: 0 0 30rpx 30rpx;
								height: 25rpx;
								background-color: #ffffff;
								position: absolute;
								left: 0;
								color: #a2a2a2;
								bottom: 0;
								padding: 10rpx 35rpx;


							}
						}

						// $bubble-color:rgb(117, 151, 199);
						$bubble-color: #ffffff;

						.bubble {
							margin: 10rpx 0;
							padding: 15rpx 30rpx;
							border-radius: 30rpx;
							min-width: 60rpx;
							min-height: 30rpx;
							background-color: $bubble-color;
							display: inline-block;
							position: relative;
							font-size: 25rpx;

							.is-read-flag {
								position: absolute;
								right: -40rpx;
								color: gray;
								font-size: 15rpx;
								top: 10rpx;

								.unread-point {
									background: red;
									width: 10rpx;
									height: 10rpx;
									border-radius: 50%;
								}
							}

							&::before {
								content: "";
								width: 0px;
								height: 0px;
								border-right: 15px solid $bubble-color;
								border-top: 5px solid transparent;
								border-bottom: 15px solid transparent;
								position: absolute;
								top: 0;
								right: 0;
								transform: rotateZ(18deg);
								border-right-width: 15px;
								border-right-style: solid;
								border-right-color: $bubble-color;
								border-top-width: 2px;
								border-top-style: solid;
								border-top-color: transparent;
								border-bottom-width: 21px;
								border-bottom-style: solid;
								border-bottom-color: transparent;
							}

							.voice {

								.tip,
								.icon {
									display: inline;
									color: gray;
								}

								.tip {
									width: 150rpx;
								}

								.icon {
									width: 50rpx;
								}

								padding:0 !important;
								width: 200rpx;
								display: flex;
								align-items: baseline;
							}
						}
					}
				}


			}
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
</style>
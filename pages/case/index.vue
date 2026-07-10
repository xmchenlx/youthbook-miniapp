<template>
	<view class="base-box">
		<van-nav-bar fixed left-text="" left-arrow @clickLeft="onClickLeft" customStyle="background-color:transparent" title=""
			:border='false' />
		<view class="header-container">
			<view class="header">
				<text class="title-text">三班大事记</text>
				<text class="title-sub-text">大事小事都知道</text>
				<i class="iconfont icon-jiangbei- btn-icon header-icon" ></i>
			</view>
		</view>
		<view v-if="!isLoading && !errorText.length" class="case-search-container">
			<view class="case-search-bar">
				<input
					v-model.trim="searchKeyword"
					class="case-search-input"
					placeholder="请输入标题、内容或时间关键字搜索"
					placeholder-class="case-search-placeholder"
					confirm-type="search"
				/>
				<text v-if="searchKeyword" class="case-search-clear" @click="searchKeyword = ''">×</text>
			</view>
		</view>
		<view class="content-container">
			<view v-if="isLoading||errorText.length" class="loading-box">
						<van-loading v-if="isLoading" vertical>正在拉取事件数据</van-loading>
						<van-empty v-if="errorText.length" :description="errorText"></van-empty>
						<button v-if="errorText.length" @click="handleLoadCases()">重试</button>
			</view>
			<template v-else>
				<time-line
				  v-if="filteredCases.length"
				  :steps="filteredCases"
				  :active="filteredCases.length-1"
				  :keyword="searchKeyword"
				  direction="vertical"
				  @click-step="handleStepClick"
				/>
				<van-empty v-else description="没有匹配的大事记"></van-empty>
			</template>
		</view>
		<!-- 消息提示 -->
			<van-overlay :show="isOverlayShow" @click="onClickHide" :lock-scroll='false' >
				<view class="notice-wrapper story-box" >
					<view class="notice-pane">
							<scroll-view class="content" :scroll-into-view="toView" >
								<view class="title-area">
									<view class="back-text">CLASS CASE</view>
									<view  :class="{'title':true,'text-out':!overlayExist}">
										<view>{{currentCase.text ||''}}</view>
										<view class="sotry-sub-title">
										{{currentCase.date}}, {{weekDay(currentCase.date)}}
										<text v-if="currentCase?.wea">,
										<text style="padding-left:4px">{{ currentCase.wea?.wea }}, </text>
										<text style="padding-left:4px">{{ currentCase?.wea.min}}~{{currentCase?.wea.max }} °</text>
										<text style="padding-left:4px">，{{ currentCase.wea?.wind }}, </text></text>
										</view>
									</view>
								</view>
								<view :class="{'desc':true,'text-out':!overlayExist}" >

									<rich-text  :nodes="currentCase.desc"></rich-text>
								</view>
							</scroll-view>

						<view class="close-tip">-轻触任意空白区域关闭弹框-</view>

					</view>
				</view>
			</van-overlay>
	</view>
</template>

<script>
import mixinBasicPage from '@/pages/mixins/basicPage'
import TimeLine from './timeline.vue';
import { weekDay } from '@/utils/index.js';
import weatherData from '@/data/weather.js'
import mixins from '../mixins.js'
import { get } from '../../utils/request.js'
import { getClassEvents } from '@/utils/dbconfig.js'

	export default{
		mixins:[mixins,mixinBasicPage],
		components:{TimeLine},
		data(){
			return{
				isLoading:true,
				overlayExist:true,
				isOverlayShow: false,
				active:'',
				toView:'',
				isStoryLoading:false,
				currentCase:{text:'',date:'',desc:''},
				cases:[],
				searchKeyword:'',
			}
		},
		computed:{
			filteredCases(){
				const keyword = this.searchKeyword.trim().toLowerCase()
				if(!keyword){
					return this.cases
				}
				return this.cases.filter(item=>{
					return [item.text,item.desc,item.date].some(value=>{
						return this.stripHtml(value || '').toLowerCase().includes(keyword)
					})
				})
			}
		},
		mounted(){
			this.handleLoadCases()
		},
		onPullDownRefresh() {
		   this.handleLoadCases()
		  },
		methods:{
			weekDay,
			onClickHide() {
				let _this =this
				this.isOverlayShow = false

			},
			onReloadOverlay(){
				this.isStoryLoading = true
				setTimeout(()=>{
					this.isStoryLoading = false
				},500)

			},
			readNotice() {
				uni.vibrateShort({})
				this.onReloadOverlay()
				this.isOverlayShow = true

			},
			stripHtml(value){
				return String(value || '').replace(/<[^>]+>/g,'')
			},

			handleStepClick(item,index){
				this.currentCase = {text:'',date:'',desc:''}
				this.readNotice()
				setTimeout(()=>{
					this.currentCase= item
				},100)
			},
			onClickLeft() {
				// uni.navigateTo({
				// 	url: '/pages/video/index',
				// })
				uni.navigateBack()
			},
			handleLoadCases(){
				this.isLoading=true
				getClassEvents(null).then(res=>{
					this.errorText = ''
					this.cases= res.map(row=>{
						let wea = null,date = row.event_date_formatted.replace(/-/gi,'')
						if(weatherData[date]){
							wea = weatherData[date] || null
						}
						let data = {
							text:row.event_name,
							date:row.event_date_formatted,
							desc:row.event_remark,
							wea
						}
						return data
					}).concat({text:'人生不断朝前，过去也值得怀念！',desc:''})
					if(res.length==0){
						this.errorText = '未查询到数据，下次再来吧！'
					}
				}).catch(e=>{
					this.errorText = '服务器睡着了，请稍后重试吧！'
					console.log(e.message)
				}).finally(()=>{
					this.isLoading=false
					uni.stopPullDownRefresh();
				})
			}
		}
	}
</script>

<style scoped lang="scss">
	@import './index.scss';
	@import './story.scss';



</style>

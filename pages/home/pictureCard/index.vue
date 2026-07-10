<template>
	<view class="picture-card">
		<swiper class="screen-swiper" :class="dotStyle?'square-dot':'round-dot'" :indicator-dots="true" :circular="true"
		 :autoplay="true" interval="5000" duration="500">
				<swiper-item v-for="(item,index) in swiperList" :key="index">
				<image @click="handleItemClick(item)" style="width: 100%;height: 100%;" :src="item.url" mode="aspectFill" v-if="item.type=='image'"></image>
				<video @click="handleItemClick(item)" :src="item.url" autoplay loop muted :show-play-btn="false" :controls="false" objectFit="cover" v-if="item.type=='video'"></video>
				</swiper-item>
		</swiper>
	</view>
</template>

<script>
import { get } from '../../../utils/request.js'
	import {getConfig} from '@/utils/dbconfig'
import pagesConfig from '@/pages.json'
	export default {
		data() {
			return {
				cardCur: 0,
				swiperList: [
				// 	id: 6,
				// 	type: 'image',
				// 	url: 'https://ossweb-img.qq.com/images/lol/web201310/skin/big99008.jpg'
				// },
				],
				dotStyle: false,
				towerStart: 0,
				direction: '',
				searchTag:'',
			};
		},
		onLoad() {
			this.TowerSwiper('swiperList');
			// 初始化towerSwiper 传已有的数组名即可
		},
		mounted(){
			this.init()
		},
		methods: {
			async init(){
				// await this.getBannerTag();
				await this.loadBannerInfo();
			},
			getBannerTag(){
				return new Promise((resolve)=>{
					getConfig('banner_tag').then(res=>{
						this.searchTag = res.data.msg
						resolve()
					})
				})
				
			},
			loadBannerInfo(){
				getConfig('banner_tag').then(res=>{
					this.swiperList = res.config_value.map(row=>{
						return {
							id:row.id,
							type:'image',
                            url: row.url,
                            href:row.href
						}
					})
				}).catch(e=>{
					uni.showToast({
						title:e.message,
						icon:'none'
					})
				})
			},
			DotStyle(e) {
				this.dotStyle = e.detail.value
			},
			// cardSwiper
			cardSwiper(e) {
				this.cardCur = e.detail.current
			},
			// towerSwiper
			// 初始化towerSwiper
			TowerSwiper(name) {
				let list = this[name];
				for (let i = 0; i < list.length; i++) {
					list[i].zIndex = parseInt(list.length / 2) + 1 - Math.abs(i - parseInt(list.length / 2))
					list[i].mLeft = i - parseInt(list.length / 2)
				}
				this.swiperList = list
			},

			// towerSwiper触摸开始
			TowerStart(e) {
				this.towerStart = e.touches[0].pageX
			},

			// towerSwiper计算方向
			TowerMove(e) {
				this.direction = e.touches[0].pageX - this.towerStart > 0 ? 'right' : 'left'
			},

			// towerSwiper计算滚动
			TowerEnd(e) {
				let direction = this.direction;
				let list = this.swiperList;
				if (direction == 'right') {
					let mLeft = list[0].mLeft;
					let zIndex = list[0].zIndex;
					for (let i = 1; i < this.swiperList.length; i++) {
						this.swiperList[i - 1].mLeft = this.swiperList[i].mLeft
						this.swiperList[i - 1].zIndex = this.swiperList[i].zIndex
					}
					this.swiperList[list.length - 1].mLeft = mLeft;
					this.swiperList[list.length - 1].zIndex = zIndex;
				} else {
					let mLeft = list[list.length - 1].mLeft;
					let zIndex = list[list.length - 1].zIndex;
					for (let i = this.swiperList.length - 1; i > 0; i--) {
						this.swiperList[i].mLeft = this.swiperList[i - 1].mLeft
						this.swiperList[i].zIndex = this.swiperList[i - 1].zIndex
					}
					this.swiperList[0].mLeft = mLeft;
					this.swiperList[0].zIndex = zIndex;
				}
				this.direction = ""
				this.swiperList = this.swiperList
			},
				// 点击图片或视频时处理跳转
				handleItemClick(item) {
					if (!item || !item.href) return
					try {
						// href 可能包含 query，例如 pages/videoDetail/index?id=123
						const href = item.href
						// 规范化路径：去掉前导斜杠并解码，pages.json 使用无前导斜杠的路径
						let path = href.split('?')[0]
						try { path = decodeURIComponent(path) } catch (e) {}
						path = path.replace(/^\/+/, '')
						// 使用项目的 pages.json（静态导入）进行校验
						const pages = (pagesConfig && pagesConfig.pages) || []
						// 尝试在 href 中找到与 pages.json 中某条 path 对应的标准路径
						const match = pages.find(p => {
							// exact match
							if (p.path === path) return true
							// candidate contains the page path (handles duplicated prefixes)
							if (path.indexOf(p.path) !== -1) return true
							// endsWith (safer)
							if (path.endsWith('/' + p.path) || path.endsWith(p.path)) return true
							return false
						})
						if (match) {
							// 重建标准跳转路径，保留 query
							const query = href.includes('?') ? href.split('?')[1] : ''
							const navUrl = query ? `/${match.path}?${query}` : `/${match.path}`
							uni.navigateTo({ url: navUrl })
						}
					} catch (e) {
                        // 静默失败
                        console.log(e)
					}
				},
		}
	}
</script>

<style lang='scss' scoped>
	/* picture-card container styles (kept intentionally minimal) */
	.picture-card{
		display:block;
	}
	.tower-swiper .tower-item {
		transform: scale(calc(0.5 + var(--index) / 10));
		margin-left: calc(var(--left) * 100rpx - 150rpx);
	}
	
	.screen-swiper{
		width: 100%;
		min-height: 350rpx;
	}
	
</style>

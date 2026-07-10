<template >
	<van-image
	  v-if="name.length && imgSrc"
	  lazy-load
	  @click="handleClick"
	  radius='6'
	  fit='cover'
	  width="30"
	  height="30"
	  :src="imgSrc"
	></van-image>
</template>

<script>
import { getSmmsUrlSync, getSmmsUrl } from '@/utils/smms.js'
	export default{
		props:{
			name:{type:String,default:()=>''}
		},
		data(){
			return { imgSrc: '' }
		},
		created(){
			this.initIcon()
		},
		methods:{
			initIcon(){
				const n = this.name
				if(!n){ this.imgSrc = ''; return }
				// 优先同步取（如果已预加载）
				// try{
				// 	getSmmsUrlSync(n).then(url=>{
				// 		if(url){ this.imgSrc = url }
				// 	}).catch(()=>{})
                // } catch (e) { }
                this.imgSrc = getSmmsUrlSync(`${n}.jpg`)
			},
			handleClick(){
				uni.vibrateLong()
				uni.showToast({
					title:'时光回溯讲规矩，用户资料不能看~',
					icon:'none',
					duration:2000
				})
			}
		},
		watch:{
			name(){
				this.initIcon()
			}
		}
	}
</script>

<style>
</style>
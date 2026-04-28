<template >
	<van-image lazy-load v-if="name.length" @click="handleClick" radius='6' fit='cover' width="30" height="30" :src='getUserIcon(name)'></van-image>
</template>

<script>
	export default{
		props:{
			name:{type:String,default:()=>''}
		},
		methods:{
			getUserIcon(name){
				let url = `https://classzone.forever1303.top/chaticon/${encodeURI(name)}.jpg`
				return url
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
		
	}
</script>

<style>
</style>
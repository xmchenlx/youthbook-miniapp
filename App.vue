<script>
	export default {
		onLaunch: function() {
			console.log('App Launch')
		},
		onShow: function() {
			console.log('App Show')
		},
		onHide: function() {
			console.log('App Hide')
		}
	}
	// 	  /* src: url("https://classzone.forever1303.top/logofont.ttf"); */
</script>

<style>
	/*每个页面公共css */
	@import "/wxcomponents/dist/common/index.wxss";
	@import '@/static/iconfont.css';
	
	@font-face {
	  font-family: 'logofont'; 
	  src: url("/static/logo.ttf");
	}
</style>

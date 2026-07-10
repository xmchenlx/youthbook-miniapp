<script>
	export default {
		onLaunch: function() {
			console.log('App Launch')
			// 注意：这里必须用 wx.cloud 而不是 uni.cloud
            if (wx.cloud) {
                wx.cloud.init({
                    // 你的环境 ID 确认无误
                    env: 'cloud1-d4gf3sk06dde373e6', 
                    traceUser: true
                })
                console.log('微信云开发初始化成功');
            } else {
                console.error('请在微信小程序环境中使用云开发');
			}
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
	page {
		width: 100%;
		min-height: 100%;
		overflow-x: hidden;
	}

</style>

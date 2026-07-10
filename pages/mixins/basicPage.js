const shareObj= {title: '三班青春这本书',
	          // query: {
	          //   key: value
	          // },
			  path:'/pages/welcome/index',
			  desc:'这里是江四高辅三班相遇十周年纪念站',
	        //   imageUrl: 'https://classzone.forever1303.top/image/shareimg.png'
	        }
let mixins={
	 //自定义函数
	    //用户点击右上角分享朋友圈
	    onShareTimeline: function () {
	        return shareObj
	         
	    },
		//用户点击右上角分享朋友圈
		onShareAppMessage: function () {
		    return shareObj
		},
	
	onLoad(){
		// QQ小程序的分享设置
		// 在每个页面的onLoad函数添加代码：
		// #ifdef MP-QQ
		qq.showShareMenu({
			showShareItems: ['qq', 'qzone', 'wechatFriends', 'wechatMoment']
		});
		// #endif
		
		//  #ifdef MP-WEIXIN
		wx.showShareMenu({
		  withShareTicket: true,
		  menus: ['shareAppMessage', 'shareTimeline'],
		  
		})
	
		
		// #endif
	},
}

export default mixins
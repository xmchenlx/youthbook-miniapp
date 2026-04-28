/**
 * token.js，全局校验方法，可以自己补充
 */
	import {get,post} from '@/utils/request.js'
	const BASE_URL = 'http://pe86c49c.natappfree.cc'; // 请求的基础 URL
export default {
	 // requestMethods:{get,post},
	login: async function(url, data, header,methodType) { 
		let loadingFlag=true
		let that = this;
		uni.showLoading({
		  title: '呼叫服务器中！'
		});
				
		await uni.login({
		  provider: 'weixin',
		  success: loginRes => {
		    console.log(loginRes);
		    that.code = loginRes.code;
		    //  将用户登录code传递到后台置换用户SessionKey、OpenId等信息
			 uni.request({
			    url: `${baseUrl}/login`, //仅为示例，并非真实接口地址。
			    data: {
			       username:'program-user',
				   password:'123456'
			    },
				method: 'POST',
			    header: {
			    },
			    success: async (res) => {
			       //  console.log(res.data);
			       // console.log(res.data.token)
				   if(res.data.code == 401){
					   throw new Error
				   }
				   await uni.hideLoading()
				   //存取session
				   await uni.setStorageSync('session', res.data.token);
				   //openid只需要服务通过session请求redis即可
				   if(methodType=='post'){
					   await post(url, data, header)
				   }else{
					   await get(url, data, header)
				   }
			    }
			});
		
		   
		  },
		  fail: () => {
		    uni.showToast({ title: '获取 code 失败', icon: 'none' });
		  }
		});
		
		while(!loadingFlag){
			return
		}
	},
        //检测token 每次发起业务请求检测即可
	check_token:async function(url, data=null, header = {},methodType='get') {  
		console.log('检查是否有效？')
		let that=this;
		//微信检测
		  await uni.checkSession({
		  success () {
		    //session_key 未过期，并且在本生命周期一直有效
			 //没有过期在判断下存储是否存在 后需提交业务需要用到
			 const session = uni.getStorageSync('session');
			 	if (!session||session=='') {
					console.log("session不存在");
					 that.login(url, data, header,methodType)
					 that.check_token(url, data, header,methodType)
			 	}
				
				else{
					//检测服务器的
					console.log("session存在-校验合法性");
					uni.request({
					    url: `${baseUrl}/system/config/configKey/test`, //仅为示例，并非真实接口地址。
						method: 'GET',
					    header: {
							 'authorization':`Bearer ${uni.getStorageSync('session')}`,
					    },
					    success:  (res) => {
						 if (res.data.code!=200)
						 {	
						 	//服务器token已过期 重新登录
						 	console.log("服务器token已过期 重新登录");
						 	 that.login(url, data, header,methodType)
							 that.check_token(url, data, header,methodType)
						 	
						 }else{
						 	console.log("服务器token有效");
						 }
					    }
					});
					
					
				}
		  },
		  fail () {
		    // session_key 已经失效，需要重新执行登录流程
		   console.log("session过期")
		   
		   that.login(url, data, header,methodType)
		   that.check_token(url, data, header,methodType)
		  }
		})
		
	
		
	}
}

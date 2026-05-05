import dayjs from 'dayjs';
import token from './token'
const BASE_URL = 'http://pe86c49c.natappfree.cc'; // 请求的基础 URL
// const BASE_URL = 'http://192.168.5.25:8080'; // 请求的基础 URL
// const BASE_URL = 'https://server.forever1303.top'; // 请求、的基础 URL

const checkTokenValid = ( ) =>{
	return new Promise((resolve)=>{
		uni.checkSession({
		 async success () {
			 const session = uni.getStorageSync('session');
			 console.log('session',session)
			 if(session && session.length){
			 	if (!session||session=='') {
					resolve(false)
					// }
			 	}else{
					let sessionExpire = await uni.getStorageSync('sessionExpire')
					// console.log('1-sessionExpire',sessionExpire)
					// sessionExpire = dayjs(sessionExpire)
					// console.log('2-sessionExpire',sessionExpire)
					// console.log('校验有效期：',
					// dayjs().valueOf(),
					// sessionExpire,
					// dayjs().diff(sessionExpire) <0)
					
					// 将时间戳字符串转换为 dayjs 对象
					const timestampDayjs = dayjs(sessionExpire);
					
					// 获取当前时间的 dayjs 对象
					const currentDayjs = dayjs();
					console.log('timestampDayjs',timestampDayjs)
					// 计算时间差（以分钟为单位）
					const diffMinutes = currentDayjs.diff(timestampDayjs, 'minutes');
					console.log('diffMinutes',diffMinutes)
					// 判断时间差是否在 5 分钟以内
					const isWithin5Minutes = Math.abs(diffMinutes) <= 5;
					
					console.log('isWithin5Minutes',isWithin5Minutes)
					if(isWithin5Minutes){
						console.log('有效')
						 await uni.setStorageSync('sessionExpire',dayjs().add(5,'minutes').toDate())
						await resolve(true)
					}else{
						resolve(false)
					}
					}
				}else{
					//检测服务器的
					console.log("session存在-校验合法性");
					await uni.request({
					    // url: 'http://localhost:8080/system/config/configKey/test', //仅为示例，并非真实接口地址。
					    url: `${BASE_URL}/system/config/configKey/tes1t`, //仅为示例，并非真实接口地址。
						method: 'GET',
					    header: {
							 'authorization':`Bearer ${uni.getStorageSync('session')}`,
					    },
						timeout:5000,
					    success:  (res) => {
						 if (res.data.code!=200)
						 {	
						 	resolve(false)
							
						 }else{
						 	resolve(true)
						 }
					    }
					});
				}
		  },
		  fail () {
		   resolve(false)
		  }
		})
	})
}

const loginGetToken =   () =>{ 
	let that = this;
	return  new Promise(resolve=>{
		uni.showLoading({
		  title: '呼叫服务器中！'
		});
				
		 uni.login({
		  provider: 'weixin',
		  success: loginRes => {
		    // that.code = loginRes.code;
		    //  将用户登录code传递到后台置换用户SessionKey、OpenId等信息
			 uni.request({
			    url: `${BASE_URL}/login`, //仅为示例，并非真实接口地址。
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
				   await uni.setStorageSync('sessionExpire',dayjs().add(5,'minutes').toDate())
				   //openid只需要服务通过session请求redis即可
				  await resolve(true)
			    },
				fail:()=>{
					console.log('request Fail')
				}
			});
		  },
		  fail: () => {
		     uni.showToast({ title: '获取 code 失败', icon: 'none' });
			 resolve(false)
		  }
		});
		
	})		
	 
}
 

/**
 * get 方法
 * url: 请求地址
 * params: 请求参数对象
 * header: 请求头对象（可选）
 */
export async function  get(url, data=null, header = {}) {
    console.log('校验-')
    return false
	// let valid = await checkTokenValid()
	// console.log('校验结果-',valid)
	if(!valid){
		await loginGetToken()
	}
	return  await  uni.request({
	  url: `${BASE_URL}${url}`,
	  method: 'GET',
	  data,
	  header: {
	    'content-type': 'application/json', // 默认为 JSON 格式
		  'authorization':`Bearer ${uni.getStorageSync('session')}`,
	    ...header // 合并自定义的请求头
	  }
	}).catch(e=>{
		let errorStr = e.message || e.errorMsg || e||'未知错误'
		uni.showToast({
			title:errorStr,
			icon:'none'
		})
		throw new Error(errorStr)
	});
}
 
/**
 * post 方法
 * url: 请求地址
 * data: 请求参数对象
 * header: 请求头对象（可选）
 */
export async function post(url, data=null, header = {}) {
	let valid = await checkTokenValid()
	if(!valid){
		await loginGetToken()
	}
	return  await  uni.request({
	  url: `${BASE_URL}${url}`,
	  method: 'POST',
	  data,
	  header: {
	    'content-type': 'application/json', // 默认为 JSON 格式
		  'authorization':`Bearer ${uni.getStorageSync('session')}`,
	    ...header // 合并自定义的请求头
	  }
	});
}
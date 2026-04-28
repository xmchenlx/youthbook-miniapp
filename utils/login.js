 
var self=this;
const BASE_URL = 'https://server.forever1303.top'; // 请求的基础 URL
const data={
	username:'program-user',
	password:'123456'
}
const login = () =>{
	return uni.request({
   url: `${BASE_URL}/login`,
   method: 'POST',
   data,
   header: {
     'content-type': 'application/json', // 默认为 JSON 格式
     ...header // 合并自定义的请求头
   },
   success:(res)=>{
	   if(res.code != 200){
	   	throw new Error(res.msg)
	   }
	   self.$store.commit('login',res.token)
	   uni.setStorageSync('auth',res.token)
	   
   }
 });
 
 }
 export default login
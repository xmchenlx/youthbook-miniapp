// 直接使用打包后的 JSON 映射，保证同步可用
import smmsJson from '@/static/smms.json'

const smmsMap = smmsJson || {}

export function getSmmsUrlSync(name){
    if (!name) return ''
    // console.log('getSmmsUrlSync', name, smmsMap[name])
	return smmsMap[name] || ''
}

export async function getSmmsUrl(name){
	// 保持异步接口兼容：直接返回已解析的值
	return Promise.resolve(getSmmsUrlSync(name))
}



export default { getSmmsUrl, getSmmsUrlSync }

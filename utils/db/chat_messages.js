const db = uni.cloud.database()
const collection = 'chat_messages'


async function getChatMessageList(data) {
	    try {
			// 初始化云能力（如已在 App.vue 初始化可省略）
			if (!wx.cloud) {
				console.error('请使用 2.2.3 或以上的基础库以使用云能力')
				return []
			} else {
				wx.cloud.init()
			}

			const res = await wx.cloud.callFunction({
				config: { env: 'cloud1-d4gf3sk06dde373e6' },
				name: 'getChatMessageList', // 云函数名称
				data: {
					query: data // 把外部传入的 data 当作查询对象，云函数通过 event.query 获取
				}
            })
			if (res.result && res.result.code === 0) {
				return res.result.data // 这里拿到的就是完整的200条数据
			}
			return []
		} catch (e) {
			console.error('调用云函数失败', e)
			return []
		}
}


export default {
	getChatMessageList,
}

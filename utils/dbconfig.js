const db = uni.cloud.database()

/**
 * 获取系统配置
 * @param {String} configKey 配置 key（_id）
 */
export async function getConfig(configKey) {
	try {
		const res = await db
			.collection('sys_config')
			.where({ config_key: configKey })
			.get()
		if (res.data && res.data.length > 0) {
			return res.data[0]
		}
		return null
	} catch (e) {
		console.error('读取配置失败:', key, e)
		return null
	}
}

// 优化后的 getClassEvents 方法
export async function getClassEvents(key = '') {
    try {
        // 初始化云能力（如已在 App.vue 初始化可省略）
        if (!wx.cloud) {
            console.error('请使用 2.2.3 或以上的基础库以使用云能力')
            return []
        } else {
            wx.cloud.init()
        }

        const res = await wx.cloud.callFunction({
            config:{env:'cloud1-d4gf3sk06dde373e6'},
            name: 'getClassEvents', // 云函数名称
            // data: {
            //     key: key // 传递搜索关键词
            // }
        })
        console.log('res', res)

        if (res.result && res.result.code === 0) {
            return res.result.data // 这里拿到的就是完整的200条数据
        }
        return []
    } catch (e) {
        console.error('调用云函数失败', e)
        return []
    }
}
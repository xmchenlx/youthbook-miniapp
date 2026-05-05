// static/cloudfunctions/get_class_events/index.js
const cloud = require('wx-server-sdk')
cloud.init({
	env: cloud.DYNAMIC_CURRENT_ENV,
})
const db = cloud.database()

exports.main = async (event, context) => {
	const { query = {} } = event
	const _ = db.command
	const MAX_LIMIT = 100 // 云函数单次上限 100

	try {
		let baseQuery = db.collection('chat_messages')
		// 如果传入了查询对象且非空，则作为 where 条件
		if (query && Object.keys(query).length) {
			baseQuery = baseQuery.where(query)
		}

		// 获取总数
		const countRes = await baseQuery.count()
		const total = countRes.total || 0

		if (total === 0) {
			return {
				code: 0,
				data: [],
			}
		}

		// 分批请求并按 order_num 升序
		const batchTimes = Math.ceil(total / MAX_LIMIT)
		const tasks = []
		for (let i = 0; i < batchTimes; i++) {
			tasks.push(
				baseQuery
					.orderBy('order_num', 'asc')
					.skip(i * MAX_LIMIT)
					.limit(MAX_LIMIT)
					.get(),
			)
		}

		const allRes = await Promise.all(tasks)
		let allData = allRes.reduce((acc, cur) => acc.concat(cur.data), [])

		// 全量合并后按 order_num 做一次全局升序排序，确保跨批次也是有序的
		allData.sort((a, b) => {
			const ai = (a && a.order_num) || 0
			const bi = (b && b.order_num) || 0
			return ai - bi
		})

		return {
			code: 0,
			data: allData,
		}
	} catch (e) {
		return {
			code: -1,
			msg: e.message,
		}
	}
}

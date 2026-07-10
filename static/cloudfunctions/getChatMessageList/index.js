// static/cloudfunctions/get_class_events/index.js
const cloud = require('wx-server-sdk')

cloud.init({
	env: cloud.DYNAMIC_CURRENT_ENV,
})

const db = cloud.database()

exports.main = async (event, context) => {
	const { query = {} } = event
	const MAX_LIMIT = 100

	try {
		let baseQuery = db.collection('chat_messages')

		// 查询条件
		if (query && Object.keys(query).length) {
			baseQuery = baseQuery.where(query)
		}

		// 总数
		const countRes = await baseQuery.count()
		const total = countRes.total || 0

		if (total === 0) {
			return {
				code: 0,
				data: [],
			}
		}

		// 分批读取（不要 orderBy）
		const batchTimes = Math.ceil(total / MAX_LIMIT)
		const tasks = []

		for (let i = 0; i < batchTimes; i++) {
			tasks.push(
				baseQuery
					.skip(i * MAX_LIMIT)
					.limit(MAX_LIMIT)
					.get(),
			)
		}

		const allRes = await Promise.all(tasks)

		let allData = allRes.reduce((acc, cur) => {
			return acc.concat(cur.data)
		}, [])

		// 最终统一按数字排序
		allData.sort((a, b) => {
			const ai = Number(a?.order_num || 0)
			const bi = Number(b?.order_num || 0)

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

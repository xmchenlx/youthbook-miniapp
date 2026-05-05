// static/cloudfunctions/get_class_events/index.js
const cloud = require('wx-server-sdk')
cloud.init({
	env: cloud.DYNAMIC_CURRENT_ENV,
})
const db = cloud.database()

exports.main = async (event, context) => {
	const { key } = event
	const _ = db.command
	const MAX_LIMIT = 100 // 云函数单次上限 100

	try {
		let query = db.collection('class_events')
		// if (key && key.length) {
		// 	const reg = db.RegExp({ regexp: key, options: 'i' })
		// 	query = query.where(
		// 		_.or([{ event_name: reg }, { event_remark: reg }]),
		// 	)
		// }

		// 获取总数
		const countRes = await query.count()
		const total = countRes.total

		// 因为你只有200条左右，分两次取即可
		const batchTimes = Math.ceil(total / MAX_LIMIT)
		const tasks = []
		for (let i = 0; i < batchTimes; i++) {
			tasks.push(
				query
					.skip(i * MAX_LIMIT)
					.limit(MAX_LIMIT)
					.get(),
			)
		}

		const allRes = await Promise.all(tasks)
		let allData = allRes.reduce((acc, cur) => acc.concat(cur.data), [])

        allData = allData.map((item) => {
			// 1. 将 "6/8/2013" 转换为可识别的格式 "2013-06-08"
			if (item.event_date && typeof item.event_date === 'string') {
				const parts = item.event_date.split('/')
				if (parts.length === 3) {
					const day = parts[0].padStart(2, '0')
					const month = parts[1].padStart(2, '0')
					const year = parts[2]
					// 存入一个新字段用于前端展示，或直接覆盖旧字段
					item.event_date_formatted = `${year}-${month}-${day}`
					// 存入一个时间戳用于精准排序
					item._timestamp = new Date(
						`${year}-${month}-${day}`,
					).getTime()
				}
			} else {
				item.event_date_formatted = item.event_date
				item._timestamp = 0
			}
			return item
		})

		// 2. 按日期升序排序 (从小到大)
        allData.sort((a, b) => a._timestamp - b._timestamp)
        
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

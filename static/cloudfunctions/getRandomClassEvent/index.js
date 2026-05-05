// static/cloudfunctions/getRandomClassEvent/index.js
const cloud = require('wx-server-sdk')
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })
const db = cloud.database()

exports.main = async (event, context) => {
  try {
    const collection = db.collection('class_events')
    const countRes = await collection.count()
    const total = (countRes && countRes.total) || 0
    if (total === 0) {
      return { code: 0, data: null }
    }
    // 随机索引
    const rand = Math.floor(Math.random() * total)
    // 小程序云数据库 skip 在某些环境有上限，但在云函数内通常可以使用；如果你的数据非常大，可改用其他策略
    const res = await collection.skip(rand).limit(1).get()
    const item = (res && res.data && res.data[0]) || null
    if (!item) return { code: 0, data: null }

    // 格式化日期
    if (item.event_date && typeof item.event_date === 'string') {
      const parts = item.event_date.split('/')
      if (parts.length === 3) {
        const day = parts[0].padStart(2, '0')
        const month = parts[1].padStart(2, '0')
        const year = parts[2]
        item.event_date_formatted = `${year}-${month}-${day}`
        item._timestamp = new Date(`${year}-${month}-${day}`).getTime()
      }
    } else {
      item.event_date_formatted = item.event_date
      item._timestamp = 0
    }

    return { code: 0, data: item }
  } catch (e) {
    return { code: -1, msg: e.message }
  }
}

const db = uni.cloud.database()
const collection = 'chat_info'

async function getChatInfoList(key = null) {
    try {
        const res = await db
            .collection(collection)
            // .where({ config_key: configKey })
            .get()
        // Normalize to the shape pages expect: { data: { rows: [...] } }
        let rows = Array.isArray(res.data) ? res.data : []
        // 按照chat_time升序
        rows= rows.sort((a, b) => {
            const timeA = a && a.chat_time ? new Date(a.chat_time).getTime() : 0
            const timeB = b && b.chat_time ? new Date(b.chat_time).getTime() : 0
            return timeA - timeB
        })
        return { data: { rows } }
    } catch (e) {
        console.error('读取群聊信息失败:', key, e)
        // Re-throw so callers' .catch can handle the error message
        throw e
    }
}

export default {
    getChatInfoList,
}

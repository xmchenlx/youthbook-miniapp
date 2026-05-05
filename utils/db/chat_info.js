const db = uni.cloud.database()
const collection = 'chat_info'

async function getChatInfoList(key = null) {
    try {
        const res = await db
            .collection(collection)
            // .where({ config_key: configKey })
            .get()
        // Normalize to the shape pages expect: { data: { rows: [...] } }
        return { data: { rows: Array.isArray(res.data) ? res.data : [] } }
    } catch (e) {
        console.error('读取群聊信息失败:', key, e)
        // Re-throw so callers' .catch can handle the error message
        throw e
    }
}

export default {
    getChatInfoList,
}

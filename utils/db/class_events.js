// utils/db/class_events.js
// 提供从 class_events 表随机读取一条记录的工具
const db = uni.cloud.database()

function normalizeEvent(item) {
    if (!item) return null
    return {
        // 兼容不同字段命名
        eventName: item.eventName || item.event_name || item.name || '',
        eventDate: item.eventDate || item.event_date_formatted || item.event_date || item.date || '',
        raw: item,
    }
}

// 直接从数据库随机读取一条记录（count + skip）
/**
 * 获取随机事件，支持本地缓存
 * options: { useCache: true, ttl: 3600 } // ttl 单位秒
 */
export async function getRandomClassEvent(options = {}) {
    const useCache = options.useCache !== false // 默认使用缓存
    const ttl = (options.ttl && Number(options.ttl)) || 3600
    const cacheKey = 'randomClassEventCache_v1'

    if (useCache) {
        try {
            const cached = uni.getStorageSync(cacheKey)
            if (cached && cached.ts && (Date.now() - cached.ts) < ttl * 1000 && cached.data) {
                return cached.data
            }
        } catch (e) {
            // ignore cache read error
        }
    }

    try {
        if (!wx.cloud) {
            console.error('请使用 2.2.3 或以上的基础库以使用云能力')
            return null
        } else {
            wx.cloud.init()
        }

        const res = await wx.cloud.callFunction({
            config: { env: 'cloud1-d4gf3sk06dde373e6' },
            name: 'getRandomClassEvent',
        })

        if (res && res.result && res.result.code === 0) {
            const data = normalizeEvent(res.result.data)
            if (useCache) {
                try {
                    uni.setStorageSync(cacheKey, { ts: Date.now(), data })
                } catch (e) {
                    // ignore cache write error
                }
            }
            return data
        }
        return null
    } catch (e) {
        console.error('getRandomClassEvent 调用失败', e)
        return null
    }
}

export default {
    getRandomClassEvent,
}

const db = uni.cloud.database()
const collection = 'articles'

// helper: snake_case -> camelCase for known fields to keep UI compatibility
function mapArticleFields(row) {
    if (!row) return row
    return {
        // keep id as-is if exists (could be custom id), and also pass _id
        id: row.id || row._id || null,
        _id: row._id || null,
        title: row.title || '',
        content: row.content || '',
        authorId: row.author_id || row.authorId || '',
        createdAt: row.created_at || row.createdAt || '',
        updatedAt: row.updated_at || row.updatedAt || '',
        articleType: row.article_type || row.articleType || '',
        videoId: row.video_id || row.videoId || '',
        clickCount: row.click_count || row.clickCount || 0,
        coverImage: row.cover_image || row.coverImage || '',
        tags: row.tags || '',
        status: row.status || '',
        summary: row.summary || '',
        // include raw row for any other fields
        raw: row,
    }
}

/**
 * 获取文章列表
 * @param {Object} filter 精确匹配过滤条件（字段名使用数据库字段名）
 * @param {Object} options 可选：{ orderBy: { field: 'created_at', dir: 'asc' }, page, pageSize }
 */
async function getArticleList(filter = {}, options = {}) {
	try {
		const _ = db.command

		let query = db.collection(collection)

		// 默认过滤 status != -1
		const finalFilter = {
			status: _.neq('-1'),
			...filter,
		}

		query = query.where(finalFilter)

		// 一级排序字段
		const orderField =
			(options.orderBy && options.orderBy.field) || 'priority'

		// 一级排序方向
		const orderDir = (options.orderBy && options.orderBy.dir) || 'desc'

		// 一级排序：priority desc
		query = query.orderBy(orderField, orderDir)

		// 二级排序：created_at asc
		if (orderField !== 'created_at') {
			query = query.orderBy('created_at', 'asc')
		}

		// 查询
		const res = await query.get()

		const rows = Array.isArray(res.data)
			? res.data.map(mapArticleFields)
			: []

		return {
			data: {
				rows,
			},
		}
	} catch (e) {
		console.error('读取文章列表失败:', filter, e)
		throw e
	}
}
/**
 * 通过 id 获取文章详情。支持传入文档 _id 或自定义字段 id。
 * 返回结构兼容页面：{ data: { data: articleObj } }
 */
async function getArticleDetail(id) {
    try {
        if (!id) return { data: { data: null } }

        // 如果看起来像是云 db 的 _id（24位 hex），优先使用 doc
        const isObjectId = typeof id === 'string' && /^[0-9a-fA-F]{24}$/.test(id)
        let doc = null
        if (isObjectId) {
            try {
                const res = await db.collection(collection).doc(id).get()
                doc = res.data || null
            } catch (e) {
                // ignore and fallback to where
                doc = null
            }
        }

        if (!doc) {
            // fallback: treat id as custom field
            const whereRes = await db.collection(collection).where({ id }).limit(1).get()
            doc = (whereRes && whereRes.data && whereRes.data[0]) || null
        }

        const mapped = doc ? mapArticleFields(doc) : null
        return { data: { data: mapped } }
    } catch (e) {
        console.error('读取文章详情失败:', id, e)
        throw e
    }
}

export default {
    getArticleList,
    getArticleDetail,
    incrementArticleClick,
}

/**
 * 原子增加文章阅读量（click_count +1）。支持传入 _id 或自定义 id 字符串。
 */
async function incrementArticleClick(id) {
    try {
        if (!id) return false
        const _ = db.command
        const isObjectId = typeof id === 'string' && /^[0-9a-fA-F]{24}$/.test(id)
        if (isObjectId) {
            await db.collection(collection).doc(id).update({ data: { click_count: _.inc(1) } })
            return true
        }
        // fallback: find by custom id field and update first match
        const whereRes = await db.collection(collection).where({ id }).limit(1).get()
        const doc = (whereRes && whereRes.data && whereRes.data[0]) || null
        if (doc && doc._id) {
            await db.collection(collection).doc(doc._id).update({ data: { click_count: _.inc(1) } })
            return true
        }
        return false
    } catch (e) {
        console.error('增加文章阅读量失败:', id, e)
        return false
    }
}

// (已在上方默认导出中包含 incrementArticleClick)


import {get } from '../../../utils/request.js'
let mixins = {
		data() {
			return {
				filterQuestions: [],
				allList: [],
				currentIdx: 0,
				rightCountLine:5,
				rightCount: 0,
				
				currentSource: 0, //0-未达 1-错误  2-正确
			}
		},
		computed: {
			currentQuestion() {
				let {
					currentIdx
				} = this
				let question = this.filterQuestions[currentIdx]
				return question
			}
		},
		methods: {
			handleNext() {
				// if(++this.currentIdx >= Math.min(20,this.filterQuestions.length-1)){
				// 	uni.showToast({
				// 		title:'抱歉，题库超阈',
				// 		icon:'none'
				// 	})
				// 	this.status=3
				// 	this.currentSource = 1
				// 	return false
				// }
				// 答题数量超出题库数量-不通过
				let isOverQuestion = ++this.currentIdx > this.filterQuestions.length
				// 剩余答题次数是否无法满足通过
				let isSurplusCanAccess = this.filterQuestions.length-this.currentIdx + this.rightCount < this.rightCountLine
				if(isOverQuestion){
					uni.showToast({
						title:'答题次数已耗尽',icon:'none'
					})
				}
				if(isSurplusCanAccess){
					uni.showToast({
						title:'剩余答题次数已不满足要求',icon:'none'
					})
				}
				if (isOverQuestion ||isSurplusCanAccess) {
					this.status=3
					this.currentSource = 1
				} 
				
				// 答题数量几个-通过
				 if (this.rightCount >= this.rightCountLine) {
					 this.status=3
					this.currentSource = 2
				}
			},
			handleWrite(ans) {
				if(this.filterQuestions[this.currentIdx].isWrite){
					return false
				}
				let chooseAnswer = this.filterQuestions[this.currentIdx].ro.toLowerCase()
				let isRight = false
				if (
					chooseAnswer !==
					ans.toLowerCase()
				) {
					uni.vibrateLong()
				} else {
					isRight = true
					this.rightCount++
					uni.vibrateShort()
					// this.currentSource = 2
				}
				this.filterQuestions[this.currentIdx].isRight = isRight;
				this.filterQuestions[this.currentIdx].ans = ans;
				this.filterQuestions[this.currentIdx].isWrite = true;
			},
			handleStart() {
				this.step++
				// let lipu = this.chooseQuestion('离谱',3)
				// let jichu = this.chooseQuestion('基础',3)

				this.filterQuestions = this.getRndQuestion(20)
				// this.filterQuestions = lipu.concat(jichu)
			},
			getRndQuestion(count = 10) {
				let rndList = []
				let idList = []
				for (let i = 0; i < count;) {
					let size = this.allList.length
					let idx = parseInt(Math.random() * size)
					// console.log(idx,idList,idList.includes(idx))
					if (!idList.includes(idx)) {
						console.log(idx)
						idList.push(idx)
						rndList.push(this.allList[idx])
						i++
					}
				}
				return rndList
			},
			chooseQuestion(type, count) {
				let rndList = []
				let currentTypeList = this.qlist[type]
				for (let i = 0; i < count; i++) {
					let range = currentTypeList.length
					let idx = parseInt(Math.random() * range)
					rndList.push(currentTypeList[idx])
				}
				return rndList
			},
			async loadQuestionData(){
				// let limit = '7,1,1,3' 
				// let limit = '0,0,12,0'
				let limit = await get('/system/config/configKey/question_type_per').then(res=>{
					return res.data.msg
				})
				await get(`/activity/question/rndList/${limit}`).then(res=>{
					this.filterQuestions = res.data.rows.map(q => {
					q.isWrite = false
					q.isRight = false
					q.ans=''
					return q
				})
				}).catch(e=>{
					this.tmp_err+=e.message
					uni.showToast({
						title:e.message,
						icon:'none'
					})
				})
			},
			getTestJson() {
				this.filterQuestions = [{
						"#": "1",
						"type": "基础",
						"useStatus": "1",
						"showAns": "0",
						"question": "高一年夏季运动会的一分钟入场式使用到的集体道具是？",
						"img": "",
						"oa": "喇叭",
						"ob": "面具",
						"oc": "仙女棒",
						"od": "足球",
						"ro": "b",
						"des": "当时全班都戴着面具，由跳舞团队跳《公公偏头痛》哦。"
					},
					{
						"#": "2",
						"type": "基础",
						"useStatus": "1",
						"showAns": "0",
						"question": "每一周的班会课在哪一天",
						"img": "",
						"oa": "周二",
						"ob": "周三",
						"oc": "周四",
						"od": "周五",
						"ro": "b",
						"des": "那当然是每周三呀。"
					},
					{
						"#": "3",
						"type": "基础",
						"useStatus": "1",
						"showAns": "0",
						"question": "第一节英语课老师组织的课堂活动是？",
						"img": "",
						"oa": "英文自我介绍",
						"ob": "直接上课",
						"oc": "讨论周围事物的英文念法",
						"od": "自习",
						"ro": "a",
						"des": "当时英语老师把这个作为期末成绩的一部分哦。"
					},
					{
						"#": "4",
						"type": "基础",
						"useStatus": "1",
						"showAns": "0",
						"question": "截至2016年，学校门口梅阳花园站经停公交线路不包括？",
						"img": "",
						"oa": "134路",
						"ob": "20路",
						"oc": "857路",
						"od": "858路",
						"ro": "c",
						"des": "857路当时属于岛外线路。"
					},
					{
						"#": "5",
						"type": "基础",
						"useStatus": "1",
						"showAns": "0",
						"question": "不同于舞动青春，在江四做的广播体操是第几套？",
						"img": "",
						"oa": "第一套",
						"ob": "第三套",
						"oc": "第八套",
						"od": "第九套",
						"ro": "d",
						"des": "第三套是舞动青春。"
					},
					{
						"#": "2",
						"type": "基础",
						"useStatus": "1",
						"showAns": "0",
						"question": "每一周的班会课在哪一天",
						"img": "",
						"oa": "周二",
						"ob": "周三",
						"oc": "周四",
						"od": "周五",
						"ro": "b",
						"des": "那当然是每周三呀。"
					},
					{
						"#": "3",
						"type": "基础",
						"useStatus": "1",
						"showAns": "0",
						"question": "第一节英语课老师组织的课堂活动是？",
						"img": "",
						"oa": "英文自我介绍",
						"ob": "直接上课",
						"oc": "讨论周围事物的英文念法",
						"od": "自习",
						"ro": "a",
						"des": "当时英语老师把这个作为期末成绩的一部分哦。"
					},
					{
						"#": "4",
						"type": "基础",
						"useStatus": "1",
						"showAns": "0",
						"question": "截至2016年，学校门口梅阳花园站经停公交线路不包括？",
						"img": "",
						"oa": "134路",
						"ob": "20路",
						"oc": "857路",
						"od": "858路",
						"ro": "c",
						"des": "857路当时属于岛外线路。"
					},
					
				].map(q => {
					q.isWrite = false
					q.isRight = false
					q.ans=''
					return q
				})

			}

		}
		}

		export default mixins
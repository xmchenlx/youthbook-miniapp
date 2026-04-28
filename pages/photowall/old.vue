<template>
	<view class="padding-top-lg">
		11
		<view class="waterfalls-flow">
			<view v-for="(item,index) in column" :key="index" class="waterfalls-flow-column"
				:style="{'width':w,'margin-left':index==0?0:m}" :id="`waterfalls_flow_column_${index+1}`">
				<view class="column-value" v-for="(item2,index2) in colData[`column_${index+1}`]" :key="index2">
					<image :src="item2.image" mode="widthFix" @load="imgLoad(item2)" @error="imgError(item2)"
						class="imgsty"></image>
					<text>{{item2.title}}</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	// 获取最小值的对象
	const getMin = (a, s) => {
		let m = a[0][s];
		let mo = a[0];
		for (var i = a.length - 1; i >= 0; i--) {
			if (a[i][s] < m) {
				m = a[i][s];
			}
		}
		mo = a.filter(i => i[s] == m);
		return mo[0];
	}
	export default {
		data() {
			return {
				list: [],
				column: 2,
				columnSpace: 1,
				colData: {},
			}
		},
		computed: {
			w() {
				const column_rate = `${100 / this.column - (+this.columnSpace)}%`;
				return column_rate;
			},
			m() {
				// 计算margin
				const column_margin =
					`${(100-(100 / this.column - (+this.columnSpace)).toFixed(5)*this.column)/(this.column-1)}%`;
				return column_margin;
			}
		},
		mounted() {
			this.setDataList()
			this.initValue(0);
		},
		methods: {
			setDataList() {
				// 每列的数据初始化
				for (let i = 1; i <= this.column; i++) {
					this.colData[`column_${i}`] = [];
				}
				this.list = [{
						image: 'https://via.placeholder.com/200x500.png/ff0000',
						title: '我是标题1',
						desc: '描述描述描述描述描述描述描述描述1'
					},
					{
						image: 'https://via.placeholder.com/200x200.png/2878ff',
						title: '我是标题2',
						desc: '描述描述描述描述描述描述描述描述2'
					},
					{
						image: 'https://via.placeholder.com/200x100.png/FFB6C1',
						title: '我是标题3',
						desc: '描述描述描述描述描述描述描述描述3'
					},
					{
						image: 'https://via.placeholder.com/200x300.png/9400D3',
						title: '我是标题4',
						desc: '描述描述描述描述描述描述描述描述4'
					},
					{
						image: 'https://via.placeholder.com/100x240.png/B0E0E6',
						title: '我是标题5',
						desc: '描述描述描述描述描述描述描述描述5'
					},
					{
						image: 'https://via.placeholder.com/140x280.png/7FFFAA',
						title: '我是标题6',
						desc: '描述描述描述描述描述描述描述描述6'
					},
					{
						image: 'https://via.placeholder.com/40x60.png/EEE8AA',
						title: '我是标题7',
						desc: '描述描述描述描述描述描述描述描述7'
					},
					{
						image: 'https://via.placeholder.com/200x500.png/ff0000',
						title: '我是标题1',
						desc: '描述描述描述描述描述描述描述描述1'
					},
					{
						image: 'https://via.placeholder.com/200x200.png/2878ff',
						title: '我是标题2',
						desc: '描述描述描述描述描述描述描述描述2'
					},
					{
						image: 'https://via.placeholder.com/200x100.png/FFB6C1',
						title: '我是标题3',
						desc: '描述描述描述描述描述描述描述描述3'
					},
					{
						image: 'https://via.placeholder.com/200x300.png/9400D3',
						title: '我是标题4',
						desc: '描述描述描述描述描述描述描述描述4'
					},
					{
						image: 'https://via.placeholder.com/100x240.png/B0E0E6',
						title: '我是标题5',
						desc: '描述描述描述描述描述描述描述描述5'
					},
					{
						image: 'https://via.placeholder.com/140x280.png/7FFFAA',
						title: '我是标题6',
						desc: '描述描述描述描述描述描述描述描述6'
					},
					{
						image: 'https://via.placeholder.com/40x60.png/EEE8AA',
						title: '我是标题7',
						desc: '描述描述描述描述描述描述描述描述7'
					},
				];

			},
			getMinColumnHeight() {
				// 计算每列的高度
				return new Promise(resolve => {
					const heightArr = [];
					for (let i = 1; i <= this.column; i++) {
						const query = uni.createSelectorQuery().in(this);
						query.select(`#waterfalls_flow_column_${i}`).boundingClientRect(data => {
							heightArr.push({
								column: i,
								height: data.height
							});
						}).exec(() => {
							if (this.column <= heightArr.length) {
								resolve(getMin(heightArr, 'height'));
							}
						});
					}
				})
			},
			async initValue(i) {
				if (i >= this.list.length) return false;
				const minHeightRes = await this.getMinColumnHeight();
				this.colData[`column_${minHeightRes.column}`].push({
					...this.list[i],
					index: i
				});
			},
			// 图片加载完成
			imgLoad(item) {
				const i = item.index;
				this.initValue(i + 1);
			},
			// 图片加载失败
			imgError(item) {
				const i = item.index;
				this.initValue(i + 1);
			}
		}
	}
</script>

<style scoped lang="scss">
	.waterfalls-flow {
		padding-top: 50rpx;

		&-column {
			float: left;
			padding: 0 0 200rpx;
		}
	}

	.column-value {
		width: 100%;
	}

	.imgsty {
		width: 100%
	}
</style>
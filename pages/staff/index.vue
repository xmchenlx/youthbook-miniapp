<template>
	<view class="staff-container">
		<view class="header">
			<text class="title-text">光碟/专题·STAFF</text>
		</view>
		<view>
			<view v-for="(item,index) in testJson" :key="index" class="post-item">
				<view class="post-name">{{item.postCN}}</view>
				<van-row v-if="item.namesCn.includes(',')">
					<van-col :span='6' v-for="(person,idx) in item.namesCn.split(',')" :key="idx">{{person}}</van-col>
				</van-row>
				<text v-else class="person-name">{{item.namesCn}}</text>
				<tview class="desc" v-if="item.desc && item.desc.length">{{item.desc}}</tview>
			</view>
		</view>
	</view>
</template>


<script>
	export default{
		data(){
			return{
				testJson:[
   
    {"postCN":"摄像","namesCn":"每个人都是生活中的摄影师"},
    {"postCN":"鸣谢调研",desc:"*感谢参与调研问卷，排名不分先后",namesCn:"许梦婷,诈骗涛,黄佳进,周琪昌,蒲俊林,林金兰,刘伯隆,郑羽晖,李柯,温天文,黄龙威,郭育良,林思涵,沈维杰,练奇光,杨婕,沈恋,杜圆,郭文真,洪冰倩,王利伟,李志,龚小威,张卫东,蔡清棋,周雅倩,卞赵男,安作斌,陈国泰,陈艺新,曾俊,黄强"},
	{"postCN":"小程序站点与后台系统开发","namesCn":"蒲俊林,陈立祥,ChatGPT"},
    {"postCN":"2022照片墙版块标签处理组","namesCn":"蒲俊林,黄佳进,黄强,安作斌,周琪昌,黄伟浩,张卫东"},
    {"postCN":"历史数据整理","namesCn":"chenlx"},
    {"postCN":"历史数据格式处理程序","namesCn":"chatGPT"},
    {"postCN":"历史数据审校","namesCn":"郑羽晖,黄佳进,刘伯隆,陈立祥"},
    {"postCN":"光盘重置版块摘要稿件撰写","namesCn":"陈立祥,黄佳进,郑羽晖,ChatGPT,张卫东"},
    {"postCN":"文案与文案润稿","namesCn":"郑羽晖,林斌,chenlx"},
	{"postCN":"技术协力","namesCn":"李柯,蔡卓涛"},
    {"postCN":"配音","namesCn":"龚小威,娱乐妹（剪映朗读）,阿博,焦迈奇（AI）"},
	{"postCN":"AI声音模型","namesCn":"So-VITS-SVC（4.1-Stable）",desc:'*该程序来自于Github开源项目，本专题所训练模型仅用于专题内容，如有侵权，请联系站长删除'},
	{"postCN":"站点技术栈","namesCn":"React,Vue,SpringBoot,Uni-App,MySQL,腾讯文档,剪映,After Effect,Premiere,vika维格表",desc:''},
	{"postCN":"视频重制","namesCn":"又是我"},
	{"postCN":"吉祥物","namesCn":"吴世贤大人"},
    {"postCN":"延时摄影","namesCn":"校园风景素材来源：数码频道"},
    {"postCN":"班服、班徽统筹","namesCn":"汪伟,陈立祥"},
    {"postCN":"难忘师恩","namesCn":"郑老师,吴老师,李老师,薛老师,唐老师,王老师,陈老师,黄老师,杜老师,汪老师,吴老师...",desc:'*名单排序为随机排序'},
    {"postCN":"班委","namesCn":"陈雅琳,李宇豪,练姝雅,黄强,汪伟,陈伟智,黄龙威,黄佳进,曾俊,黄强,杨亚婷,黄伟浩,张东海,曾全民"},
    {"postCN":"帅帅科代表","namesCn":"帅气的镇滨"},
    {"postCN":"主课科代表","namesCn":"黄龙威,黄佳进,曾俊,许梦婷"},
    {"postCN":"校运动会趣运会历届一分钟表演团队","namesCn":"邓理康,黄佳进,周雅倩,黄强,曾俊,黄龙威,汪伟,李懿,陈伟智"},
    {"postCN":"2015.9 综合部团建团队","namesCn":"周琪昌,黄佳进,安作斌,陈光义,陈纪扬,陈世宏,曾俊,陈灵争,黄伟浩,卢伟,黄龙威,娄夏冰,邓理康,刘将,曾志翔,刘美容,蒲俊林,李懿,李超"},
]
			}
		}
	}
</script>

<style scoped lang="scss">
	@use "sass:math";
	$theme-first:#e2b0ff;
		$theme-second:#9f44d3;
.staff-container{

	.header{
		width: 100%;
		// height:350rpx;
		height: 100vh;
		// background-image:linear-gradient(1deg,$theme-first,$theme-second);
		animation: page-in 1s forwards ease-out;
		animation-delay: .5s;
		animation-iteration-count: 1;
		.title-text{
			font-size: 60rpx;
		    display: grid;
		    color: white;
		    height: 100%;
		    font-weight: bold;
			opacity: 0;
		    font-style: italic;
		    align-content: center;
		    justify-content: space-around;
		    align-items: center;
			animation: fade-move-up 1.5s forwards cubic-bezier(0.075, 0.82, 0.165, 1);
			animation-delay:1s ;
			animation-iteration-count: 1;
		}
	}
	
	@keyframes page-in{
	
		0%{
			height: 100vh;
			// background-image:linear-gradient(1deg,$theme-first,$theme-second);
		}
		100%{
			height:350rpx;
			// background-image:linear-gradient(135deg,$theme-first,$theme-second);
		}
		@for $i from 0 through 50 {
		  #{$i}% {
   background-image: linear-gradient(
         135deg,
         rgba($theme-first, math.div(100 - $i, 100)),  // 透明度调整
         $theme-second
       );
				   height: 100vh;
		  }
		}
		@for $i from 51 through 100 {
		  #{$i}% {
   background-image: linear-gradient(
         135deg,
         rgba($theme-first, math.div(100 - $i, 100) ),  // 透明度调整
         $theme-second
       );
		   height: calc((100vh - 350rpx) / 100  * 100-#{$i});
		  }
		}
	}
	
	@keyframes fade-move-up{
		0%{
			opacity: 0;
			transform: translateY(200rpx);
		}
		100%{
			opacity: 1;
			transform: translateY(0rpx);
		}
	}
	.post-item{
		    margin: 25rpx;
		    background: white;
		    padding: 10rpx;
		    border-radius: 10rpx;
			.desc{
				margin-top: 100rpx;
				margin-bottom: 200rpx;
				font-size: 20rpx;
				color:gray;
			}
		.post-name{
			color:#adadad;
		}
		.person-name{
			color:#363636;
		}
	}
}
</style>
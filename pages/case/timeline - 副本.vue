<template>
  <view class="custom-class van-steps" :class="['van-steps--' + direction]">
    <view class="van-step__wrapper">
      <view
        v-for="(item, index) in steps"
        :key="index"
        @click="onClick(item,index)"
        :class="['van-step', 'van-step--' + direction, 'van-hairline', statusClass(index)]"
        :style="statusStyle(index)"
      >
        <view class="van-step__title" :style="index === active ? 'color: ' + activeColor : ''">
          <view>
            <view style="font-weight:bold;color:#0f0f0f">
              <text class="">{{index}}</text>
			  {{ item.text }}
              <view v-if="item.desc && item.desc.length" class="story-icon">
                👂有故事
              </view>
            </view>
          </view>
          <view style="color:#b0b0b0;font-size:0.8rem" class="date-class">
            {{ item.date }}
            <text style="padding-left:4px">{{ weekDay(item.date) }}</text>
			<text v-if="item?.wea">, 
            <text style="padding-left:4px">{{ item.wea?.wea }}, </text>
            <text style="padding-left:4px">{{ item?.wea.min}}~{{item?.wea.max }} °</text>
			</text>
          </view>
        </view>
        
		<view class="van-step__circle-container">
		<!-- 激活状态显示笑脸emoji -->
		<view v-if="index === active" class="van-step__emoji">
		😊
		</view>
		<!-- 已完成状态显示蓝色圆点 -->
		<view v-else-if="index < active" class="van-step__circle active-circle">
			<view class="index-tag">{{index}}</view>
		</view>
		<!-- 未完成状态显示灰色圆点 -->
		<view v-else class="van-step__circle inactive-circle">
		</view>
		</view>
 
        <view
          v-if="index !== steps.length - 1"
          class="van-step__line"
          :style="'background-color: ' + (index < active ? activeColor : inactiveColor)"
        />
      </view>
    </view>
  </view>
</template>

<script>
import { weekDay } from '@/utils/index.js'
export default {
  props: {
    steps: {
      type: Array,
      default: () => []
    },
    active: {
      type: Number,
      default: 0
    },
    direction: {
      type: String,
      default: 'vertical' // 或 'horizontal'
    },
    activeColor: {
      type: String,
      default: '#1ea1ff'
    },
    inactiveColor: {
      type: String,
      default: '#1ea1ff'
    },
    activeIcon: {
      type: String,
      default: 'checked'
    },
    inactiveIcon: {
      type: String,
      default: ''
    }
  },
  methods: {
    onClick(item,index) {
		if(this.steps[index].desc && this.steps[index].desc.length){
			this.$emit('click-step', item,index);
		}
    },
    statusClass(index) {
      if (index < this.active) {
        return 'van-step--finish';
      } else if (index === this.active) {
        return 'van-step--process';
      }
      return ''; 
    },
    statusStyle(index) {
      if (this.statusClass(index) === 'inactive') {
        return 'color: ' + this.inactiveColor;
      }
      return '';
    },
    statusColor(index) {
      return this.statusClass(index) === 'inactive' ? this.inactiveColor : this.activeColor;
    },
	weekDay,
  }
};
</script>

<style>
/* 引入公共样式 */

.van-steps {
  background-color: var(--steps-background-color, #fff);
  overflow: hidden;
}

.van-steps--horizontal {
  padding: 10px;
}

.van-steps--horizontal .van-step__wrapper {
  display: flex;
  overflow: hidden;
  position: relative;
}

.van-steps--vertical {
  padding-left: 10px;
}

.van-steps--vertical .van-step__wrapper {
  padding: 0 0 0 20px;
}

.van-step {
  color: var(--step-text-color, #969799);
  flex: 1;
  font-size: var(--step-font-size, 14px);
  position: relative;
}

.van-step--finish {
  color: var(--step-finish-text-color, #323233);
}

.van-step__circle {
  background-color: var(--step-circle-color, #969799);
  border-radius: 50%;
  height: var(--step-circle-size, 5px);
  width: var(--step-circle-size, 5px);
}

.van-step--horizontal {
  padding-bottom: 14px;
}

.van-step--horizontal:first-child .van-step__title {
  transform: none;
}

.van-step--horizontal:first-child .van-step__circle-container {
  padding: 0 8px 0 0;
  transform: translate3d(0, 50%, 0);
}

.van-step--horizontal:last-child {
  position: absolute;
  right: 0;
  width: auto;
}

.van-step--horizontal:last-child .van-step__title {
  text-align: right;
  transform: none;
}

.van-step--horizontal:last-child .van-step__circle-container {
  padding: 0 0 0 8px;
  right: 0;
  transform: translate3d(0, 50%, 0);
}

.van-step--horizontal .van-step__circle-container {
  background-color: #fff;
  bottom: 6px;
  padding: 0 var(--padding-xs, 8px);
  position: absolute;
  transform: translate3d(-50%, 50%, 0);
  /* z-index: 1; */
}

.van-step--horizontal .van-step__title {
  display: inline-block;
  font-size: var(--step-horizontal-title-font-size, 12px);
  transform: translate3d(-50%, 0, 0);
}

.van-step--horizontal .van-step__line {
  background-color: var(--step-line-color, #ebedf0);
  bottom: 6px;
  height: 1px;
  left: 0;
  position: absolute;
  right: 0;
  transform: translate3d(0, 50%, 0);
}

.van-step--horizontal.van-step--process {
  color: var(--step-process-text-color, #323233);
}

.van-step--horizontal.van-step--process .van-step__icon {
  display: block;
  font-size: var(--step-icon-size, 12px);
  line-height: 1;
}

.van-step--vertical {
  line-height: 18px;
  padding: 10px 10px 10px 0;
}

.van-step--vertical:after {
  border-bottom-width: 1px;
}

.van-step--vertical:last-child:after {
  border-bottom-width: none;
}

.van-step--vertical:first-child:before {
  background-color: #fff;
  content: "";
  height: 20px;
  left: -15px;
  position: absolute;
  top: 0;
  width: 1px;
  /* z-index: 1; */
}

.van-step--vertical .van-step__circle,
.van-step--vertical .van-step__icon,
.van-step--vertical .van-step__line {
  left: -14px;
  position: absolute;
  top: 19px;
  transform: translate3d(-50%, -50%, 0);
  /* z-index: 2; */
}

.van-step--vertical .van-step__icon {
  background-color: var(--steps-background-color, #fff);
  font-size: var(--step-icon-size, 12px);
  line-height: 1;
}

.van-step--vertical .van-step__line {
  background-color: var(--step-line-color, #ebedf0);
  height: 100%;
  transform: translate3d(-50%, 0, 0);
  width: 1px;
  /* z-index: 1; */
}

.story-icon {
  display: inline-block;
  background-color: antiquewhite;
  border-radius: 12rpx;
  padding: 3rpx 12rpx;
  font-weight: normal;
}

.van-step--vertical .van-step__emoji
 {
  left: -14px;
  position: absolute;
  top: 19px;
  transform: translate3d(-50%, -50%, 0);
  /*  z-index : 2; */
}


.inactive-circle,.active-circle {
  background-color: #1ea1ff; /* 灰色圆点 */
}

.index-tag{
	position: absolute;
	    left: -8px;
	    top: 0;
	    background: #1ea1ff;
	    color: white;
	    border-radius: 50%;
	    width: 16rpx;
	    font-size: 23rpx;
	    text-align: center;
	    padding: 6rpx 12rpx;
	    z-index: 9999;
}
</style>
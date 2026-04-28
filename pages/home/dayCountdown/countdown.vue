<template>
    <div class="timer">
        <div ref="startTimer">
            <span class="number-text" id="year" v-show="diffTime.year!==0">{{diffTime.year}}</span>             <span v-show="diffTime.year!==0">年</span>
            <span class="number-text" id="month" v-show="diffTime.month!==0">{{diffTime.month}}</span> <span v-show="diffTime.month!==0">月</span>
            <span class="number-text" id="day" v-show="diffTime.day!==0">{{diffTime.day}}</span> <span v-show="diffTime.day!==0">天</span>
            <span class="number-text" id="hour" v-show="diffTime.hour!==0">{{diffTime.hour}}</span> <span v-show="diffTime.hour!==0">时</span>
            <span class="number-text" id="minute" v-show="diffTime.minute!==0">{{diffTime.minute}}</span><span v-show="diffTime.minute!==0">分</span>
            <span class="number-text" id="second">{{diffTime.second}}</span>    <span>秒</span>
        </div>
    </div>
</template>

<script>
    import dayjs from 'dayjs'
    import duration from 'dayjs/plugin/duration'
    import relativeTime from 'dayjs/plugin/relativeTime'
    
    // Extend dayjs with required plugins
    dayjs.extend(duration)
    dayjs.extend(relativeTime)

export default {
    name:'Timer',
    props:{
      datetime:{
        type:[String]
      }
    },
    data() {
        return {
            timer: "",
            diffTime:{
                year:0,
                month:0,
                day:0,
                hour: 0,
                minute: 0,
                second: 0,
            },
            cr: '',
        }
    },
    mounted() {
        this.timer = setInterval(this.startTimer, 1000);
    },
    methods: {
        startTimer() {
            let now = dayjs();
            let point = dayjs(this.datetime);
            let duration = dayjs.duration(now.diff(point));
            
            this.diffTime = {
                year: duration.years(),
                month: duration.months(),
                day: duration.days(),
                hour: duration.hours(),
                minute: duration.minutes(),
                second: duration.seconds(),
            };
        },
        stop () {
            clearInterval(this.timer)
        },
        start () {
            this.timer = setInterval(this.startTimer, 1000)
        }
    }
}
</script>
<style scoped>
    .number-text{
        display: inline-block;
        background-color: black;
        border:1px solid white;
        text-align: center;
        color:white;
        margin:0 2px;
        padding: 15rpx 0;
        border-radius: 4px;
        width: 50rpx;
        line-height: 30rpx;
        height: 30rpx;
    }
</style>
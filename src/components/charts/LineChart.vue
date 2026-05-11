<template>
  <ChartBase :option="option" />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import ChartBase from './base/ChartBase.vue'
import * as echarts from 'echarts'

const props = defineProps<{
  title: string 
  months: string[]
  payments: number[]
}>()

const option = computed(() => ({
  title: {
    text: props.title,
    left: 'left',
    textStyle: {
        fontSize: 24,
        color: '#333'
    }
  },
  tooltip: {
    trigger: 'axis',
    axisPointer: {
        type: 'none'
    }
  },
  xAxis: {
    type: 'category',
    data: props.months,
    boundaryGap: false
  },
  yAxis: {
    type: 'value',
    splitLine: {
        show: false
    },
    axisLabel: {
       formatter: '{value} %'
    }
  },
    series: [
    {
        name: 'Оплаты',
        type: 'line',
        data: props.payments,
        smooth: false,
        areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(0, 123, 255, 0.4)' },
            { offset: 1, color: 'rgba(0, 123, 255, 0)' }
        ])
        }
    }
    ]
}))
</script>
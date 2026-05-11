<template>
  <ChartBase :option="option" />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import ChartBase from './base/ChartBase.vue'

const props = defineProps<{
  title: string
  months: string[]
  bar1: number[]
  bar2: number[]
  line: number[]
}>()

const option = computed(() => ({
  title: {
    text: props.title
  },

  tooltip: {
    trigger: 'axis'
  },

  xAxis: {
    type: 'category',
    data: props.months
  },

  yAxis: [
    {
      type: 'value',
      name: 'Значения'
    },
    {
      type: 'value',
      name: '%',
      position: 'right'
    }
  ],

  series: [
    {
      name: 'Серия 1',
      type: 'bar',
      data: props.bar1,
      itemStyle: {
        color: '#3b6fd8'
      }
    },
    {
      name: 'Серия 2',
      type: 'bar',
      data: props.bar2,
  itemStyle: {
    color: '#7aa6ff'
  }
    },
    {
      name: 'Динамика',
      type: 'line',
      yAxisIndex: 1,
      data: props.line,
      smooth: false,
      // линия
      lineStyle: {
          color: 'red',
          width: 2
      },

      // точки
      itemStyle: {
          color: 'red' // заливка точки
      },

      symbol: 'circle',      // форма точки
      symbolSize: 8          // размер точки
    }
  ]
}))
</script>
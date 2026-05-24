<template>
  <div class="block">
    <BarLineChart
      :title="'Месячная динамика'"
      :months="months"
      :bar1="monthly.bar1"
      :bar2="monthly.bar2"
      :line="monthly.line"
      class="chart"
    />

    <BarLineChart
      :title="'Годовая динамика'"
      :months="months"
      :bar1="yearly.bar1"
      :bar2="yearly.bar2"
      :line="yearly.line"
      class="chart"
    />
  </div>
</template>

<script setup lang="ts">
import BarLineChart from '../charts/BarLineChart.vue'

const props = defineProps<{
  months: string[]

  monthly: {
    bar1: number[]
    bar2: number[]
    line: number[]
  }

  yearly: {
    bar1: number[]
    bar2: number[]
    line: number[]
  }
}>()
</script>

<style>
@import '@/styles/MonthlyAnalyticsBlock.css';
</style>
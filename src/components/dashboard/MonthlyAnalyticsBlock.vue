<template>
  <div class="block">
    <!-- Первый график -->
    <BarLineChart
      :title="'Месячная динамика'"
      :months="months"
      :bar1="monthly.bar1"
      :bar2="monthly.bar2"
      :line="monthly.line"
      class="chart"
    />

    <!-- Второй график -->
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

<style scoped>
.block {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.title {
  font-size: 20px;
  font-weight: 600;
  margin: 0;
}

.chart {
  height: 300px;
}
</style>
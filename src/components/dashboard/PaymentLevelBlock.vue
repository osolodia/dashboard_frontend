<template>
  <h1>Уровень оплаты</h1>
  <div class="grid">
    <LineChart
      v-for="(item, index) in charts"
      :key="item.name"
      :title="item.name"
      :months="months"
      :payments="item.values"
      class="chart"
      :class="{ full: index === 0 }"
    />
  </div>
</template>

<script setup lang="ts">
import LineChart from '../charts/LineChart.vue'

const months = ['Янв', 'Фев', 'Мар', 'Апр']

const charts = [
  { name: 'Всего', values: [120, 140, 130, 150] },
  { name: 'Промышленность', values: [60, 70, 65, 80] },
  { name: 'С/Х', values: [20, 25, 22, 30] },
  { name: 'ЖКХ', values: [10, 15, 12, 18] },
  { name: 'Бюджет', values: [30, 35, 33, 40] },
  { name: 'Население', values: [50, 55, 60, 65] },
  { name: 'Прочие', values: [5, 8, 6, 10] }
]
</script>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.chart {
  height: 200px;
}

/* первый элемент занимает всю строку */
.full {
  grid-column: span 2;
}
</style>
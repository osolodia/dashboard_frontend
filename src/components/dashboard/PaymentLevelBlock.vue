<template>
  <div class="payment-level-block">
    <h2>Уровень оплаты</h2>
    <PaymentLevelFilters @filter-change="onFilterChange" />
    <div v-if="loading" class="loading">Загрузка...</div>
    <div v-else-if="error" class="error">{{ error }}</div>
    <div v-else class="charts-grid">
      <LineChart
        v-for="cat in categories"
        :key="cat"
        :title="categoryTitle(cat)"
        :months="months"
        :payments="getCategoryValues(cat)"
        class="chart"
        :class="{ full: cat === 'total' }"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { getPaymentLevel, type MonthlyCategoryData } from '@/api/payments';
import LineChart from '../charts/LineChart.vue';
import PaymentLevelFilters from './PaymentLevelFilters.vue';

const loading = ref(false);
const error = ref('');
const chartData = ref<MonthlyCategoryData[]>([]);

const categories = ['total', 'industry', 'agriculture', 'housing', 'budget', 'population', 'other'];

const categoryTitleMap: Record<string, string> = {
  total: 'Всего',
  industry: 'Промышленность',
  agriculture: 'С/Х',
  housing: 'ЖКХ всего',
  budget: 'Бюджет всего',
  population: 'Население',
  other: 'Прочее',
};

const categoryTitle = (cat: string) => categoryTitleMap[cat] || cat;

const months = computed(() => chartData.value.map(d => d.month.slice(5)));
const getCategoryValues = (cat: string) => chartData.value.map(d => d[cat as keyof MonthlyCategoryData] as number);

async function onFilterChange(filters: any) {
  loading.value = true;
  error.value = '';
  try {
    const data = await getPaymentLevel({
      start_date: filters.startDate,
      end_date: filters.endDate,
      division_kodp: filters.divisionKodp,
      sub_division_kodp: filters.subDivisionKodp,
    });
    chartData.value = data;
  } catch (e: any) {
    error.value = e.message || 'Ошибка загрузки данных';
  } finally {
    loading.value = false;
  }
}
</script>

<style>
@import '@/styles/PaymentLevelBlock.css';
</style>
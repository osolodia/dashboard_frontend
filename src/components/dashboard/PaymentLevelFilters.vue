<!-- src/components/dashboard/PaymentLevelFilters.vue -->
<template>
  <div class="filters">
    <div class="filter-group">
      <label>Период</label>
      <select v-model="period">
        <option value="last2">Последние 2 месяца</option>
        <option value="last3">Последние 3 месяца</option>
        <option value="last4">4 месяца</option>
        <option value="last5">5 месяцев</option>
        <option value="last6">6 месяцев</option>
        <option value="last7">7 месяцев</option>
        <option value="last8">8 месяцев</option>
        <option value="last9">9 месяцев</option>
        <option value="last10">10 месяцев</option>
        <option value="last11">11 месяцев</option>
        <option value="last12">12 месяцев</option>
        <option value="currentYear">2026 (помесячно)</option>
        <option value="2025">2025 год</option>
        <option value="2024">2024 год</option>
        <option value="2023">2023 год</option>
        <option value="2022">2022 год</option>
        <option value="2021">2021 год</option>
      </select>
    </div>
    <div class="filter-group">
      <label>Отделение</label>
      <select v-model="selectedDivisionKodp" @change="onDivisionChange">
        <option :value="null">Все отделения</option>
        <option v-for="div in divisions" :key="div.kodp" :value="div.kodp">
          {{ div.sname || div.name }}
        </option>
      </select>
    </div>
    <div class="filter-group">
      <label>Участок</label>
      <select v-model="selectedSubDivisionKodp" :disabled="!selectedDivisionKodp">
        <option :value="null">Все участки</option>
        <option v-for="sub in subDivisions" :key="sub.kodp" :value="sub.kodp">
          {{ sub.sname || sub.name }}
        </option>
      </select>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import { fetchDivisions, fetchSubDivisions } from '@/api/organizations';
import { useUser } from '@/composables/useHeaderUser';

const { user } = useUser();

const period = ref('last6');
const selectedDivisionKodp = ref<number | null>(null);
const selectedSubDivisionKodp = ref<number | null>(null);
const divisions = ref<any[]>([]);
const subDivisions = ref<any[]>([]);

const emit = defineEmits<{
  (e: 'filter-change', filters: { startDate: string; endDate: string; divisionKodp: number | null; subDivisionKodp: number | null }): void;
}>();

async function loadDivisions() {
  if (!user.value?.login_ad) return;
  try {
    divisions.value = await fetchDivisions(user.value.login_ad);
  } catch (err) {
    console.error('Ошибка загрузки отделений:', err);
  }
}

async function onDivisionChange() {
  selectedSubDivisionKodp.value = null;
  subDivisions.value = [];
  if (selectedDivisionKodp.value && user.value?.login_ad) {
    try {
      subDivisions.value = await fetchSubDivisions(selectedDivisionKodp.value, user.value.login_ad);
    } catch (err) {
      console.error('Ошибка загрузки участков:', err);
    }
  }
  applyFilters();
}

function computeDateRange(periodKey: string): { start: string; end: string } {
  const now = new Date();
  let start = new Date();
  let end = new Date();
  if (periodKey === 'currentYear') {
    start = new Date(now.getFullYear(), 0, 1);
    end = now;
  } else if (periodKey.startsWith('last')) {
    const months = parseInt(periodKey.replace('last', ''));
    start.setMonth(now.getMonth() - months);
    end = now;
  } else if (/^\d{4}$/.test(periodKey)) {
    const year = parseInt(periodKey);
    start = new Date(year, 0, 1);
    end = new Date(year, 11, 31);
  }
  return {
    start: start.toISOString().slice(0,10),
    end: end.toISOString().slice(0,10),
  };
}

function applyFilters() {
  const { start, end } = computeDateRange(period.value);
  emit('filter-change', {
    startDate: start,
    endDate: end,
    divisionKodp: selectedDivisionKodp.value,
    subDivisionKodp: selectedSubDivisionKodp.value,
  });
}

watch(period, () => applyFilters());
watch([selectedDivisionKodp, selectedSubDivisionKodp], () => applyFilters());

onMounted(() => {
  loadDivisions();
  applyFilters();
});
</script>
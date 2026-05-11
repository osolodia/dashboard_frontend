<script setup lang="ts">
import { ref, computed, watch } from "vue";
import Header from "../components/layout/Header.vue";
import Payments from "../components/dashboard/Payments.vue";
import PaymentLevelBlock from "../components/dashboard/PaymentLevelBlock.vue";
import MonthlyAnalyticsBlock from "../components/dashboard/MonthlyAnalyticsBlock.vue";
import { useUser } from "../composables/useHeaderUser";
import { getPayment } from "../api/payments";
import { getUserBlocks } from "../api/dashboard";
import type { DashboardBlock } from "@/types/DashboardBlock";
import type { Payment } from "@/types/Payment";

const title = "Главная";
const { user } = useUser();

const allowedBlocks = ref<DashboardBlock[]>([]);
const paymentData = ref<Payment[]>([]);
const loadingBlocks = ref(true);
const blocksError = ref<string | null>(null);

const isAdmin = computed(() => {
  return user.value?.role?.name?.toLowerCase() === "admin";
});

// Маппинг code -> компонент
const componentMap: Record<string, any> = {
  payments: Payments,
  payment_level: PaymentLevelBlock,
  monthly_analytics: MonthlyAnalyticsBlock,
};

// Функция возвращает пропсы для конкретного блока
function getBlockProps(block: DashboardBlock) {
  switch (block.code) {
    case "payments":
      return { payments: paymentData.value };
    case "payment_level":
      // если у PaymentLevelBlock есть пропсы, добавьте сюда
      return {};
    case "monthly_analytics":
      return {
        months: ["Янв", "Фев", "Мар", "Апр"],
        monthly: {
          bar1: [120, 140, 130, 150],
          bar2: [100, 130, 120, 140],
          line: [20, 52, 88, 45],
        },
        yearly: {
          bar1: [500, 600, 700, 800],
          bar2: [450, 550, 650, 750],
          line: [45, 20, 93, 16],
        },
      };
    default:
      return {};
  }
}

// Загрузка платежей только если есть блок "payments"
async function loadPaymentsIfNeeded() {
  const hasPaymentsBlock = allowedBlocks.value.some((block) => block.code === "payments");
  if (hasPaymentsBlock && user.value?.login_ad) {
    try {
      paymentData.value = await getPayment(user.value.login_ad);
    } catch (e) {
      console.error("Ошибка загрузки платежей", e);
    }
  }
}

// Загрузка блоков пользователя
async function loadBlocks(login: string) {
  if (!login) return;
  loadingBlocks.value = true;
  blocksError.value = null;
  try {
    const blocks = await getUserBlocks(login);
    allowedBlocks.value = blocks;
    await loadPaymentsIfNeeded();
  } catch (err: any) {
    blocksError.value = err.message;
    console.error(err);
  } finally {
    loadingBlocks.value = false;
  }
}

// Следим за появлением пользователя
watch(
  user,
  (newUser) => {
    if (newUser?.login_ad) {
      loadBlocks(newUser.login_ad);
    }
  },
  { immediate: true }
);
</script>

<template>
  <Header :title="title" :fullName="user?.fio_1c" />

  <router-link v-if="isAdmin" class="settings-link" to="/admin">админка</router-link>

  <div v-if="loadingBlocks">Загрузка виджетов...</div>
  <div v-else-if="blocksError">Ошибка: {{ blocksError }}</div>
  <div v-else>
    <template v-for="block in allowedBlocks" :key="block.id">
      <component
        :is="componentMap[block.code]"
        v-if="componentMap[block.code]"
        v-bind="getBlockProps(block)"
      />
    </template>
  </div>
</template>

<style scoped></style>
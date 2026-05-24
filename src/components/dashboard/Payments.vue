<script setup lang="ts">
import type { Payment } from "../../types/Payment"
defineProps<{ payments?: Payment[] }>()

const formatPrice = (price: number) => {
  return price.toLocaleString('ru-RU')
}
</script>

<template>
  <div class="dashboard-payment">
    <div
      v-for="(item, index) in payments"
      :key="index"
      class="payment-card"
    >
      <div class="payment-name">{{ item.src }}</div>

      <div class="payment-procent-wrapper">
        <div class="payment-procent">{{ item.percent }}%</div>
        <div class="payment-bar">
          <div
            class="payment-bar-fill"
            :style="{ width: item.percent + '%' }"
          ></div>
        </div>
      </div>

      <div class="payment-price">{{ formatPrice(item.total_sum) }} ₽</div>
    </div>
  </div>
</template>

<style>
@import '@/styles/Payments.css';
</style>
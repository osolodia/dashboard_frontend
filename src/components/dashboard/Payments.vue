<script setup lang="ts">
interface Payment {
  name: string
  procent: number
  price: number
}

defineProps<{ payments: Payment[] }>()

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
      <div class="payment-name">{{ item.name }}</div>

      <div class="payment-procent-wrapper">
        <div class="payment-procent">{{ item.procent }}%</div>
        <div class="payment-bar">
          <div
            class="payment-bar-fill"
            :style="{ width: item.procent + '%' }"
          ></div>
        </div>
      </div>

      <div class="payment-price">{{ formatPrice(item.price) }} ₽</div>
    </div>
  </div>
</template>

<style scoped>
.dashboard-payment {
  display: flex;
  gap: 24px;
  flex-wrap: wrap;
  justify-content: space-between;
  padding: 16px;
}

/* Карточки */
.payment-card {
  flex: 1 1 220px;
  max-width: 300px;
  background-color: #ffffff;
  border-radius: 16px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  cursor: pointer;
}

.payment-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
}

/* Название */
.payment-name {
  font-size: 18px;
  font-weight: 600;
  color: #024d4d;
}

/* Процент и прогрессбар */
.payment-procent-wrapper {
  width: 100%;
}

.payment-procent {
  font-weight: 700;
  font-size: 16px;
  color: #f27b19;
  margin-bottom: 6px;
}

.payment-bar {
  width: 100%;
  height: 6px;
  background-color: #e0e0e0;
  border-radius: 3px;
  overflow: hidden;
}

.payment-bar-fill {
  height: 100%;
  background: linear-gradient(90deg, #f27b19, #f2a54a);
  border-radius: 3px 0 0 3px;
  transition: width 0.5s ease;
}

/* Цена */
.payment-price {
  font-weight: 500;
  font-size: 16px;
  color: #024d4d;
}

/* Адаптивность */
@media (max-width: 768px) {
  .dashboard-payment {
    justify-content: center;
    gap: 16px;
  }

  .payment-card {
    flex: 1 1 45%;
    max-width: none;
  }
}

@media (max-width: 480px) {
  .payment-card {
    flex: 1 1 100%;
  }
}
</style>
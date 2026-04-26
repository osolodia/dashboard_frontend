<script setup lang="ts">
  import type {Payment} from "../types/Payment.ts"
  import Header from "../components/layout/Header.vue"
  import Payments from "../components/dashboard/Payments.vue"
  import { useUser } from "../composables/useHeaderUser"

  import { getPayment } from "../api/payments"

  import { ref, onMounted, computed } from "vue";
  
  const title = "Главная"
  const { user } = useUser();

  const paymentData = ref<Payment[]>([]);
    // Флаг, который говорит, является ли пользователь админом
  const isAdmin = computed(() => {
    return user.value?.role?.name?.toLowerCase() === "admin";
  });
  onMounted(async () => {
  try {
    paymentData.value = await getPayment();
  } catch (e) {
    console.error(e);
  }
});
</script>

<template>
  <Header :title="title" :fullName="user.fio_1c"/>
  <Payments :payments="paymentData" />
  
          <router-link v-if="isAdmin"
          class="settings-link"
          to="/admin"
        >
          админка
        </router-link>
</template>

<style scoped></style>
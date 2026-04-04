<script setup lang="ts">
  import Header from "../components/layout/Header.vue"
  import Payments from "../components/dashboard/Payments.vue"
  import { useUser } from "../composables/useHeaderUser";

  import { computed } from "vue";
  
  const title = "Главная"
  const { user } = useUser();

  const paymentData = [
    {
      name: "Оплата на сайте телефоном",
      procent: 15,
      price: 12000
    },
    {
      name: "Оплата на сайте с компьютера",
      procent: 39,
      price: 74100
    },
    {
      name: "Оплата через приложение",
      procent: 48,
      price: 55600
    },
    {
      name: "Оплата через банкомат",
      procent: 8,
      price: 15000
    },
    {
      name: "Оплата наличными в офисе",
      procent: 5,
      price: 8000
    }
  ]
    // Флаг, который говорит, является ли пользователь админом
  const isAdmin = computed(() => {
    return user.value?.role?.name?.toLowerCase() === "admin";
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
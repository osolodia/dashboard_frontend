<script setup lang="ts">
  import { computed } from "vue";

  import Header from "../components/layout/Header.vue"
  import Error from "../components/layout/Error.vue"

  import { useUser } from "../composables/useHeaderUser";

  const title = "Админка"
  const { user } = useUser();

  
  // Флаг, который говорит, является ли пользователь админом
  const isAdmin = computed(() => {
    return user.value?.role?.name?.toLowerCase() === "admin";
  });

</script>

<template>
  <Header :title="title" :fullName="user.fio_1c"/>
      <router-link 
    class="settings-link"
    to="/admin"
  >
    Назад
  </router-link>
  <div v-if="isAdmin">
    бля бля бля
  </div>
  <div v-else>
    <Error />
  </div>
</template>


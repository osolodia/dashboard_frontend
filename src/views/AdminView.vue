<script setup lang="ts">
  import { computed } from "vue";

  import Header from "../components/layout/Header.vue"
  import PanelSettings from "../components/admin/PanelSettings.vue"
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
  <div v-if="isAdmin">
    <PanelSettings />
  </div>
  <div v-else>
    <Error />
  </div>
</template>

<style scoped></style>
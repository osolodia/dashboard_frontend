<script setup lang="ts">
import { onMounted } from "vue";
import { useUser, loadUser } from "@/composables/useHeaderUser";

const { user, loading, error } = useUser();

onMounted(async () => {
  // Передаём логин текущего пользователя (можно получить из localStorage или заголовка)
  await loadUser("ivanov");
});
</script>

<template>
  <router-view />
</template>
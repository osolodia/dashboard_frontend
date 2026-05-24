<script setup lang="ts">
import { onMounted } from "vue";
import { useUser, loadUser } from "@/composables/useHeaderUser";
import './styles/global.css'
const { user, loading, error } = useUser();

onMounted(async () => {
  // Передаём логин текущего пользователя (можно получить из localStorage или заголовка)
  await loadUser("admin");
});
</script>

<template>
  <router-view />
</template>
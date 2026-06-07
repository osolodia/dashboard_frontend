<script setup lang="ts">
import { computed, watch } from "vue";
import Header from "../components/layout/Header.vue";
import Error from "../components/layout/Error.vue";
import WidgetsSettings from "@/components/admin/WidgetsSettings.vue";
import { useUser } from "../composables/useHeaderUser";
import { useWidgetsSettings } from "../composables/useWidgetsSettings";

const title = "Панель администратора";
const { user } = useUser();
const { users, blocks, loading, error, loadData, saveUserBlocks } = useWidgetsSettings();

const isAdmin = computed(() => {
  return user.value?.role?.name?.toLowerCase() === "admin";
});

watch(
  user,
  (newUser) => {
    if (newUser?.login_ad && isAdmin.value) {
      loadData(newUser.login_ad);
    }
  },
  { immediate: true }
);

async function persistSettings(payload: { userId: number; blockIds: number[] }) {
  if (!user.value?.login_ad) return;
  await saveUserBlocks(user.value.login_ad, payload.userId, payload.blockIds);
}
</script>

<template>
  <div class="widgets-view">
    <div v-if="user">
      <Header :title="title" :fullName="user.fio_1c" />
      <router-link class="settings-link" to="/admin">Назад</router-link>

      <div v-if="isAdmin">
        <div v-if="loading" class="loading">Загрузка...</div>
        <div v-else-if="error" class="error">Ошибка: {{ error }}</div>
        <WidgetsSettings
          v-else
          :users="users"
          :blocks="blocks"
          :persist="persistSettings"
        />
      </div>
      <div v-else><Error /></div>
    </div>
    <div v-else>Загрузка...</div>
  </div>
</template>

<style>
@import '@/styles/WidgetsView.css';
</style>
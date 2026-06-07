<script setup lang="ts">
import { ref, computed, watch } from "vue";

import Header from "../components/layout/Header.vue"
import Error from "../components/layout/Error.vue"
import RolesSettings from "../components/admin/RolesSettings.vue"

import { useUser } from "../composables/useHeaderUser";

const title = "Панель администратора"
const { user } = useUser();

import { useUsers } from "../composables/useRolesSettings";

const { users, loadUsers, loadingUsers, errorUsers } = useUsers();

watch(user, (newUser) => {
  if (newUser?.login_ad) {
    loadUsers(newUser.login_ad);
  }
}, { immediate: true });

const isAdmin = computed(() => {
  return user.value?.role?.name?.toLowerCase() === "admin";
});
</script>

<template>
  <div class="role-view">
    <div v-if="user">
      <Header :title="title" :fullName="user.fio_1c"/>

      <router-link class="settings-link" to="/admin">
        Назад
      </router-link>

      <div v-if="isAdmin">
        <RolesSettings 
          :users="users" 
          :reloadUsers="loadUsers"
          :currentUserLogin="user?.login_ad"
        />
      </div>
      <div v-else>
        <Error />
      </div>
    </div>

    <div v-else>
      Загрузка...
    </div>
  </div>
</template>

<style>
@import '@/styles/RoleView.css';
</style>
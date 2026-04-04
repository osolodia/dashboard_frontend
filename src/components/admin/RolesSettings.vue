<script setup lang="ts">
import { ref, onMounted,  watch } from "vue";
import type { User } from '../../types/User'
import { updateUsersRoles } from '@/api/rolesSettings'

const props = defineProps<{
  users: User[],
  reloadUsers: (login: string) => Promise<void>,
  currentUserLogin: string
}>();

const selectedUsers = ref<string[]>([]);

onMounted(() => {
  selectedUsers.value = props.users
    .filter(user => user.role.name === "admin")
    .map(user => user.login_ad);
});

// обработчик кнопки
const saveRoles = async () => {
  const usersToUpdate = props.users.map(user => ({
    login_ad: user.login_ad,
    role: selectedUsers.value.includes(user.login_ad) ? "admin" : "user"
  }));
  
  console.log("Отправляем:", usersToUpdate);

  try {
    const result = await updateUsersRoles(usersToUpdate);
    console.log("Ответ сервера:", result);
    await props.reloadUsers(props.currentUserLogin);
    alert("Роли успешно обновлены");
  } catch (error) {
    console.error("Ошибка при обновлении ролей:", error);
    alert("Ошибка при сохранении ролей");
  }
  window.location.reload();

};

watch(
  () => props.users,
  (newUsers) => {
    if (!newUsers?.length) return;

    selectedUsers.value = newUsers
      .filter(user => user.role.name === "admin")
      .map(user => user.login_ad);
  },
  { immediate: true }
);
</script>

<template>
  <div class="user-checkbox-list">
    <div v-for="user in users" :key="user.login_ad" class="user-item">
      <label>
        <input
          type="checkbox"
          :value="user.login_ad"
          v-model="selectedUsers"
        />
        {{ user.fio_1c }} ({{ user.login_ad }}) - {{ user.role.name }}
      </label>
    </div>

    <!-- кнопка -->
    <button @click="saveRoles">
      Сохранить
    </button>
  </div>
</template>
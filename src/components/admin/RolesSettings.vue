<script setup lang="ts">

import { ref,  watch } from "vue";
import type { User } from '../../types/User'
import { updateUsersRoles } from "../../api/rolesSettings";

const props = defineProps<{
  users: User[],
  reloadUsers: (login: string) => Promise<void>,
  currentUserLogin: string
}>();

const selectedUsers = ref<string[]>([]);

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
  // window.location.reload();
};

// функция переключения роли при клике на чекбокс
const toggleRole = (user: User) => {
  if (user.role.name === "admin") {
    user.role.name = "user";
    selectedUsers.value = selectedUsers.value.filter(l => l !== user.login_ad);
  } else {
    user.role.name = "admin";
    if (!selectedUsers.value.includes(user.login_ad)) {
      selectedUsers.value.push(user.login_ad);
    }
  }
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
          @change="toggleRole(user)"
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
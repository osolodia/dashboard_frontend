import { ref } from "vue";
import { getAllUsers } from "../api/rolesSettings"; // импортируем новую функцию для всех пользователей

const users = ref<any[]>([]);
const loadingUsers = ref(false);
const errorUsers = ref<string | null>(null);

// Один раз загружаем всех пользователей
export async function loadUsers(xUserLogin: string) {
  if (users.value.length || loadingUsers.value) return; // если уже загружены или идёт загрузка, не делаем повторно

  loadingUsers.value = true;
  errorUsers.value = null;

  try {
    const data = await getAllUsers(xUserLogin);
    users.value = data;
  } catch (err: any) {
    errorUsers.value = err.message;
  } finally {
    loadingUsers.value = false;
  }
}

// Функция для использования в компонентах
export function useUsers() {
  return { users, loadingUsers, errorUsers, loadUsers };
}
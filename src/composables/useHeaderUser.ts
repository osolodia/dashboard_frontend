import { ref } from "vue";
import { getUser } from "../api/headerUser";

const user = ref<any>(null);
const loading = ref(false);
const error = ref<string | null>(null);

// Один раз загружаем пользователя
export async function loadUser(xUserLogin: string) {
  if (user.value || loading.value) return; // если уже загружен или идёт загрузка, не делаем повторно

  loading.value = true;
  error.value = null;

  try {
    const data = await getUser(xUserLogin);
    user.value = data;
  } catch (err: any) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
}

// Функция для использования в компонентах
export function useUser() {
  return { user, loading, error, loadUser };
}
import { ref } from "vue";
import { getAdminUsers, getBlocks, updateUserBlocks } from "@/api/widgetsSettings";
import type { User } from "@/types/User";
import type { DashboardBlock } from "@/types/DashboardBlock";

export function useWidgetsSettings() {
  const users = ref<User[]>([]);
  const blocks = ref<DashboardBlock[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  async function loadData(xUserLogin: string) {
    if (!xUserLogin) return;
    loading.value = true;
    error.value = null;
    try {
      const [usersData, blocksData] = await Promise.all([
        getAdminUsers(xUserLogin),
        getBlocks(xUserLogin),
      ]);
      users.value = usersData;
      blocks.value = blocksData;
    } catch (err: any) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  }

  async function saveUserBlocks(
    xUserLogin: string,
    userId: number,
    blockIds: number[]
  ) {
    if (!xUserLogin) return;
    await updateUserBlocks(xUserLogin, userId, blockIds);
    // После сохранения обновляем данные
    await loadData(xUserLogin);
  }

  return {
    users,
    blocks,
    loading,
    error,
    loadData,
    saveUserBlocks,
  };
}
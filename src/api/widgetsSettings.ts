import { url } from "./config";
import type { User } from "@/types/User";
import type { DashboardBlock } from "@/types/DashboardBlock";

export async function getAdminUsers(xUserLogin: string): Promise<User[]> {
  const res = await fetch(`${url}/admin/users`, {
    headers: {
      "x-user-login": xUserLogin,
      "Content-Type": "application/json",
    },
  });
  if (!res.ok) throw new Error("Ошибка загрузки пользователей");
  return res.json();
}

export async function getBlocks(xUserLogin: string): Promise<DashboardBlock[]> {
  const res = await fetch(`${url}/admin/blocks`, {
    headers: {
      "x-user-login": xUserLogin,
      "Content-Type": "application/json",
    },
  });
  if (!res.ok) throw new Error("Ошибка загрузки блоков");
  return res.json();
}

export async function updateUserBlocks(
  xUserLogin: string,
  userId: number,
  blockIds: number[]
): Promise<void> {
  const res = await fetch(`${url}/admin/users/${userId}/blocks`, {
    method: "PUT",
    headers: {
      "x-user-login": xUserLogin,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(blockIds),
  });
  if (!res.ok) throw new Error("Ошибка сохранения виджетов");
}
import { url } from "./config";
import type { DashboardBlock } from "@/types/DashboardBlock";

export async function getUserBlocks(xUserLogin: string): Promise<DashboardBlock[]> {
  const response = await fetch(`${url}/dashboard/blocks`, {
    headers: {
      "x-user-login": xUserLogin,
      "Content-Type": "application/json",
    },
  });
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.detail || "Ошибка загрузки блоков");
  }
  return response.json();
}
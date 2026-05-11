import {url} from "./config.ts"

export async function getAllUsers(xUserLogin: string) {
  try {
    const response = await fetch(`${url}/users`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "x-user-login": xUserLogin, // передаем логин текущего пользователя
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || "Ошибка при получении списка пользователей");
    }

    const usersData = await response.json();
    return usersData; // массив пользователей
  } catch (err) {
    console.error("Ошибка API:", err);
    throw err;
  }
}

import type { UserRoleUpdate } from "../types/User";

export const updateUsersRoles = async (data: UserRoleUpdate[]) => {
  try {
    const response = await fetch(`${url}/users_change_roles`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`Ошибка HTTP: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Ошибка при обновлении ролей:", error);
    throw error;
  }
};

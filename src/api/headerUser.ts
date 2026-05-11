import {url} from "./config.ts"

export async function getUser(xUserLogin: string) {
  try {
    const response = await fetch(`${url}/user`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "x-user-login": xUserLogin, 
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || "Ошибка при получении пользователя");
    }

    const userData = await response.json();
    return userData;
  } catch (err) {
    console.error("Ошибка API:", err);
    throw err;
  }
}
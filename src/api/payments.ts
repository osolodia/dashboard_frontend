import type {Payment} from "../types/Payment.ts";
import {url} from "./config.ts"

export async function getPayment(xUserLogin: string): Promise<Payment[]> {
  try {
    const response = await fetch(`${url}/payments/fast-report`, {
      method: "GET",
      headers: {
        "x-user-login": xUserLogin,   // ← добавляем
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || "Ошибка при получении оплаты");
    }

    const userData = await response.json();
    return userData;
  } catch (err) {
    console.error("Ошибка API:", err);
    throw err;
  }
}
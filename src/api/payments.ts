import type {Payment} from "../types/Payment.ts";
export async function getPayment(xUserLogin: string): Promise<Payment[]>  {
  try {
    const response = await fetch("http://localhost:8000/payments/fast-report", {
      method: "GET",});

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
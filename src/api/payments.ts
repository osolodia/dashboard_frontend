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

export interface PaymentLevelParams {
  start_date: string;
  end_date: string;
  division_kodp?: number | null;
  sub_division_kodp?: number | null;
}

export interface MonthlyCategoryData {
  month: string;
  total: number;
  industry: number;
  agriculture: number;
  housing: number;
  budget: number;
  population: number;
  other: number;
}

export async function getPaymentLevel(params: PaymentLevelParams): Promise<MonthlyCategoryData[]> {
  const query = new URLSearchParams();
  query.append('start_date', params.start_date);
  query.append('end_date', params.end_date);
  if (params.division_kodp) query.append('division_kodp', String(params.division_kodp));
  if (params.sub_division_kodp) query.append('sub_division_kodp', String(params.sub_division_kodp));

  const response = await fetch(`${url}/payments/payment-level?${query.toString()}`, {
    headers: { 'x-user-login': 'admin' }, // или подставляйте текущего пользователя
  });
  if (!response.ok) throw new Error('Failed to fetch payment level');
  const json = await response.json();
  return json.data;
}
// src/api/organizations.ts
import { url } from './config';
import type { KrOrg } from '@/types/Organization';

/**
 * Получить список всех корневых отделений (parent_kodp = null)
 * @param xUserLogin - логин текущего пользователя (для админ-доступа)
 */
export async function fetchDivisions(xUserLogin: string): Promise<KrOrg[]> {
  const response = await fetch(`${url}/admin/divisions`, {
    headers: {
      'x-user-login': xUserLogin,
    },
  });
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Ошибка загрузки отделений: ${response.status} ${errorText}`);
  }
  return response.json();
}

/**
 * Получить список участков (дочерних подразделений) для указанного отделения
 * @param parentKodp - kodp родительского отделения
 * @param xUserLogin - логин текущего пользователя
 */
export async function fetchSubDivisions(parentKodp: number, xUserLogin: string): Promise<KrOrg[]> {
  const response = await fetch(`${url}/admin/divisions/${parentKodp}/children`, {
    headers: {
      'x-user-login': xUserLogin,
    },
  });
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Ошибка загрузки участков: ${response.status} ${errorText}`);
  }
  return response.json();
}
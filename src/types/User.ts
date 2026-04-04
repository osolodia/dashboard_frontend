import type { DashboardBlock } from '@/types/DashboardBlock'

export interface User {
  id: number
  login_ad: string
  fio_1c: string
  role:
    {
        id: number
        name: string
      }
  /** Порядок элементов задаёт порядок виджетов; допускаются id, объекты блоков или строки name/code. */
  blocks?: Array<DashboardBlock | string | number>
}

export interface UserRoleUpdate {
  login_ad: string;
  role: string;
}

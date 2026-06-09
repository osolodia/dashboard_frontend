# Dashboard Frontend

Клиентское приложение административной панели и дашборда: отображение аналитики по оплатам, настройка виджетов дашборда для пользователей и управление ролями. SPA на **Vue 3** (**Composition API**) с **Vue Router**, сборка — **Vite**, стилизация через отдельные CSS-файлы в `src/styles/` и частично через **SCSS** в `src/assets/`. Графики строятся библиотекой **ECharts** (обёртки в `src/components/charts/`).

Backend ожидается по HTTP. Базовый URL задаётся в `src/api/config.ts` (по умолчанию `http://localhost:8000`). В `env.d.ts` объявлена переменная `VITE_API_BASE_URL` для будущей настройки через `.env` — пока все запросы используют константу `url` из `config.ts`.

---

## Требования

- **Node.js** `^20.19.0` или `>=22.12.0` (см. `package.json` → `engines`)

## Установка и запуск

```sh
npm install
npm run dev
```

Сборка с проверкой типов:

```sh
npm run build
```

Просмотр production-сборки:

```sh
npm run preview
```

Перед запуском убедитесь, что backend доступен по адресу из `config.ts` (или измените URL в этом файле).

---

## Структура проекта

| Путь | Назначение |
|------|------------|
| `src/main.ts` | Точка входа, подключение Vue Router |
| `src/App.vue` | Корневой layout, загрузка текущего пользователя при монтировании, глобальные стили |
| `src/router/index.ts` | Маршруты приложения |
| `src/types/` | TypeScript-модели (интерфейсы доменных сущностей) |
| `src/api/` | Функции обращения к REST API backend |
| `src/composables/` | Переиспользуемая логика (пользователь, роли, виджеты) |
| `src/views/` | Страницы (маршруты) |
| `src/components/layout/` | Шапка (`Header`), экран ошибки доступа (`Error`) |
| `src/components/admin/` | Админские формы: меню (`PanelSettings`), роли, настройка виджетов |
| `src/components/dashboard/` | Виджеты дашборда и фильтры (`Payments`, `PaymentLevelBlock`, `PaymentLevelFilters`, `MonthlyAnalyticsBlock`) |
| `src/components/charts/` | Обёртки ECharts: `ChartBase`, `LineChart`, `BarLineChart` |
| `src/styles/` | CSS-стили страниц и компонентов (подключаются через `@import` в `<style>`) |
| `src/assets/` | Статические ресурсы и SCSS (например, `styles/Header.scss`) |

Алиас `@` указывает на каталог `src` (настроено в `vite.config.ts`). В dev-режиме подключён `vite-plugin-vue-devtools`.

---

## Маршруты

| Путь | Компонент | Описание |
|------|-----------|----------|
| `/` | `HomeView` | Главная: шапка, динамический набор виджетов по настройкам пользователя; ссылка в админку для роли `admin` |
| `/admin` | `AdminView` | Панель администратора: список разделов настроек (доступ только `admin`) |
| `/widgets` | `WidgetsView` | Настройка набора и порядка виджетов дашборда по пользователям |
| `/roles` | `RoleView` | Массовое назначение ролей пользователям |

---

## Динамический дашборд (главная страница)

На `HomeView` набор и порядок виджетов определяются backend, а не захардкожены в шаблоне:

1. После загрузки текущего пользователя вызывается `GET /dashboard/blocks` с заголовком `x-user-login`.
2. Каждый элемент ответа (`DashboardBlock`) сопоставляется компоненту по полю **`code`**.
3. Данные для виджетов подгружаются по необходимости (например, оплаты — только если среди блоков есть `payments`).

| `code` | Компонент | Источник данных |
|--------|-----------|-----------------|
| `payments` | `Payments` | `GET /payments/fast-report` |
| `payment_level` | `PaymentLevelBlock` | `GET /payments/payment-level` (с фильтрами из `PaymentLevelFilters`) |
| `monthly_analytics` | `MonthlyAnalyticsBlock` | Пока демо-данные, передаются из `HomeView` в `getBlockProps` |

Чтобы добавить новый виджет: зарегистрируйте блок в backend, создайте компонент в `src/components/dashboard/`, добавьте запись в `componentMap` и при необходимости — логику в `getBlockProps` / отдельный API-метод в `HomeView`.

### Виджет «Уровень оплаты» (`PaymentLevelBlock`)

Состоит из двух частей:

- **`PaymentLevelFilters`** — фильтры периода, отделения и участка. При изменении фильтров эмитит событие `filter-change` с полями `startDate`, `endDate`, `divisionKodp`, `subDivisionKodp`.
- **`PaymentLevelBlock`** — по событию фильтра вызывает `getPaymentLevel` и отображает сетку линейных графиков (`LineChart`) по категориям: всего, промышленность, с/х, ЖКХ, бюджет, население, прочее.

Справочник отделений и участков загружается через `fetchDivisions` / `fetchSubDivisions` (`organizations.ts`).

---

## Модели (TypeScript)

Модели описаны интерфейсами в `src/types/`.

### `DashboardBlock` (`DashboardBlock.ts`)

Блок виджета дашборда, доступный для привязки к пользователю.

| Поле | Тип | Описание |
|------|-----|----------|
| `id` | `number` | Уникальный идентификатор блока |
| `name` | `string` | Отображаемое имя |
| `code` | `string` | Внутренний код блока (ключ для `componentMap` на главной) |

### `User` (`User.ts`)

Пользователь системы и его привязка к роли и блокам дашборда.

| Поле | Тип | Описание |
|------|-----|----------|
| `id` | `number` | Идентификатор пользователя |
| `login_ad` | `string` | Логин (например, из Active Directory) |
| `fio_1c` | `string` | ФИО (как приходит из интеграции с 1С и т.п.) |
| `role` | `{ id: number; name: string }` | Текущая роль пользователя |
| `blocks` | опционально, массив | Порядок и набор виджетов. Элементами могут быть `DashboardBlock`, либо `string`/`number` (идентификатор или имя/`code`), что позволяет гибко десериализовать ответ API |

Дополнительно экспортируется **`UserRoleUpdate`**: объект для пакетного обновления ролей — поля `login_ad` и `role` (`string`, в UI используются значения `"admin"` / `"user"`).

### `Payment` (`Payment.ts`)

Элемент быстрого отчёта по оплатам для дашборда.

| Поле | Тип | Описание |
|------|-----|----------|
| `src` | `string` | Источник / категория (строковый идентификатор или подпись) |
| `percent` | `number` | Доля в процентах |
| `total_sum` | `number` | Сумма |

### `KrOrg` (`Organization.ts`)

Организационная единица (отделение или участок) для фильтров виджета уровня оплаты.

| Поле | Тип | Описание |
|------|-----|----------|
| `kodp` | `number` | Код подразделения |
| `sname` | `string` | Краткое наименование |
| `name` | `string` | Полное наименование |
| `parent_kodp` | `number \| null` | Код родительского подразделения (`null` — корневое отделение) |
| `type` | `number \| null` | Тип подразделения |

### Типы в `payments.ts`

| Интерфейс | Описание |
|-----------|----------|
| `PaymentLevelParams` | Параметры запроса уровня оплаты: `start_date`, `end_date`, опционально `division_kodp`, `sub_division_kodp` |
| `MonthlyCategoryData` | Помесячные значения по категориям: `month`, `total`, `industry`, `agriculture`, `housing`, `budget`, `population`, `other` |

---

## Методы API (`src/api/`)

Базовый URL — константа **`url`** в `config.ts`. Для идентификации пользователя в большинстве запросов передаётся заголовок **`x-user-login`**.

### Общие

| Модуль | Функция | HTTP | Описание |
|--------|---------|------|----------|
| `headerUser.ts` | `getUser(xUserLogin)` | `GET /user` | Профиль текущего пользователя (роль, ФИО) |
| `payments.ts` | `getPayment(xUserLogin)` | `GET /payments/fast-report` | Быстрый отчёт по оплатам → `Payment[]` |
| `payments.ts` | `getPaymentLevel(params)` | `GET /payments/payment-level` | Уровень оплаты по категориям → `MonthlyCategoryData[]` (query: `start_date`, `end_date`, `division_kodp`, `sub_division_kodp`) |
| `dashboard.ts` | `getUserBlocks(xUserLogin)` | `GET /dashboard/blocks` | Список виджетов дашборда для пользователя → `DashboardBlock[]` |
| `rolesSettings.ts` | `getAllUsers(xUserLogin)` | `GET /users` | Все пользователи (экран ролей) |
| `rolesSettings.ts` | `updateUsersRoles(data)` | `POST /users_change_roles` | Тело: `UserRoleUpdate[]`; заголовок `x-user-login` не передаётся |

### Организации (`organizations.ts`)

| Функция | HTTP | Описание |
|---------|------|----------|
| `fetchDivisions(xUserLogin)` | `GET /admin/divisions` | Корневые отделения (`parent_kodp = null`) → `KrOrg[]` |
| `fetchSubDivisions(parentKodp, xUserLogin)` | `GET /admin/divisions/{parentKodp}/children` | Участки выбранного отделения → `KrOrg[]` |

### Админка: виджеты (`widgetsSettings.ts`)

| Функция | HTTP | Описание |
|---------|------|----------|
| `getAdminUsers(xUserLogin)` | `GET /admin/users` | Пользователи с полем `blocks` |
| `getBlocks(xUserLogin)` | `GET /admin/blocks` | Справочник всех блоков |
| `updateUserBlocks(xUserLogin, userId, blockIds)` | `PUT /admin/users/{userId}/blocks` | Тело: JSON-массив id блоков в нужном порядке |

При ошибках функции API пробрасывают исключения с текстом из `detail` ответа backend (где применимо).

---

## Composables

### `useHeaderUser.ts`

| Экспорт | Описание |
|---------|----------|
| `user`, `loading`, `error` | Реактивное состояние текущего пользователя |
| `loadUser(xUserLogin)` | Однократная загрузка через `getUser` (без повторного запроса, если уже загружен или идёт загрузка) |
| `useUser()` | Возвращает `{ user, loading, error, loadUser }` |

В **`App.vue`** при старте вызывается `loadUser("admin")` — **заглушка для разработки**; в продукте логин нужно подставлять из SSO, cookie, `localStorage` и т.д.

### `useRolesSettings.ts`

| Экспорт | Описание |
|---------|----------|
| `users`, `loadingUsers`, `errorUsers` | Список пользователей для страницы ролей |
| `loadUsers(xUserLogin)` | Загрузка через `getAllUsers` |
| `useUsers()` | Возвращает перечисленное выше |

На **`RoleView`** при появлении `user.login_ad` вызывается `loadUsers` (через `watch`).

### `useWidgetsSettings.ts`

| Экспорт | Описание |
|---------|----------|
| `users`, `blocks`, `loading`, `error` | Пользователи, справочник блоков и состояние загрузки |
| `loadData(xUserLogin)` | Параллельно `getAdminUsers` + `getBlocks` |
| `saveUserBlocks(xUserLogin, userId, blockIds)` | `updateUserBlocks` и повторная загрузка данных |

Используется на **`WidgetsView`**: компонент **`WidgetsSettings`** получает `persist` и сохраняет порядок и набор блоков для выбранного пользователя.

---

## Компоненты графиков

| Компонент | Назначение |
|-----------|------------|
| `charts/base/ChartBase.vue` | Инициализация ECharts, `ResizeObserver`, реакция на смену `option` |
| `charts/LineChart.vue` | Линейный график (используется в `PaymentLevelBlock`) |
| `charts/BarLineChart.vue` | Столбцы + линия (используется в `MonthlyAnalyticsBlock`) |

---

## Стилизация

- Глобальные стили подключаются в `App.vue` из `src/styles/global.css`.
- Стили страниц и компонентов вынесены в отдельные CSS-файлы в `src/styles/` и импортируются в секции `<style>` соответствующих `.vue`-файлов.
- Шапка (`Header`) использует SCSS из `src/assets/styles/Header.scss`.

---

## Роли и доступ

- Проверка администратора: `user.role.name.toLowerCase() === "admin"`.
- Не-администратору на `/admin`, `/widgets`, `/roles` показывается компонент **`Error`**.
- Компонент **`RolesSettings`** при сохранении формирует для каждого пользователя роль `"admin"` или `"user"` и вызывает `updateUsersRoles`.

---

## Скрипты npm

| Скрипт | Действие |
|--------|----------|
| `npm run dev` | Dev-сервер Vite |
| `npm run build` | Параллельно: проверка типов (`vue-tsc`) и production-сборка |
| `npm run build-only` | Только сборка без отдельного шага type-check |
| `npm run type-check` | `vue-tsc --build` |
| `npm run preview` | Локальный просмотр собранного приложения |

---

## Зависимости (основные)

| Пакет | Версия (ориентир) | Назначение |
|-------|-------------------|------------|
| `vue` | ^3.5 | UI-фреймворк |
| `vue-router` | ^5.0 | Маршрутизация |
| `echarts` | ^6.0 | Графики |
| `sass` | ^1.98 | SCSS в компонентах |
| `vite` | ^7.3 | Сборка и dev-сервер |

---

## Связанные технологии

- [Vue 3](https://vuejs.org/)
- [Vue Router](https://router.vuejs.org/)
- [Vite](https://vite.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [ECharts](https://echarts.apache.org/)

Для корректной работы приложения REST API backend должен соответствовать описанным путям и форматам JSON. При смене хоста или префикса API измените `src/api/config.ts` (или подключите `import.meta.env.VITE_API_BASE_URL` в `config.ts` и задайте переменную в `.env`).

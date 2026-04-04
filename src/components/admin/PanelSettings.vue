<template>
  <div class="admin-home">
    <h2 class="section-title">Список настроек</h2>

    <ul class="settings-list">
      <li class="settings-item">
        <router-link 
          class="settings-link"
          to="/widgets"
        >
          Настройка дашборда пользователя
        </router-link>
      </li>
            <li class="settings-item">
        <router-link 
          class="settings-link"
          to="/roles"
        >
          Управление ролями
        </router-link>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.admin-home {
  padding: 32px 40px;
  max-width: 900px;
}

/* Заголовок */
.section-title {
  margin: 0 0 24px 0;
  font-size: 20px;
  font-weight: 500;
  color: #111827;
}

/* Список */
.settings-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

/* Элемент списка */
.settings-item {
  margin-bottom: 12px;
}

/* Ссылка как карточка */
.settings-link {
  display: block;
  padding: 16px 20px;

  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;

  text-decoration: none;
  color: #1f2937;
  font-size: 15px;
  font-weight: 500;

  transition: all 0.2s ease;
}

/* Hover */
.settings-link:hover {
  background: #f9fafb;
  border-color: #d1d5db;
}

/* Active route */
.router-link-active.settings-link {
  background: #f3f4f6;
  border-color: #cbd5e1;
}
</style>
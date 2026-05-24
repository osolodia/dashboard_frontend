<template>
  <div class="admin-home">
    <h2 class="section-title">Список настроек</h2>

    <ul class="settings-list">
      <li class="settings-item">
        <router-link class="settings-link" to="/widgets">
          Настройка дашборда пользователя
        </router-link>
      </li>
      <li class="settings-item">
        <router-link class="settings-link" to="/roles">
          Управление ролями
        </router-link>
      </li>
    </ul>
  </div>
</template>

<style>
@import '@/styles/PanelSettings.css';
</style>
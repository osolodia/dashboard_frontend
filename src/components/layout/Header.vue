<script setup lang="ts">
import '@/assets/styles/Header.scss'
interface Props {
    title: string
    fullName: string
}

defineProps<Props>()
</script>

<template>
  <div class="page-header">
    <div class="left">
              <router-link 
          class="settings-link"
          to="/"
        >
      <img src="@/assets/logo.png" alt="logo" class="logo" />
        </router-link>
    </div>

    <h1 class="title">{{ title }}</h1>

    <div class="right">
      <span class="user-name">{{ fullName }}</span>
    </div>
  </div>
</template>
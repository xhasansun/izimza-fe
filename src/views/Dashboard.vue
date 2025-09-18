<template>
  <div class="dashboard">
    <h1>Dashboard</h1>
    <p>Hoş geldiniz, {{ authStore.user?.name }}!</p>
    <Button @click="authStore.logout" label="Çıkış Yap" />
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '@/stores/auth'
import Button from 'primevue/button'

const authStore = useAuthStore()
</script>

<style scoped>
.dashboard {
  padding: 2rem;
}
</style>

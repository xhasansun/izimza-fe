<script setup lang="ts">
import { onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()

onMounted(() => {
  authStore.checkAuth()
})
</script>

<template>
  <div id="app">
    <router-view />
    <Toast />
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  /* Prevent horizontal scroll */
  overflow-x: hidden;
  /* Scrollbar layout shift fix */
  overflow-y: scroll;
}

#app {
  min-height: 100vh;
  overflow-x: hidden; /* Prevent horizontal scroll */
}

/* PrimeVue Custom Styles */
.p-button {
  transition: all 0.3s ease;
}

.p-inputtext {
  transition: all 0.3s ease;
}

.p-password {
  width: 100%;
}

.p-password .p-inputtext {
  width: 100%;
}

/* Toast Notifications Styling */
.p-toast {
  z-index: 9999;
}

.p-toast .p-toast-message {
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1), 0 4px 10px rgba(0, 0, 0, 0.05);
  border: none;
  margin: 0 0 1rem 0;
}

.p-toast .p-toast-message.p-toast-message-info {
  background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
  color: white !important;
}

.p-toast .p-toast-message.p-toast-message-info * {
  color: white !important;
}

.p-toast .p-toast-message.p-toast-message-success {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: white !important;
}

.p-toast .p-toast-message.p-toast-message-success * {
  color: white !important;
}

.p-toast .p-toast-message.p-toast-message-warn {
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
  color: white !important;
}

.p-toast .p-toast-message.p-toast-message-warn * {
  color: white !important;
}

.p-toast .p-toast-message.p-toast-message-error {
  background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
  color: white !important;
}

.p-toast .p-toast-message.p-toast-message-error * {
  color: white !important;
}

.p-toast .p-toast-message .p-toast-message-content {
  padding: 1rem 1.25rem;
}

.p-toast .p-toast-message .p-toast-summary {
  font-weight: 600;
  font-size: 0.875rem;
  margin-bottom: 0.25rem;
  color: white !important;
}

.p-toast .p-toast-message .p-toast-detail {
  font-size: 0.875rem;
  line-height: 1.4;
  opacity: 0.95;
  color: white !important;
}

.p-toast .p-toast-message .p-toast-icon-close {
  color: white;
  opacity: 0.8;
  transition: opacity 0.2s ease;
}

.p-toast .p-toast-message .p-toast-icon-close:hover {
  opacity: 1;
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
}

::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}
</style>

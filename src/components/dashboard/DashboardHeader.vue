<template>
  <header class="dashboard-header" :class="{ 'sidebar-collapsed': sidebarCollapsed }">
    <div class="header-content">
      <!-- Mobile Menu Toggle - Sadece mobilde görünür -->
      <Button 
        icon="pi pi-bars" 
        class="mobile-menu-btn"
        text
        @click="$emit('toggle-sidebar')"
      />
      
      <!-- Empty space for better layout -->
      <div class="page-spacer"></div>

      <!-- Header Actions -->
      <div class="header-actions">
        <!-- Notifications -->
        <Button 
          icon="pi pi-bell" 
          class="action-btn"
          text
          severity="secondary"
          @click="showNotifications = !showNotifications"
        />

        <!-- Language Switcher -->
        <div class="language-switcher">
          <Button 
            :label="currentLanguage === 'tr' ? '🇹🇷 TR' : '🇬🇧 EN'"
            class="action-btn language-btn"
            text
            severity="secondary"
            @click="toggleLanguage"
          />
        </div>
        
        <!-- User Profile Dropdown -->
        <div class="user-profile" @click="showUserMenu = !showUserMenu">
          <Avatar 
            :image="authStore.user?.avatar" 
            class="user-avatar"
            shape="circle"
            size="normal"
          />
          <div class="user-info">
            <span class="user-name">{{ authStore.user?.name }}</span>
            <span class="user-role">{{ getUserRole() }}</span>
          </div>
          <i class="pi pi-chevron-down dropdown-icon"></i>
        </div>

        <!-- User Menu Dropdown -->
        <div v-if="showUserMenu" class="user-menu-dropdown">
          <div class="menu-item" @click="goToProfile">
            <i class="pi pi-user"></i>
            <span>{{ $t('header.profile') }}</span>
          </div>
          <div class="menu-divider"></div>
          <div class="menu-item logout" @click="handleLogout">
            <i class="pi pi-sign-out"></i>
            <span>{{ $t('header.logout') }}</span>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, computed, toRefs } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useI18n } from 'vue-i18n'
import { switchLanguage } from '@/locales'
import Button from 'primevue/button'
import Avatar from 'primevue/avatar'

// Props
const props = defineProps<{
  pageTitle?: string
  sidebarCollapsed?: boolean
}>()

// Use toRefs to maintain reactivity
const { sidebarCollapsed } = toRefs(props)

// Emits
defineEmits<{
  'toggle-sidebar': []
}>()

const router = useRouter()
const authStore = useAuthStore()
const { locale, t } = useI18n()

// Reactive state
const showNotifications = ref(false)
const showUserMenu = ref(false)

// Language state
const currentLanguage = computed(() => locale.value)

// Computed
const getUserRole = () => {
  const role = authStore.user?.role
  if (!role) return ''
  
  // Map role to translation key
  const roleMap: Record<string, string> = {
    'Premium User': t('header.roles.premiumUser'),
    'Admin': t('header.roles.admin'),
    'User': t('header.roles.user')
  }
  
  return roleMap[role] || role
}

// Methods
const goToProfile = () => {
  showUserMenu.value = false
  router.push('/profile')
}

const handleLogout = () => {
  showUserMenu.value = false
  authStore.logout()
  router.push('/login')
}

const toggleLanguage = () => {
  const newLanguage = currentLanguage.value === 'tr' ? 'en' : 'tr'
  switchLanguage(newLanguage)
}

// Close dropdowns when clicking outside
const closeDropdowns = () => {
  showNotifications.value = false
  showUserMenu.value = false
}

// Add click listener to close dropdowns
if (typeof window !== 'undefined') {
  window.addEventListener('click', (e) => {
    const target = e.target as HTMLElement
    if (!target.closest('.user-profile') && !target.closest('.action-btn')) {
      closeDropdowns()
    }
  })
}
</script>

<style scoped>
.dashboard-header {
  height: 70px;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
  position: fixed;
  top: 0;
  left: 240px;
  z-index: 90;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
  width: calc(100vw - 240px);
}

.dashboard-header.sidebar-collapsed {
  left: 70px;
  width: calc(100vw - 70px);
}

.header-content {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1.5rem;
}

.mobile-menu-btn {
  display: none;
  width: 40px;
  height: 40px;
  border-radius: 8px;
  color: #6b7280;
}

.mobile-menu-btn:hover {
  background: #f3f4f6;
  color: #081e52;
}

.page-spacer {
  flex: 1;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: .1rem;
  position: relative;
}

.action-btn {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  color: #6b7280;
}

.action-btn:hover {
  background: #f3f4f6;
  color: #374151;
}

.language-switcher {
  display: flex;
  align-items: center;
}

.language-btn {
  font-size: 0.875rem;
  font-weight: 500;
  min-width: 65px;
}

.user-profile {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.user-profile:hover {
  background: #f8fafc;
}

.user-avatar {
  width: 40px;
  height: 40px;
}

.user-info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.user-name {
  font-weight: 600;
  color: #1f2937;
  font-size: 0.875rem;
  line-height: 1.2;
}

.user-role {
  font-size: 0.75rem;
  color: #6b7280;
  line-height: 1.2;
}

.dropdown-icon {
  color: #9ca3af;
  font-size: 0.75rem;
  transition: transform 0.2s ease;
}

.user-profile:hover .dropdown-icon {
  transform: rotate(180deg);
}

.user-menu-dropdown {
  position: absolute;
  top: 100%;
  right: 0;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  min-width: 180px;
  padding: 0.5rem 0;
  z-index: 1000;
  margin-top: 0.5rem;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  color: #374151;
  font-size: 0.875rem;
  cursor: pointer;
  transition: all 0.2s ease;
}

.menu-item:hover {
  background: #f8fafc;
  color: #081e52;
}

.menu-item.logout {
  color: #ef4444;
}

.menu-item.logout:hover {
  background: #fef2f2;
  color: #dc2626;
}

.menu-divider {
  height: 1px;
  background: #f3f4f6;
  margin: 0.5rem 0;
}

/* Responsive */
@media (max-width: 768px) {
  .dashboard-header {
    left: 0;
    width: 100vw;
  }
  
  .dashboard-header.sidebar-collapsed {
    left: 0;
    width: 100vw;
  }
  
  .header-content {
    justify-content: flex-start;
    gap: 1rem;
  }
  
  .mobile-menu-btn {
    display: flex;
    justify-content: flex-start;
  }
  
  .user-info {
    display: none;
  }
  
  .dropdown-icon {
    display: none;
  }
  
  .header-actions {
    margin-left: auto;
  }
}
</style>

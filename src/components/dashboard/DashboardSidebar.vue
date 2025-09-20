<template>
  <div class="dashboard-sidebar" :class="{ collapsed: isCollapsed && !props.isMobileOpen, 'mobile-open': props.isMobileOpen }">
    <!-- Logo Section -->
    <div class="sidebar-header">
      <!-- Desktop Hamburger Menu -->
      <Button 
        icon="pi pi-bars" 
        class="desktop-menu-btn"
        text
        @click="emit('toggle-mobile-sidebar')"
      />
      
      <div class="logo">
        <h2 v-if="!isCollapsed">izimza</h2>
        <div v-else class="logo-icon">İ</div>
      </div>
    </div>
    
    <!-- Collapse Button - Absolute positioned -->
    <Button
      :icon="isCollapsed ? 'pi pi-angle-right' : 'pi pi-angle-left'"
      class="collapse-btn-absolute"
      text
      size="small"
      @click="toggleSidebar"
    />

    <!-- Navigation Menu -->
    <nav class="sidebar-nav">
      <ul class="nav-list">
        <li class="nav-item">
          <router-link 
            to="/dashboard" 
            class="nav-link"
            :class="{ active: $route.name === 'Dashboard' }"
            v-tooltip.right="isCollapsed ? $t('sidebar.dashboard') : ''"
          >
            <i class="pi pi-home"></i>
            <span v-if="!isCollapsed">{{ $t('sidebar.dashboard') }}</span>
          </router-link>
        </li>
        
        <li class="nav-item">
          <router-link 
            to="/sign" 
            class="nav-link"
            :class="{ active: $route.path === '/sign' }"
            v-tooltip.right="isCollapsed ? $t('sidebar.sign') : ''"
          >
            <i class="pi pi-pencil"></i>
            <span v-if="!isCollapsed">{{ $t('sidebar.sign') }}</span>
          </router-link>
        </li>
        
        <li class="nav-item">
          <router-link 
            to="/timestamp" 
            class="nav-link"
            :class="{ active: $route.path === '/timestamp' }"
            v-tooltip.right="isCollapsed ? $t('sidebar.timestamp') : ''"
          >
            <i class="pi pi-clock"></i>
            <span v-if="!isCollapsed">{{ $t('sidebar.timestamp') }}</span>
          </router-link>
        </li>
        
        <li class="nav-item">
          <router-link 
            to="/archive" 
            class="nav-link"
            :class="{ active: $route.path === '/archive' }"
            v-tooltip.right="isCollapsed ? $t('sidebar.archive') : ''"
          >
            <i class="pi pi-folder"></i>
            <span v-if="!isCollapsed">{{ $t('sidebar.archive') }}</span>
          </router-link>
        </li>
      </ul>
    </nav>

    <!-- Support Section -->
    <div class="sidebar-footer" v-if="!isCollapsed">
      <div class="support-section">
        <h4>{{ $t('sidebar.support') }}</h4>
        <ul class="support-list">
          <li>
            <a href="#" class="support-link">
              <i class="pi pi-question-circle"></i>
              <span>{{ $t('sidebar.help') }}</span>
            </a>
          </li>
          <li>
            <a href="#" class="support-link">
              <i class="pi pi-info-circle"></i>
              <span>{{ $t('sidebar.feedback') }}</span>
            </a>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Button from 'primevue/button'

// Props
const props = defineProps<{
  isMobileOpen?: boolean
}>()

// Sidebar collapse state
const isCollapsed = ref(false)

// Emit to parent component
const emit = defineEmits<{
  'sidebar-toggle': [collapsed: boolean]
  'toggle-mobile-sidebar': []
}>()

const toggleSidebar = () => {
  isCollapsed.value = !isCollapsed.value
  emit('sidebar-toggle', isCollapsed.value)
}
</script>

<style scoped>
.dashboard-sidebar {
  width: 240px;
  height: 100vh;
  background: #ffffff;
  border-right: 1px solid #e5e7eb;
  display: flex;
  flex-direction: column;
  position: fixed;
  left: 0;
  top: 0;
  z-index: 100;
  transition: width 0.3s ease;
}

.dashboard-sidebar.collapsed {
  width: 70px;
}

.sidebar-header {
  height: 70px;
  padding: 0 1.5rem;
  border-bottom: 1px solid #f3f4f6;
  display: flex;
  align-items: center;
  position: relative;
  gap: 0.75rem;
}

.desktop-menu-btn {
  display: none;
}

.dashboard-sidebar.collapsed .sidebar-header {
  justify-content: center;
  padding: 0 1rem;
}

.logo {
  display: flex;
  align-items: center;
}

.logo h2 {
  color: #081e52;
  font-size: 1.5rem;
  font-weight: 700;
  margin: 0;
  transition: opacity 0.3s ease;
}

.logo-icon {
  width: 36px;
  height: 36px;
  background: #081e52;
  color: white;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1.125rem;
}

.collapse-btn-absolute {
  position: absolute;
  top: 35px;
  right: -12px;
  width: 24px;
  height: 24px;
  color: #6b7280;
  border-radius: 50%;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.2s ease;
  z-index: 110;
  transform: translateY(-50%);
}

.collapse-btn-absolute:hover {
  background: #f3f4f6 !important;
  color: #1f2937 !important;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15) !important;
}

:deep(.collapse-btn-absolute.p-button) {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 50% !important;
  font-size: 0.75rem;
  width: 24px !important;
  height: 24px !important;
  min-width: 24px !important;
  padding: 0 !important;
}

:deep(.collapse-btn-absolute.p-button:hover) {
  background: #f3f4f6 !important;
  color: #1f2937 !important;
  border-color: #d1d5db !important;
}

.sidebar-nav {
  flex: 1;
  padding: 1rem 0;
}

.nav-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.nav-item {
  margin-bottom: 0.25rem;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  color: #6b7280;
  text-decoration: none;
  font-weight: 500;
  font-size: 0.875rem;
  transition: all 0.2s ease;
  border-radius: 0;
  position: relative;
  min-width: 0;
}

.collapsed .nav-link {
  justify-content: center;
  padding: 0.75rem;
}

.nav-link:hover {
  background: #f8fafc;
  color: #081e52;
}

.nav-link.active {
  background: #f0f7ff;
  color: #081e52;
  border-right: 3px solid #081e52;
}

.collapsed .nav-link.active {
  border-right: none;
  border-left: 3px solid #081e52;
}

.nav-link i {
  font-size: 1rem;
  width: 20px;
  text-align: center;
  flex-shrink: 0;
}

.nav-link span {
  transition: opacity 0.3s ease;
  white-space: nowrap;
  overflow: hidden;
}

.sidebar-footer {
  padding: 1rem;
  border-top: 1px solid #f3f4f6;
}

.support-section h4 {
  color: #374151;
  font-size: 0.875rem;
  font-weight: 600;
  margin: 0 0 0.75rem 0;
}

.support-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.support-list li {
  margin-bottom: 0.5rem;
}

.support-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem;
  color: #6b7280;
  text-decoration: none;
  font-size: 0.8rem;
  border-radius: 6px;
  transition: all 0.2s ease;
  white-space: nowrap;
}

.support-link:hover {
  background: #f8fafc;
  color: #081e52;
}

.support-link i {
  font-size: 0.875rem;
}

/* Responsive */
@media (max-width: 768px) {
  .dashboard-sidebar {
    width: 65vw;
    max-width: 280px;
    min-width: 240px;
    transform: translateX(-100%);
    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    z-index: 1000;
    border-radius: 0 16px 16px 0;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
    position: fixed;
    top: 0;
    left: 0;
    height: 100vh;
  }
  
  .dashboard-sidebar.mobile-open {
    transform: translateX(0);
  }
  
  .collapse-btn-absolute {
    display: none;
  }
  
  .desktop-menu-btn {
    display: none;
  }
}

@media (max-width: 480px) {
  .dashboard-sidebar {
    width: 60vw;
    max-width: 280px;
    min-width: 260px;
  }
}
</style>

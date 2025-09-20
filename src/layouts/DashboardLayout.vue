<template>
  <div class="dashboard-layout">
    <!-- Main Content -->
    <div class="main-content" :class="{ 'sidebar-collapsed': isSidebarCollapsed }">
      <!-- Header -->
      <DashboardHeader 
        :sidebar-collapsed="isSidebarCollapsed" 
        @toggle-sidebar="toggleSidebar" 
      />
      
      <!-- Dashboard Content -->
      <div class="dashboard-content">
        <div class="content-container">
          <slot />
        </div>
      </div>
    </div>
    
    <!-- Mobile Sidebar Overlay -->
    <div 
      v-if="isMobileSidebarOpen" 
      class="sidebar-overlay"
      @click="closeMobileSidebar"
    ></div>
    
    <!-- Sidebar - En üstte olmalı -->
    <DashboardSidebar 
      :class="{ 'mobile-open': isMobileSidebarOpen }"
      :is-mobile-open="isMobileSidebarOpen"
      @sidebar-toggle="handleSidebarToggle"
      @toggle-mobile-sidebar="toggleSidebar"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useDashboardStore } from '@/stores/dashboard'

// Components
import DashboardSidebar from '@/components/dashboard/DashboardSidebar.vue'
import DashboardHeader from '@/components/dashboard/DashboardHeader.vue'

const authStore = useAuthStore()
const dashboardStore = useDashboardStore()

// Mobile sidebar state
const isMobileSidebarOpen = ref(false)
// Desktop sidebar collapse state
const isSidebarCollapsed = ref(false)

const toggleSidebar = () => {
  isMobileSidebarOpen.value = !isMobileSidebarOpen.value
}

const closeMobileSidebar = () => {
  isMobileSidebarOpen.value = false
}

const handleSidebarToggle = (collapsed: boolean) => {
  isSidebarCollapsed.value = collapsed
}

// Initialize dashboard data
onMounted(() => {
  // Load any initial data if needed
})
</script>

<style scoped>
.dashboard-layout {
  display: flex;
  min-height: 100vh;
  background: #f8fafc;
  overflow-x: hidden; /* Prevent horizontal scroll */
}

.main-content {
  flex: 1;
  margin-left: 240px;
  display: flex;
  flex-direction: column;
  transition: margin-left 0.3s ease;
  width: calc(100vw - 240px);
}

.main-content.sidebar-collapsed {
  margin-left: 70px;
  width: calc(100vw - 70px);
}

.dashboard-content {
  flex: 1;
  margin-top: 70px;
  overflow-y: auto;
  overflow-x: hidden; /* Prevent horizontal scroll */
}

.content-container {
  padding: 2rem;
  width: 100%;
  overflow-x: hidden; /* Prevent horizontal scroll */
  box-sizing: border-box; /* Include padding in width calculation */
}

.sidebar-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(2px);
  z-index: 999;
  display: block;
  transition: opacity 0.3s ease;
}

/* Responsive */
@media (max-width: 768px) {
  .main-content {
    margin-left: 0;
    width: 100vw;
  }
  
  .main-content.sidebar-collapsed {
    margin-left: 0;
    width: 100vw;
  }
  
  .content-container {
    padding: 1.5rem;
  }
}

@media (max-width: 480px) {
  .content-container {
    padding: 1rem;
  }
}
</style>

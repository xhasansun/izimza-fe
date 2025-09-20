<template>
  <DashboardLayout>
    <!-- Welcome Section -->
    <div class="welcome-section">
      <h1 class="page-title">{{ $t('dashboard.welcome.greeting', { name: authStore.user?.name }) }}</h1>
      <p class="page-subtitle">{{ $t('dashboard.welcome.subtitle') }}</p>
    </div>
    
    <!-- Stats Cards -->
    <StatsCards />
    
    <!-- Quick Sign Section -->
    <QuickSignSection 
      :title="$t('dashboard.quickSign.title')"
      :description="$t('dashboard.quickSign.dragDrop')"
      :supportedTypes="$t('dashboard.quickSign.supportedFormats')"
      :maxSize="$t('dashboard.quickSign.maxSize')"
    />
    
    <!-- Recent Documents -->
    <RecentDocuments />
  </DashboardLayout>
</template>

<script setup lang="ts">
import { useAuthStore } from '@/stores/auth'

// Components
import DashboardLayout from '@/layouts/DashboardLayout.vue'
import StatsCards from '@/components/dashboard/StatsCards.vue'
import QuickSignSection from '@/components/QuickSignSection.vue'
import RecentDocuments from '@/components/dashboard/RecentDocuments.vue'

const authStore = useAuthStore()
</script>

<style scoped>
.welcome-section {
  margin-bottom: 2rem;
}

.page-title {
  font-size: 2rem;
  font-weight: 700;
  color: #1f2937;
  margin: 0 0 0.5rem 0;
  line-height: 1.2;
}

.page-subtitle {
  font-size: 1rem;
  color: #6b7280;
  margin: 0;
  line-height: 1.5;
}

/* Responsive */
@media (max-width: 768px) {
  .page-title {
    font-size: 1.75rem;
  }
  
  .page-subtitle {
    font-size: 0.875rem;
  }
}

@media (max-width: 480px) {
  .page-title {
    font-size: 1.5rem;
  }
}
</style>

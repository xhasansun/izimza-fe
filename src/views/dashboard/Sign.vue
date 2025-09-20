<template>
  <DashboardLayout>
    <!-- Page Header -->
    <div class="page-header">
      <h1 class="page-title">{{ $t('sign.title') }}</h1>
      <p class="page-subtitle">{{ $t('sign.subtitle') }}</p>
    </div>
    
    <!-- Quick Sign Section -->
    <QuickSignSection 
      :title="$t('dashboard.quickSign.title')"
      :description="$t('dashboard.quickSign.dragDrop')"
      :supportedTypes="$t('dashboard.quickSign.supportedFormats')"
      :maxSize="$t('dashboard.quickSign.maxSize')"
    />
    
    <!-- Recent Signed Documents Component -->
    <RecentSignedDocuments />
  </DashboardLayout>
</template>

<script setup lang="ts">
import { defineAsyncComponent } from 'vue'
import DashboardLayout from '@/layouts/DashboardLayout.vue'

// Lazy load components
const QuickSignSection = defineAsyncComponent(() => import('@/components/QuickSignSection.vue'))
const RecentSignedDocuments = defineAsyncComponent(() => import('@/components/sign/RecentSignedDocuments.vue'))
</script>

<style scoped>
.page-header {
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
}

@media (max-width: 480px) {
  .page-title {
    font-size: 1.5rem;
  }
}
</style>

<template>
  <DashboardLayout>
    <!-- Page Header -->
    <div class="page-header">
      <h1 class="page-title">{{ $t('timestamp.title') }}</h1>
      <p class="page-subtitle">{{ $t('timestamp.subtitle') }}</p>
    </div>
    
    <!-- Timestamp Section -->
    <QuickSignSection 
      :title="$t('timestamp.addTimestamp')"
      icon-class="pi pi-clock"
      :description="$t('timestamp.description')"
      :supportedTypes="$t('dashboard.quickSign.supportedFormats')"
      :maxSize="$t('dashboard.quickSign.maxSize')"
      :show-info-section="true"
      :info-title="$t('timestamp.whatIsTimestamp')"
      :info-description="$t('timestamp.timestampInfo')"
    />
  </DashboardLayout>
</template>

<script setup lang="ts">
import DashboardLayout from '@/layouts/DashboardLayout.vue'
import QuickSignSection from '@/components/QuickSignSection.vue'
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

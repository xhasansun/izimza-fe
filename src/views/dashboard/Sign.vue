<template>
  <DashboardLayout>
    <!-- Page Header -->
    <div class="page-header">
      <h1 class="page-title">İmzala</h1>
      <p class="page-subtitle">Dosyalarınızı dijital olarak imzalayın</p>
    </div>
    
    <!-- Quick Sign Section -->
    <QuickSignSection />
    
    <!-- Recent Signed Documents Component -->
    <RecentSignedDocuments />
  </DashboardLayout>
</template>

<script setup lang="ts">
import DashboardLayout from '@/layouts/DashboardLayout.vue'
import QuickSignSection from '@/components/QuickSignSection.vue'
import RecentSignedDocuments from '@/components/sign/RecentSignedDocuments.vue'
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

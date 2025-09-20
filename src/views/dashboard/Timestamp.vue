<template>
  <DashboardLayout>
    <!-- Page Header -->
    <div class="page-header">
      <h1 class="page-title">Zaman Damgala</h1>
      <p class="page-subtitle">Dosyalarınıza güvenli zaman damgası ekleyin</p>
    </div>
    
    <!-- Timestamp Section -->
    <QuickSignSection 
      title="Zaman Damgası Ekle"
      icon-class="pi pi-clock"
      description="Zaman damgası eklemek istediğiniz dosyaları yükleyin"
      :show-info-section="true"
      info-title="Zaman Damgası Nedir?"
      info-description="Zaman damgası, bir belgenin belirli bir zamanda var olduğunu kanıtlayan güvenli bir işarettir. Bu işlem sayesinde belgenizin o tarihte mevcut olduğunu yasal olarak ispatlayabilirsiniz."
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

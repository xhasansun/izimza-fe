<template>
  <div class="stats-cards">
    <div class="stats-grid">
      <!-- Toplam İmzalama -->
      <div class="stat-card signature-card">
        <div class="card-header">
          <div class="icon-wrapper signature">
            <i class="pi pi-check-circle"></i>
          </div>
          <div class="growth-badge positive">
            <i class="pi pi-arrow-up"></i>
            <span>+{{ dashboardStore.stats.monthlyGrowth.signatures }}</span>
          </div>
        </div>
        <div class="card-body">
          <h3 class="stat-number">{{ dashboardStore.stats.totalSignatures }}</h3>
          <p class="stat-title">{{ $t('dashboard.stats.totalSignatures') }}</p>
        </div>
      </div>

      <!-- Arşivlenen Doküman -->
      <div class="stat-card document-card">
        <div class="card-header">
          <div class="icon-wrapper document">
            <i class="pi pi-file"></i>
          </div>
          <div class="growth-badge positive">
            <i class="pi pi-arrow-up"></i>
            <span>+{{ dashboardStore.stats.monthlyGrowth.documents }}</span>
          </div>
        </div>
        <div class="card-body">
          <h3 class="stat-number">{{ dashboardStore.stats.archivedDocuments }}</h3>
          <p class="stat-title">{{ $t('dashboard.stats.archivedDocuments') }}</p>
        </div>
      </div>

      <!-- Kalan Kontör -->
      <div class="stat-card credit-card">
        <div class="card-header">
          <div class="icon-wrapper credit">
            <i class="pi pi-wallet"></i>
          </div>
          <div class="status-badge active">
            <span>{{ $t('dashboard.stats.active') }}</span>
          </div>
        </div>
        <div class="card-body">
          <h3 class="stat-number">{{ dashboardStore.stats.remainingCredits }}</h3>
          <p class="stat-title">{{ $t('dashboard.stats.remainingCredits') }}</p>
        </div>
      </div>

      <!-- Arşiv Alanı -->
      <div class="stat-card storage-card">
        <div class="card-header">
          <div class="icon-wrapper storage">
            <i class="pi pi-database"></i>
          </div>
          <div class="percentage-badge">
            <span>{{ dashboardStore.storagePercentage }}%</span>
          </div>
        </div>
        <div class="card-body">
          <h3 class="stat-number">{{ dashboardStore.stats.storageUsed }}.0 GB</h3>
          <p class="stat-title">{{ $t('dashboard.stats.usedStorage') }}</p>
          <div class="progress-wrapper">
            <div class="progress-bar">
              <div 
                class="progress-fill" 
                :style="{ width: dashboardStore.storagePercentage + '%' }"
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useDashboardStore } from '@/stores/dashboard'
import Card from 'primevue/card'
import Badge from 'primevue/badge'
import ProgressBar from 'primevue/progressbar'

const dashboardStore = useDashboardStore()
</script>

<style scoped>
.stats-cards {
  margin-bottom: 2rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
}

.stat-card {
  background: #ffffff;
  border-radius: 16px;
  border: 1px solid #f1f5f9;
  padding: 1.5rem;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.signature-card {
  background: linear-gradient(135deg, #ffffff 0%, #f0fdf4 100%);
  border-color: rgba(16, 185, 129, 0.1);
}

.document-card {
  background: linear-gradient(135deg, #ffffff 0%, #eff6ff 100%);
  border-color: rgba(59, 130, 246, 0.1);
}

.credit-card {
  background: linear-gradient(135deg, #ffffff 0%, #fffbeb 100%);
  border-color: rgba(245, 158, 11, 0.1);
}

.storage-card {
  background: linear-gradient(135deg, #ffffff 0%, #faf5ff 100%);
  border-color: rgba(139, 92, 246, 0.1);
}

.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1);
}

.signature-card:hover {
  box-shadow: 0 12px 24px rgba(16, 185, 129, 0.15);
  border-color: rgba(16, 185, 129, 0.2);
}

.document-card:hover {
  box-shadow: 0 12px 24px rgba(59, 130, 246, 0.15);
  border-color: rgba(59, 130, 246, 0.2);
}

.credit-card:hover {
  box-shadow: 0 12px 24px rgba(245, 158, 11, 0.15);
  border-color: rgba(245, 158, 11, 0.2);
}

.storage-card:hover {
  box-shadow: 0 12px 24px rgba(139, 92, 246, 0.15);
  border-color: rgba(139, 92, 246, 0.2);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.icon-wrapper {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  color: white;
}

.icon-wrapper.signature {
  background: linear-gradient(135deg, #10b981, #34d399);
}

.icon-wrapper.document {
  background: linear-gradient(135deg, #3b82f6, #60a5fa);
}

.icon-wrapper.credit {
  background: linear-gradient(135deg, #f59e0b, #fbbf24);
}

.icon-wrapper.storage {
  background: linear-gradient(135deg, #8b5cf6, #a78bfa);
}

.growth-badge {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  background: #f0fdf4;
  color: #16a34a;
  padding: 0.25rem 0.5rem;
  border-radius: 8px;
  font-size: 0.75rem;
  font-weight: 600;
  border: 1px solid #bbf7d0;
}

.growth-badge i {
  font-size: 0.625rem;
}

.status-badge {
  background: #f0fdf4;
  color: #16a34a;
  padding: 0.25rem 0.5rem;
  border-radius: 8px;
  font-size: 0.75rem;
  font-weight: 600;
  border: 1px solid #bbf7d0;
}

.percentage-badge {
  background: #faf5ff;
  color: #8b5cf6;
  padding: 0.25rem 0.5rem;
  border-radius: 8px;
  font-size: 0.75rem;
  font-weight: 600;
  border: 1px solid #e9d5ff;
}

.card-body {
  display: flex;
  flex-direction: column;
}

.stat-number {
  font-size: 2rem;
  font-weight: 700;
  color: #1e293b;
  margin: 0 0 0.25rem 0;
  line-height: 1.1;
}

.stat-title {
  font-size: 0.875rem;
  color: #64748b;
  margin: 0;
  font-weight: 500;
}

.progress-wrapper {
  margin-top: 0.75rem;
}

.progress-bar {
  width: 100%;
  height: 6px;
  background: #f1f5f9;
  border-radius: 3px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #8b5cf6, #a78bfa);
  border-radius: 3px;
  transition: width 0.3s ease;
}

/* Responsive */
@media (max-width: 768px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }
  
  .stat-card {
    padding: 1.25rem;
  }
  
  .stat-number {
    font-size: 1.75rem;
  }
  
  .icon-wrapper {
    width: 40px;
    height: 40px;
    font-size: 1rem;
  }
}

@media (max-width: 640px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }
  
  .stat-card {
    padding: 1rem;
  }
  
  .stat-number {
    font-size: 1.5rem;
  }
}
</style>

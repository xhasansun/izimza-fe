<template>
  <div class="subscription-billing-container">
    <!-- Usage Details Card -->
    <Card class="usage-card">
      <template #header>
        <div class="card-header">
          <h3>{{ $t('profile.billing.usageDetails') }}</h3>
          <Button 
            :label="$t('profile.billing.viewDetails')" 
            icon="pi pi-external-link" 
            outlined
            size="small"
            @click="viewDetails"
          />
        </div>
      </template>
      <template #content>
        <div class="usage-stats">
          <div class="stats-grid">
            <div class="stat-card">
              <div class="stat-icon archived">
                <i class="pi pi-folder"></i>
              </div>
              <div class="stat-info">
                <span class="stat-number">{{ usageData.archivedDocuments }}</span>
                <span class="stat-label">{{ $t('profile.billing.archivedDocuments') }}</span>
              </div>
            </div>
            
            <div class="stat-card">
              <div class="stat-icon signed">
                <i class="pi pi-check-circle"></i>
              </div>
              <div class="stat-info">
                <span class="stat-number">{{ usageData.signedDocuments }}</span>
                <span class="stat-label">{{ $t('profile.billing.signedDocuments') }}</span>
              </div>
            </div>
            
            <div class="stat-card">
              <div class="stat-icon credits">
                <i class="pi pi-wallet"></i>
              </div>
              <div class="stat-info">
                <span class="stat-number">{{ usageData.remainingCredits }}</span>
                <span class="stat-label">{{ $t('profile.billing.remainingCredits') }}</span>
              </div>
            </div>
          </div>
          
          <!-- Storage Usage -->
          <div class="storage-section">
            <div class="storage-header">
              <h4>{{ $t('profile.billing.storageArea') }}</h4>
              <span class="storage-text">
                {{ $t('profile.billing.usedStorageArea') }} {{ usageData.storageUsed }} Mb / {{ usageData.storageTotal }} Mb
              </span>
            </div>
            <div class="storage-bar">
              <div 
                class="storage-progress" 
                :style="{ width: storagePercentage + '%' }"
              ></div>
            </div>
          </div>
        </div>
      </template>
    </Card>

    <!-- Billing Information Card -->
    <Card class="billing-card">
      <template #header>
        <div class="card-header">
          <h3>{{ $t('profile.billing.billingInfo') }}</h3>
          <Button 
            :label="$t('profile.info.edit')" 
            icon="pi pi-pencil" 
            outlined
            size="small"
            @click="editBilling"
          />
        </div>
      </template>
      <template #content>
        <div class="billing-info">
          <div class="billing-warning">
            <div class="warning-content">
              <i class="pi pi-exclamation-triangle warning-icon"></i>
              <span>{{ $t('profile.billing.noBillingInfo') }}</span>
            </div>
          </div>
        </div>
      </template>
    </Card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import Card from 'primevue/card'
import Button from 'primevue/button'

// Mock usage data
const usageData = ref({
  archivedDocuments: 1,
  signedDocuments: 0,
  remainingCredits: 9,
  storageUsed: 0.1,
  storageTotal: 1024
})

// Computed
const storagePercentage = computed(() => {
  return Math.round((usageData.value.storageUsed / usageData.value.storageTotal) * 100)
})

// Methods
const viewDetails = () => {
  console.log('View details clicked')
}

const editBilling = () => {
  console.log('Edit billing clicked')
}
</script>

<style scoped>
.subscription-billing-container {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  overflow-x: hidden; /* Prevent horizontal scroll */
}

/* Cards */
.usage-card,
.billing-card {
  border: none;
  border-radius: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 1.5rem 0 1.5rem;
}

.card-header h3 {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 600;
  color: #1e293b;
}

/* Usage Stats */
.usage-stats {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
}

.stat-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.5rem;
  border-radius: 12px;
  border: 1px solid;
  transition: all 0.2s ease;
}

.stat-card:nth-child(1) {
  background: linear-gradient(135deg, #ffffff 0%, #eff6ff 100%);
  border-color: rgba(59, 130, 246, 0.1);
}

.stat-card:nth-child(2) {
  background: linear-gradient(135deg, #ffffff 0%, #f0fdf4 100%);
  border-color: rgba(16, 185, 129, 0.1);
}

.stat-card:nth-child(3) {
  background: linear-gradient(135deg, #ffffff 0%, #fffbeb 100%);
  border-color: rgba(245, 158, 11, 0.1);
}

.stat-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
}

.stat-card:nth-child(1):hover {
  box-shadow: 0 8px 16px rgba(59, 130, 246, 0.15);
  border-color: rgba(59, 130, 246, 0.2);
}

.stat-card:nth-child(2):hover {
  box-shadow: 0 8px 16px rgba(16, 185, 129, 0.15);
  border-color: rgba(16, 185, 129, 0.2);
}

.stat-card:nth-child(3):hover {
  box-shadow: 0 8px 16px rgba(245, 158, 11, 0.15);
  border-color: rgba(245, 158, 11, 0.2);
}

.stat-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.25rem;
}

.stat-icon.archived {
  background: linear-gradient(135deg, #3b82f6, #60a5fa);
}

.stat-icon.signed {
  background: linear-gradient(135deg, #10b981, #34d399);
}

.stat-icon.credits {
  background: linear-gradient(135deg, #f59e0b, #fbbf24);
}

.stat-info {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.stat-number {
  font-size: 1.75rem;
  font-weight: 700;
  color: #1e293b;
  line-height: 1;
}

.stat-label {
  font-size: 0.875rem;
  color: #64748b;
  font-weight: 500;
}

/* Storage Section */
.storage-section {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.storage-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.storage-header h4 {
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
  color: #1e293b;
}

.storage-text {
  font-size: 0.875rem;
  color: #64748b;
}

.storage-bar {
  width: 100%;
  height: 8px;
  background: #e2e8f0;
  border-radius: 4px;
  overflow: hidden;
}

.storage-progress {
  height: 100%;
  background: linear-gradient(135deg, #081e52 0%, #1e40af 100%);
  border-radius: 4px;
  transition: width 0.3s ease;
}

/* Billing Info */
.billing-info {
  padding: 1.5rem;
}

.billing-warning {
  padding: 1rem;
  background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
  border: 1px solid rgba(148, 163, 184, 0.2);
  border-radius: 12px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.02);
}

.warning-content {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.warning-icon {
  color: #64748b;
  font-size: 1.125rem;
}

.warning-content span {
  color: #475569;
  font-size: 0.875rem;
  font-weight: 500;
}

/* Responsive */
@media (max-width: 768px) {
  .stats-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  
  .stat-card {
    padding: 1rem;
  }
  
  .stat-number {
    font-size: 1.5rem;
  }
  
  .storage-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
  }
  
  .card-header {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 1rem 1rem 0 1rem;
  }
  
  .card-header h3 {
    font-size: 1rem;
    white-space: nowrap;
  }
  
  .card-header Button {
    font-size: 0.75rem;
    padding: 0.5rem 0.75rem;
    white-space: nowrap;
  }
}
</style>

<template>
  <div class="registered-eyp-recipients-container">
    <!-- Empty State -->
    <Card class="empty-state-card">
      <template #header>
        <div class="card-header">
          <h3>{{ $t('profile.eypRecipients.title') }}</h3>
          <Button 
            :label="$t('profile.eypRecipients.addEYPRecipient')" 
            icon="pi pi-plus" 
            class="add-eyp-recipient-btn"
            outlined
            size="small"
            @click="addNewEYPRecipient"
          />
        </div>
      </template>
      <template #content>
        <div class="empty-state">
          <i class="pi pi-user-plus empty-icon"></i>
          <h3>{{ $t('profile.eypRecipients.noEYPRecipients') }}</h3>
          <p>{{ $t('profile.eypRecipients.addFirstEYPRecipient') }}</p>
        </div>
      </template>
    </Card>
  </div>
</template>

<script setup lang="ts">
import Card from 'primevue/card'
import Button from 'primevue/button'

// Methods
const addNewEYPRecipient = () => {
  console.log('Add new EYP recipient clicked')
  // Add logic to open modal or navigate to form
}
</script>

<style scoped>
.registered-eyp-recipients-container {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  overflow-x: hidden; /* Prevent horizontal scroll */
}

/* Card Header */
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

.add-eyp-recipient-btn {
  border-color: #081e52;
  color: #081e52;
  font-weight: 500;
}

.add-eyp-recipient-btn:hover {
  background: #081e52 !important;
  border-color: #081e52 !important;
  color: white !important;
}

/* Empty State Card */
.empty-state-card {
  border: none;
  border-radius: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.empty-state {
  text-align: center;
  padding: 3rem 2rem;
  color: #64748b;
}

.empty-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
  color: #cbd5e1;
}

.empty-state h3 {
  margin: 0 0 0.5rem 0;
  font-size: 1.25rem;
  font-weight: 600;
  color: #1e293b;
}

.empty-state p {
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.5;
}

/* Responsive */
@media (max-width: 768px) {
  .empty-state {
    padding: 2rem 1rem;
  }
  
  .card-header {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
  
  .card-header h3 {
    font-size: 1rem;
    white-space: nowrap;
  }
  
  .add-eyp-recipient-btn {
    font-size: 0.75rem;
    padding: 0.5rem 0.75rem;
    white-space: nowrap;
  }
}
</style>

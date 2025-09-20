<template>
  <div class="registered-recipients-container">
    <!-- Recipients List -->
    <Card class="recipients-card" v-if="recipients.length > 0">
      <template #header>
        <div class="card-header">
          <h3>{{ $t('profile.recipients.title') }}</h3>
          <Button 
            :label="$t('profile.recipients.addRecipient')" 
            icon="pi pi-plus" 
            class="add-recipient-btn"
            outlined
            size="small"
            @click="addNewRecipient"
          />
        </div>
      </template>
      <template #content>
        <div class="recipients-list">
          <div 
            v-for="recipient in recipients" 
            :key="recipient.id"
            class="recipient-item"
          >
            <div class="recipient-info">
              <span class="recipient-name">{{ recipient.name }}</span>
            </div>
            <div class="recipient-actions">
              <Button 
                icon="pi pi-trash" 
                text 
                severity="danger"
                size="small"
                class="delete-btn"
                @click="deleteRecipient(recipient.id)"
              />
              <Button 
                icon="pi pi-pencil" 
                text 
                size="small"
                class="edit-btn"
                @click="editRecipient(recipient.id)"
              />
              <Button 
                icon="pi pi-plus" 
                text 
                size="small"
                class="add-btn"
                @click="duplicateRecipient(recipient.id)"
              />
            </div>
          </div>
        </div>
      </template>
    </Card>

    <!-- Empty State -->
    <Card class="empty-state-card" v-else>
      <template #header>
        <div class="card-header">
          <h3>{{ $t('profile.recipients.title') }}</h3>
          <Button 
            :label="$t('profile.recipients.addRecipient')" 
            icon="pi pi-plus" 
            class="add-recipient-btn"
            outlined
            size="small"
            @click="addNewRecipient"
          />
        </div>
      </template>
      <template #content>
        <div class="empty-state">
          <i class="pi pi-users empty-icon"></i>
          <h3>{{ $t('profile.recipients.noRecipients') }}</h3>
          <p>{{ $t('profile.recipients.addFirstRecipient') }}</p>
        </div>
      </template>
    </Card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Card from 'primevue/card'
import Button from 'primevue/button'

interface Recipient {
  id: number
  name: string
}

// Mock data - starting with one recipient as shown in the image
const recipients = ref<Recipient[]>([
  { id: 1, name: 'test' }
])

// Methods
const addNewRecipient = () => {
  console.log('Add new recipient clicked')
  // Add logic to open modal or navigate to form
}

const deleteRecipient = (id: number) => {
  console.log('Delete recipient:', id)
  recipients.value = recipients.value.filter(r => r.id !== id)
}

const editRecipient = (id: number) => {
  console.log('Edit recipient:', id)
  // Add logic to edit recipient
}

const duplicateRecipient = (id: number) => {
  console.log('Duplicate recipient:', id)
  const recipient = recipients.value.find(r => r.id === id)
  if (recipient) {
    const newRecipient = {
      id: Math.max(...recipients.value.map(r => r.id)) + 1,
      name: recipient.name + ' (Kopya)'
    }
    recipients.value.push(newRecipient)
  }
}
</script>

<style scoped>
.registered-recipients-container {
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

.add-recipient-btn {
  border-color: #081e52;
  color: #081e52;
  font-weight: 500;
}

.add-recipient-btn:hover {
  background: #081e52 !important;
  border-color: #081e52 !important;
  color: white !important;
}

/* Recipients Card */
.recipients-card,
.empty-state-card {
  border: none;
  border-radius: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.recipients-list {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.recipient-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 1rem;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  transition: all 0.2s ease;
}

.recipient-item:hover {
  border-color: #cbd5e1;
  background: #f8fafc;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.recipient-info {
  flex: 1;
}

.recipient-name {
  font-size: 1rem;
  font-weight: 500;
  color: #1e293b;
}

.recipient-actions {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.delete-btn {
  color: #ef4444;
  width: 32px;
  height: 32px;
  border-radius: 8px;
}

.delete-btn:hover {
  background: #fef2f2 !important;
  color: #dc2626 !important;
}

.edit-btn {
  color: #6b7280;
  width: 32px;
  height: 32px;
  border-radius: 8px;
}

.edit-btn:hover {
  background: #f3f4f6 !important;
  color: #374151 !important;
}

.add-btn {
  color: #10b981;
  width: 32px;
  height: 32px;
  border-radius: 8px;
}

.add-btn:hover {
  background: #ecfdf5 !important;
  color: #059669 !important;
}

/* Empty State */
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
  .recipient-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }
  
  .recipient-actions {
    align-self: flex-end;
  }
  
  .empty-state {
    padding: 2rem 1rem;
  }
}
</style>

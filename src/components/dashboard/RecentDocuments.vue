<template>
  <Card class="recent-documents">
    <template #header>
      <div class="section-header">
        <h2>{{ $t('dashboard.recentDocs.title') }}</h2>
        <Button 
          :label="$t('dashboard.recentDocs.viewAll')" 
          text 
          class="view-all-btn"
          @click="$router.push('/archive')"
        />
      </div>
    </template>
    
    <template #content>
      <div v-if="dashboardStore.recentDocuments.length === 0" class="empty-state">
        <div class="empty-icon">
          <i class="pi pi-file"></i>
        </div>
        <p class="empty-text">{{ $t('dashboard.recentDocs.noDocuments') }}</p>
      </div>
      
      <div v-else class="documents-list">
        <div 
          v-for="document in dashboardStore.recentDocuments.slice(0, 5)" 
          :key="document.id"
          class="document-item"
        >
          <div class="document-info">
            <div class="document-icon">
              <i :class="getDocumentIcon(document.type)"></i>
            </div>
            <div class="document-details">
              <h4 class="document-name">{{ document.name }}</h4>
              <div class="document-meta">
                <span class="document-type">{{ document.type }}</span>
                <span class="document-size">{{ document.size }}</span>
                <span class="document-date">{{ formatDate(document.date) }}</span>
              </div>
            </div>
          </div>
          
          <div class="document-actions">
            <Badge 
              :value="getStatusLabel(document.status)" 
              :severity="getStatusSeverity(document.status)"
              class="status-badge"
            />
            <div class="action-buttons">
              <Button
                icon="pi pi-eye"
                text
                size="small"
                class="action-btn"
                @click="viewDocument(document)"
                v-tooltip="$t('dashboard.recentDocs.view')"
              />
              <Button
                icon="pi pi-download"
                text
                size="small"
                class="action-btn"
                @click="downloadDocument(document)"
                v-tooltip="$t('dashboard.recentDocs.download')"
              />
              <Button
                icon="pi pi-ellipsis-v"
                text
                size="small"
                class="action-btn"
                @click="showDocumentMenu(document)"
                v-tooltip.left="$t('dashboard.recentDocs.more')"
              />
            </div>
          </div>
        </div>
      </div>
    </template>
  </Card>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useToast } from 'primevue/usetoast'
import { useI18n } from 'vue-i18n'
import { useDashboardStore } from '@/stores/dashboard'
import Card from 'primevue/card'
import Button from 'primevue/button'
import Badge from 'primevue/badge'

const router = useRouter()
const toast = useToast()
const { t } = useI18n()
const dashboardStore = useDashboardStore()

// Helper methods
const getDocumentIcon = (type: string): string => {
  switch (type.toLowerCase()) {
    case 'pdf': return 'pi pi-file-pdf'
    case 'doc':
    case 'docx': return 'pi pi-file-word'
    case 'xls':
    case 'xlsx': return 'pi pi-file-excel'
    default: return 'pi pi-file'
  }
}

const getStatusLabel = (status: string): string => {
  switch (status) {
    case 'signed': return t('dashboard.recentDocs.signed')
    case 'pending': return t('dashboard.recentDocs.pending')
    case 'archived': return t('dashboard.recentDocs.archived')
    default: return status
  }
}

const getStatusSeverity = (status: string): string => {
  switch (status) {
    case 'signed': return 'success'
    case 'pending': return 'warning'
    case 'archived': return 'info'
    default: return 'secondary'
  }
}

const formatDate = (dateString: string): string => {
  const date = new Date(dateString)
  const now = new Date()
  const diffTime = Math.abs(now.getTime() - date.getTime())
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  
  if (diffDays === 1) return t('dashboard.recentDocs.today')
  if (diffDays === 2) return t('dashboard.recentDocs.yesterday')
  if (diffDays <= 7) return t('dashboard.recentDocs.daysAgo', { days: diffDays })
  
  return date.toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  })
}

// Action methods
const viewDocument = (document: any) => {
  toast.add({
    severity: 'info',
    summary: t('dashboard.recentDocs.viewingDocument'),
    detail: t('dashboard.recentDocs.openingDocument', { name: document.name }),
    life: 3000
  })
}

const downloadDocument = (document: any) => {
  toast.add({
    severity: 'success',
    summary: t('dashboard.recentDocs.downloadStarted'),
    detail: t('dashboard.recentDocs.downloadingDocument', { name: document.name }),
    life: 3000
  })
}

const showDocumentMenu = (document: any) => {
  toast.add({
    severity: 'info',
    summary: t('dashboard.recentDocs.documentMenu'),
    detail: t('dashboard.recentDocs.actionsFor', { name: document.name }),
    life: 3000
  })
}
</script>

<style scoped>
.recent-documents {
  border: none;
  border-radius: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 1.5rem 0;
}

.section-header h2 {
  font-size: 1.25rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
}

.view-all-btn {
  color: #081e52;
  font-weight: 500;
}

.view-all-btn:hover {
  background: rgba(31, 41, 55, 0.1) !important;
  color: #1f2937 !important;
  text-decoration: none !important;
}

.empty-state {
  text-align: center;
  padding: 3rem 1rem;
}

.empty-icon {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: #f3f4f6;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
  color: #9ca3af;
  font-size: 2rem;
}

.empty-text {
  color: #6b7280;
  font-size: 0.875rem;
  margin: 0;
}

.documents-list {
  display: flex;
  flex-direction: column;
}

.document-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 0;
  border-bottom: 1px solid #f3f4f6;
  transition: all 0.2s ease;
}

.document-item:last-child {
  border-bottom: none;
}

.document-item:hover {
  background: #fafafa;
  margin: 0 -1.5rem;
  padding: 1rem 1.5rem;
  border-radius: 8px;
}

.document-info {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex: 1;
}

.document-icon {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  background: #f0f7ff;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #081e52;
  font-size: 1.125rem;
  flex-shrink: 0;
}

.document-details {
  flex: 1;
  min-width: 0;
}

.document-name {
  font-size: 0.875rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 0.25rem 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.document-meta {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.75rem;
  color: #6b7280;
}

.document-meta span {
  white-space: nowrap;
}

.document-actions {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-shrink: 0;
}

.status-badge {
  font-size: 0.7rem;
  padding: 0.25rem 0.5rem;
}

.action-buttons {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.action-btn {
  width: 32px;
  height: 32px;
  color: #6b7280;
  border-radius: 6px;
}

.action-btn:hover {
  background: #f3f4f6;
  color: #081e52;
}

/* Badge custom styling */
:deep(.p-badge.p-badge-success) {
  background: #10b981;
  color: white;
}

:deep(.p-badge.p-badge-warning) {
  background: #f59e0b;
  color: white;
}

:deep(.p-badge.p-badge-info) {
  background: #3b82f6;
  color: white;
}

/* Responsive */
@media (max-width: 768px) {
  .section-header {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    gap: 0.5rem;
  }
  
  .section-header h2 {
    font-size: 1.1rem;
  }
  
  .view-all-btn {
    font-size: 0.875rem;
    padding: 0.5rem 0.75rem;
  }
  
  .document-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.75rem;
  }
  
  .document-info {
    width: 100%;
  }
  
  .document-actions {
    width: 100%;
    justify-content: space-between;
  }
  
  .document-meta {
    flex-wrap: wrap;
  }
}

@media (max-width: 480px) {
  .action-buttons {
    flex-wrap: wrap;
  }
  
  .document-name {
    font-size: 0.8rem;
  }
  
  .document-meta {
    font-size: 0.7rem;
  }
}
</style>

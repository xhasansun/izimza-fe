<template>
  <!-- Recent Signed Documents -->
  <Card class="recent-signed">
    <template #header>
      <div class="section-header">
        <h2>{{ $t('sign.recentSigned.title') }}</h2>
        <Button 
          :label="$t('sign.recentSigned.viewAll')" 
          text 
          class="view-all-btn"
          @click="$router.push('/archive')"
        />
      </div>
    </template>
    
    <template #content>
      <div class="documents-list">
        <div 
          v-for="doc in recentSignedDocs" 
          :key="doc.id"
          class="document-item"
        >
          <div class="doc-info">
            <div class="doc-icon">
              <i :class="getDocIcon(doc.type)"></i>
            </div>
            <div class="doc-details">
              <span class="doc-name">{{ doc.name }}</span>
              <span class="doc-meta">{{ doc.date }} • {{ doc.size }}</span>
            </div>
          </div>
          <div class="doc-status">
            <span class="status-badge signed">{{ $t('sign.recentSigned.signed') }}</span>
          </div>
        </div>
        
        <div v-if="recentSignedDocs.length === 0" class="empty-state">
          <i class="pi pi-file-o"></i>
          <p>{{ $t('sign.recentSigned.noDocuments') }}</p>
        </div>
      </div>
    </template>
  </Card>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useDashboardStore } from '@/stores/dashboard'
import Card from 'primevue/card'
import Button from 'primevue/button'

const dashboardStore = useDashboardStore()

// Get recent signed documents (last 5)
const recentSignedDocs = computed(() => {
  return dashboardStore.recentDocuments
    .filter(doc => doc.status === 'signed')
    .slice(0, 5)
})

// Helper function to get document icon
const getDocIcon = (type: string) => {
  const iconMap: Record<string, string> = {
    'PDF': 'pi pi-file-pdf',
    'DOC': 'pi pi-file-word',
    'DOCX': 'pi pi-file-word',
    'XLS': 'pi pi-file-excel',
    'XLSX': 'pi pi-file-excel',
    default: 'pi pi-file'
  }
  return iconMap[type] || iconMap.default
}
</script>

<style scoped>
.recent-signed {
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
  line-height: 1.3;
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

.documents-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.document-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
  background: #f8fafc;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
  transition: all 0.2s ease;
}

.document-item:hover {
  background: #f1f5f9;
  border-color: #cbd5e1;
}

.doc-info {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.doc-icon {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  background: #081e52;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1rem;
}

.doc-details {
  display: flex;
  flex-direction: column;
}

.doc-name {
  font-weight: 500;
  color: #1f2937;
  font-size: 0.875rem;
  margin-bottom: 0.25rem;
}

.doc-meta {
  font-size: 0.75rem;
  color: #6b7280;
}

.status-badge {
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 500;
}

.status-badge.signed {
  background: #dcfce7;
  color: #166534;
}

.empty-state {
  text-align: center;
  padding: 2rem;
  color: #6b7280;
}

.empty-state i {
  font-size: 3rem;
  margin-bottom: 1rem;
  opacity: 0.5;
}

.empty-state p {
  margin: 0;
  font-size: 0.875rem;
}

/* Responsive */
@media (max-width: 768px) {
  .section-header {
    flex-direction: row;
    justify-content: space-between;
    align-items: flex-start;
    gap: 1rem;
  }
  
  .section-header h2 {
    font-size: 1.1rem;
    flex: 1;
    max-width: 60%;
    line-height: 1.2;
  }
  
  .view-all-btn {
    font-size: 0.875rem;
    padding: 0.5rem 0.75rem;
    flex-shrink: 0;
    align-self: flex-start;
  }
  
  .document-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.75rem;
  }
  
  .doc-status {
    align-self: flex-end;
  }
}

@media (max-width: 480px) {
  .section-header h2 {
    font-size: 1rem;
    max-width: 55%;
  }
  
  .view-all-btn {
    font-size: 0.8rem;
    padding: 0.4rem 0.6rem;
  }
}
</style>

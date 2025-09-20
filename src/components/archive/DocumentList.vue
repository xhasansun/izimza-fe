<template>
  <Card class="documents-card">
    <template #content>
      <div class="documents-header">
        <div class="search-box" :class="{ 'search-expanded': isSearchFocused }">
          <IconField iconPosition="left">
            <InputIcon class="pi pi-search" />
            <InputText 
              v-model="searchQuery" 
              :placeholder="$t('archive.search')" 
              class="search-input"
              @focus="isSearchFocused = true"
              @blur="isSearchFocused = false"
            />
          </IconField>
        </div>
        <div class="header-actions">
          <Button 
            icon="pi pi-filter" 
            :label="!isMobile ? $t('archive.filter') : ''"
            text 
            class="filter-btn"
            @click="$emit('toggle-filters')"
          />
          <Button 
            icon="pi pi-download" 
            :label="!isMobile ? $t('archive.export') : ''"
            class="export-btn"
          />
          <div class="view-toggle">
            <Button 
              icon="pi pi-list" 
              :class="{ active: viewMode === 'list' }"
              text
              @click="viewMode = 'list'"
            />
            <Button 
              icon="pi pi-th-large" 
              :class="{ active: viewMode === 'grid' }"
              text
              @click="viewMode = 'grid'"
            />
          </div>
        </div>
      </div>

      <!-- Documents Table -->
      <div v-if="viewMode === 'list'" class="documents-table">
        <div class="table-header">
          <div class="header-cell">{{ $t('archive.table.document') }}</div>
          <div class="header-cell">{{ $t('archive.table.status') }}</div>
          <div class="header-cell">{{ $t('archive.table.date') }}</div>
          <div class="header-cell">{{ $t('archive.table.size') }}</div>
          <div class="header-cell">{{ $t('archive.table.actions') }}</div>
        </div>
        
        <div v-for="doc in filteredDocuments" :key="doc.id" class="table-row">
          <div class="cell doc-cell">
            <i :class="getDocIcon(doc.type)" class="doc-icon"></i>
            <span class="doc-name">{{ doc.name }}</span>
          </div>
          <div class="cell">{{ doc.type }}</div>
          <div class="cell">{{ doc.size }}</div>
          <div class="cell">{{ doc.date }}</div>
          <div class="cell">
            <span class="status-badge" :class="doc.status">
              {{ getStatusLabel(doc.status) }}
            </span>
          </div>
          <div class="cell">
            <div class="doc-actions">
              <Button icon="pi pi-download" text size="small" />
              <Button icon="pi pi-eye" text size="small" />
              <Button icon="pi pi-ellipsis-v" text size="small" />
            </div>
          </div>
        </div>
      </div>

      <!-- Documents Grid -->
      <div v-else class="documents-grid">
        <div v-for="doc in filteredDocuments" :key="doc.id" class="doc-card">
          <div class="doc-card-content">
            <div class="doc-card-top">
              <i :class="getDocIcon(doc.type)" class="doc-icon-grid"></i>
              <div class="doc-actions-grid">
                <Button icon="pi pi-download" text size="small" class="grid-action-btn" />
                <Button icon="pi pi-eye" text size="small" class="grid-action-btn" />
                <Button icon="pi pi-ellipsis-v" text size="small" class="grid-action-btn" />
              </div>
            </div>
            <div class="doc-info-grid">
              <h4 class="doc-title-grid">{{ doc.name }}</h4>
              <div class="doc-meta-grid">
                <span class="doc-type-size">{{ doc.type }} • {{ doc.size }}</span>
                <span class="doc-date-grid">{{ doc.date }}</span>
              </div>
              <span class="status-badge" :class="doc.status">
                {{ getStatusLabel(doc.status) }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-if="allFilteredDocuments.length === 0" class="empty-state">
        <i class="pi pi-inbox empty-icon"></i>
        <h3>{{ $t('archive.noDocuments') }}</h3>
        <p>{{ $t('archive.noResults') }}</p>
      </div>

      <!-- Pagination -->
      <div v-if="allFilteredDocuments.length > itemsPerPage" class="pagination-wrapper">
        <Paginator
          :first="currentPage * itemsPerPage"
          :rows="itemsPerPage"
          :totalRecords="totalRecords"
          :rowsPerPageOptions="[5, 10, 20, 50]"
          @page="onPageChange"
          template="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown"
          class="custom-paginator"
        />
      </div>
    </template>
  </Card>
</template>

<script setup lang="ts">
import { computed, ref, watch, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import Card from 'primevue/card'
import Button from 'primevue/button'
import InputText from 'primevue/inputtext'
import IconField from 'primevue/iconfield'
import InputIcon from 'primevue/inputicon'
import Paginator from 'primevue/paginator'

// Props
const props = defineProps<{
  documents: Array<{
    id: string
    name: string
    type: string
    size: string
    date: string
    status: string
  }>
  filters: {
    status: string
    type: string
    dateRange: Date[] | null
  }
}>()

// Emits
const emit = defineEmits<{
  'search-changed': [query: string]
  'toggle-filters': []
}>()

const { t } = useI18n()

// Local state
const viewMode = ref<'list' | 'grid'>('list')
const searchQuery = ref('')
const isSearchFocused = ref(false)
const windowWidth = ref(window.innerWidth)

// Pagination state
const currentPage = ref(0)
const itemsPerPage = ref(10)

// Computed
const allFilteredDocuments = computed(() => {
  return props.documents || []
})

const totalRecords = computed(() => {
  return allFilteredDocuments.value.length
})

const paginatedDocuments = computed(() => {
  const start = currentPage.value * itemsPerPage.value
  const end = start + itemsPerPage.value
  return allFilteredDocuments.value.slice(start, end)
})

// For backward compatibility
const filteredDocuments = computed(() => {
  return paginatedDocuments.value
})

const isMobile = computed(() => {
  return windowWidth.value <= 768
})

// Window resize handler
const handleResize = () => {
  windowWidth.value = window.innerWidth
}

// Lifecycle
onMounted(() => {
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})

// Methods
const getDocIcon = (type: string) => {
  const iconMap: Record<string, string> = {
    'PDF': 'pi pi-file-pdf pdf-icon',
    'DOC': 'pi pi-file-word word-icon',
    'DOCX': 'pi pi-file-word word-icon',
    'XLS': 'pi pi-file-excel excel-icon',
    'XLSX': 'pi pi-file-excel excel-icon',
    default: 'pi pi-file'
  }
  return iconMap[type] || iconMap.default
}

const getStatusLabel = (status: string) => {
  const statusMap: Record<string, string> = {
    'signed': t('archive.statuses.signed'),
    'pending': t('archive.statuses.pending'),
    'expired': t('archive.statuses.expired'),
    'archived': t('archive.statuses.archived')
  }
  return statusMap[status] || status
}

// Pagination handler
const onPageChange = (event: any) => {
  currentPage.value = event.page
  if (event.rows) {
    itemsPerPage.value = event.rows
  }
}

// Watch search query and emit to parent
watch(searchQuery, (newQuery) => {
  emit('search-changed', newQuery)
  // Reset to first page when searching
  currentPage.value = 0
})
</script>

<style scoped>
.documents-card {
  border: none;
  border-radius: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.documents-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  gap: 1rem;
}

.search-box {
  flex: 1;
  max-width: 200px;
  position: relative;
  z-index: 1;
}

.search-input {
  width: 100%;
  transition: all 0.3s ease;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.filter-btn {
  color: #10b981;
  font-weight: 500;
}

.filter-btn:hover {
  background: rgba(16, 185, 129, 0.1) !important;
  color: #059669 !important;
}

.export-btn {
  background: #081e52;
  border: none !important;
  color: white;
  transition: box-shadow 0.2s ease;
}

.export-btn:hover {
  background: #081e52 !important;
  border: none !important;
  color: white !important;
  transform: none !important;
  box-shadow: 0 4px 12px rgba(8, 30, 82, 0.3) !important;
}

.view-toggle {
  display: flex;
  gap: 0.25rem;
  background: #f1f5f9;
  border-radius: 8px;
  padding: 0.25rem;
}

.view-toggle .p-button {
  border-radius: 6px;
}

.view-toggle .p-button.active {
  background: white;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

/* Table Styles */
.documents-table {
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid #e2e8f0;
}

.table-header {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr 1fr 1fr;
  background: #f8fafc;
  padding: 1rem;
  font-weight: 600;
  color: #475569;
  font-size: 0.875rem;
}

.table-row {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr 1fr 1fr;
  padding: 1rem;
  border-bottom: 1px solid #e2e8f0;
  align-items: center;
  transition: background-color 0.2s ease;
}

.table-row:hover {
  background: #f8fafc;
}

.table-row:last-child {
  border-bottom: none;
}

.doc-cell {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.doc-icon {
  font-size: 1rem;
  color: white;
  background: #081e52;
  padding: 0.5rem;
  border-radius: 6px;
  width: 2rem;
  height: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.doc-name {
  font-weight: 500;
  color: #1e293b;
}

.status-badge {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 500;
}

.status-badge.signed {
  background: #dcfce7;
  color: #166534;
}

.status-badge.pending {
  background: #fef3c7;
  color: #92400e;
}

.status-badge.rejected {
  background: #fee2e2;
  color: #991b1b;
}

.status-badge.archived {
  background: #f3f4f6;
  color: #374151;
}

.doc-actions {
  display: flex;
  gap: 0.25rem;
}

/* Grid Styles */
.documents-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 1rem;
}

.doc-card {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  overflow: hidden;
  transition: all 0.2s ease;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.doc-card:hover {
  border-color: #cbd5e1;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transform: translateY(-1px);
}

.doc-card-content {
  padding: 1rem;
}

.doc-card-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 0.75rem;
}

.doc-icon-grid {
  font-size: 1.5rem;
  color: white;
  background: #081e52;
  padding: 0.75rem;
  border-radius: 8px;
  width: 3rem;
  height: 3rem;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.doc-actions-grid {
  display: flex;
  gap: 0.25rem;
  opacity: 0;
  transition: opacity 0.2s ease;
}

.doc-card:hover .doc-actions-grid {
  opacity: 1;
}

.grid-action-btn {
  padding: 0.25rem;
  border-radius: 6px;
  transition: all 0.2s ease;
}

.grid-action-btn:hover {
  background: #f1f5f9;
}

.doc-info-grid {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  align-items: flex-start;
}

.doc-title-grid {
  margin: 0;
  font-size: 0.875rem;
  font-weight: 600;
  color: #1e293b;
  line-height: 1.3;
  word-break: break-word;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.doc-meta-grid {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  font-size: 0.75rem;
  color: #64748b;
}

.doc-type-size {
  font-weight: 500;
}

.doc-date-grid {
  color: #94a3b8;
}

/* Empty State */
.empty-state {
  text-align: center;
  padding: 3rem 1rem;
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
}

.empty-state p {
  margin: 0;
  font-size: 0.875rem;
}

/* Pagination Styles */
.pagination-wrapper {
  margin-top: 1.5rem;
  padding-top: 1rem;
  border-top: 1px solid #e2e8f0;
}

.custom-paginator {
  background: transparent;
  border: none;
  padding: 0;
}

:deep(.custom-paginator .p-paginator-pages .p-paginator-page) {
  background: transparent;
  border: 1px solid #e2e8f0;
  color: #64748b;
  min-width: 2.5rem;
  height: 2.5rem;
  margin: 0 0.125rem;
  border-radius: 6px;
  transition: all 0.2s ease;
}

:deep(.custom-paginator .p-paginator-pages .p-paginator-page:hover) {
  background: #f8fafc;
  border-color: #cbd5e1;
  color: #475569;
}

:deep(.custom-paginator .p-paginator-pages .p-paginator-page.p-highlight) {
  background: #081e52;
  border-color: #081e52;
  color: white;
}

:deep(.custom-paginator .p-paginator-first,
.custom-paginator .p-paginator-prev,
.custom-paginator .p-paginator-next,
.custom-paginator .p-paginator-last) {
  background: transparent;
  border: 1px solid #e2e8f0;
  color: #64748b;
  min-width: 2.5rem;
  height: 2.5rem;
  margin: 0 0.125rem;
  border-radius: 6px;
  transition: all 0.2s ease;
}

:deep(.custom-paginator .p-paginator-first:hover,
.custom-paginator .p-paginator-prev:hover,
.custom-paginator .p-paginator-next:hover,
.custom-paginator .p-paginator-last:hover) {
  background: #f8fafc;
  border-color: #cbd5e1;
  color: #475569;
}

:deep(.custom-paginator .p-dropdown) {
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  height: 2.5rem;
  margin-left: 1rem;
}

/* Responsive */
@media (max-width: 768px) {
  .documents-header {
    flex-direction: row;
    gap: 0.5rem;
    align-items: center;
  }

  .search-box {
    flex: 1;
    max-width: 120px;
    transition: all 0.3s ease;
    position: relative;
    z-index: 1;
  }
  
  .search-box.search-expanded {
    max-width: 200px;
    z-index: 10;
  }

  .header-actions {
    justify-content: flex-end;
    gap: 0.5rem;
    flex-shrink: 0;
    flex-direction: row-reverse;
  }
  
  .header-actions .filter-btn {
    order: 3;
  }
  
  .header-actions .view-toggle {
    order: 2;
  }
  
  .header-actions .export-btn {
    order: 1;
  }

  .filter-btn,
  .export-btn {
    min-width: 36px;
    padding: 0.375rem;
    font-size: 0.875rem;
  }
  
  .view-toggle {
    padding: 0.125rem;
  }
  
  .view-toggle .p-button {
    min-width: 36px;
    padding: 0.375rem;
    font-size: 0.875rem;
  }

  .table-header,
  .table-row {
    grid-template-columns: 1fr;
    gap: 0.5rem;
  }

  .header-cell:not(:first-child),
  .cell:not(:first-child) {
    display: none;
  }

  /* Mobile Pagination */
  .pagination-wrapper {
    margin-top: 1rem;
    padding-top: 0.75rem;
  }

  :deep(.custom-paginator) {
    justify-content: center;
  }

  :deep(.custom-paginator .p-paginator-pages .p-paginator-page,
  .custom-paginator .p-paginator-first,
  .custom-paginator .p-paginator-prev,
  .custom-paginator .p-paginator-next,
  .custom-paginator .p-paginator-last) {
    min-width: 2rem;
    height: 2rem;
    font-size: 0.875rem;
  }

  :deep(.custom-paginator .p-dropdown) {
    height: 2rem;
    font-size: 0.875rem;
    margin-left: 0.5rem;
  }
}
</style>

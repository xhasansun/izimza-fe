<template>
  <Transition name="filter-slide">
    <Card v-if="showFilters" class="filters-card">
      <template #content>
        <div class="filters-content">
          <!-- Filter Inputs -->
          <div class="filter-inputs">
            <div class="filter-group">
              <label>{{ $t('archive.filters.status') }}</label>
              <Dropdown 
                v-model="selectedStatus" 
                :options="statusOptions" 
                optionLabel="label" 
                optionValue="value"
                :placeholder="$t('archive.filters.allStatuses')"
                class="filter-dropdown"
              />
            </div>
            <div class="filter-group">
              <label>{{ $t('archive.filters.fileType') }}</label>
              <Dropdown 
                v-model="selectedType" 
                :options="typeOptions" 
                optionLabel="label" 
                optionValue="value"
                :placeholder="$t('archive.filters.allTypes')"
                class="filter-dropdown"
              />
            </div>
            <div class="filter-group">
              <label>{{ $t('archive.filters.dateRange') }}</label>
              <Calendar 
                v-model="dateRange" 
                selectionMode="range" 
                :manualInput="false"
                :placeholder="$t('archive.filters.selectDate')"
                class="filter-calendar"
              />
            </div>
          </div>
          
          <!-- Active Filters Display -->
          <div class="active-filters" v-if="hasActiveFilters">
            <span class="filters-label">{{ $t('archive.filters.activeFilters') }}:</span>
            <div class="filter-chips">
              <div v-if="selectedStatus" class="filter-chip">
                <span>{{ getStatusLabel(selectedStatus) }}</span>
                <i class="pi pi-times" @click="selectedStatus = ''"></i>
              </div>
              <div v-if="selectedType" class="filter-chip">
                <span>{{ getTypeLabel(selectedType) }}</span>
                <i class="pi pi-times" @click="selectedType = ''"></i>
              </div>
              <div v-if="dateRange && dateRange.length > 0" class="filter-chip">
                <span>{{ formatDateRange() }}</span>
                <i class="pi pi-times" @click="dateRange = null"></i>
              </div>
              <Button 
                :label="$t('archive.filters.clearAll')" 
                text 
                size="small" 
                class="clear-all-btn"
                @click="clearFilters" 
              />
            </div>
          </div>
        </div>
      </template>
    </Card>
  </Transition>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import Card from 'primevue/card'
import Dropdown from 'primevue/dropdown'
import Calendar from 'primevue/calendar'
import Button from 'primevue/button'

// Props
defineProps<{
  showFilters: boolean
}>()

// Emits
const emit = defineEmits<{
  'filters-changed': [filters: {
    status: string
    type: string
    dateRange: Date[] | null
  }]
}>()

const { t } = useI18n()

// Filter state
const selectedStatus = ref('')
const selectedType = ref('')
const dateRange = ref<Date[] | null>(null)

// Filter options
const statusOptions = computed(() => [
  { label: t('archive.statuses.signed'), value: 'signed' },
  { label: t('archive.statuses.pending'), value: 'pending' },
  { label: t('archive.statuses.expired'), value: 'expired' },
  { label: t('archive.statuses.archived'), value: 'archived' }
])

const typeOptions = computed(() => [
  { label: t('archive.fileTypes.pdf'), value: 'PDF' },
  { label: t('archive.fileTypes.doc'), value: 'DOC' },
  { label: t('archive.fileTypes.doc'), value: 'DOCX' },
  { label: t('archive.fileTypes.excel'), value: 'XLS' },
  { label: t('archive.fileTypes.excel'), value: 'XLSX' }
])

// Computed
const hasActiveFilters = computed(() => {
  return Boolean(selectedStatus.value || selectedType.value || (dateRange.value && dateRange.value.length > 0))
})

// Methods
const getStatusLabel = (status: string) => {
  const statusMap: Record<string, string> = {
    'signed': t('archive.statuses.signed'),
    'pending': t('archive.statuses.pending'),
    'expired': t('archive.statuses.expired'),
    'archived': t('archive.statuses.archived')
  }
  return statusMap[status] || status
}

const getTypeLabel = (type: string) => {
  const typeMap: Record<string, string> = {
    'PDF': t('archive.fileTypes.pdf'),
    'DOC': t('archive.fileTypes.doc'),
    'DOCX': t('archive.fileTypes.doc'),
    'XLS': t('archive.fileTypes.excel'),
    'XLSX': t('archive.fileTypes.excel')
  }
  return typeMap[type] || type
}

const formatDateRange = () => {
  if (!dateRange.value || dateRange.value.length === 0) return ''
  
  const startDate = new Date(dateRange.value[0])
  const endDate = dateRange.value[1] ? new Date(dateRange.value[1]) : startDate
  
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('tr-TR', { 
      day: '2-digit', 
      month: '2-digit', 
      year: 'numeric' 
    })
  }
  
  if (startDate.getTime() === endDate.getTime()) {
    return formatDate(startDate)
  } else {
    return `${formatDate(startDate)} - ${formatDate(endDate)}`
  }
}

const clearFilters = () => {
  selectedStatus.value = ''
  selectedType.value = ''
  dateRange.value = null
}

// Watch for changes and emit to parent
watch([selectedStatus, selectedType, dateRange], () => {
  emit('filters-changed', {
    status: selectedStatus.value,
    type: selectedType.value,
    dateRange: dateRange.value
  })
}, { deep: true })
</script>

<style scoped>
.filters-card {
  margin-bottom: 1.5rem;
  border: none;
  border-radius: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

/* Filter Transition Animations */
.filter-slide-enter-active {
  transition: all 0.3s ease-out;
  transform-origin: top;
  overflow: hidden;
}

.filter-slide-leave-active {
  transition: all 0.3s ease-out;
  transform-origin: top;
  overflow: hidden;
}

.filter-slide-enter-from {
  opacity: 0;
  transform: translateY(-20px);
  max-height: 0;
  margin-bottom: 0;
}

.filter-slide-enter-to {
  opacity: 1;
  transform: translateY(0);
  max-height: 200px;
  margin-bottom: 1.5rem;
}

.filter-slide-leave-from {
  opacity: 1;
  transform: translateY(0);
  max-height: 200px;
  margin-bottom: 1.5rem;
}

.filter-slide-leave-to {
  opacity: 0;
  transform: translateY(-10px);
  max-height: 0;
  margin-bottom: 0;
}

.filters-content {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.filter-inputs {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  align-items: end;
}

.filter-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.filter-group label {
  font-size: 0.875rem;
  font-weight: 500;
  color: #374151;
}

/* Active Filters */
.active-filters {
  padding-top: 1rem;
  border-top: 1px solid #e5e7eb;
}

.filters-label {
  font-size: 0.875rem;
  font-weight: 500;
  color: #374151;
  margin-bottom: 0.75rem;
  display: block;
}

.filter-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: center;
}

.filter-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  background: #f8f9fa;
  border: 1px solid #e9ecef;
  border-radius: 16px;
  padding: 0.25rem 0.5rem;
  font-size: 0.75rem;
  color: #495057;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  transition: all 0.2s ease;
}

.filter-chip span {
  font-weight: 500;
}

.filter-chip i {
  cursor: pointer;
  color: #6c757d;
  font-size: 0.625rem;
  padding: 0.125rem;
  border-radius: 50%;
  transition: all 0.2s ease;
}

.filter-chip i:hover {
  background: #e9ecef;
  color: #495057;
}

.clear-all-btn {
  color: #dc2626;
  font-size: 0.875rem;
  font-weight: 500;
  padding: 0.375rem 0.75rem;
  border-radius: 16px;
  transition: all 0.2s ease;
}

.clear-all-btn:hover {
  background: #fef2f2 !important;
  color: #b91c1c !important;
  transform: translateY(-1px);
  box-shadow: 0 2px 4px rgba(220, 38, 38, 0.1) !important;
}
</style>

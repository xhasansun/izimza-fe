<template>
  <DashboardLayout>
    <div class="archive-page">
      <div class="page-header">
        <div class="header-content">
          <div class="header-text">
            <h1>{{ $t('archive.title') }}</h1>
            <p>{{ $t('archive.subtitle') }}</p>
          </div>
        </div>
      </div>
      
      <!-- Filter Section Component -->
      <FilterSection 
        :show-filters="showFilters"
        @filters-changed="handleFiltersChanged"
      />
      
      <!-- Document List Component -->
      <DocumentList 
        :documents="filteredDocuments"
        :filters="currentFilters"
        @search-changed="handleSearchChanged"
        @toggle-filters="showFilters = !showFilters"
      />
    </div>
  </DashboardLayout>
</template>

<script setup lang="ts">
import { ref, computed, defineAsyncComponent } from 'vue'
import { useDashboardStore } from '@/stores/dashboard'
import Button from 'primevue/button'
import DashboardLayout from '@/layouts/DashboardLayout.vue'

// Lazy load archive components
const FilterSection = defineAsyncComponent(() => import('@/components/archive/FilterSection.vue'))
const DocumentList = defineAsyncComponent(() => import('@/components/archive/DocumentList.vue'))

const dashboardStore = useDashboardStore()

// Reactive state
const showFilters = ref(false)
const searchQuery = ref('')
const currentFilters = ref({
  status: '',
  type: '',
  dateRange: null as Date[] | null
})

// Event handlers
const handleFiltersChanged = (filters: { status: string; type: string; dateRange: Date[] | null }) => {
  currentFilters.value = filters
}

const handleSearchChanged = (query: string) => {
  searchQuery.value = query
}

// Computed
const filteredDocuments = computed(() => {
  let docs = dashboardStore.recentDocuments.map(doc => ({
    ...doc,
    id: doc.id.toString() // Convert number to string for compatibility
  }))
  
  // Search filter
  if (searchQuery.value) {
    docs = docs.filter(doc => 
      doc.name.toLowerCase().includes(searchQuery.value.toLowerCase())
    )
  }
  
  // Status filter
  if (currentFilters.value.status) {
    docs = docs.filter(doc => doc.status === currentFilters.value.status)
  }
  
  // Type filter
  if (currentFilters.value.type) {
    docs = docs.filter(doc => doc.type === currentFilters.value.type)
  }
  
  // Date range filter
  if (currentFilters.value.dateRange && currentFilters.value.dateRange.length > 0) {
    const startDate = currentFilters.value.dateRange[0]
    const endDate = currentFilters.value.dateRange[1] || currentFilters.value.dateRange[0]
    
    docs = docs.filter(doc => {
      const docDate = new Date(doc.date)
      const filterStartDate = new Date(startDate)
      const filterEndDate = new Date(endDate)
      
      docDate.setHours(0, 0, 0, 0)
      filterStartDate.setHours(0, 0, 0, 0)
      filterEndDate.setHours(23, 59, 59, 999)
      
      return docDate >= filterStartDate && docDate <= filterEndDate
    })
  }
  
  return docs
})
</script>

<style scoped>
.page-header {
  margin-bottom: 2rem;
}

.header-text h1 {
  margin: 0 0 0.5rem 0;
  font-size: 2rem;
  font-weight: 700;
  color: #1e293b;
}

.header-text p {
  margin: 0;
  color: #64748b;
  font-size: 1rem;
}

/* Responsive */
@media (max-width: 768px) {
  .header-text h1 {
    font-size: 1.5rem;
  }
}
</style>

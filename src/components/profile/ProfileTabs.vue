<template>
  <div class="profile-tabs">
    <div class="tabs-container">
      <div class="tabs-nav">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          :class="['tab-button', { active: activeTab === tab.id }]"
          @click="$emit('tab-changed', tab.id)"
        >
          <i :class="tab.icon"></i>
          <span>{{ tab.label }}</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Tab {
  id: string
  label: string
  icon: string
}

defineProps<{
  activeTab: string
  tabs: Tab[]
}>()

defineEmits<{
  'tab-changed': [tabId: string]
}>()
</script>

<style scoped>
.profile-tabs {
  margin-bottom: 2rem;
}

.tabs-container {
  background: white;
  border-radius: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  padding: 0.5rem;
}

.tabs-nav {
  display: flex;
  gap: 0.25rem;
  overflow-x: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
  justify-content: flex-start;
  scroll-behavior: smooth;
}

.tabs-nav::-webkit-scrollbar {
  display: none;
}

.tab-button {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  border: 1px solid transparent;
  background: transparent;
  color: #64748b;
  font-size: 0.8125rem;
  font-weight: 500;
  border-radius: 12px;
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
  white-space: nowrap;
  min-width: fit-content;
  flex-shrink: 0;
}

.tab-button:hover {
  background: #f8fafc;
  color: #475569;
}

.tab-button.active {
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
  color: #081e52;
  border: 1px solid #cbd5e1;
  font-weight: 600;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.tab-button.active:hover {
  background: linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%);
  color: #081e52;
}

.tab-button i {
  font-size: 1rem;
}

/* Removed English-specific styles - using same size for both languages */

/* Desktop - center tabs if they fit */
@media (min-width: 1200px) {
  .tabs-nav {
    justify-content: center;
  }
}

/* Tablet and smaller - enable horizontal scroll */
@media (max-width: 1199px) {
  .tabs-nav {
    justify-content: flex-start;
    padding-left: 0.5rem;
    padding-right: 0.5rem;
  }
  
  .tabs-container {
    position: relative;
  }
  
  /* Add subtle fade effect at edges to indicate scrollability */
  .tabs-container::before,
  .tabs-container::after {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    width: 20px;
    pointer-events: none;
    z-index: 1;
  }
  
  .tabs-container::before {
    left: 0;
    background: linear-gradient(to right, rgba(255,255,255,0.9), transparent);
    border-radius: 16px 0 0 16px;
  }
  
  .tabs-container::after {
    right: 0;
    background: linear-gradient(to left, rgba(255,255,255,0.9), transparent);
    border-radius: 0 16px 16px 0;
  }
}

/* Responsive */
@media (max-width: 768px) {
  .tabs-container {
    padding: 0.1875rem; /* Slightly increased to give more breathing room */
    margin: 0 -0.5rem;
    border-radius: 12px;
  }
  
  /* Remove fade effects on mobile since we show icons only */
  .tabs-container::before,
  .tabs-container::after {
    display: none;
  }
  
  .tabs-nav {
    justify-content: space-around;
    padding-left: 0;
    padding-right: 0;
    gap: 0.125rem; /* Reduced gap between tabs */
  }
  
  .tab-button {
    padding: 0.375rem 0.5rem; /* Further reduced padding for tighter fit */
    font-size: 0.75rem;
    /* flex: 1; removed to allow natural sizing */
    justify-content: center;
    min-width: auto;
    border-radius: 6px; /* Even smaller border radius */
    margin: 0.0625rem; /* Small margin to prevent overflow */
  }
  
  .tab-button span {
    display: none;
  }
  
  .tab-button i {
    font-size: 1rem; /* Slightly smaller icon */
  }
}
</style>

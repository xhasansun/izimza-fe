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
  justify-content: center;
}

.tabs-nav::-webkit-scrollbar {
  display: none;
}

.tab-button {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.25rem;
  border: 1px solid transparent;
  background: transparent;
  color: #64748b;
  font-size: 0.875rem;
  font-weight: 600;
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

/* Responsive */
@media (max-width: 768px) {
  .tabs-container {
    padding: 0.25rem;
    margin: 0 -0.5rem;
    border-radius: 12px;
  }
  
  .tab-button {
    padding: 0.625rem 1rem;
    font-size: 0.8125rem;
  }
  
  .tab-button span {
    display: none;
  }
  
  .tab-button i {
    font-size: 1.125rem;
  }
}

@media (max-width: 480px) {
  .tabs-nav {
    justify-content: space-around;
  }
  
  .tab-button {
    flex: 1;
    justify-content: center;
    min-width: auto;
  }
}
</style>

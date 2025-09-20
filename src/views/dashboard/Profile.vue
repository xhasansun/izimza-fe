<template>
  <DashboardLayout>
    <div class="profile-page">
      <div class="page-header">
        <div class="header-content">
          <div class="header-text">
            <h1>Profil</h1>
            <p>Hesap bilgilerinizi ve uygulama ayarlarınızı yönetin</p>
          </div>
        </div>
      </div>

      <div class="profile-content">
        <!-- Profile Tabs -->
        <ProfileTabs 
          :active-tab="activeTab"
          :tabs="tabs"
          @tab-changed="handleTabChange"
        />

        <!-- Tab Content -->
        <div class="tab-content">
          <ProfileInfo v-if="activeTab === 'profile'" />
          <SignatureSettings v-else-if="activeTab === 'signature'" />
          <SubscriptionBilling v-else-if="activeTab === 'billing'" />
          <RegisteredRecipients v-else-if="activeTab === 'recipients'" />
          <RegisteredEYPRecipients v-else-if="activeTab === 'eyp-recipients'" />
          <EYPDefinitions v-else-if="activeTab === 'eyp-definitions'" />
        </div>
      </div>
    </div>
  </DashboardLayout>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import DashboardLayout from '@/layouts/DashboardLayout.vue'

// Import profile components
import ProfileTabs from '@/components/profile/ProfileTabs.vue'
import ProfileInfo from '@/components/profile/ProfileInfo.vue'
import SignatureSettings from '@/components/profile/SignatureSettings.vue'
import SubscriptionBilling from '@/components/profile/SubscriptionBilling.vue'
import RegisteredRecipients from '@/components/profile/RegisteredRecipients.vue'
import RegisteredEYPRecipients from '@/components/profile/RegisteredEYPRecipients.vue'
import EYPDefinitions from '@/components/profile/EYPDefinitions.vue'

// Tab management with localStorage persistence
const STORAGE_KEY = 'izimza_profile_active_tab'

const activeTab = ref('profile')

const tabs = [
  { id: 'profile', label: 'Profil', icon: 'pi pi-user' },
  { id: 'signature', label: 'İmza Ayarları', icon: 'pi pi-pen-to-square' },
  { id: 'billing', label: 'Abonelik & Fatura', icon: 'pi pi-credit-card' },
  { id: 'recipients', label: 'Kayıtlı Alıcılar', icon: 'pi pi-users' },
  { id: 'eyp-recipients', label: 'Kayıtlı EYP Alıcıları', icon: 'pi pi-user-plus' },
  { id: 'eyp-definitions', label: 'EYP Tanımlamaları', icon: 'pi pi-cog' }
]

// Methods
const handleTabChange = (tabId: string) => {
  activeTab.value = tabId
}

// Load saved tab from localStorage on mount
onMounted(() => {
  const savedTab = localStorage.getItem(STORAGE_KEY)
  if (savedTab && tabs.some(tab => tab.id === savedTab)) {
    activeTab.value = savedTab
  }
})

// Save active tab to localStorage whenever it changes
watch(activeTab, (newTab) => {
  localStorage.setItem(STORAGE_KEY, newTab)
})
</script>

<style scoped>
.profile-page {
  max-width: 1200px;
  margin: 0 auto;
}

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

.profile-content {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.tab-content {
  margin-top: 0;
}

/* Responsive */
@media (max-width: 768px) {
  .header-text h1 {
    font-size: 1.5rem;
  }
  
  .profile-page {
    padding: 0;
  }
}
</style>

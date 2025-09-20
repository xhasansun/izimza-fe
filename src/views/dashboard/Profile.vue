<template>
  <DashboardLayout>
    <div class="profile-page">
      <div class="page-header">
        <div class="header-content">
          <div class="header-text">
            <h1>{{ $t('profile.title') }}</h1>
            <p>{{ $t('profile.subtitle') }}</p>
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
import { ref, onMounted, watch, computed, defineAsyncComponent } from 'vue'
import { useI18n } from 'vue-i18n'
import DashboardLayout from '@/layouts/DashboardLayout.vue'

// Keep ProfileTabs sync (small, needed for navigation)
import ProfileTabs from '@/components/profile/ProfileTabs.vue'

// Lazy load heavy profile components
const ProfileInfo = defineAsyncComponent(() => import('@/components/profile/ProfileInfo.vue'))
const SignatureSettings = defineAsyncComponent(() => import('@/components/profile/SignatureSettings.vue'))
const SubscriptionBilling = defineAsyncComponent(() => import('@/components/profile/SubscriptionBilling.vue'))
const RegisteredRecipients = defineAsyncComponent(() => import('@/components/profile/RegisteredRecipients.vue'))
const RegisteredEYPRecipients = defineAsyncComponent(() => import('@/components/profile/RegisteredEYPRecipients.vue'))
const EYPDefinitions = defineAsyncComponent(() => import('@/components/profile/EYPDefinitions.vue'))

const { t } = useI18n()

// Tab management with localStorage persistence
const STORAGE_KEY = 'izimza_profile_active_tab'

const activeTab = ref('profile')

const tabs = computed(() => [
  { id: 'profile', label: t('profile.tabs.profile'), icon: 'pi pi-user' },
  { id: 'signature', label: t('profile.tabs.signature'), icon: 'pi pi-pen-to-square' },
  { id: 'billing', label: t('profile.tabs.billing'), icon: 'pi pi-credit-card' },
  { id: 'recipients', label: t('profile.tabs.recipients'), icon: 'pi pi-users' },
  { id: 'eyp-recipients', label: t('profile.tabs.eypRecipients'), icon: 'pi pi-user-plus' },
  { id: 'eyp-definitions', label: t('profile.tabs.eypDefinitions'), icon: 'pi pi-cog' }
])

// Methods
const handleTabChange = (tabId: string) => {
  activeTab.value = tabId
}

// Load saved tab from localStorage on mount
onMounted(() => {
  const savedTab = localStorage.getItem(STORAGE_KEY)
  if (savedTab && tabs.value.some((tab: any) => tab.id === savedTab)) {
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
  overflow-x: hidden; /* Prevent horizontal scroll */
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

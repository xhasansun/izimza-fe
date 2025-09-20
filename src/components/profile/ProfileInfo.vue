<template>
  <div class="profile-info-container">
    <!-- Profile Header Card - Full Width -->
    <Card class="profile-header-card">
      <template #content>
        <div class="profile-header">
          <div class="avatar-section">
            <Avatar 
              :image="userInfo.avatar" 
              class="profile-avatar"
              shape="circle"
              size="xlarge"
            />
            <Button 
              icon="pi pi-camera" 
              class="change-avatar-btn"
              rounded
              text
              size="small"
              @click="changeAvatar"
            />
          </div>
          
          <div class="user-details">
            <div class="user-main">
              <h2>{{ userInfo.name }}</h2>
              <span class="user-email">{{ userInfo.email }}</span>
              <Button 
                :label="$t('profile.info.edit')" 
                icon="pi pi-pencil" 
                class="edit-profile-btn"
                outlined
                size="small"
                @click="toggleEdit"
              />
            </div>
          </div>
        </div>
      </template>
    </Card>

    <!-- Two Column Layout -->
    <div class="two-column-layout">
      <!-- Left Column - Personal Information -->
      <Card class="info-card">
        <template #header>
          <div class="card-header">
            <h3>{{ $t('profile.info.personalInfo') }}</h3>
          </div>
        </template>
        <template #content>
          <div class="info-form">
            <div class="form-grid">
              <div class="form-group">
                <label>{{ $t('profile.info.firstName') }}</label>
                <InputText 
                  v-model="formData.firstName" 
                  :disabled="!isEditing"
                  class="form-input"
                />
              </div>
              
              <div class="form-group">
                <label>{{ $t('profile.info.lastName') }}</label>
                <InputText 
                  v-model="formData.lastName" 
                  :disabled="!isEditing"
                  class="form-input"
                />
              </div>
              
              <div class="form-group">
                <label>{{ $t('profile.info.phone') }}</label>
                <InputText 
                  v-model="formData.phone" 
                  :disabled="!isEditing"
                  class="form-input"
                />
              </div>
            </div>
          </div>
        </template>
      </Card>

      <!-- Right Column - Security -->
      <Card class="info-card">
        <template #header>
          <div class="card-header">
            <h3>{{ $t('profile.info.security') }}</h3>
          </div>
        </template>
        <template #content>
          <div class="security-section">
            <div class="security-item">
              <div class="security-info">
                <h4>{{ $t('profile.info.changePassword') }}</h4>
                <p>{{ $t('profile.info.lastChanged') }}: 15 Ocak 2024</p>
              </div>
              <Button 
                :label="$t('profile.info.change')" 
                icon="pi pi-key" 
                outlined
                size="small"
                @click="changePassword"
              />
            </div>
          </div>
        </template>
      </Card>
    </div>

    <!-- Action Buttons -->
    <div v-if="isEditing" class="form-actions">
      <Button 
        label="İptal" 
        text 
        class="cancel-btn"
        @click="cancelEdit"
      />
      <Button 
        label="Kaydet" 
        icon="pi pi-check" 
        class="save-btn"
        @click="saveProfile"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import Card from 'primevue/card'
import Button from 'primevue/button'
import Avatar from 'primevue/avatar'
import InputText from 'primevue/inputtext'

// Mock data
const userInfo = ref({
  name: 'Hasan Sun',
  email: 'xhasansun@gmail.com',
  avatar: 'https://png.pngtree.com/png-clipart/20230927/original/pngtree-man-avatar-image-for-profile-png-image_13001877.png'
})

const isEditing = ref(false)

const formData = reactive({
  firstName: 'Hasan',
  lastName: 'Sun',
  phone: '0(545) 210-3321'
})

// Methods
const toggleEdit = () => {
  isEditing.value = !isEditing.value
}

const cancelEdit = () => {
  isEditing.value = false
  // Reset form data
  formData.firstName = 'Hasan'
  formData.lastName = 'Sun'
  formData.phone = '0(545) 210-3321'
}

const saveProfile = () => {
  // Save logic here
  console.log('Saving profile:', formData)
  isEditing.value = false
}

const changeAvatar = () => {
  console.log('Change avatar clicked')
}

const changePassword = () => {
  console.log('Change password clicked')
}
</script>

<style scoped>
.profile-info-container {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  overflow-x: hidden; /* Prevent horizontal scroll */
}

/* Profile Header Card */
.profile-header-card {
  border: none;
  border-radius: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.profile-header {
  display: flex;
  gap: 2rem;
  align-items: flex-start;
}

.avatar-section {
  position: relative;
  flex-shrink: 0;
}

.profile-avatar {
  width: 120px;
  height: 120px;
  border: 4px solid #f1f5f9;
}

.change-avatar-btn {
  position: absolute;
  bottom: 0;
  right: 0;
  background: #081e52;
  color: white;
  width: 36px;
  height: 36px;
  border: 3px solid white;
}

.change-avatar-btn:hover {
  background: #0a2463 !important;
  color: white !important;
}

.user-details {
  flex: 1;
}

.user-main {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.user-main h2 {
  margin: 0;
  font-size: 1.75rem;
  font-weight: 700;
  color: #1e293b;
}

.user-email {
  color: #64748b;
  font-size: 1rem;
  margin-bottom: 1rem;
}

.edit-profile-btn {
  border-color: #081e52;
  color: #081e52;
  align-self: flex-start;
}

.edit-profile-btn:hover {
  background: #081e52 !important;
  border-color: #081e52 !important;
  color: white !important;
}

/* Two Column Layout */
.two-column-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}

/* Info Cards */
.info-card {
  border: none;
  border-radius: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.card-header {
  padding: 1.5rem 1.5rem 0 1.5rem;
}

.card-header h3 {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 600;
  color: #1e293b;
}

.info-form {
  padding: 1.5rem;
}

.form-grid {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-group label {
  font-size: 0.875rem;
  font-weight: 500;
  color: #374151;
}

.form-input {
  width: 100%;
}

.form-input:disabled {
  background: #f8fafc;
  border-color: #e2e8f0;
  color: #64748b;
}

/* Security Section */
.security-section {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.security-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  transition: all 0.2s ease;
}

.security-item:hover {
  border-color: #cbd5e1;
  background: #f8fafc;
}

.security-info h4 {
  margin: 0 0 0.25rem 0;
  font-size: 0.875rem;
  font-weight: 600;
  color: #1e293b;
}

.security-info p {
  margin: 0;
  font-size: 0.75rem;
  color: #64748b;
}

/* Form Actions */
.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  padding: 1rem;
  background: white;
  border-radius: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.cancel-btn {
  color: #64748b;
}

.save-btn {
  background: #081e52;
  border-color: #081e52;
}

.save-btn:hover {
  background: #0a2463 !important;
  border-color: #0a2463 !important;
}

/* Responsive */
@media (max-width: 768px) {
  .profile-header {
    flex-direction: column;
    text-align: center;
    gap: 1.5rem;
    align-items: center;
  }
  
  .user-details {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  
  .user-main {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
  }
  
  .user-main h2 {
    text-align: center;
  }
  
  .user-email {
    text-align: center;
  }
  
  .edit-profile-btn {
    align-self: center;
  }
  
  .two-column-layout {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  
  .security-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }
  
  .security-info h4 {
    font-size: 0.875rem;
  }
  
  .security-info p {
    font-size: 0.75rem;
  }
}
</style>

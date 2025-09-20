<template>
  <div class="eyp-definitions-container">
    <!-- Header with Edit Button -->
    <div class="eyp-header">
      <div class="header-text">
        <h3>{{ $t('profile.eypDefinitions.title') }}</h3>
        <p>{{ $t('profile.eypDefinitions.description') }}</p>
      </div>
      <Button 
        :label="$t('profile.info.edit')" 
        icon="pi pi-pencil" 
        outlined
        size="small"
        @click="toggleEdit"
      />
    </div>

    <!-- Creator Information Card -->
    <Card class="eyp-card">
      <template #header>
        <div class="card-header">
          <h4>{{ $t('profile.eypDefinitions.creatorInfo') }}</h4>
        </div>
      </template>
      <template #content>
        <div class="creator-form">
          <div class="form-row">
            <div class="form-group">
              <label>{{ $t('profile.eypDefinitions.type') }}</label>
              <Dropdown 
                v-model="creatorData.type" 
                :options="typeOptions" 
                optionLabel="label" 
                optionValue="value"
                :disabled="!isEditing"
                class="form-input"
              />
            </div>
            
            <div class="form-group">
              <label>{{ $t('profile.eypDefinitions.tckn') }}</label>
              <InputText 
                v-model="creatorData.tckn" 
                :disabled="!isEditing"
                class="form-input"
              />
            </div>
          </div>
          
          <div class="form-row">
            <div class="form-group">
              <label>{{ $t('profile.eypDefinitions.firstName') }}</label>
              <InputText 
                v-model="creatorData.firstName" 
                :disabled="!isEditing"
                class="form-input"
              />
            </div>
            
            <div class="form-group">
              <label>{{ $t('profile.eypDefinitions.lastName') }}</label>
              <InputText 
                v-model="creatorData.lastName" 
                :disabled="!isEditing"
                class="form-input"
              />
            </div>
          </div>
        </div>
      </template>
    </Card>

    <!-- Contact Information Card -->
    <Card class="eyp-card">
      <template #header>
        <div class="card-header">
          <h4>{{ $t('profile.eypDefinitions.contactInfo') }}</h4>
        </div>
      </template>
      <template #content>
        <div class="contact-form">
          <div class="form-row">
            <div class="form-group">
              <label>{{ $t('profile.eypDefinitions.phone') }}</label>
              <InputText 
                v-model="contactData.phone" 
                :disabled="!isEditing"
                class="form-input"
              />
            </div>
            
            <div class="form-group">
              <label>{{ $t('profile.eypDefinitions.phone2') }}</label>
              <InputText 
                v-model="contactData.phone2" 
                :disabled="!isEditing"
                class="form-input"
              />
            </div>
          </div>
          
          <div class="form-row">
            <div class="form-group">
              <label>{{ $t('profile.eypDefinitions.email') }}</label>
              <InputText 
                v-model="contactData.email" 
                :disabled="!isEditing"
                class="form-input"
              />
            </div>
            
            <div class="form-group">
              <label>{{ $t('profile.eypDefinitions.fax') }}</label>
              <InputText 
                v-model="contactData.fax" 
                :disabled="!isEditing"
                class="form-input"
              />
            </div>
          </div>
          
          <div class="form-row">
            <div class="form-group full-width">
              <label>{{ $t('profile.eypDefinitions.address') }}</label>
              <Textarea 
                v-model="contactData.address" 
                :disabled="!isEditing"
                class="form-input"
                rows="3"
              />
            </div>
          </div>
          
          <div class="form-row">
            <div class="form-group">
              <label>{{ $t('profile.eypDefinitions.district') }}</label>
              <InputText 
                v-model="contactData.district" 
                :disabled="!isEditing"
                class="form-input"
              />
            </div>
            
            <div class="form-group">
              <label>{{ $t('profile.eypDefinitions.city') }}</label>
              <InputText 
                v-model="contactData.city" 
                :disabled="!isEditing"
                class="form-input"
              />
            </div>
          </div>
          
          <div class="form-row">
            <div class="form-group">
              <label>{{ $t('profile.eypDefinitions.country') }}</label>
              <InputText 
                v-model="contactData.country" 
                :disabled="!isEditing"
                class="form-input"
              />
            </div>
            
            <div class="form-group">
              <label>{{ $t('profile.eypDefinitions.website') }}</label>
              <InputText 
                v-model="contactData.website" 
                :disabled="!isEditing"
                class="form-input"
              />
            </div>
          </div>
        </div>
      </template>
    </Card>

    <!-- Action Buttons -->
    <div v-if="isEditing" class="form-actions">
      <Button 
        :label="$t('profile.info.cancel')" 
        text 
        class="cancel-btn"
        @click="cancelEdit"
      />
      <Button 
        :label="$t('profile.info.save')" 
        icon="pi pi-check" 
        class="save-btn"
        @click="saveDefinitions"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import Card from 'primevue/card'
import Button from 'primevue/button'
import InputText from 'primevue/inputtext'
import Textarea from 'primevue/textarea'
import Dropdown from 'primevue/dropdown'

// Reactive state
const isEditing = ref(false)

const typeOptions = [
  { label: 'Gerçek Şahıs', value: 'individual' },
  { label: 'Tüzel Kişi', value: 'corporate' }
]

const creatorData = reactive({
  type: 'individual',
  firstName: 'hasan',
  lastName: 'sun',
  tckn: '12312312332'
})

const contactData = reactive({
  phone: '',
  phone2: '',
  email: '',
  fax: '',
  address: '',
  district: '',
  city: '',
  country: '',
  website: ''
})

// Methods
const toggleEdit = () => {
  isEditing.value = !isEditing.value
}

const cancelEdit = () => {
  isEditing.value = false
  // Reset form data to original values
  resetFormData()
}

const saveDefinitions = () => {
  console.log('Saving EYP definitions:', { creatorData, contactData })
  isEditing.value = false
}

const resetFormData = () => {
  // Reset to original mock data
  creatorData.type = 'individual'
  creatorData.firstName = 'hasan'
  creatorData.lastName = 'sun'
  creatorData.tckn = '12312312332'
  
  contactData.phone = ''
  contactData.phone2 = ''
  contactData.email = ''
  contactData.fax = ''
  contactData.address = ''
  contactData.district = ''
  contactData.city = ''
  contactData.country = ''
  contactData.website = ''
}
</script>

<style scoped>
.eyp-definitions-container {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  overflow-x: hidden; /* Prevent horizontal scroll */
}

/* Header */
.eyp-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
}

.header-text h3 {
  margin: 0 0 0.5rem 0;
  font-size: 1.5rem;
  font-weight: 600;
  color: #1e293b;
}

.header-text p {
  margin: 0;
  font-size: 0.875rem;
  color: #64748b;
  line-height: 1.5;
}

/* Cards */
.eyp-card {
  border: none;
  border-radius: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.card-header {
  padding: 1.5rem 1.5rem 0 1.5rem;
}

.card-header h4 {
  margin: 0;
  font-size: 1.125rem;
  font-weight: 600;
  color: #1e293b;
}

/* Forms */
.creator-form,
.contact-form {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-group.full-width {
  grid-column: 1 / -1;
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
  .eyp-header {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .form-row {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  
  .form-group.full-width {
    grid-column: 1;
  }
  
  .creator-form,
  .contact-form {
    padding: 1rem;
    gap: 1rem;
  }
}
</style>

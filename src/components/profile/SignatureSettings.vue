<template>
  <div class="signature-settings-container">
    <!-- Mobile Signature Card -->
    <Card class="settings-card">
      <template #header>
        <div class="card-header">
          <h3>{{ $t('profile.signature.mobileSignatureInfo') }}</h3>
          <Button 
            :label="$t('profile.info.edit')" 
            icon="pi pi-pencil" 
            outlined
            size="small"
            @click="toggleMobileEdit"
          />
        </div>
      </template>
      <template #content>
        <div class="mobile-signature-form">
          <div class="form-grid">
            <div class="form-group">
              <label>{{ $t('profile.signature.mobileSignatureNumber') }}</label>
              <InputText 
                v-model="mobileSignatureData.phoneNumber" 
                :disabled="!isMobileEditing"
                class="form-input"
                placeholder="0(545) 210-3321"
              />
            </div>
            
            <div class="form-group">
              <label>{{ $t('profile.signature.mobileSignatureOperator') }}</label>
              <Dropdown 
                v-model="mobileSignatureData.operator" 
                :options="operatorOptions" 
                optionLabel="label" 
                optionValue="value"
                :disabled="!isMobileEditing"
                class="form-input"
                placeholder="Turkcell"
              />
            </div>
          </div>
          
          <div v-if="isMobileEditing" class="form-actions">
            <Button 
              :label="$t('profile.info.cancel')" 
              text 
              @click="cancelMobileEdit"
            />
            <Button 
              :label="$t('profile.info.save')" 
              icon="pi pi-check" 
              class="save-btn"
              @click="saveMobileSignature"
            />
          </div>
        </div>
      </template>
    </Card>


    <!-- Signature Preview Card - Compact -->
    <Card class="settings-card">
      <template #header>
        <div class="card-header">
          <h3>{{ $t('profile.signature.defaultSignatureText') }}</h3>
        </div>
      </template>
      <template #content>
        <div class="signature-compact-section">
          <!-- Signature Preview and Controls in one row -->
          <div class="signature-main-row">
            <div class="signature-preview-compact">
              <div class="signature-content-small">
                <span class="signature-name">{{ signatureData.name }}</span>
                <span class="signature-title">{{ signatureData.title }}</span>
                <span class="signature-date">{{ signatureData.date }}</span>
              </div>
            </div>
            
            <div class="signature-controls-compact">
              <div class="control-grid">
                <Button icon="pi pi-angle-up" text class="control-btn-small" />
                <Button icon="pi pi-angle-right" text class="control-btn-small" />
                <Button icon="pi pi-angle-down" text class="control-btn-small" />
                <Button icon="pi pi-angle-left" text class="control-btn-small" />
              </div>
            </div>
          </div>
          
          <!-- Bottom info row -->
          <div class="signature-info-row">
            <div class="preview-info-compact">
              <span class="preview-name">{{ signatureData.name }}</span>
              <span class="preview-title">{{ signatureData.title }}</span>
              <span class="preview-date">{{ signatureData.date }}</span>
            </div>
            
            <div class="signature-placement-compact">
              <Dropdown 
                v-model="signaturePlacement" 
                :options="placementOptions" 
                optionLabel="label" 
                optionValue="value"
                :disabled="true"
                class="placement-dropdown-small"
              />
            </div>
          </div>
        </div>
      </template>
    </Card>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import Card from 'primevue/card'
import Button from 'primevue/button'
import InputText from 'primevue/inputtext'
import Dropdown from 'primevue/dropdown'

// Reactive state
const isMobileEditing = ref(false)

const mobileSignatureData = reactive({
  phoneNumber: '0(545) 210-3321',
  operator: 'turkcell'
})

const operatorOptions = [
  { label: 'Turkcell', value: 'turkcell' },
  { label: 'Vodafone', value: 'vodafone' },
  { label: 'Türk Telekom', value: 'turktelekom' }
]

const signatureData = reactive({
  name: 'Hasan Sun',
  title: 'E-İmzalıdır.',
  date: '20.09.2025'
})

const signaturePlacement = ref('last-page')

const placementOptions = [
  { label: 'Son sayfaya yerleştir', value: 'last-page' },
  { label: 'İlk sayfaya yerleştir', value: 'first-page' },
  { label: 'Her sayfaya yerleştir', value: 'all-pages' }
]

// Methods
const toggleMobileEdit = () => {
  isMobileEditing.value = !isMobileEditing.value
}

const cancelMobileEdit = () => {
  isMobileEditing.value = false
  // Reset data
  mobileSignatureData.phoneNumber = '0(545) 210-3321'
  mobileSignatureData.operator = 'turkcell'
}

const saveMobileSignature = () => {
  console.log('Saving mobile signature:', mobileSignatureData)
  isMobileEditing.value = false
}
</script>

<style scoped>
.signature-settings-container {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  overflow-x: hidden; /* Prevent horizontal scroll */
}

/* Settings Cards */
.settings-card {
  border: none;
  border-radius: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 1.5rem 0 1.5rem;
}

.card-header h3 {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 600;
  color: #1e293b;
}

/* Mobile Signature Form */
.mobile-signature-form {
  padding: 1.5rem;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 1.5rem;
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
  background: #f8fafc !important;
  border-color: #e2e8f0 !important;
  color: #64748b !important;
}

/* Ensure consistent disabled styling for both InputText and Dropdown */
.form-input:disabled,
.form-input[disabled] {
  background: #f8fafc !important;
  border-color: #e2e8f0 !important;
  color: #64748b !important;
  opacity: 1 !important;
}

/* Specific styling for disabled Dropdown */
:deep(.p-dropdown:disabled) {
  background: #f8fafc !important;
  border-color: #e2e8f0 !important;
  color: #64748b !important;
  opacity: 1 !important;
}

:deep(.p-dropdown:disabled .p-dropdown-label) {
  color: #64748b !important;
}

:deep(.p-dropdown:disabled .p-dropdown-trigger) {
  color: #64748b !important;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  padding-top: 1rem;
  border-top: 1px solid #e2e8f0;
}

.save-btn {
  background: #081e52;
  border-color: #081e52;
}

.save-btn:hover {
  background: #0a2463 !important;
  border-color: #0a2463 !important;
}

/* PDF Signature Section */
.pdf-signature-section {
  padding: 1.5rem;
}

.upload-area {
  border: 2px dashed #cbd5e1;
  border-radius: 12px;
  padding: 3rem;
  text-align: center;
  transition: all 0.2s ease;
  cursor: pointer;
}

.upload-area:hover {
  border-color: #081e52;
  background: #f8fafc;
}

.upload-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.upload-icon {
  font-size: 2rem;
  color: #64748b;
}

.upload-placeholder p {
  margin: 0;
  color: #64748b;
  font-size: 1rem;
  font-weight: 500;
}

/* Compact Signature Section */
.signature-compact-section {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.signature-main-row {
  display: flex;
  gap: 1.5rem;
  align-items: center;
}

.signature-preview-compact {
  flex: 1;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 1rem;
  min-height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.signature-content-small {
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
  text-align: center;
}

.signature-name {
  font-weight: 600;
  color: #1e293b;
  font-size: 0.875rem;
}

.signature-title {
  color: #64748b;
  font-size: 0.75rem;
}

.signature-date {
  color: #64748b;
  font-size: 0.75rem;
}

.signature-controls-compact {
  flex-shrink: 0;
}

.control-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.25rem;
}

.control-btn-small {
  width: 32px;
  height: 32px;
  border-radius: 6px;
  color: #64748b;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
}

.control-btn-small:hover {
  background: #081e52 !important;
  color: white !important;
  border-color: #081e52 !important;
}

.signature-info-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem;
  background: #f8fafc;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
}

.preview-info-compact {
  display: flex;
  gap: 0.5rem;
  align-items: center;
}

.preview-name {
  font-weight: 600;
  color: #ef4444;
  font-size: 0.75rem;
}

.preview-title {
  color: #ef4444;
  font-size: 0.75rem;
}

.preview-date {
  color: #ef4444;
  font-size: 0.75rem;
}

.signature-placement-compact {
  flex-shrink: 0;
}

.placement-dropdown-small {
  width: 180px;
  font-size: 0.875rem;
}

.placement-dropdown-small:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}


/* Responsive */
@media (max-width: 768px) {
  .form-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  
  .upload-area {
    padding: 2rem 1rem;
  }
  
  .signature-main-row {
    flex-direction: column;
    gap: 1rem;
  }
  
  .signature-info-row {
    flex-direction: column;
    gap: 0.75rem;
    align-items: flex-start;
  }
  
  .preview-info-compact {
    flex-direction: column;
    gap: 0.25rem;
    align-items: center;
    text-align: center;
    width: 100%;
  }
  
  .placement-dropdown-small {
    width: 100%;
  }
}
</style>

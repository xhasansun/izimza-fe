<template>
  <div class="login-mode-content">
    <div class="form-group">
      <label for="operator" class="form-label">Operatör</label>
      <Dropdown
        id="operator"
        v-model="selectedOperator"
        :options="operators"
        optionLabel="label"
        optionValue="value"
        placeholder="Operatör seçiniz"
        class="form-input"
        :class="{ 'p-invalid': operatorError }"
        @change="validateOperator"
      />
      <small v-if="operatorError" class="p-error">{{ operatorError }}</small>
    </div>

    <div class="form-group">
      <label for="phoneNumber" class="form-label">Telefon Numarası</label>
      <InputText
        id="phoneNumber"
        v-model="phoneNumber"
        type="tel"
        placeholder="5XX XXX XXXX"
        :class="{ 'p-invalid': phoneError }"
        class="form-input"
        maxlength="10"
        required
        @blur="validatePhoneNumber"
        @input="validatePhoneNumber"
      />
      <small v-if="phoneError" class="p-error">{{ phoneError }}</small>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, watch, ref } from 'vue'
import InputText from 'primevue/inputtext'
import Dropdown from 'primevue/dropdown'

// Props
defineProps<{
  operators: Array<{ value: string; label: string }>
}>()

// Emits
const emit = defineEmits<{
  'form-valid': [valid: boolean]
}>()

// Simple reactive form data
const selectedOperator = ref('')
const phoneNumber = ref('')

// Simple validation
const operatorError = ref('')
const phoneError = ref('')

// Generic validation helper
const validateField = async (fieldName: 'selectedOperator' | 'phoneNumber', value: string) => {
  try {
    const { mobileLoginSchema } = await import('@/schemas/auth/loginSchema')
    
    // Dinamik field validation
    await mobileLoginSchema.fields[fieldName].validate(value)
    
    // Başarılı - hatayı temizle
    if (fieldName === 'selectedOperator') operatorError.value = ''
    if (fieldName === 'phoneNumber') phoneError.value = ''
    
  } catch (error: any) {
    // Hata - ilgili error ref'e ata
    if (fieldName === 'selectedOperator') operatorError.value = error.message
    if (fieldName === 'phoneNumber') phoneError.value = error.message
  }
}

// Wrapper fonksiyonlar - tek satır
const validateOperator = () => validateField('selectedOperator', selectedOperator.value)
const validatePhoneNumber = () => validateField('phoneNumber', phoneNumber.value)

// Tüm formu validate et (submit sırasında kullanılacak)
const validateForm = async () => {
  try {
    const { mobileLoginSchema } = await import('@/schemas/auth/loginSchema')
    
    await mobileLoginSchema.validate({
      selectedOperator: selectedOperator.value,
      phoneNumber: phoneNumber.value
    }, { abortEarly: false })
    
    return true
  } catch (error: any) {
    return false
  }
}

// Form validity check - Yup schema ile
const isFormValid = computed(() => {
  // Basit kontroller - boş alan kontrolü
  if (!selectedOperator.value || !phoneNumber.value) {
    return false
  }
  
  // Hata mesajı varsa form invalid
  if (operatorError.value || phoneError.value) {
    return false
  }
  
  return true
})

// Watch form validity and emit to parent
watch(isFormValid, (valid) => {
  emit('form-valid', valid)
}, { immediate: true })
</script>

<style scoped>
.login-mode-content {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  animation: fadeInUp 0.4s ease-out;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
}

.form-label {
  font-weight: 600;
  color: #374151;
  font-size: 0.875rem;
}

.form-input {
  width: 100%;
}

/* Input styling */
.form-input :deep(.p-inputtext) {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid #d1d5db !important;
  border-radius: 10px;
  font-size: 0.875rem;
  transition: all 0.2s ease;
  background: rgba(243, 244, 246, 0.8) !important;
  backdrop-filter: blur(10px);
  color: #374151 !important;
  box-shadow: none !important;
}

:deep(.p-inputtext) {
  background: rgba(243, 244, 246, 0.8) !important;
  color: #374151 !important;
  border: 1px solid #d1d5db !important;
  box-shadow: none !important;
}

.form-input :deep(.p-inputtext:focus) {
  border: 1px solid #081e52 !important;
  box-shadow: 0 0 0 2px rgba(8, 30, 82, 0.1) !important;
  outline: none;
  background: rgba(255, 255, 255, 0.9) !important;
}

:deep(.p-inputtext:focus) {
  background: rgba(255, 255, 255, 0.9) !important;
  color: #374151 !important;
  border: 1px solid #081e52 !important;
  box-shadow: 0 0 0 2px rgba(8, 30, 82, 0.1) !important;
}

/* Dropdown styling */
:deep(.p-dropdown) {
  width: 100%;
  background: rgba(243, 244, 246, 0.8) !important;
  border: 1px solid #d1d5db !important;
  border-radius: 10px;
  transition: all 0.2s ease;
}

:deep(.p-dropdown:not(.p-disabled):hover) {
  border-color: #081e52 !important;
}

:deep(.p-dropdown:not(.p-disabled).p-focus) {
  border-color: #081e52 !important;
  box-shadow: 0 0 0 2px rgba(8, 30, 82, 0.1) !important;
  background: rgba(255, 255, 255, 0.9) !important;
}

:deep(.p-dropdown .p-dropdown-label) {
  padding: 0.75rem 1rem;
  color: #374151 !important;
  font-size: 0.875rem;
}

:deep(.p-dropdown .p-dropdown-label.p-placeholder) {
  color: #9ca3af !important;
}

:deep(.p-dropdown .p-dropdown-trigger) {
  color: #6b7280 !important;
  width: 2.5rem;
}

:deep(.p-dropdown-panel .p-dropdown-items .p-dropdown-item) {
  color: #374151 !important;
  padding: 0.75rem 1rem;
}

:deep(.p-dropdown-panel .p-dropdown-items .p-dropdown-item:hover) {
  background: rgba(8, 30, 82, 0.1) !important;
  color: #081e52 !important;
}

/* Error states */
.p-invalid {
  border-color: #ef4444 !important;
}

.p-error {
  color: #ef4444;
  font-size: 0.75rem;
  margin-top: 0.25rem;
}
</style>

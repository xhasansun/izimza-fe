<template>
  <div class="login-mode-content">
    <div class="form-group">
      <label for="forgotEmail" class="form-label">{{ $t('auth.email') }}</label>
      <InputText
        id="forgotEmail"
        v-model="forgotEmail"
        type="email"
        :placeholder="$t('auth.emailPlaceholder')"
        :class="{ 'p-invalid': forgotEmailError }"
        class="form-input"
        required
        @blur="validateEmail"
        @input="validateEmail"
      />
      <small v-if="forgotEmailError" class="p-error">{{ forgotEmailError }}</small>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, watch, ref } from 'vue'
import { useFieldValidation } from '@/composables/useFieldValidation'
import InputText from 'primevue/inputtext'

// Emits
const emit = defineEmits<{
  'form-valid': [valid: boolean]
}>()

// Form data
const forgotEmail = ref('')

// Validation error
const forgotEmailError = ref('')

// Use field validation composable
const { validateField } = useFieldValidation()

// Validation function using Yup schema
const validateEmail = () => validateField('forgotPasswordSchema', 'forgotEmail', forgotEmail.value, forgotEmailError)

// Form validity check
const isFormValid = computed(() => {
  return Boolean(forgotEmail.value.trim()) && forgotEmailError.value === ''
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

.forgot-password-info {
  margin-bottom: 1.5rem;
}

.forgot-instruction {
  color: #6b7280;
  font-size: 0.875rem;
  line-height: 1.5;
  margin: 0;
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

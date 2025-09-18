<template>
  <div class="login-mode-content">
    <div class="form-group">
      <label for="email" class="form-label">E-Posta</label>
      <InputText
        id="email"
        v-model="email"
        type="email"
        placeholder="ornek@email.com"
        :class="{ 'p-invalid': emailError }"
        class="form-input"
        required
        @blur="validateEmail"
        @input="validateEmail"
      />
      <small v-if="emailError" class="p-error">{{ emailError }}</small>
    </div>

    <div class="form-group">
      <label for="password" class="form-label">Şifre</label>
      <Password
        id="password"
        v-model="password"
        placeholder="Şifrenizi girin"
        :class="{ 'p-invalid': passwordError }"
        class="form-input"
        :feedback="false"
        toggleMask
        required
        @blur="validatePassword"
        @input="validatePassword"
      />
      <small v-if="passwordError" class="p-error">{{ passwordError }}</small>
    </div>

    <div class="form-options">
      <div class="remember-me">
        <Checkbox v-model="rememberMe" inputId="remember" binary />
        <label for="remember" class="remember-label">Beni hatırla</label>
      </div>
      <a href="#" class="forgot-password" @click.prevent="$emit('forgot-password')">
        Şifremi unuttum
      </a>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, watch, ref } from 'vue'
import InputText from 'primevue/inputtext'
import Password from 'primevue/password'
import Checkbox from 'primevue/checkbox'
import { useFieldValidation } from '@/composables/useFieldValidation'

// Emits
const emit = defineEmits<{
  'forgot-password': []
  'form-valid': [valid: boolean]
}>()

// Form data
const email = ref('')
const password = ref('')
const rememberMe = ref(false)

// Validation errors
const emailError = ref('')
const passwordError = ref('')

// Field validation composable
const { validateField } = useFieldValidation()

// Clean validation functions
const validateEmail = () => validateField('emailLoginSchema', 'email', email.value, emailError)
const validatePassword = () => validateField('emailLoginSchema', 'password', password.value, passwordError)

// Tüm formu validate et (submit sırasında kullanılacak)
const validateForm = async () => {
  try {
    const { emailLoginSchema } = await import('@/schemas/auth/loginSchema')
    
    await emailLoginSchema.validate({
      email: email.value,
      password: password.value,
      rememberMe: rememberMe.value
    }, { abortEarly: false })
    
    return true
  } catch (error: any) {
    return false
  }
}

// Form validity check - Yup schema ile
const isFormValid = computed(() => {
  // Basit kontroller - boş alan kontrolü
  if (!email.value || !password.value) {
    return false
  }
  
  // Hata mesajı varsa form invalid
  if (emailError.value || passwordError.value) {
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

.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 0.25rem 0;
}

.remember-me {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.remember-label {
  font-size: 0.875rem;
  color: #6b7280;
  cursor: pointer;
}

.forgot-password {
  color: #081e52;
  text-decoration: none;
  font-size: 0.875rem;
  font-weight: 500;
  transition: color 0.2s ease;
}

.forgot-password:hover {
  color: #0a1d47;
}

/* Input styling */
.form-input :deep(.p-inputtext),
.form-input :deep(.p-password-input) {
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

:deep(.p-password .p-inputtext) {
  background: rgba(243, 244, 246, 0.8) !important;
  color: #374151 !important;
  border: 1px solid #d1d5db !important;
  box-shadow: none !important;
}

.form-input :deep(.p-inputtext:focus),
.form-input :deep(.p-password-input:focus) {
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

:deep(.p-password .p-inputtext:focus) {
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

/* Checkbox styling */
:deep(.p-checkbox) {
  width: 18px;
  height: 18px;
}

:deep(.p-checkbox .p-checkbox-box) {
  width: 18px;
  height: 18px;
  background: rgba(243, 244, 246, 0.8) !important;
  border: 1px solid rgba(209, 213, 219, 0.5) !important;
  border-radius: 4px;
  transition: all 0.2s ease;
}

:deep(.p-checkbox .p-checkbox-box.p-highlight) {
  background: #081e52 !important;
  border-color: #081e52 !important;
}

:deep(.p-checkbox.p-checkbox-checked .p-checkbox-box) {
  background: #081e52 !important;
  border-color: #081e52 !important;
}

:deep(.p-checkbox .p-checkbox-box .p-checkbox-icon) {
  color: white !important;
  font-size: 12px;
}

:deep(.p-checkbox.p-checkbox-checked .p-checkbox-box .p-checkbox-icon) {
  color: white !important;
  font-size: 12px;
}

:deep(.p-checkbox .p-checkbox-box:hover) {
  border-color: #081e52 !important;
}

:deep(.p-checkbox-box[aria-checked="true"]) {
  background-color: #081e52 !important;
  border-color: #081e52 !important;
}

:deep(.p-checkbox-box[aria-checked="true"] .p-checkbox-icon) {
  color: white !important;
}
</style>

<template>
  <div class="login-mode-content">
    <div class="form-row">
      <div class="form-group">
        <label for="firstName" class="form-label">Ad *</label>
        <InputText
          id="firstName"
          v-model="firstName"
          placeholder="Adınızı girin"
          :class="{ 'p-invalid': firstNameError }"
          class="form-input"
          required
          @blur="validateFirstName"
          @input="validateFirstName"
        />
        <small v-if="firstNameError" class="p-error">{{ firstNameError }}</small>
      </div>
      
      <div class="form-group">
        <label for="lastName" class="form-label">Soyad *</label>
        <InputText
          id="lastName"
          v-model="lastName"
          placeholder="Soyadınızı girin"
          :class="{ 'p-invalid': lastNameError }"
          class="form-input"
          required
          @blur="validateLastName"
          @input="validateLastName"
        />
        <small v-if="lastNameError" class="p-error">{{ lastNameError }}</small>
      </div>
    </div>

    <div class="form-group">
      <label for="registerEmail" class="form-label">E-Posta *</label>
      <InputText
        id="registerEmail"
        v-model="registerEmail"
        type="email"
        placeholder="ornek@email.com"
        :class="{ 'p-invalid': registerEmailError }"
        class="form-input"
        required
        @blur="validateEmail"
        @input="validateEmail"
      />
      <small v-if="registerEmailError" class="p-error">{{ registerEmailError }}</small>
    </div>

    <div class="form-row">
      <div class="form-group">
        <label for="registerPassword" class="form-label">Şifre *</label>
        <Password
          id="registerPassword"
          v-model="registerPassword"
          placeholder="Şifrenizi girin"
          :class="{ 'p-invalid': registerPasswordError }"
          class="form-input"
          :feedback="false"
          toggleMask
          required
          @blur="validatePassword"
          @input="validatePassword"
        />
        <small v-if="registerPasswordError" class="p-error">{{ registerPasswordError }}</small>
      </div>

      <div class="form-group">
        <label for="confirmPassword" class="form-label">Şifre Doğrulama *</label>
        <Password
          id="confirmPassword"
          v-model="confirmPassword"
          placeholder="Şifrenizi tekrar girin"
          :class="{ 'p-invalid': confirmPasswordError }"
          class="form-input"
          :feedback="false"
          toggleMask
          required
          @blur="validateConfirmPassword"
          @input="validateConfirmPassword"
        />
        <small v-if="confirmPasswordError" class="p-error">{{ confirmPasswordError }}</small>
      </div>
    </div>

    <div class="form-group">
      <div class="terms-checkbox">
        <Checkbox v-model="acceptTerms" inputId="terms" binary @change="validateTerms" />
        <label for="terms" class="terms-label">
          İzimza Kullanım Şartları'nı kabul ediyorum. Aydınlatma Metni'ni okudum ve anladım.
        </label>
      </div>
      <small v-if="termsError" class="p-error">{{ termsError }}</small>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, watch, ref } from 'vue'
import InputText from 'primevue/inputtext'
import Password from 'primevue/password'
import Checkbox from 'primevue/checkbox'

// Emits
const emit = defineEmits<{
  'form-valid': [valid: boolean]
}>()

// Simple reactive form data
const firstName = ref('')
const lastName = ref('')
const registerEmail = ref('')
const registerPassword = ref('')
const confirmPassword = ref('')
const acceptTerms = ref(false)

// Simple validation
const firstNameError = ref('')
const lastNameError = ref('')
const registerEmailError = ref('')
const registerPasswordError = ref('')
const confirmPasswordError = ref('')
const termsError = ref('')

// Validation functions
const validateFirstName = () => {
  if (!firstName.value.trim()) {
    firstNameError.value = 'Ad gerekli'
  } else if (firstName.value.trim().length < 2) {
    firstNameError.value = 'Ad en az 2 karakter olmalı'
  } else {
    firstNameError.value = ''
  }
}

const validateLastName = () => {
  if (!lastName.value.trim()) {
    lastNameError.value = 'Soyad gerekli'
  } else if (lastName.value.trim().length < 2) {
    lastNameError.value = 'Soyad en az 2 karakter olmalı'
  } else {
    lastNameError.value = ''
  }
}

const validateEmail = () => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!registerEmail.value) {
    registerEmailError.value = 'E-posta adresi gerekli'
  } else if (!emailRegex.test(registerEmail.value)) {
    registerEmailError.value = 'Geçerli bir e-posta adresi girin'
  } else {
    registerEmailError.value = ''
  }
}

const validatePassword = () => {
  if (!registerPassword.value) {
    registerPasswordError.value = 'Şifre gerekli'
  } else if (registerPassword.value.length < 6) {
    registerPasswordError.value = 'Şifre en az 6 karakter olmalı'
  } else {
    registerPasswordError.value = ''
  }
  // Şifre değiştiğinde confirm password'u da kontrol et
  validateConfirmPassword()
}

const validateConfirmPassword = () => {
  if (!confirmPassword.value) {
    confirmPasswordError.value = 'Şifre doğrulama gerekli'
  } else if (confirmPassword.value !== registerPassword.value) {
    confirmPasswordError.value = 'Şifreler eşleşmiyor'
  } else {
    confirmPasswordError.value = ''
  }
}

const validateTerms = () => {
  if (!acceptTerms.value) {
    termsError.value = 'Kullanım şartlarını kabul etmelisiniz'
  } else {
    termsError.value = ''
  }
}

// Form validity check
const isFormValid = computed(() => {
  return firstName.value.trim().length > 0 &&
         lastName.value.trim().length > 0 &&
         registerEmail.value.length > 0 &&
         registerPassword.value.length > 0 &&
         confirmPassword.value.length > 0 &&
         acceptTerms.value &&
         !firstNameError.value &&
         !lastNameError.value &&
         !registerEmailError.value &&
         !registerPasswordError.value &&
         !confirmPasswordError.value &&
         !termsError.value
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

.form-row {
  display: flex;
  gap: 0.75rem;
}

.form-row .form-group {
  flex: 1;
}

.form-label {
  font-weight: 600;
  color: #374151;
  font-size: 0.875rem;
}

.form-input {
  width: 100%;
}

.terms-checkbox {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
}

.terms-label {
  font-size: 0.875rem;
  color: #6b7280;
  line-height: 1.5;
  cursor: pointer;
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

/* Error states */
.p-invalid {
  border-color: #ef4444 !important;
}

.p-error {
  color: #ef4444;
  font-size: 0.75rem;
  margin-top: 0.25rem;
}

/* Responsive Design */
@media (max-width: 768px) {
  .form-row {
    flex-direction: column;
    gap: 1rem;
  }
}
</style>

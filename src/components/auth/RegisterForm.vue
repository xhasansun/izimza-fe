<template>
  <div class="login-mode-content">
    <div class="form-row">
      <div class="form-group">
        <label for="firstName" class="form-label">Ad *</label>
        <InputText
          id="firstName"
          v-model="firstName"
          placeholder="Adınızı girin"
          :class="{ 'p-invalid': firstNameError && firstNameTouched }"
          class="form-input"
          required
          @blur="firstNameTouched = true"
        />
        <small v-if="firstNameError && firstNameTouched" class="p-error">{{ firstNameError }}</small>
      </div>
      
      <div class="form-group">
        <label for="lastName" class="form-label">Soyad *</label>
        <InputText
          id="lastName"
          v-model="lastName"
          placeholder="Soyadınızı girin"
          :class="{ 'p-invalid': lastNameError && lastNameTouched }"
          class="form-input"
          required
          @blur="lastNameTouched = true"
        />
        <small v-if="lastNameError && lastNameTouched" class="p-error">{{ lastNameError }}</small>
      </div>
    </div>

    <div class="form-group">
      <label for="registerEmail" class="form-label">E-Posta *</label>
      <InputText
        id="registerEmail"
        v-model="registerEmail"
        type="email"
        placeholder="ornek@email.com"
        :class="{ 'p-invalid': registerEmailError && registerEmailTouched }"
        class="form-input"
        required
        @blur="registerEmailTouched = true"
      />
      <small v-if="registerEmailError && registerEmailTouched" class="p-error">{{ registerEmailError }}</small>
    </div>

    <div class="form-row">
      <div class="form-group">
        <label for="registerPassword" class="form-label">Şifre *</label>
        <Password
          id="registerPassword"
          v-model="registerPassword"
          placeholder="Şifrenizi girin"
          :class="{ 'p-invalid': registerPasswordError && registerPasswordTouched }"
          class="form-input"
          :feedback="false"
          toggleMask
          required
          @blur="registerPasswordTouched = true"
        />
        <small v-if="registerPasswordError && registerPasswordTouched" class="p-error">{{ registerPasswordError }}</small>
      </div>

      <div class="form-group">
        <label for="confirmPassword" class="form-label">Şifre Doğrulama *</label>
        <Password
          id="confirmPassword"
          v-model="confirmPassword"
          placeholder="Şifrenizi tekrar girin"
          :class="{ 'p-invalid': confirmPasswordError && confirmPasswordTouched }"
          class="form-input"
          :feedback="false"
          toggleMask
          required
          @blur="confirmPasswordTouched = true"
        />
        <small v-if="confirmPasswordError && confirmPasswordTouched" class="p-error">{{ confirmPasswordError }}</small>
      </div>
    </div>

    <div class="form-group">
      <div class="terms-checkbox">
        <Checkbox v-model="acceptTerms" inputId="terms" binary @change="termsTouched = true" />
        <label for="terms" class="terms-label">
          İzimza Kullanım Şartları'nı kabul ediyorum. Aydınlatma Metni'ni okudum ve anladım.
        </label>
      </div>
      <small v-if="termsError && termsTouched" class="p-error">{{ termsError }}</small>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import InputText from 'primevue/inputtext'
import Password from 'primevue/password'
import Checkbox from 'primevue/checkbox'

// Props
defineProps<{
  firstNameError: string
  lastNameError: string
  registerEmailError: string
  registerPasswordError: string
  confirmPasswordError: string
  termsError: string
}>()

// Models
const firstName = defineModel<string>('firstName', { required: true })
const lastName = defineModel<string>('lastName', { required: true })
const registerEmail = defineModel<string>('registerEmail', { required: true })
const registerPassword = defineModel<string>('registerPassword', { required: true })
const confirmPassword = defineModel<string>('confirmPassword', { required: true })
const acceptTerms = defineModel<boolean>('acceptTerms', { required: true })

// Touched states
const firstNameTouched = ref(false)
const lastNameTouched = ref(false)
const registerEmailTouched = ref(false)
const registerPasswordTouched = ref(false)
const confirmPasswordTouched = ref(false)
const termsTouched = ref(false)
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

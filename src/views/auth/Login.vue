<template>
  <div class="login-container">
    <!-- Background with gradient -->
    <div class="background-gradient"></div>
    
    <!-- Login Card -->
    <div class="login-card">
      <div class="login-content">
        <!-- Left Side - Login Form -->
        <div class="login-form-section">
          <!-- Logo/Icon Section -->
          <div class="login-header">
            <div class="logo-container">
              <i class="pi pi-sign-in" style="font-size: 2rem; color: #081e52;"></i>
            </div>
            <h1 class="login-title">İzİmza'ya Giriş Yap</h1>
            <p class="login-subtitle">
              Dijital imza süreçlerinizi yönetmek için giriş yapın
            </p>
          </div>

      <!-- Login Form -->
      <form @submit.prevent="handleLogin" class="login-form">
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
          />
          <small v-if="passwordError" class="p-error">{{ passwordError }}</small>
        </div>

        <div class="form-options">
          <div class="remember-me">
            <Checkbox v-model="rememberMe" inputId="remember" binary />
            <label for="remember" class="remember-label">Beni hatırla</label>
          </div>
          <a href="#" class="forgot-password" @click.prevent="showForgotPassword">
            Şifremi unuttum
          </a>
        </div>

        <Button
          type="submit"
          label="Giriş Yap"
          class="login-button"
          :loading="authStore.loading"
          :disabled="!isFormValid"
        />

        <div class="divider">
          <span>veya</span>
        </div>

        <div class="alternative-login">
          <Button
            label="E-İmza ile Giriş"
            class="alt-login-btn e-signature"
            outlined
            @click="loginWithESignature"
          />
          <Button
            label="Mobil İmza ile Giriş"
            class="alt-login-btn mobile-signature"
            outlined
            @click="loginWithMobileSignature"
          />
        </div>

          <div class="signup-link">
            <span>Hesabınız yok mu? </span>
            <a href="#" @click.prevent="showRegister">Kayıt olun</a>
          </div>
        </form>
        </div>

        <!-- Separator -->
        <div class="separator"></div>

        <!-- Right Side - Process Steps -->
        <div class="process-steps-section">
          <h3 class="process-title">Nasıl Çalışır?</h3>
          <div class="process-steps">
            <div class="process-step">
              <div class="step-number">1</div>
              <div class="step-content">
                <h4 class="step-title">İmzalayıcıyı İndirin</h4>
                <p class="step-description">İmzalayıcı uygulamasını bilgisayarınıza indirip kurun.</p>
              </div>
            </div>
            
            <div class="process-step">
              <div class="step-number">2</div>
              <div class="step-content">
                <h4 class="step-title">E-İmzanızı Takın</h4>
                <p class="step-description">İmzalamaya başlamak için e-imzanızı bilgisayarınıza takın.</p>
              </div>
            </div>
            
            <div class="process-step">
              <div class="step-number">3</div>
              <div class="step-content">
                <h4 class="step-title">İmzalayın</h4>
                <p class="step-description">İstediğiniz dokümanları İzİmza'da tek tıkla imzalayın.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>


    <!-- Toast for notifications -->
    <Toast />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useToast } from 'primevue/usetoast'
import { useAuthStore } from '@/stores/auth'
import InputText from 'primevue/inputtext'
import Password from 'primevue/password'
import Button from 'primevue/button'
import Checkbox from 'primevue/checkbox'
import Toast from 'primevue/toast'

const router = useRouter()
const toast = useToast()
const authStore = useAuthStore()

// Form data
const email = ref('')
const password = ref('')
const rememberMe = ref(false)

// Form validation
const emailError = ref('')
const passwordError = ref('')

const isFormValid = computed(() => {
  return email.value.length > 0 && 
         password.value.length > 0 && 
         !emailError.value && 
         !passwordError.value
})

// Validate email
const validateEmail = () => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!email.value) {
    emailError.value = 'E-posta adresi gerekli'
  } else if (!emailRegex.test(email.value)) {
    emailError.value = 'Geçerli bir e-posta adresi girin'
  } else {
    emailError.value = ''
  }
}

// Validate password
const validatePassword = () => {
  if (!password.value) {
    passwordError.value = 'Şifre gerekli'
  } else if (password.value.length < 6) {
    passwordError.value = 'Şifre en az 6 karakter olmalı'
  } else {
    passwordError.value = ''
  }
}

// Handle login
const handleLogin = async () => {
  validateEmail()
  validatePassword()
  
  if (!isFormValid.value) return

  const result = await authStore.login(email.value, password.value)
  
  if (result.success) {
    toast.add({
      severity: 'success',
      summary: 'Başarılı',
      detail: 'Giriş başarılı! Yönlendiriliyorsunuz...',
      life: 3000
    })
    
    setTimeout(() => {
      router.push('/dashboard')
    }, 1000)
  } else {
    toast.add({
      severity: 'error',
      summary: 'Hata',
      detail: result.error || 'Giriş başarısız',
      life: 5000
    })
  }
}

// Alternative login methods
const loginWithESignature = () => {
  toast.add({
    severity: 'info',
    summary: 'Bilgi',
    detail: 'E-İmza ile giriş özelliği yakında aktif olacak',
    life: 3000
  })
}

const loginWithMobileSignature = () => {
  toast.add({
    severity: 'info',
    summary: 'Bilgi',
    detail: 'Mobil İmza ile giriş özelliği yakında aktif olacak',
    life: 3000
  })
}

// Navigation methods
const showForgotPassword = () => {
  toast.add({
    severity: 'info',
    summary: 'Bilgi',
    detail: 'Şifre sıfırlama özelliği yakında aktif olacak',
    life: 3000
  })
}

const showRegister = () => {
  toast.add({
    severity: 'info',
    summary: 'Bilgi',
    detail: 'Kayıt olma özelliği yakında aktif olacak',
    life: 3000
  })
}
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  padding: 2rem;
  overflow: hidden;
}

.background-gradient {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, 
    #081e52 0%, 
    #0f2a6b 25%, 
    #1e3a8a 50%, 
    #3b82f6 75%, 
    #60a5fa 100%);
  background-size: 400% 400%;
  animation: gradientShift 15s ease infinite;
  z-index: -2;
}

@keyframes gradientShift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

.login-card {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  padding: 2rem;
  width: 100%;
  max-width: 827px;
  box-shadow: 
    0 20px 25px -5px rgba(0, 0, 0, 0.1),
    0 10px 10px -5px rgba(0, 0, 0, 0.04),
    0 0 0 1px rgba(255, 255, 255, 0.05);
  position: relative;
  z-index: 1;
}

.login-content {
  display: flex;
  gap: 1.5rem;
  align-items: stretch;
  min-height: 500px;
}

.login-form-section {
  flex: 1.4;
  max-width: 420px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.separator {
  width: 1px;
  background: linear-gradient(to bottom, 
    transparent 0%, 
    rgba(209, 213, 219, 0.3) 20%, 
    rgba(209, 213, 219, 0.6) 50%, 
    rgba(209, 213, 219, 0.3) 80%, 
    transparent 100%);
  margin: 0 1rem;
  align-self: stretch;
}

.process-steps-section {
  flex: 0.7;
  max-width: 260px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.process-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 1.5rem;
  text-align: center;
}

.process-steps {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.process-step {
  position: relative;
  padding: 1.25rem;
  background: rgba(255, 255, 255, 0.6);
  border-radius: 16px;
  border: 1px solid rgba(8, 30, 82, 0.1);
  transition: all 0.3s ease;
}

.process-step:hover {
  background: rgba(255, 255, 255, 0.8);
  border-color: rgba(8, 30, 82, 0.2);
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(8, 30, 82, 0.1);
}

.step-number {
  position: absolute;
  top: -12px;
  left: 1.25rem;
  width: 28px;
  height: 28px;
  background: #081e52;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.75rem;
  box-shadow: 0 4px 8px rgba(8, 30, 82, 0.3);
}

.step-content {
  margin-top: 0.5rem;
}

.step-title {
  font-size: 1rem;
  font-weight: 700;
  color: #081e52;
  margin-bottom: 0.5rem;
  letter-spacing: -0.025em;
}

.step-description {
  font-size: 0.875rem;
  color: #4b5563;
  line-height: 1.5;
  margin: 0;
}

.login-header {
  text-align: center;
  margin-bottom: 1.5rem;
}

.logo-container {
  width: 60px;
  height: 60px;
  background: rgba(8, 30, 82, 0.1);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
  border: 1px solid rgba(8, 30, 82, 0.2);
}

.login-title {
  font-size: 1.75rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 0.25rem;
  letter-spacing: -0.025em;
}

.login-subtitle {
  color: #6b7280;
  font-size: 0.875rem;
  line-height: 1.4;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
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

/* InputText özel düzeltmesi */
:deep(.p-inputtext) {
  background: rgba(243, 244, 246, 0.8) !important;
  color: #374151 !important;
  border: 1px solid #d1d5db !important;
  box-shadow: none !important;
}

/* Password input özel düzeltmesi */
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

/* Focus durumları için ek düzeltmeler */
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

.login-button {
  width: 100%;
  height: 44px;
  padding: 0.75rem;
  background: #081e52;
  border: none;
  border-radius: 10px;
  color: white;
  font-weight: 600;
  font-size: 0.875rem;
  cursor: pointer;
  transition: box-shadow 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  margin-top: 0.25rem;
  box-shadow: 0 2px 4px rgba(8, 30, 82, 0.2);
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
}

.login-button:hover:not(:disabled) {
  box-shadow: 0 12px 25px rgba(8, 30, 82, 0.25), 0 6px 12px rgba(8, 30, 82, 0.15);
  background: #0f2a6b !important;
  color: white !important;
}

/* PrimeVue button hover override - sadece giriş butonu için */
:deep(.login-button.p-button:hover) {
  background: #0f2a6b !important;
  color: white !important;
  border-color: transparent !important;
  height: 44px !important;
  box-sizing: border-box !important;
}

/* PrimeVue button genel override */
:deep(.p-button) {
  height: 44px !important;
  box-sizing: border-box !important;
}

/* Alt butonlar için hover renk değişimi engelleme */
:deep(.alt-login-btn.p-button:hover) {
  background: transparent !important;
  color: #374151 !important;
}

.divider {
  position: relative;
  text-align: center;
  margin: 1rem 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.divider::before {
  content: '';
  flex: 1;
  height: 1px;
  background: #e5e7eb;
  margin-right: 1rem;
}

.divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: #e5e7eb;
  margin-left: 1rem;
}

.divider span {
  color: #6b7280;
  font-size: 0.875rem;
  white-space: nowrap;
}

.alternative-login {
  display: flex;
  flex-direction: row;
  gap: 0.75rem;
}

.alt-login-btn {
  flex: 1;
  padding: 0.75rem 1rem;
  border-radius: 10px;
  font-weight: 600;
  font-size: 0.875rem;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  color: #374151 !important;
  border: 1px solid #d1d5db !important;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.alt-login-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08), 0 4px 10px rgba(0, 0, 0, 0.05);
}

.signup-link {
  text-align: center;
  margin-top: 1rem;
  font-size: 0.8rem;
  color: #6b7280;
}

.signup-link a {
  color: #081e52;
  text-decoration: none;
  font-weight: 500;
}

.signup-link a:hover {
  color: #0a1d47;
}


/* Responsive Design */
@media (max-width: 768px) {
  .login-container {
    padding: 1rem;
  }
  
  .login-card {
    padding: 1.5rem;
    border-radius: 16px;
    max-width: 420px;
  }
  
  .login-content {
    flex-direction: column;
    gap: 2rem;
  }
  
  .separator {
    width: 100%;
    height: 1px;
    min-height: 1px;
    background: linear-gradient(to right, 
      transparent 0%, 
      rgba(209, 213, 219, 0.3) 20%, 
      rgba(209, 213, 219, 0.6) 50%, 
      rgba(209, 213, 219, 0.3) 80%, 
      transparent 100%);
    margin: 1rem 0;
  }
  
  .process-steps-section {
    padding-left: 0;
    max-width: 100%;
  }
  
  .login-title {
    font-size: 1.5rem;
  }
  
  .alternative-login {
    flex-direction: column;
    gap: 0.5rem;
  }
  
  .alt-login-btn {
    width: 100%;
  }
}

/* Checkbox özelleştirmesi */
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

/* PrimeVue checkbox güçlü override */
:deep(.p-checkbox-box[aria-checked="true"]) {
  background-color: #081e52 !important;
  border-color: #081e52 !important;
}

:deep(.p-checkbox-box[aria-checked="true"] .p-checkbox-icon) {
  color: white !important;
}

/* Autocomplete arka plan rengini kaldır */
:deep(.p-inputtext:-webkit-autofill),
:deep(.p-inputtext:-webkit-autofill:hover),
:deep(.p-inputtext:-webkit-autofill:focus),
:deep(.p-inputtext:-webkit-autofill:active) {
  -webkit-box-shadow: 0 0 0 30px rgba(243, 244, 246, 0.8) inset !important;
  -webkit-text-fill-color: #374151 !important;
  background: rgba(243, 244, 246, 0.8) !important;
}

:deep(.p-password .p-inputtext:-webkit-autofill),
:deep(.p-password .p-inputtext:-webkit-autofill:hover),
:deep(.p-password .p-inputtext:-webkit-autofill:focus),
:deep(.p-password .p-inputtext:-webkit-autofill:active) {
  -webkit-box-shadow: 0 0 0 30px rgba(243, 244, 246, 0.8) inset !important;
  -webkit-text-fill-color: #374151 !important;
  background: rgba(243, 244, 246, 0.8) !important;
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

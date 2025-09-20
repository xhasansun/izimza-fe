<template>
  <div class="login-container">
    <!-- Background with gradient -->
    <div class="background-gradient"></div>
    
    <!-- Login Card -->
    <div class="login-card">
      <!-- Language Switcher - Absolute positioned -->
      <div class="language-switcher-auth">
        <Button 
          :label="currentLanguage === 'tr' ? '🇹🇷 TR' : '🇬🇧 EN'"
          class="language-btn-auth"
          text
          size="small"
          @click="toggleLanguage"
        />
      </div>
      
      <div class="login-content">
        <!-- Left Side - Login Form -->
        <div class="login-form-section">
          <!-- Logo/Icon Section -->
          <div class="login-header">
            <div class="logo-container">
              <i class="pi pi-sign-in" style="font-size: 2rem; color: #081e52;"></i>
            </div>
            <h1 class="login-title">
              {{ getPageTitle(authStore.loginMode) }}
            </h1>
            <p class="login-subtitle">
              {{ getPageSubtitle(authStore.loginMode) }}
            </p>
          </div>

          <!-- Login Form -->
          <div class="login-form">
            <!-- Email Login Form -->
            <EmailLoginForm
              v-if="authStore.loginMode === 'email'"
              @forgot-password="() => authStore.setLoginMode('forgot-password')"
              @form-valid="(valid) => emailFormValid = valid"
            />

            <!-- Mobile Signature Login Form -->
            <MobileLoginForm
              v-if="authStore.loginMode === 'mobile'"
              :operators="authStore.mobileOperators"
              @form-valid="(valid) => mobileFormValid = valid"
            />

            <!-- E-Signature Login Form -->
            <ESignatureForm
              v-if="authStore.loginMode === 'esignature'"
              @download-windows="downloadForWindows"
              @download-mac="downloadForMac"
              @retry="retryESignature"
            />

            <!-- Register Form -->
            <RegisterForm
              v-if="authStore.loginMode === 'register'"
              @form-valid="(valid) => registerFormValid = valid"
            />

            <!-- Forgot Password Form -->
            <ForgotPasswordForm
              v-if="authStore.loginMode === 'forgot-password'"
              @form-valid="(valid) => forgotFormValid = valid"
            />

            <Button
              v-if="authStore.loginMode !== 'esignature'"
              :label="getButtonLabel(authStore.loginMode)"
              class="login-button"
              :loading="authStore.loading"
              :disabled="!isFormValid"
              @click="handleLogin"
            />

            <div v-if="authStore.loginMode === 'email' || authStore.loginMode === 'mobile' || authStore.loginMode === 'esignature'" class="divider">
              <span>{{ $t('footer.or') }}</span>
            </div>

            <div v-if="authStore.loginMode === 'email' || authStore.loginMode === 'mobile' || authStore.loginMode === 'esignature'" class="alternative-login">
              <!-- Email mode: Show E-İmza (sol) and Mobil İmza (sağ) options -->
              <template v-if="authStore.loginMode === 'email'">
                <Button
                  :label="$t('auth.altLoginButtons.eSignatureLogin')"
                  class="alt-login-btn e-signature"
                  outlined
                  @click="() => authStore.setLoginMode('esignature')"
                />
                <Button
                  :label="$t('auth.altLoginButtons.mobileSignatureLogin')"
                  class="alt-login-btn mobile-signature"
                  outlined
                  @click="() => authStore.setLoginMode('mobile')"
                />
              </template>

              <!-- Mobile mode: Show E-İmza (sol) and E-Posta (sağ - aynı pozisyon) options -->
              <template v-else-if="authStore.loginMode === 'mobile'">
                <Button
                  :label="$t('auth.altLoginButtons.eSignatureLogin')"
                  class="alt-login-btn e-signature"
                  outlined
                  @click="() => authStore.setLoginMode('esignature')"
                />
                <Button
                  :label="$t('auth.altLoginButtons.emailPasswordLogin')"
                  class="alt-login-btn email-login"
                  outlined
                  @click="() => authStore.setLoginMode('email')"
                />
              </template>

              <!-- E-signature mode: Show E-Posta (sol - aynı pozisyon) and Mobil İmza (sağ) options -->
              <template v-else-if="authStore.loginMode === 'esignature'">
                <Button
                  :label="$t('auth.altLoginButtons.emailPasswordLogin')"
                  class="alt-login-btn email-login"
                  outlined
                  @click="() => authStore.setLoginMode('email')"
                />
                <Button
                  :label="$t('auth.altLoginButtons.mobileSignatureLogin')"
                  class="alt-login-btn mobile-signature"
                  outlined
                  @click="() => authStore.setLoginMode('mobile')"
                />
              </template>
            </div>

            <div v-if="authStore.loginMode === 'email'" class="signup-link">
              <span>{{ $t('footer.noAccount') }} </span>
              <a href="#" @click.prevent="() => authStore.setLoginMode('register')">{{ $t('footer.signUp') }}</a>
            </div>
            
            <div v-else-if="authStore.loginMode === 'register'" class="signup-link">
              <span>{{ $t('footer.hasAccount') }} </span>
              <a href="#" @click.prevent="() => authStore.setLoginMode('email')">{{ $t('footer.signIn') }}</a>
            </div>
            
            <div v-else-if="authStore.loginMode === 'forgot-password'" class="signup-link">
              <a href="#" @click.prevent="() => authStore.setLoginMode('email')" class="back-to-login">
                <i class="pi pi-arrow-left"></i> {{ $t('footer.backToLogin') }}
              </a>
            </div>
          </div>
        </div>

        <!-- Separator -->
        <div class="separator"></div>

        <!-- Right Side - Process Steps -->
        <ProcessSteps />
      </div>
    </div>

    <!-- Toast for notifications -->
    <Toast />
  </div>
</template>

<script setup lang="ts">
import { computed, watch, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useToast } from 'primevue/usetoast'
import { useI18n } from 'vue-i18n'
import { useAuthStore } from '@/stores/auth'
import { useAuthContent } from '@/composables/useAuthContent'
import { useESignatureDownload } from '@/composables/useESignatureDownload'
import { switchLanguage } from '@/locales'
import Button from 'primevue/button'
import Toast from 'primevue/toast'

// Import components
import EmailLoginForm from '@/components/auth/EmailLoginForm.vue'
import MobileLoginForm from '@/components/auth/MobileLoginForm.vue'
import ESignatureForm from '@/components/auth/ESignatureForm.vue'
import RegisterForm from '@/components/auth/RegisterForm.vue'
import ForgotPasswordForm from '@/components/auth/ForgotPasswordForm.vue'
import ProcessSteps from '@/components/auth/ProcessSteps.vue'

const router = useRouter()
const toast = useToast()
const authStore = useAuthStore()
const { locale, t } = useI18n()

// Content helpers
const { getPageTitle, getPageSubtitle, getButtonLabel } = useAuthContent()

// Language state and functions
const currentLanguage = computed(() => locale.value)

const toggleLanguage = () => {
  const newLanguage = currentLanguage.value === 'tr' ? 'en' : 'tr'
  switchLanguage(newLanguage)
}

// E-Signature download functionality
const { downloadForWindows, downloadForMac, retryESignature } = useESignatureDownload()

// Form validation state - component'lardan gelecek
const emailFormValid = ref(false)
const mobileFormValid = ref(false)
const registerFormValid = ref(false)
const forgotFormValid = ref(false)

// Simple form validation - her mode için ayrı kontrol
const isFormValid = computed(() => {
  switch (authStore.loginMode) {
    case 'email':
      return emailFormValid.value
    case 'mobile':
      return mobileFormValid.value
    case 'register':
      return registerFormValid.value
    case 'forgot-password':
      return forgotFormValid.value
    case 'esignature':
      return true
    default:
      return false
  }
})

// Handle login - validation kontrolü ile
const handleLogin = async () => {
  // Form valid değilse işlem yapma
  if (!isFormValid.value) {
    toast.add({
      severity: 'warn',
      summary: t('notifications.warning'),
      detail: t('notifications.fillAllFields'),
      life: 3000
    })
    return
  }

  try {
    if (authStore.loginMode === 'email') {
      // Demo login
      const result = await authStore.login('demo@izimza.com', 'demo123')
      
      if (result.success) {
        toast.add({
          severity: 'success',
          summary: t('notifications.success'),
          detail: t('notifications.loginSuccess'),
          life: 3000
        })
        
        setTimeout(() => {
          router.push('/dashboard')
        }, 1000)
      } else {
        toast.add({
          severity: 'error',
          summary: t('notifications.error'),
          detail: result.error || t('notifications.loginFailed'),
          life: 5000
        })
      }
    } else if (authStore.loginMode === 'mobile') {
      // Mobil imza demo
      toast.add({
        severity: 'success',
        summary: t('notifications.success'),
        detail: t('notifications.mobileLoginSuccess'),
        life: 3000
      })
      
      setTimeout(() => {
        router.push('/dashboard')
      }, 1000)
    } else if (authStore.loginMode === 'register') {
      toast.add({
        severity: 'success',
        summary: t('notifications.success'),
        detail: t('notifications.registerSuccess'),
        life: 3000
      })
      authStore.setLoginMode('email')
    } else if (authStore.loginMode === 'forgot-password') {
      toast.add({
        severity: 'success',
        summary: t('notifications.emailSent'),
        detail: t('notifications.passwordResetSent'),
        life: 5000
      })
    } else if (authStore.loginMode === 'esignature') {
      toast.add({
        severity: 'info',
        summary: t('notifications.info'),
        detail: t('notifications.eSignatureComingSoon'),
        life: 3000
      })
    }
  } catch (error) {
    toast.add({
      severity: 'error',
      summary: t('notifications.error'),
      detail: t('notifications.generalError'),
      life: 5000
    })
  }
}
</script>

<style scoped>
/* Ana layout stilleri */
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
  position: relative;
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

:deep(.login-button.p-button:hover) {
  background: #0f2a6b !important;
  color: white !important;
  border-color: transparent !important;
  height: 44px !important;
  box-sizing: border-box !important;
}

:deep(.p-button) {
  height: 44px !important;
  box-sizing: border-box !important;
}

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

.back-to-login {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #081e52 !important;
  text-decoration: none;
  font-weight: 500;
}

.back-to-login:hover {
  color: #0a1d47 !important;
}

/* Language Switcher Auth */
.language-switcher-auth {
  position: absolute;
  top: 1rem;
  right: 1rem;
  z-index: 10;
}

.language-btn-auth {
  font-size: 0.875rem;
  font-weight: 500;
  min-width: 70px;
  background: transparent;
  border: none;
  color: #6b7280;
  transition: all 0.2s ease;
}

.language-btn-auth:hover {
  background: rgba(255, 255, 255, 0.1);
  color: #374151;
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
  
  .language-switcher-auth {
    top: 0.75rem;
    right: 0.75rem;
  }
  
  .language-btn-auth {
    min-width: 60px;
    font-size: 0.8rem;
  }
}
</style>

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
            <h1 class="login-title">
              {{ getPageTitle() }}
            </h1>
            <p class="login-subtitle">
              {{ getPageSubtitle() }}
            </p>
          </div>

      <!-- Login Form -->
      <form @submit.prevent="handleLogin" class="login-form">

        <!-- Email Login Form -->
        <div v-if="authStore.loginMode === 'email'" class="login-mode-content">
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
            <a href="#" class="forgot-password" @click.prevent="() => authStore.setLoginMode('forgot-password')">
              Şifremi unuttum
            </a>
          </div>
        </div>

        <!-- Mobile Signature Login Form -->
        <div v-if="authStore.loginMode === 'mobile'" class="login-mode-content">
          <div class="form-group">
            <label for="operator" class="form-label">Operatör</label>
            <Dropdown
              id="operator"
              v-model="selectedOperator"
              :options="authStore.mobileOperators"
              optionLabel="label"
              optionValue="value"
              placeholder="Operatör seçiniz"
              class="form-input"
              :class="{ 'p-invalid': operatorError }"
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
              maxlength="11"
              required
            />
            <small v-if="phoneError" class="p-error">{{ phoneError }}</small>
          </div>
        </div>

        <!-- E-Signature Login Form -->
        <div v-if="authStore.loginMode === 'esignature'" class="login-mode-content">
          <div class="esignature-download-section">
            <p class="download-instruction">
              E-İmza ile giriş yapabilmek için önce imzalayıcı uygulamasını indirmeniz gerekmektedir.
            </p>
            
            <div class="download-buttons">
              <Button
                label="Windows için İmzalayıcıyı İndir"
                icon="pi pi-download"
                class="download-btn windows-btn"
                outlined
                @click="downloadForWindows"
              />
              <Button
                label="Mac için İmzalayıcıyı İndir"
                icon="pi pi-download"
                class="download-btn mac-btn"
                outlined
                @click="downloadForMac"
              />
            </div>

            <div class="retry-section">
              <p class="retry-instruction">
                İmzalayıcıyı indirdikten ve kurduktantan sonra aşağıdaki butona tıklayın.
              </p>
              <Button
                label="Tekrar Dene"
                icon="pi pi-refresh"
                class="retry-btn"
                @click="retryESignature"
              />
            </div>
          </div>
        </div>

        <!-- Register Form -->
        <div v-if="authStore.loginMode === 'register'" class="login-mode-content">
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
              />
              <small v-if="confirmPasswordError" class="p-error">{{ confirmPasswordError }}</small>
            </div>
          </div>

          <div class="form-group">
            <div class="terms-checkbox">
              <Checkbox v-model="acceptTerms" inputId="terms" binary />
              <label for="terms" class="terms-label">
                İzimza Kullanım Şartları'nı kabul ediyorum. Aydınlatma Metni'ni okudum ve anladım.
              </label>
            </div>
            <small v-if="termsError" class="p-error">{{ termsError }}</small>
          </div>
        </div>

        <!-- Forgot Password Form -->
        <div v-if="authStore.loginMode === 'forgot-password'" class="login-mode-content">
          <div class="forgot-password-info">
            <p class="forgot-instruction">
              Şifrenizi sıfırlamak için e-posta adresinizi giriniz. Size şifre sıfırlama e-postası göndereceğiz.
            </p>
          </div>

          <div class="form-group">
            <label for="forgotEmail" class="form-label">E-Posta</label>
            <InputText
              id="forgotEmail"
              v-model="forgotEmail"
              type="email"
              placeholder="ornek@email.com"
              :class="{ 'p-invalid': forgotEmailError }"
              class="form-input"
              required
            />
            <small v-if="forgotEmailError" class="p-error">{{ forgotEmailError }}</small>
          </div>
        </div>

        <Button
          v-if="authStore.loginMode !== 'esignature'"
          type="submit"
          :label="getButtonLabel()"
          class="login-button"
          :loading="authStore.loading"
          :disabled="!isFormValid"
        />

        <div v-if="authStore.loginMode === 'email' || authStore.loginMode === 'mobile' || authStore.loginMode === 'esignature'" class="divider">
          <span>veya</span>
        </div>

        <div v-if="authStore.loginMode === 'email' || authStore.loginMode === 'mobile' || authStore.loginMode === 'esignature'" class="alternative-login">
          <!-- Email mode: Show E-İmza (sol) and Mobil İmza (sağ) options -->
          <template v-if="authStore.loginMode === 'email'">
            <Button
              label="E-İmza ile Giriş"
              class="alt-login-btn e-signature"
              outlined
              @click="() => authStore.setLoginMode('esignature')"
            />
            <Button
              label="Mobil İmza ile Giriş"
              class="alt-login-btn mobile-signature"
              outlined
              @click="() => authStore.setLoginMode('mobile')"
            />
          </template>

          <!-- Mobile mode: Show E-İmza (sol) and E-Posta (sağ - aynı pozisyon) options -->
          <template v-else-if="authStore.loginMode === 'mobile'">
            <Button
              label="E-İmza ile Giriş"
              class="alt-login-btn e-signature"
              outlined
              @click="() => authStore.setLoginMode('esignature')"
            />
            <Button
              label="E-Posta ve Şifre ile Giriş"
              class="alt-login-btn email-login"
              outlined
              @click="() => authStore.setLoginMode('email')"
            />
          </template>

          <!-- E-signature mode: Show E-Posta (sol - aynı pozisyon) and Mobil İmza (sağ) options -->
          <template v-else-if="authStore.loginMode === 'esignature'">
            <Button
              label="E-Posta ve Şifre ile Giriş"
              class="alt-login-btn email-login"
              outlined
              @click="() => authStore.setLoginMode('email')"
            />
            <Button
              label="Mobil İmza ile Giriş"
              class="alt-login-btn mobile-signature"
              outlined
              @click="() => authStore.setLoginMode('mobile')"
            />
          </template>
        </div>

          <div v-if="authStore.loginMode === 'email'" class="signup-link">
            <span>Hesabınız yok mu? </span>
            <a href="#" @click.prevent="() => authStore.setLoginMode('register')">Kayıt olun</a>
          </div>
          
          <div v-else-if="authStore.loginMode === 'register'" class="signup-link">
            <span>Zaten hesabınız var mı? </span>
            <a href="#" @click.prevent="() => authStore.setLoginMode('email')">Giriş yapın</a>
          </div>
          
          <div v-else-if="authStore.loginMode === 'forgot-password'" class="signup-link">
            <a href="#" @click.prevent="() => authStore.setLoginMode('email')" class="back-to-login">
              <i class="pi pi-arrow-left"></i> Giriş'e geri dön
            </a>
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
import Dropdown from 'primevue/dropdown'

const router = useRouter()
const toast = useToast()
const authStore = useAuthStore()

// Form data - Email login
const email = ref('')
const password = ref('')
const rememberMe = ref(false)

// Form data - Mobile login
const selectedOperator = ref('')
const phoneNumber = ref('')

// Form data - E-signature login
const certificateFile = ref<File | null>(null)
const certificatePassword = ref('')

// Form data - Register
const firstName = ref('')
const lastName = ref('')
const registerEmail = ref('')
const registerPassword = ref('')
const confirmPassword = ref('')
const acceptTerms = ref(false)

// Form data - Forgot password
const forgotEmail = ref('')

// Form validation
const emailError = ref('')
const passwordError = ref('')
const operatorError = ref('')
const phoneError = ref('')
const certificateError = ref('')
const certificatePasswordError = ref('')

// Register validation
const firstNameError = ref('')
const lastNameError = ref('')
const registerEmailError = ref('')
const registerPasswordError = ref('')
const confirmPasswordError = ref('')
const termsError = ref('')

// Forgot password validation
const forgotEmailError = ref('')

const isFormValid = computed(() => {
  if (authStore.loginMode === 'email') {
    return email.value.length > 0 && 
           password.value.length > 0 && 
           !emailError.value && 
           !passwordError.value
  } else if (authStore.loginMode === 'mobile') {
    return selectedOperator.value.length > 0 && 
           phoneNumber.value.length > 0 && 
           !operatorError.value && 
           !phoneError.value
  } else if (authStore.loginMode === 'esignature') {
    // E-signature mode doesn't need form validation since it's download-based
    return true
  } else if (authStore.loginMode === 'register') {
    return firstName.value.length > 0 &&
           lastName.value.length > 0 &&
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
  } else if (authStore.loginMode === 'forgot-password') {
    return forgotEmail.value.length > 0 && !forgotEmailError.value
  }
  return false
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

// Validate mobile operator
const validateOperator = () => {
  if (!selectedOperator.value) {
    operatorError.value = 'Operatör seçimi gerekli'
  } else {
    operatorError.value = ''
  }
}

// Validate phone number
const validatePhoneNumber = () => {
  const phoneRegex = /^5[0-9]{9}$/
  if (!phoneNumber.value) {
    phoneError.value = 'Telefon numarası gerekli'
  } else if (!phoneRegex.test(phoneNumber.value.replace(/\s/g, ''))) {
    phoneError.value = 'Geçerli bir telefon numarası girin (5XXXXXXXXX)'
  } else {
    phoneError.value = ''
  }
}

// Validate certificate password
const validateCertificatePassword = () => {
  if (!certificatePassword.value) {
    certificatePasswordError.value = 'Sertifika şifresi gerekli'
  } else {
    certificatePasswordError.value = ''
  }
}

// E-Signature download handlers
const downloadForWindows = () => {
  toast.add({
    severity: 'success',
    summary: 'İndirme Başlatıldı',
    detail: 'Windows için imzalayıcı uygulaması indiriliyor...',
    life: 3000
  })
  // Simulate download
  setTimeout(() => {
    toast.add({
      severity: 'info',
      summary: 'İndirme Tamamlandı',
      detail: 'Lütfen indirilen dosyayı çalıştırarak kurulumu tamamlayın',
      life: 5000
    })
  }, 2000)
}

const downloadForMac = () => {
  toast.add({
    severity: 'success',
    summary: 'İndirme Başlatıldı',
    detail: 'Mac için imzalayıcı uygulaması indiriliyor...',
    life: 3000
  })
  // Simulate download
  setTimeout(() => {
    toast.add({
      severity: 'info',
      summary: 'İndirme Tamamlandı',
      detail: 'Lütfen indirilen .dmg dosyasını açarak kurulumu tamamlayın',
      life: 5000
    })
  }, 2000)
}

const retryESignature = () => {
  toast.add({
    severity: 'info',
    summary: 'E-İmza Kontrolü',
    detail: 'İmzalayıcı uygulaması kontrol ediliyor...',
    life: 3000
  })
  
  // Simulate checking for e-signature application
  setTimeout(() => {
    toast.add({
      severity: 'warning',
      summary: 'İmzalayıcı Bulunamadı',
      detail: 'Lütfen imzalayıcı uygulamasını indirip kurun ve tekrar deneyin',
      life: 5000
    })
  }, 2000)
}

// Handle login
const handleLogin = async () => {
  // Validate based on current login mode
  if (authStore.loginMode === 'email') {
    validateEmail()
    validatePassword()
  } else if (authStore.loginMode === 'mobile') {
    validateOperator()
    validatePhoneNumber()
  } else if (authStore.loginMode === 'esignature') {
    // E-signature mode uses download/retry flow, no validation needed
  }
  
  if (!isFormValid.value) return

  // For now, only email login is implemented
  if (authStore.loginMode === 'email') {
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
  } else {
    // For mobile and e-signature login (placeholder)
    toast.add({
      severity: 'info',
      summary: 'Bilgi',
      detail: `${authStore.loginMode === 'mobile' ? 'Mobil İmza' : 'E-İmza'} ile giriş özelliği yakında aktif olacak`,
      life: 3000
    })
  }
}

// Dynamic content functions
const getPageTitle = () => {
  switch (authStore.loginMode) {
    case 'email': return 'İzİmza\'ya Giriş Yap'
    case 'mobile': return 'Mobil İmza ile Giriş'
    case 'esignature': return 'E-İmza ile Giriş'
    case 'register': return 'Kayıt Ol'
    case 'forgot-password': return 'Parolanızı mı unuttunuz?'
    default: return 'İzİmza\'ya Giriş Yap'
  }
}

const getPageSubtitle = () => {
  switch (authStore.loginMode) {
    case 'email': return 'Dijital imza süreçlerinizi yönetmek için giriş yapın'
    case 'mobile': return 'Mobil imzanız ile güvenli giriş yapın'
    case 'esignature': return 'E-imza sertifikanız ile güvenli giriş yapın'
    case 'register': return 'İzİmza hesabınızı oluşturun ve dijital imza dünyasına adım atın'
    case 'forgot-password': return 'Şifrenizi sıfırlamak için e-posta adresinizi giriniz. Size şifre sıfırlama e-postası göndereceğiz.'
    default: return 'Dijital imza süreçlerinizi yönetmek için giriş yapın'
  }
}

const getButtonLabel = () => {
  switch (authStore.loginMode) {
    case 'email': 
    case 'mobile': return 'Giriş Yap'
    case 'register': return 'Kayıt Ol'
    case 'forgot-password': return 'Gönder'
    default: return 'Giriş Yap'
  }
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

.forgot-password-info {
  margin-bottom: 1.5rem;
}

.forgot-instruction {
  color: #6b7280;
  font-size: 0.875rem;
  line-height: 1.5;
  margin: 0;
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
  
  .download-buttons {
    flex-direction: column;
    gap: 0.5rem;
  }
  
  .form-row {
    flex-direction: column;
    gap: 1rem;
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

/* Form help text */
.form-help {
  color: #6b7280;
  font-size: 0.75rem;
  margin-top: 0.25rem;
}

/* E-Signature Download Section */
.esignature-download-section {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  text-align: center;
}

.download-instruction {
  color: #374151;
  font-size: 0.875rem;
  line-height: 1.5;
  margin: 0;
}

.download-buttons {
  display: flex;
  flex-direction: row;
  gap: 0.75rem;
}

.download-btn {
  width: 100%;
  padding: 0.875rem 1rem;
  border-radius: 10px;
  font-weight: 600;
  font-size: 0.875rem;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  color: #374151 !important;
  border: 1px solid #d1d5db !important;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.download-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08), 0 4px 10px rgba(0, 0, 0, 0.05);
  border-color: #081e52 !important;
}

.download-btn .pi {
  margin-right: 0.5rem;
}

.retry-section {
  border-top: 1px solid #e5e7eb;
  padding-top: 1.5rem;
  margin-top: 0.5rem;
}

.retry-instruction {
  color: #6b7280;
  font-size: 0.875rem;
  line-height: 1.5;
  margin: 0 0 1rem 0;
}

.retry-btn {
  background: #081e52 !important;
  border: none !important;
  border-radius: 10px;
  color: white !important;
  font-weight: 600;
  font-size: 0.875rem;
  padding: 0.75rem 1.5rem;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 2px 4px rgba(8, 30, 82, 0.2);
}

.retry-btn:hover {
  background: #0f2a6b !important;
  box-shadow: 0 8px 25px rgba(8, 30, 82, 0.25), 0 4px 12px rgba(8, 30, 82, 0.15);
  transform: translateY(-1px);
}

.retry-btn .pi {
  margin-right: 0.5rem;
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

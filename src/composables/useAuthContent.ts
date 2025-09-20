import type { LoginMode } from '@/stores/auth'
import { useI18n } from 'vue-i18n'

export const useAuthContent = () => {
  const { t } = useI18n()

  const getPageTitle = (mode: LoginMode) => {
    switch (mode) {
      case 'email': return t('auth.emailLogin')
      case 'mobile': return t('auth.mobileLogin')
      case 'esignature': return t('auth.eSignatureLogin')
      case 'register': return t('auth.register')
      case 'forgot-password': return t('auth.forgotPassword')
      default: return t('auth.emailLogin')
    }
  }

  const getPageSubtitle = (mode: LoginMode) => {
    switch (mode) {
      case 'email': return t('auth.emailSubtitle')
      case 'mobile': return t('auth.mobileSubtitle')
      case 'esignature': return t('auth.eSignatureSubtitle')
      case 'register': return t('auth.registerSubtitle')
      case 'forgot-password': return t('auth.forgotSubtitle')
      default: return t('auth.emailSubtitle')
    }
  }

  const getButtonLabel = (mode: LoginMode) => {
    switch (mode) {
      case 'email': 
      case 'mobile': return t('auth.login')
      case 'register': return t('auth.registerButton')
      case 'forgot-password': return t('auth.sendResetLink')
      default: return t('auth.login')
    }
  }

  return {
    getPageTitle,
    getPageSubtitle,
    getButtonLabel
  }
}

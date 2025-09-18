import type { LoginMode } from '@/stores/auth'

export const useAuthContent = () => {
  const getPageTitle = (mode: LoginMode) => {
    switch (mode) {
      case 'email': return 'İzİmza\'ya Giriş Yap'
      case 'mobile': return 'Mobil İmza ile Giriş'
      case 'esignature': return 'E-İmza ile Giriş'
      case 'register': return 'Kayıt Ol'
      case 'forgot-password': return 'Parolanızı mı unuttunuz?'
      default: return 'İzİmza\'ya Giriş Yap'
    }
  }

  const getPageSubtitle = (mode: LoginMode) => {
    switch (mode) {
      case 'email': return 'Dijital imza süreçlerinizi yönetmek için giriş yapın'
      case 'mobile': return 'Mobil imzanız ile güvenli giriş yapın'
      case 'esignature': return 'E-imza sertifikanız ile güvenli giriş yapın'
      case 'register': return 'İzİmza hesabınızı oluşturun ve dijital imza dünyasına adım atın'
      case 'forgot-password': return 'Şifrenizi sıfırlamak için e-posta adresinizi giriniz. Size şifre sıfırlama e-postası göndereceğiz.'
      default: return 'Dijital imza süreçlerinizi yönetmek için giriş yapın'
    }
  }

  const getButtonLabel = (mode: LoginMode) => {
    switch (mode) {
      case 'email': 
      case 'mobile': return 'Giriş Yap'
      case 'register': return 'Kayıt Ol'
      case 'forgot-password': return 'Gönder'
      default: return 'Giriş Yap'
    }
  }

  return {
    getPageTitle,
    getPageSubtitle,
    getButtonLabel
  }
}

export default {
  // Auth sayfası
  auth: {
    // Başlıklar
    emailLogin: 'E-Posta ile Giriş',
    mobileLogin: 'Mobil İmza ile Giriş', 
    eSignatureLogin: 'E-İmza ile Giriş',
    register: 'Kayıt Ol',
    forgotPassword: 'Şifremi Unuttum',
    
    // Alt başlıklar
    emailSubtitle: 'E-posta adresiniz ve şifrenizle giriş yapın',
    mobileSubtitle: 'Mobil operatörünüz üzerinden güvenli giriş',
    eSignatureSubtitle: 'E-İmza sertifikanızla güvenli giriş',
    registerSubtitle: 'Yeni hesap oluşturun',
    forgotSubtitle: 'Şifrenizi sıfırlamak için e-posta adresinizi girin',
    
    // Form alanları
    email: 'E-Posta',
    password: 'Şifre',
    rememberMe: 'Beni hatırla',
    forgotPasswordLink: 'Şifremi unuttum',
    
    // Mobil form
    operator: 'Operatör',
    phoneNumber: 'Telefon Numarası',
    selectOperator: 'Operatör seçiniz',
    phoneNumberPlaceholder: '5XX XXX XXXX',
    
    // Register form
    firstName: 'Ad',
    lastName: 'Soyad',
    confirmPassword: 'Şifre Doğrulama',
    acceptTerms: 'Kullanım şartlarını kabul ediyorum',
    
    // Register form placeholders
    firstNamePlaceholder: 'Adınızı girin',
    lastNamePlaceholder: 'Soyadınızı girin',
    emailPlaceholder: 'ornek@email.com',
    passwordPlaceholder: 'Şifrenizi girin',
    confirmPasswordPlaceholder: 'Şifre tekrarı',
    termsText: 'İzimza Kullanım Şartları\'nı kabul ediyorum. Aydınlatma Metni\'ni okudum ve anladım.',
    
    // Butonlar
    login: 'Giriş Yap',
    loginWith: 'ile Giriş Yap',
    registerButton: 'Kayıt Ol',
    sendResetLink: 'Sıfırlama Bağlantısı Gönder',
    backToLogin: 'Giriş sayfasına dön',
    
    // Login mode seçenekleri
    loginModes: {
      email: 'E-Posta',
      mobile: 'Mobil İmza', 
      esignature: 'E-İmza'
    },

    // Alternative login butonları
    altLoginButtons: {
      eSignatureLogin: 'E-İmza ile Giriş',
      mobileSignatureLogin: 'Mobil İmza ile Giriş',
      emailPasswordLogin: 'E-Posta ve Şifre ile Giriş'
    },
    
    // E-signature
    eSignatureDescription: 'E-İmza ile giriş yapabilmek için önce imzalayıcı uygulamasını indirmeniz gerekmektedir.',
    downloadForWindows: 'Windows için İmzalayıcıyı İndir',
    downloadForMac: 'Mac için İmzalayıcıyı İndir',
    afterDownloadText: 'İmzalayıcıyı indirdikten ve kurduktan sonra aşağıdaki butona tıklayın.',
    retry: 'Tekrar Dene',
    
    // Validation mesajları
    validation: {
      // Email validation
      emailRequired: 'E-posta adresi gerekli',
      emailInvalid: 'Geçerli bir e-posta adresi girin',
      emailFormat: 'Lütfen doğru formatta E-posta adresi giriniz.',
      
      // Password validation
      passwordRequired: 'Şifre gerekli',
      passwordMin: 'Şifre en az 6 karakter olmalı',
      passwordStrength: 'Şifre en az bir büyük harf, bir küçük harf ve bir rakam içermelidir',
      passwordsNotMatch: 'Şifreler eşleşmiyor',
      confirmPasswordRequired: 'Şifre doğrulama gerekli',
      
      // Mobile validation
      operatorRequired: 'Operatör seçimi gerekli',
      phoneRequired: 'Telefon numarası gerekli',
      phoneStartsWith5: 'Numara 5 rakamı ile başlamalıdır',
      phoneFormat: 'Telefon numarası 10 haneli olmalıdır (5XXXXXXXXX)',
      
      // Register validation
      firstNameRequired: 'Ad gerekli',
      firstNameMin: 'Ad en az 2 karakter olmalı',
      lastNameRequired: 'Soyad gerekli', 
      lastNameMin: 'Soyad en az 2 karakter olmalı',
      termsRequired: 'Kullanım şartlarını kabul etmelisiniz',
      termsAccept: 'Kullanım şartlarını kabul etmelisiniz'
    }
  },

  // Sağ panel - Nasıl Çalışır
  howItWorks: {
    title: 'Nasıl Çalışır?',
    step1: {
      title: 'İmzalayıcıyı İndirin',
      description: 'İmzalayıcı uygulamasını bilgisayarınıza indirip kurun.'
    },
    step2: {
      title: 'E-İmzanızı Takın',
      description: 'İmzalamaya başlamak için e-imzanızı bilgisayarınıza takın.'
    },
    step3: {
      title: 'İmzalayın',
      description: 'İstediğiniz dokümanları İzİmza\'da tek tıkla imzalayın.'
    }
  },

  // Alt kısım metinleri
  footer: {
    or: 'veya',
    noAccount: 'Hesabınız yok mu?',
    signUp: 'Kayıt olun',
    hasAccount: 'Zaten hesabınız var mı?',
    signIn: 'Giriş yapın',
    backToLogin: 'Giriş\'e geri dön'
  },

  // Toast bildirimleri
  notifications: {
    eSignatureCheck: 'E-İmza Kontrolü',
    signerCheckInProgress: 'İmzalayıcı uygulaması kontrol ediliyor...',
    signerNotFound: 'İmzalayıcı Bulunamadı',
    signerNotFoundMessage: 'Lütfen imzalayıcı uygulamasını indirip kurun ve tekrar deneyin',
    error: 'Hata',
    generalError: 'Bir hata oluştu. Lütfen tekrar deneyin.',
    warning: 'Uyarı',
    fillAllFields: 'Lütfen tüm alanları doğru şekilde doldurun.',
    success: 'Başarılı',
    loginSuccess: 'Giriş başarılı! Yönlendiriliyorsunuz...',
    loginFailed: 'Giriş başarısız',
    mobileLoginSuccess: 'Mobil imza ile giriş başarılı! Yönlendiriliyorsunuz...',
    registerSuccess: 'Kayıt işlemi başarılı! Giriş yapabilirsiniz.',
    emailSent: 'E-posta Gönderildi',
    passwordResetSent: 'Şifre sıfırlama linki e-posta adresinize gönderildi.',
    info: 'Bilgi',
    eSignatureComingSoon: 'E-İmza ile giriş özelliği yakında aktif olacak'
  }
}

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
  },

  // Sidebar navigation
  sidebar: {
    // Navigation menu items
    dashboard: 'Anasayfa',
    sign: 'İmzala',
    timestamp: 'Zaman Damgala',
    archive: 'Arşiv',
    profile: 'Profil',
    
    // Support section
    support: 'Destek',
    help: 'Yardım',
    feedback: 'Geri Bildirim'
  },

  // Header
  header: {
    // User dropdown
    profile: 'Profil',
    logout: 'Çıkış Yap',
    
    // User roles
    roles: {
      admin: 'Yönetici',
      premiumUser: 'Premium Kullanıcı',
      user: 'Kullanıcı'
    }
  },

  // Dashboard
  dashboard: {
    // Welcome section
    welcome: {
      greeting: 'Merhaba, {name}',
      subtitle: 'Dijital imza süreçlerinizi buradan yönetebilirsiniz'
    },
    
    // Stats cards
    stats: {
      totalSignatures: 'Toplam İmzalama',
      archivedDocuments: 'Arşivlenen Doküman',
      remainingCredits: 'Kalan Kontör',
      usedStorage: 'Kullanılan Alan',
      active: 'Aktif'
    },
    
    // Quick sign section
    quickSign: {
      title: 'Hemen İmzala',
      subtitle: 'Dokümanlarınızı hızlıca imzalayın',
      dragDrop: 'Dosyalarınızı yüklemek için buraya tıklayın ya da sürükleyip bırakın...',
      browse: 'Gözat',
      supportedFormats: 'Desteklenen formatlar: PDF, DOC, DOCX',
      maxSize: 'Maksimum dosya boyutu: 10MB',
      signNow: 'Şimdi İmzala',
      processing: 'İşleniyor...',
      selectedFiles: 'Seçilen Dosyalar',
      clear: 'Temizle'
    },
    
    // Recent documents
    recentDocs: {
      title: 'Son Dokümanlar',
      viewAll: 'Tümünü Gör',
      fileName: 'Dosya Adı',
      status: 'Durum',
      date: 'Tarih',
      actions: 'İşlemler',
      signed: 'İmzalandı',
      pending: 'Bekliyor',
      expired: 'Süresi Doldu',
      archived: 'Arşivlendi',
      view: 'Görüntüle',
      download: 'İndir',
      share: 'Paylaş',
      more: 'Daha Fazla',
      noDocuments: 'Henüz işlem yapılmış bir dokümanınız yok.',
      today: 'Bugün',
      yesterday: 'Dün',
      daysAgo: '{days} gün önce',
      viewingDocument: 'Doküman Görüntüleniyor',
      openingDocument: '{name} açılıyor...',
      downloadStarted: 'İndirme Başlatıldı',
      downloadingDocument: '{name} indiriliyor...',
      documentMenu: 'Doküman Menüsü',
      actionsFor: '{name} için işlemler'
    }
  },

  // Sign page
  sign: {
    // Page header
    title: 'İmzala',
    subtitle: 'Dosyalarınızı dijital olarak imzalayın',
    
    // Recent signed documents
    recentSigned: {
      title: 'Son İmzalanan Dökümanlar',
      viewAll: 'Tümünü Gör',
      signed: 'İmzalandı',
      noDocuments: 'Henüz imzalanmış döküman bulunmuyor'
    }
  },

  // Timestamp page
  timestamp: {
    // Page header
    title: 'Zaman Damgala',
    subtitle: 'Dosyalarınıza güvenli zaman damgası ekleyin',
    
    // Timestamp section
    addTimestamp: 'Zaman Damgası Ekle',
    description: 'Zaman damgası eklemek istediğiniz dosyaları yükleyin',
    
    // Info section
    whatIsTimestamp: 'Zaman Damgası Nedir?',
    timestampInfo: 'Zaman damgası, bir belgenin belirli bir zamanda var olduğunu kanıtlayan güvenli bir işarettir. Bu işlem sayesinde belgenizin o tarihte mevcut olduğunu yasal olarak ispatlayabilirsiniz.'
  },

  // Archive page
  archive: {
    // Page header
    title: 'Arşiv',
    subtitle: 'Tüm dokümanlarınızı görüntüleyin ve yönetin',
    
    // Search and actions
    search: 'Ara...',
    filter: 'Filtrele',
    export: 'Dışa Aktar',
    
    // Filters
    filters: {
      status: 'Durum',
      fileType: 'Dosya Türü',
      dateRange: 'Tarih Aralığı',
      allStatuses: 'Tüm Durumlar',
      allTypes: 'Tüm Türler',
      selectDate: 'Tarih seçin',
      activeFilters: 'Aktif Filtreler',
      clearAll: 'Tümünü Temizle'
    },
    
    // Table headers
    table: {
      document: 'Döküman',
      status: 'Durum',
      date: 'Tarih',
      size: 'Boyut',
      actions: 'İşlemler'
    },
    
    // Status options
    statuses: {
      signed: 'İmzalandı',
      pending: 'Bekliyor',
      expired: 'Süresi Doldu',
      archived: 'Arşivlendi'
    },
    
    // File types
    fileTypes: {
      pdf: 'PDF',
      doc: 'Word Belgesi',
      excel: 'Excel Tablosu',
      image: 'Resim'
    },
    
    // Actions
    actions: {
      view: 'Görüntüle',
      download: 'İndir',
      share: 'Paylaş',
      delete: 'Sil'
    },
    
    // Empty state
    noDocuments: 'Hiç doküman bulunamadı',
    noResults: 'Arama kriterlerinize uygun doküman bulunamadı',
    
    // Pagination
    pagination: {
      showing: 'Gösterilen',
      of: 'toplam',
      results: 'sonuç',
      itemsPerPage: 'Sayfa başına öğe'
    }
  },

  // Profile page
  profile: {
    // Page header
    title: 'Profil',
    subtitle: 'Hesap bilgilerinizi ve uygulama ayarlarınızı yönetin',
    
    // Tab labels
    tabs: {
      profile: 'Profil',
      signature: 'İmza Ayarları',
      billing: 'Abonelik & Fatura',
      recipients: 'Kayıtlı Alıcılar',
      eypRecipients: 'Kayıtlı EYP Alıcıları',
      eypDefinitions: 'EYP Tanımlamaları'
    },
    
    // Profile Info tab
    info: {
      personalInfo: 'Kişisel Bilgiler',
      firstName: 'Ad',
      lastName: 'Soyad',
      email: 'E-posta',
      phone: 'Telefon',
      company: 'Şirket',
      position: 'Pozisyon',
      address: 'Adres',
      city: 'Şehir',
      country: 'Ülke',
      save: 'Kaydet',
      cancel: 'İptal',
      edit: 'Düzenle',
      changePassword: 'Şifre Değiştir',
      currentPassword: 'Mevcut Şifre',
      newPassword: 'Yeni Şifre',
      confirmNewPassword: 'Yeni Şifre Tekrar',
      updatePassword: 'Şifreyi Güncelle',
      security: 'Güvenlik',
      lastChanged: 'Son değiştirilme',
      change: 'Değiştir'
    },
    
    // Signature Settings tab
    signature: {
      title: 'İmza Ayarları',
      createSignature: 'İmza Oluştur',
      signatureType: 'İmza Türü',
      handwritten: 'El Yazısı',
      typed: 'Yazılı',
      upload: 'Yükle',
      signatureText: 'İmza Metni',
      fontFamily: 'Font Ailesi',
      fontSize: 'Font Boyutu',
      color: 'Renk',
      preview: 'Önizleme',
      saveSignature: 'İmzayı Kaydet',
      deleteSignature: 'İmzayı Sil',
      defaultSignature: 'Varsayılan İmza',
      setAsDefault: 'Varsayılan Yap',
      mobileSignatureInfo: 'Mobil İmza Bilgileri',
      mobileSignatureNumber: 'Mobil İmza Numarası',
      mobileSignatureOperator: 'Mobil İmza Operatörü',
      pdfSignaturePlacement: 'PDF İmza Yerleştirme',
      signaturePosition: 'İmza Pozisyonu',
      signatureSize: 'İmza Boyutu',
      automaticPlacement: 'Otomatik Yerleştirme',
      manualPlacement: 'Manuel Yerleştirme',
      uploadOrDraw: 'İmza Yükle veya Çiz',
      defaultSignatureText: 'Varsayılan İmza Yazısı'
    },
    
    // Billing tab
    billing: {
      title: 'Abonelik & Fatura',
      currentPlan: 'Mevcut Plan',
      planDetails: 'Plan Detayları',
      features: 'Özellikler',
      billingHistory: 'Fatura Geçmişi',
      paymentMethod: 'Ödeme Yöntemi',
      addPaymentMethod: 'Ödeme Yöntemi Ekle',
      changePlan: 'Plan Değiştir',
      cancelSubscription: 'Aboneliği İptal Et',
      renewalDate: 'Yenileme Tarihi',
      amount: 'Tutar',
      status: 'Durum',
      invoice: 'Fatura',
      download: 'İndir',
      usageDetails: 'Kullanım Detayları',
      viewDetails: 'Detayları Görüntüle',
      archivedDocuments: 'Arşivlenen Dokümanlar',
      signedDocuments: 'İmzalanan Dokümanlar',
      remainingCredits: 'Kalan Kontör',
      storageArea: 'Arşiv Alanı',
      usedStorageArea: 'Kullanılan Arşiv Alanı',
      billingInfo: 'Fatura Bilgileri',
      noBillingInfo: 'Fatura bilgisi bulunamadı. Lütfen fatura bilgilerinizi ekleyin.'
    },
    
    // Recipients tab
    recipients: {
      title: 'Kayıtlı Alıcılar',
      addRecipient: 'Alıcı Ekle',
      name: 'Ad Soyad',
      email: 'E-posta',
      phone: 'Telefon',
      company: 'Şirket',
      actions: 'İşlemler',
      edit: 'Düzenle',
      delete: 'Sil',
      noRecipients: 'Henüz kayıtlı alıcı bulunmuyor',
      addFirstRecipient: 'İlk alıcınızı ekleyin'
    },
    
    // EYP Recipients tab
    eypRecipients: {
      title: 'Kayıtlı EYP Alıcıları',
      addEYPRecipient: 'EYP Alıcısı Ekle',
      eypId: 'EYP ID',
      description: 'Açıklama',
      noEYPRecipients: 'Henüz kayıtlı EYP alıcısı bulunmuyor',
      addFirstEYPRecipient: 'Kayıtlı alıcı oluşturmak için \'Yeni EYP Alıcısı\' butonuna tıklayın.'
    },
    
    // EYP Definitions tab
    eypDefinitions: {
      title: 'EYP Tanımlamaları',
      addDefinition: 'Tanımlama Ekle',
      definitionName: 'Tanımlama Adı',
      definitionValue: 'Tanımlama Değeri',
      category: 'Kategori',
      isActive: 'Aktif',
      noDefinitions: 'Henüz EYP tanımlaması bulunmuyor',
      description: 'EYP göndermek için gerekli oluşturan bilgilerini buradan ayarlayabilirsiniz.',
      creatorInfo: 'Oluşturan Bilgileri',
      type: 'Türü',
      tckn: 'TCKN',
      firstName: 'İsim',
      lastName: 'Soyisim',
      contactInfo: 'İletişim Bilgileri',
      phone: 'Telefon',
      phone2: 'Telefon 2',
      email: 'Email',
      fax: 'Fax',
      address: 'Adres',
      district: 'Mahalle',
      city: 'Şehir',
      country: 'Ülke',
      website: 'Web Adresi'
    }
  }
}

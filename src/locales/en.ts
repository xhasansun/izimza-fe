export default {
  // Auth page
  auth: {
    // Titles
    emailLogin: 'Email Login',
    mobileLogin: 'Mobile Signature Login', 
    eSignatureLogin: 'E-Signature Login',
    register: 'Sign Up',
    forgotPassword: 'Forgot Password',
    
    // Subtitles
    emailSubtitle: 'Sign in with your email address and password',
    mobileSubtitle: 'Secure login through your mobile operator',
    eSignatureSubtitle: 'Secure login with your E-Signature certificate',
    registerSubtitle: 'Create a new account',
    forgotSubtitle: 'Enter your email address to reset your password',
    
    // Form fields
    email: 'Email',
    password: 'Password',
    rememberMe: 'Remember me',
    forgotPasswordLink: 'Forgot password',
    
    // Mobile form
    operator: 'Operator',
    phoneNumber: 'Phone Number',
    selectOperator: 'Select operator',
    phoneNumberPlaceholder: '5XX XXX XXXX',
    
    // Register form
    firstName: 'First Name',
    lastName: 'Last Name',
    confirmPassword: 'Confirm Password',
    acceptTerms: 'I accept the terms of use',
    
    // Register form placeholders
    firstNamePlaceholder: 'Enter your first name',
    lastNamePlaceholder: 'Enter your last name',
    emailPlaceholder: 'example@email.com',
    passwordPlaceholder: 'Enter your password',
    confirmPasswordPlaceholder: 'Repeat password',
    termsText: 'I accept the İzimza Terms of Use. I have read and understood the Privacy Notice.',
    
    // Buttons
    login: 'Sign In',
    loginWith: 'Sign In with',
    registerButton: 'Sign Up',
    sendResetLink: 'Send Reset Link',
    backToLogin: 'Back to login',
    
    // Login mode options
    loginModes: {
      email: 'Email',
      mobile: 'Mobile Signature', 
      esignature: 'E-Signature'
    },

    // Alternative login buttons
    altLoginButtons: {
      eSignatureLogin: 'Sign in with E-Signature',
      mobileSignatureLogin: 'Sign in with Mobile Signature',
      emailPasswordLogin: 'Sign in with Email & Password'
    },
    
    // E-signature
    eSignatureDescription: 'To login with E-Signature, you need to download and install the signer application first.',
    downloadForWindows: 'Download Signer for Windows',
    downloadForMac: 'Download Signer for Mac',
    afterDownloadText: 'After downloading and installing the signer, click the button below.',
    retry: 'Retry',
    
    // Validation messages
    validation: {
      // Email validation
      emailRequired: 'Email address is required',
      emailInvalid: 'Please enter a valid email address',
      emailFormat: 'Please enter a valid email format.',
      
      // Password validation
      passwordRequired: 'Password is required',
      passwordMin: 'Password must be at least 6 characters',
      passwordStrength: 'Password must contain at least one uppercase letter, one lowercase letter and one number',
      passwordsNotMatch: 'Passwords do not match',
      confirmPasswordRequired: 'Password confirmation is required',
      
      // Mobile validation
      operatorRequired: 'Operator selection is required',
      phoneRequired: 'Phone number is required',
      phoneStartsWith5: 'Number must start with 5',
      phoneFormat: 'Phone number must be 10 digits (5XXXXXXXXX)',
      
      // Register validation
      firstNameRequired: 'First name is required',
      firstNameMin: 'First name must be at least 2 characters',
      lastNameRequired: 'Last name is required',
      lastNameMin: 'Last name must be at least 2 characters',
      termsRequired: 'You must accept the terms of use',
      termsAccept: 'You must accept the terms of use'
    }
  },

  // Right panel - How It Works
  howItWorks: {
    title: 'How It Works?',
    step1: {
      title: 'Download Signer',
      description: 'Download and install the signer application to your computer.'
    },
    step2: {
      title: 'Attach Your E-Signature',
      description: 'Attach your e-signature to your computer to start signing.'
    },
    step3: {
      title: 'Sign Documents',
      description: 'Sign your desired documents with one click on İzİmza.'
    }
  },

  // Footer texts
  footer: {
    or: 'or',
    noAccount: 'Don\'t have an account?',
    signUp: 'Sign up',
    hasAccount: 'Already have an account?',
    signIn: 'Sign in',
    backToLogin: 'Back to login'
  },

  // Toast notifications
  notifications: {
    eSignatureCheck: 'E-Signature Check',
    signerCheckInProgress: 'Checking signer application...',
    signerNotFound: 'Signer Not Found',
    signerNotFoundMessage: 'Please download and install the signer application and try again',
    error: 'Error',
    generalError: 'An error occurred. Please try again.',
    warning: 'Warning',
    fillAllFields: 'Please fill all fields correctly.',
    success: 'Success',
    loginSuccess: 'Login successful! Redirecting...',
    loginFailed: 'Login failed',
    mobileLoginSuccess: 'Mobile signature login successful! Redirecting...',
    registerSuccess: 'Registration successful! You can now login.',
    emailSent: 'Email Sent',
    passwordResetSent: 'Password reset link has been sent to your email address.',
    info: 'Info',
    eSignatureComingSoon: 'E-Signature login feature will be available soon'
  },

  // Sidebar navigation
  sidebar: {
    // Navigation menu items
    dashboard: 'Dashboard',
    sign: 'Sign',
    timestamp: 'Timestamp',
    archive: 'Archive',
    profile: 'Profile',
    
    // Support section
    support: 'Support',
    help: 'Help',
    feedback: 'Feedback'
  },

  // Header
  header: {
    // User dropdown
    profile: 'Profile',
    logout: 'Logout',
    
    // User roles
    roles: {
      admin: 'Administrator',
      premiumUser: 'Premium User',
      user: 'User'
    }
  },

  // Dashboard
  dashboard: {
    // Welcome section
    welcome: {
      greeting: 'Hello, {name}',
      subtitle: 'Manage your digital signature processes from here'
    },
    
    // Stats cards
    stats: {
      totalSignatures: 'Total Signatures',
      archivedDocuments: 'Archived Documents',
      remainingCredits: 'Remaining Credits',
      usedStorage: 'Used Storage',
      active: 'Active'
    },
    
    // Quick sign section
    quickSign: {
      title: 'Quick Sign',
      subtitle: 'Sign your documents quickly',
      dragDrop: 'Click here or drag and drop your files...',
      browse: 'Browse',
      supportedFormats: 'Supported formats: PDF, DOC, DOCX',
      maxSize: 'Maximum file size: 10MB',
      signNow: 'Sign Now',
      processing: 'Processing...',
      selectedFiles: 'Selected Files',
      clear: 'Clear'
    },
    
    // Recent documents
    recentDocs: {
      title: 'Recent Documents',
      viewAll: 'View All',
      fileName: 'File Name',
      status: 'Status',
      date: 'Date',
      actions: 'Actions',
      signed: 'Signed',
      pending: 'Pending',
      expired: 'Expired',
      archived: 'Archived',
      view: 'View',
      download: 'Download',
      share: 'Share',
      more: 'More',
      noDocuments: 'You have no processed documents yet.',
      today: 'Today',
      yesterday: 'Yesterday',
      daysAgo: '{days} days ago',
      viewingDocument: 'Viewing Document',
      openingDocument: 'Opening {name}...',
      downloadStarted: 'Download Started',
      downloadingDocument: 'Downloading {name}...',
      documentMenu: 'Document Menu',
      actionsFor: 'Actions for {name}'
    }
  },

  // Sign page
  sign: {
    // Page header
    title: 'Sign',
    subtitle: 'Sign your documents digitally',
    
    // Recent signed documents
    recentSigned: {
      title: 'Recently Signed Documents',
      viewAll: 'View All',
      signed: 'Signed',
      noDocuments: 'No signed documents found yet'
    }
  },

  // Timestamp page
  timestamp: {
    // Page header
    title: 'Timestamp',
    subtitle: 'Add secure timestamps to your documents',
    
    // Timestamp section
    addTimestamp: 'Add Timestamp',
    description: 'Upload files you want to add timestamps to',
    
    // Info section
    whatIsTimestamp: 'What is a Timestamp?',
    timestampInfo: 'A timestamp is a secure mark that proves a document existed at a specific time. Through this process, you can legally prove that your document was available on that date.'
  },

  // Archive page
  archive: {
    // Page header
    title: 'Archive',
    subtitle: 'View and manage all your documents',
    
    // Search and actions
    search: 'Search...',
    filter: 'Filter',
    export: 'Export',
    
    // Filters
    filters: {
      status: 'Status',
      fileType: 'File Type',
      dateRange: 'Date Range',
      allStatuses: 'All Statuses',
      allTypes: 'All Types',
      selectDate: 'Select date',
      activeFilters: 'Active Filters',
      clearAll: 'Clear All'
    },
    
    // Table headers
    table: {
      document: 'Document',
      status: 'Status',
      date: 'Date',
      size: 'Size',
      actions: 'Actions'
    },
    
    // Status options
    statuses: {
      signed: 'Signed',
      pending: 'Pending',
      expired: 'Expired',
      archived: 'Archived'
    },
    
    // File types
    fileTypes: {
      pdf: 'PDF',
      doc: 'Word Document',
      excel: 'Excel Spreadsheet',
      image: 'Image'
    },
    
    // Actions
    actions: {
      view: 'View',
      download: 'Download',
      share: 'Share',
      delete: 'Delete'
    },
    
    // Empty state
    noDocuments: 'No documents found',
    noResults: 'No documents match your search criteria',
    
    // Pagination
    pagination: {
      showing: 'Showing',
      of: 'of',
      results: 'results',
      itemsPerPage: 'Items per page'
    }
  },

  // Profile page
  profile: {
    // Page header
    title: 'Profile',
    subtitle: 'Manage your account information and application settings',
    
    // Tab labels
    tabs: {
      profile: 'Profile',
      signature: 'Signature Settings',
      billing: 'Subscription & Billing',
      recipients: 'Registered Recipients',
      eypRecipients: 'Registered EYP Recipients',
      eypDefinitions: 'EYP Definitions'
    },
    
    // Profile Info tab
    info: {
      personalInfo: 'Personal Information',
      firstName: 'First Name',
      lastName: 'Last Name',
      email: 'Email',
      phone: 'Phone',
      company: 'Company',
      position: 'Position',
      address: 'Address',
      city: 'City',
      country: 'Country',
      save: 'Save',
      cancel: 'Cancel',
      edit: 'Edit',
      changePassword: 'Change Password',
      currentPassword: 'Current Password',
      newPassword: 'New Password',
      confirmNewPassword: 'Confirm New Password',
      updatePassword: 'Update Password',
      security: 'Security',
      lastChanged: 'Last changed',
      change: 'Change'
    },
    
    // Signature Settings tab
    signature: {
      title: 'Signature Settings',
      createSignature: 'Create Signature',
      signatureType: 'Signature Type',
      handwritten: 'Handwritten',
      typed: 'Typed',
      upload: 'Upload',
      signatureText: 'Signature Text',
      fontFamily: 'Font Family',
      fontSize: 'Font Size',
      color: 'Color',
      preview: 'Preview',
      saveSignature: 'Save Signature',
      deleteSignature: 'Delete Signature',
      defaultSignature: 'Default Signature',
      setAsDefault: 'Set as Default',
      mobileSignatureInfo: 'Mobile Signature Information',
      mobileSignatureNumber: 'Mobile Signature Number',
      mobileSignatureOperator: 'Mobile Signature Operator',
      pdfSignaturePlacement: 'PDF Signature Placement',
      signaturePosition: 'Signature Position',
      signatureSize: 'Signature Size',
      automaticPlacement: 'Automatic Placement',
      manualPlacement: 'Manual Placement',
      uploadOrDraw: 'Upload or Draw Signature',
      defaultSignatureText: 'Default Signature Text'
    },
    
    // Billing tab
    billing: {
      title: 'Subscription & Billing',
      currentPlan: 'Current Plan',
      planDetails: 'Plan Details',
      features: 'Features',
      billingHistory: 'Billing History',
      paymentMethod: 'Payment Method',
      addPaymentMethod: 'Add Payment Method',
      changePlan: 'Change Plan',
      cancelSubscription: 'Cancel Subscription',
      renewalDate: 'Renewal Date',
      amount: 'Amount',
      status: 'Status',
      invoice: 'Invoice',
      download: 'Download',
      usageDetails: 'Usage Details',
      viewDetails: 'View Details',
      archivedDocuments: 'Archived Documents',
      signedDocuments: 'Signed Documents',
      remainingCredits: 'Remaining Credits',
      storageArea: 'Storage Area',
      usedStorageArea: 'Used Storage Area',
      billingInfo: 'Billing Information',
      noBillingInfo: 'No billing information found. Please add your billing details.'
    },
    
    // Recipients tab
    recipients: {
      title: 'Registered Recipients',
      addRecipient: 'Add Recipient',
      name: 'Full Name',
      email: 'Email',
      phone: 'Phone',
      company: 'Company',
      actions: 'Actions',
      edit: 'Edit',
      delete: 'Delete',
      noRecipients: 'No registered recipients yet',
      addFirstRecipient: 'Add your first recipient'
    },
    
    // EYP Recipients tab
    eypRecipients: {
      title: 'Registered EYP Recipients',
      addEYPRecipient: 'Add EYP Recipient',
      eypId: 'EYP ID',
      description: 'Description',
      noEYPRecipients: 'No registered EYP recipients yet',
      addFirstEYPRecipient: 'Click \'Add EYP Recipient\' button to create your first registered recipient.'
    },
    
    // EYP Definitions tab
    eypDefinitions: {
      title: 'EYP Definitions',
      addDefinition: 'Add Definition',
      definitionName: 'Definition Name',
      definitionValue: 'Definition Value',
      category: 'Category',
      isActive: 'Active',
      noDefinitions: 'No EYP definitions yet',
      description: 'You can configure the creator information required to send EYP from here.',
      creatorInfo: 'Creator Information',
      type: 'Type',
      tckn: 'TCKN',
      firstName: 'First Name',
      lastName: 'Last Name',
      contactInfo: 'Contact Information',
      phone: 'Phone',
      phone2: 'Phone 2',
      email: 'Email',
      fax: 'Fax',
      address: 'Address',
      district: 'District',
      city: 'City',
      country: 'Country',
      website: 'Website'
    }
  }
}

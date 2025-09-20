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
  }
}

import * as yup from 'yup'

// Email Login Schema
export const emailLoginSchema = yup.object({
  email: yup
    .string()
    .email('Geçerli bir e-posta adresi girin')
    .required('E-posta adresi gerekli'),
  password: yup
    .string()
    .min(6, 'Şifre en az 6 karakter olmalı')
    .required('Şifre gerekli'),
  rememberMe: yup.boolean().default(false)
})

// Mobile Login Schema
export const mobileLoginSchema = yup.object({
  selectedOperator: yup
    .string()
    .required('Operatör seçimi gerekli'),
  phoneNumber: yup
    .string()
    .matches(/^5[0-9]{9}$/, 'Geçerli bir telefon numarası girin (5XXXXXXXXX)')
    .required('Telefon numarası gerekli')
})

// Register Schema
export const registerSchema = yup.object({
  firstName: yup
    .string()
    .min(2, 'Ad en az 2 karakter olmalı')
    .required('Ad gerekli'),
  lastName: yup
    .string()
    .min(2, 'Soyad en az 2 karakter olmalı')
    .required('Soyad gerekli'),
  registerEmail: yup
    .string()
    .email('Geçerli bir e-posta adresi girin')
    .required('E-posta adresi gerekli'),
  registerPassword: yup
    .string()
    .min(6, 'Şifre en az 6 karakter olmalı')
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      'Şifre en az bir büyük harf, bir küçük harf ve bir rakam içermelidir'
    )
    .required('Şifre gerekli'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('registerPassword')], 'Şifreler eşleşmiyor')
    .required('Şifre doğrulama gerekli'),
  acceptTerms: yup
    .boolean()
    .oneOf([true], 'Kullanım şartlarını kabul etmelisiniz')
    .required('Kullanım şartlarını kabul etmelisiniz')
})

// Forgot Password Schema
export const forgotPasswordSchema = yup.object({
  forgotEmail: yup
    .string()
    .email('Geçerli bir e-posta adresi girin')
    .required('E-posta adresi gerekli')
})

// Type definitions
export type EmailLoginForm = yup.InferType<typeof emailLoginSchema>
export type MobileLoginForm = yup.InferType<typeof mobileLoginSchema>
export type RegisterForm = yup.InferType<typeof registerSchema>
export type ForgotPasswordForm = yup.InferType<typeof forgotPasswordSchema>

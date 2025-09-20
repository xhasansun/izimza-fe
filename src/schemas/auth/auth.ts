import * as yup from 'yup'

// Email Login Schema Factory
export const createEmailLoginSchema = (t: (key: string) => string) => yup.object({
  email: yup
    .string()
    .email(t('auth.validation.emailInvalid'))
    .matches(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      t('auth.validation.emailFormat')
    )
    .required(t('auth.validation.emailRequired')),
  password: yup
    .string()
    .min(6, t('auth.validation.passwordMin'))
    .required(t('auth.validation.passwordRequired')),
  rememberMe: yup.boolean().default(false)
})

// Backward compatibility
export const emailLoginSchema = createEmailLoginSchema((key) => key)

// Mobile Login Schema Factory
export const createMobileLoginSchema = (t: (key: string) => string) => yup.object({
  selectedOperator: yup
    .string()
    .required(t('auth.validation.operatorRequired')),
  phoneNumber: yup
    .string()
    .required(t('auth.validation.phoneRequired'))
    .test('starts-with-5', t('auth.validation.phoneStartsWith5'), (value) => {
      if (!value) return true // required zaten kontrol ediyor
      return value.charAt(0) === '5'
    })
    .matches(/^5[0-9]{9}$/, t('auth.validation.phoneFormat'))
})

// Backward compatibility
export const mobileLoginSchema = createMobileLoginSchema((key) => key)

// Register Schema Factory
export const createRegisterSchema = (t: (key: string) => string) => yup.object({
  firstName: yup
    .string()
    .min(2, t('auth.validation.firstNameMin'))
    .required(t('auth.validation.firstNameRequired')),
  lastName: yup
    .string()
    .min(2, t('auth.validation.lastNameMin'))
    .required(t('auth.validation.lastNameRequired')),
  registerEmail: yup
    .string()
    .email(t('auth.validation.emailInvalid'))
    .matches(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      t('auth.validation.emailFormat')
    )
    .required(t('auth.validation.emailRequired')),
  registerPassword: yup
    .string()
    .min(6, t('auth.validation.passwordMin'))
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      t('auth.validation.passwordStrength')
    )
    .required(t('auth.validation.passwordRequired')),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('registerPassword')], t('auth.validation.passwordsNotMatch'))
    .required(t('auth.validation.confirmPasswordRequired')),
  acceptTerms: yup
    .boolean()
    .oneOf([true], t('auth.validation.termsAccept'))
    .required(t('auth.validation.termsRequired'))
})

// Backward compatibility
export const registerSchema = createRegisterSchema((key) => key)

// Forgot Password Schema Factory
export const createForgotPasswordSchema = (t: (key: string) => string) => yup.object({
  forgotEmail: yup
    .string()
    .email(t('auth.validation.emailInvalid'))
    .matches(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      t('auth.validation.emailFormat')
    )
    .required(t('auth.validation.emailRequired'))
})

// Backward compatibility
export const forgotPasswordSchema = createForgotPasswordSchema((key) => key)

// Type definitions
export type EmailLoginForm = yup.InferType<typeof emailLoginSchema>
export type MobileLoginForm = yup.InferType<typeof mobileLoginSchema>
export type RegisterForm = yup.InferType<typeof registerSchema>
export type ForgotPasswordForm = yup.InferType<typeof forgotPasswordSchema>

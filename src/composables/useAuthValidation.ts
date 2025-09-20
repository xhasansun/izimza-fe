import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/yup'
import { useI18n } from 'vue-i18n'
import { 
  createEmailLoginSchema, 
  createMobileLoginSchema, 
  createRegisterSchema, 
  createForgotPasswordSchema 
} from '@/schemas/auth/auth'
import type { LoginMode } from '@/stores/auth'

export const useAuthValidation = (mode: LoginMode) => {
  const { t } = useI18n()
  
  const getSchema = () => {
    switch (mode) {
      case 'email':
        return createEmailLoginSchema(t)
      case 'mobile':
        return createMobileLoginSchema(t)
      case 'register':
        return createRegisterSchema(t)
      case 'forgot-password':
        return createForgotPasswordSchema(t)
      case 'esignature':
        // E-signature doesn't need validation (download-based)
        return null
      default:
        return createEmailLoginSchema(t)
    }
  }

  const schema = getSchema()
  
  if (!schema) {
    // For modes that don't need validation (like e-signature)
    return {
      handleSubmit: (fn: Function) => fn,
      errors: {},
      values: {},
      isValid: true,
      resetForm: () => {},
      setFieldValue: () => {},
      setErrors: () => {}
    }
  }

  const form = useForm({
    validationSchema: toTypedSchema(schema),
    initialValues: getInitialValues(mode),
    // Validation sadece kullanıcı etkileşiminden sonra başlasın
    validateOnMount: false
  })

  return {
    ...form,
    isValid: form.meta.value.valid
  }
}

const getInitialValues = (mode: LoginMode) => {
  switch (mode) {
    case 'email':
      return {
        email: '',
        password: '',
        rememberMe: false
      }
    case 'mobile':
      return {
        selectedOperator: '',
        phoneNumber: ''
      }
    case 'register':
      return {
        firstName: '',
        lastName: '',
        registerEmail: '',
        registerPassword: '',
        confirmPassword: '',
        acceptTerms: false
      }
    case 'forgot-password':
      return {
        forgotEmail: ''
      }
    default:
      return {}
  }
}

import { ref } from 'vue'

/**
 * Generic field validation composable
 * Yup schema ile tek tek field validation yapar
 */
export const useFieldValidation = () => {
  
  /**
   * Generic field validator
   * @param schemaName - Schema adı ('emailLoginSchema', 'mobileLoginSchema', etc.)
   * @param fieldName - Field adı ('email', 'password', etc.)
   * @param value - Validate edilecek değer
   * @param errorRef - Hata mesajının atanacağı ref
   */
  const validateField = async (
    schemaName: string,
    fieldName: string, 
    value: any,
    errorRef: any
  ) => {
    try {
      // Dynamic schema import
      const schemas = await import('@/schemas/auth/loginSchema')
      const schema = (schemas as any)[schemaName]
      
      if (!schema) {
        throw new Error(`Schema '${schemaName}' not found`)
      }
      
      // Field validation
      await schema.fields[fieldName].validate(value)
      
      // Başarılı - hatayı temizle
      errorRef.value = ''
      
    } catch (error: any) {
      // Hata - error ref'e ata
      errorRef.value = error.message
    }
  }

  /**
   * Multiple fields validation
   * @param schemaName - Schema adı
   * @param fields - Field'lar ve değerleri { fieldName: { value, errorRef } }
   */
  const validateFields = async (schemaName: string, fields: Record<string, { value: any, errorRef: any }>) => {
    const promises = Object.entries(fields).map(([fieldName, { value, errorRef }]) =>
      validateField(schemaName, fieldName, value, errorRef)
    )
    
    await Promise.all(promises)
  }

  return {
    validateField,
    validateFields
  }
}

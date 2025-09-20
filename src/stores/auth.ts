import { ref } from 'vue'
import { defineStore } from 'pinia'

// Types
interface User {
  id: number
  name: string
  email: string
  avatar: string
  role: string
  joinDate: string
  lastLogin?: string
  phone?: string
  company?: string
  stats: {
    totalSignatures: number
    archivedDocuments: number
    remainingCredits: number
    storageUsed: number
    storageLimit: number
  }
}

export type LoginMode = 'email' | 'mobile' | 'esignature' | 'register' | 'forgot-password'

interface MobileOperator {
  value: string
  label: string
}

// Auth Store - Modern authentication management
export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const isAuthenticated = ref(false)
  const loading = ref(false)
  
  // Login mode management
  const loginMode = ref<LoginMode>('email')
  
  // Mobile operators
  const mobileOperators = ref<MobileOperator[]>([
    { value: 'turkcell', label: 'Turkcell' },
    { value: 'turktelekom', label: 'Türk Telekom' },
    { value: 'vodafone', label: 'Vodafone' }
  ])

  // Mock user data
  const mockUser = {
    id: 1,
    name: 'Hasan Sun',
    email: 'hasan@izimza.com',
    avatar: 'https://png.pngtree.com/png-clipart/20230927/original/pngtree-man-avatar-image-for-profile-png-image_13001877.png',
    role: 'Premium User',
    joinDate: '2024-01-15',
    lastLogin: '2024-01-20',
    phone: '+90 555 123 4567',
    company: 'İzİmza Teknoloji',
    stats: {
      totalSignatures: 156,
      archivedDocuments: 89,
      remainingCredits: 450,
      storageUsed: 2.4,
      storageLimit: 10
    }
  }

  const login = async (email: string, password: string) => {
    loading.value = true
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      if (email === 'demo@izimza.com' && password === 'demo123') {
        user.value = mockUser
        isAuthenticated.value = true
        localStorage.setItem('izimza_token', 'mock_jwt_token')
        return { success: true }
      } else {
        throw new Error('Geçersiz email veya şifre')
      }
    } catch (error) {
      return { success: false, error: (error as Error).message }
    } finally {
      loading.value = false
    }
  }

  const logout = () => {
    user.value = null
    isAuthenticated.value = false
    localStorage.removeItem('izimza_token')
  }

  const checkAuth = () => {
    const token = localStorage.getItem('izimza_token')
    if (token) {
      user.value = mockUser
      isAuthenticated.value = true
    }
  }

  // Login mode actions
  const setLoginMode = (mode: LoginMode) => {
    loginMode.value = mode
  }

  const resetToEmailLogin = () => {
    loginMode.value = 'email'
  }

  return {
    user,
    isAuthenticated,
    loading,
    loginMode,
    mobileOperators,
    login,
    logout,
    checkAuth,
    setLoginMode,
    resetToEmailLogin
  }
})

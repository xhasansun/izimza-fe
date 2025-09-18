import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

// Types
interface Document {
  id: number
  name: string
  type: string
  size: string
  date: string
  status: 'signed' | 'pending' | 'archived'
  thumbnail?: string
}

interface Activity {
  id: number
  type: 'signature' | 'upload' | 'archive' | 'timestamp'
  title: string
  description: string
  date: string
  icon: string
  color: string
}

interface DashboardStats {
  totalSignatures: number
  archivedDocuments: number
  remainingCredits: number
  storageUsed: number
  storageLimit: number
  monthlyGrowth: {
    signatures: number
    documents: number
  }
}

// Dashboard Store - Modern dashboard data management
export const useDashboardStore = defineStore('dashboard', () => {
  const stats = ref<DashboardStats>({
    totalSignatures: 156,
    archivedDocuments: 89,
    remainingCredits: 450,
    storageUsed: 2.4,
    storageLimit: 10,
    monthlyGrowth: {
      signatures: 23,
      documents: 12
    }
  })

  const recentDocuments = ref<Document[]>([
    {
      id: 1,
      name: 'Sözleşme_2024_Q1.pdf',
      type: 'PDF',
      size: '2.4 MB',
      date: '2024-01-18',
      status: 'signed',
      thumbnail: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=100&h=100&fit=crop'
    },
    {
      id: 2,
      name: 'İş_Anlaşması.docx',
      type: 'DOCX',
      size: '1.2 MB',
      date: '2024-01-17',
      status: 'pending'
    },
    {
      id: 3,
      name: 'Fatura_Ocak2024.pdf',
      type: 'PDF',
      size: '856 KB',
      date: '2024-01-16',
      status: 'archived'
    },
    {
      id: 4,
      name: 'Proje_Teklifi.pdf',
      type: 'PDF',
      size: '3.1 MB',
      date: '2024-01-15',
      status: 'signed'
    }
  ])

  const recentActivities = ref<Activity[]>([
    {
      id: 1,
      type: 'signature',
      title: 'Belge İmzalandı',
      description: 'Sözleşme_2024_Q1.pdf başarıyla imzalandı',
      date: '2 saat önce',
      icon: 'pi-check-circle',
      color: 'success'
    },
    {
      id: 2,
      type: 'upload',
      title: 'Yeni Belge Yüklendi',
      description: 'İş_Anlaşması.docx sisteme yüklendi',
      date: '5 saat önce',
      icon: 'pi-upload',
      color: 'info'
    },
    {
      id: 3,
      type: 'archive',
      title: 'Belge Arşivlendi',
      description: 'Fatura_Ocak2024.pdf arşive taşındı',
      date: '1 gün önce',
      icon: 'pi-folder',
      color: 'secondary'
    },
    {
      id: 4,
      type: 'timestamp',
      title: 'Zaman Damgası',
      description: 'Proje_Teklifi.pdf için zaman damgası oluşturuldu',
      date: '2 gün önce',
      icon: 'pi-clock',
      color: 'warning'
    }
  ])

  // Computed values
  const storagePercentage = computed(() => 
    Math.round((stats.value.storageUsed / stats.value.storageLimit) * 100)
  )

  const pendingDocuments = computed(() => 
    recentDocuments.value.filter(doc => doc.status === 'pending')
  )

  const signedDocuments = computed(() => 
    recentDocuments.value.filter(doc => doc.status === 'signed')
  )

  // Actions
  const refreshStats = async () => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Update with mock data
    stats.value = {
      ...stats.value,
      totalSignatures: stats.value.totalSignatures + Math.floor(Math.random() * 5),
      archivedDocuments: stats.value.archivedDocuments + Math.floor(Math.random() * 3)
    }
  }

  const addDocument = (document: Omit<Document, 'id'>) => {
    const newDoc: Document = {
      ...document,
      id: Date.now()
    }
    recentDocuments.value.unshift(newDoc)
  }

  const updateDocumentStatus = (id: number, status: Document['status']) => {
    const docIndex = recentDocuments.value.findIndex(doc => doc.id === id)
    if (docIndex !== -1) {
      recentDocuments.value[docIndex].status = status
    }
  }

  return {
    stats,
    recentDocuments,
    recentActivities,
    storagePercentage,
    pendingDocuments,
    signedDocuments,
    refreshStats,
    addDocument,
    updateDocumentStatus
  }
})

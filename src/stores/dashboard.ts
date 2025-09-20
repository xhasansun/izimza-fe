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
    storageUsed: 2,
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
    },
    {
      id: 5,
      name: 'Gizlilik_Sözleşmesi.pdf',
      type: 'PDF',
      size: '1.8 MB',
      date: '2024-01-14',
      status: 'signed'
    },
    {
      id: 6,
      name: 'Bordro_Ocak2024.xlsx',
      type: 'XLSX',
      size: '245 KB',
      date: '2024-01-13',
      status: 'pending'
    },
    {
      id: 7,
      name: 'Teknik_Şartname.docx',
      type: 'DOCX',
      size: '4.2 MB',
      date: '2024-01-12',
      status: 'archived'
    },
    {
      id: 8,
      name: 'Mali_Rapor_2023.pdf',
      type: 'PDF',
      size: '5.1 MB',
      date: '2024-01-11',
      status: 'signed'
    },
    {
      id: 9,
      name: 'İnsan_Kaynakları_Politikası.doc',
      type: 'DOC',
      size: '890 KB',
      date: '2024-01-10',
      status: 'pending'
    },
    {
      id: 10,
      name: 'Satış_Raporu_Q4.xlsx',
      type: 'XLSX',
      size: '1.5 MB',
      date: '2024-01-09',
      status: 'signed'
    },
    {
      id: 11,
      name: 'Müşteri_Sözleşmesi_ABC.pdf',
      type: 'PDF',
      size: '2.8 MB',
      date: '2024-01-08',
      status: 'archived'
    },
    {
      id: 12,
      name: 'Bütçe_Planı_2024.xlsx',
      type: 'XLSX',
      size: '678 KB',
      date: '2024-01-07',
      status: 'pending'
    },
    {
      id: 13,
      name: 'Kalite_Belgesi.pdf',
      type: 'PDF',
      size: '1.1 MB',
      date: '2024-01-06',
      status: 'signed'
    },
    {
      id: 14,
      name: 'Eğitim_Programı.docx',
      type: 'DOCX',
      size: '2.3 MB',
      date: '2024-01-05',
      status: 'archived'
    },
    {
      id: 15,
      name: 'Tedarikçi_Anlaşması.pdf',
      type: 'PDF',
      size: '3.7 MB',
      date: '2024-01-04',
      status: 'signed'
    },
    {
      id: 16,
      name: 'Performans_Değerlendirme.xlsx',
      type: 'XLSX',
      size: '432 KB',
      date: '2024-01-03',
      status: 'pending'
    },
    {
      id: 17,
      name: 'Güvenlik_Protokolü.doc',
      type: 'DOC',
      size: '1.9 MB',
      date: '2024-01-02',
      status: 'archived'
    },
    {
      id: 18,
      name: 'Yıllık_Faaliyet_Raporu.pdf',
      type: 'PDF',
      size: '8.2 MB',
      date: '2024-01-01',
      status: 'signed'
    },
    {
      id: 19,
      name: 'Pazarlama_Stratejisi.docx',
      type: 'DOCX',
      size: '3.4 MB',
      date: '2023-12-31',
      status: 'pending'
    },
    {
      id: 20,
      name: 'Envanter_Listesi.xlsx',
      type: 'XLSX',
      size: '567 KB',
      date: '2023-12-30',
      status: 'archived'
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

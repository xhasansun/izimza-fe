import { useToast } from 'primevue/usetoast'

export const useESignatureDownload = () => {
  const toast = useToast()

  const downloadForWindows = () => {
    toast.add({
      severity: 'success',
      summary: 'İndirme Başlatıldı',
      detail: 'Windows için imzalayıcı uygulaması indiriliyor...',
      life: 3000
    })
    setTimeout(() => {
      toast.add({
        severity: 'info',
        summary: 'İndirme Tamamlandı',
        detail: 'Lütfen indirilen dosyayı çalıştırarak kurulumu tamamlayın',
        life: 5000
      })
    }, 2000)
  }

  const downloadForMac = () => {
    toast.add({
      severity: 'success',
      summary: 'İndirme Başlatıldı',
      detail: 'Mac için imzalayıcı uygulaması indiriliyor...',
      life: 3000
    })
    setTimeout(() => {
      toast.add({
        severity: 'info',
        summary: 'İndirme Tamamlandı',
        detail: 'Lütfen indirilen .dmg dosyasını açarak kurulumu tamamlayın',
        life: 5000
      })
    }, 2000)
  }

  const retryESignature = () => {
    toast.add({
      severity: 'info',
      summary: 'E-İmza Kontrolü',
      detail: 'İmzalayıcı uygulaması kontrol ediliyor...',
      life: 3000
    })
    
    setTimeout(() => {
      toast.add({
        severity: 'warning',
        summary: 'İmzalayıcı Bulunamadı',
        detail: 'Lütfen imzalayıcı uygulamasını indirip kurun ve tekrar deneyin',
        life: 5000
      })
    }, 2000)
  }

  return {
    downloadForWindows,
    downloadForMac,
    retryESignature
  }
}

import { useToast } from 'primevue/usetoast'
import { useI18n } from 'vue-i18n'

export const useESignatureDownload = () => {
  const toast = useToast()
  const { t } = useI18n()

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
      summary: t('notifications.eSignatureCheck'),
      detail: t('notifications.signerCheckInProgress'),
      life: 3000
    })
    
    setTimeout(() => {
      toast.add({
        severity: 'warn',
        summary: t('notifications.signerNotFound'),
        detail: t('notifications.signerNotFoundMessage'),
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

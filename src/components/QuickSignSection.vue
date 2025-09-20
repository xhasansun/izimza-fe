<template>
  <Card class="quick-sign-section">
    <template #header>
      <div class="section-header">
        <h2>{{ title }}</h2>
      </div>
    </template>
    
    <template #content>
      <div class="upload-area" :class="{ 'drag-over': isDragOver }">
        <div 
          class="upload-zone"
          @drop="handleDrop"
          @dragover.prevent="handleDragOver"
          @dragleave="handleDragLeave"
          @click="triggerFileInput"
        >
          <div class="upload-content">
            <div class="upload-icon">
              <i :class="iconClass"></i>
            </div>
            <p class="upload-text">
              {{ description }}
            </p>
            <div class="upload-info">
              <span class="file-types">{{ supportedTypes }}</span>
              <span class="file-size">{{ maxSize }}</span>
            </div>
          </div>
        </div>
        
        <!-- Hidden file input -->
        <input
          ref="fileInput"
          type="file"
          multiple
          accept=".pdf,.doc,.docx"
          @change="handleFileSelect"
          style="display: none;"
        />
      </div>
      
      <!-- Selected Files List -->
      <div v-if="selectedFiles.length > 0" class="selected-files">
        <h3>{{ $t('dashboard.quickSign.selectedFiles') }}</h3>
        <div class="files-list">
          <div 
            v-for="(file, index) in selectedFiles" 
            :key="index"
            class="file-item"
          >
            <div class="file-info">
              <i class="pi pi-file file-icon"></i>
              <div class="file-details">
                <span class="file-name">{{ file.name }}</span>
                <span class="file-size">{{ formatFileSize(file.size) }}</span>
              </div>
            </div>
            <Button
              icon="pi pi-times"
              class="remove-file-btn"
              text
              severity="danger"
              size="small"
              @click="removeFile(index)"
            />
          </div>
        </div>
        
        <div class="action-buttons">
          <Button
            :label="$t('dashboard.quickSign.signNow')"
            icon="pi pi-check"
            class="sign-button"
            :loading="isProcessing"
            @click="processSignature"
          />
          <Button
            :label="$t('dashboard.quickSign.clear')"
            icon="pi pi-trash"
            outlined
            severity="secondary"
            @click="clearFiles"
          />
        </div>
      </div>
      
      <!-- Optional Info Section -->
      <div v-if="showInfoSection" class="info-section">
        <h3>{{ infoTitle }}</h3>
        <p>{{ infoDescription }}</p>
      </div>
    </template>
  </Card>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useToast } from 'primevue/usetoast'
import { useDashboardStore } from '@/stores/dashboard'
import Card from 'primevue/card'
import Button from 'primevue/button'

// Props
const props = withDefaults(defineProps<{
  title?: string
  iconClass?: string
  description?: string
  supportedTypes?: string
  maxSize?: string
  showInfoSection?: boolean
  infoTitle?: string
  infoDescription?: string
}>(), {
  title: 'Quick Sign',
  iconClass: 'pi pi-plus',
  description: 'Click here or drag and drop your files...',
  supportedTypes: 'PDF, DOC, DOCX files supported',
  maxSize: 'Maximum 10 MB',
  showInfoSection: false,
  infoTitle: '',
  infoDescription: ''
})

const toast = useToast()
const dashboardStore = useDashboardStore()

// Reactive state
const selectedFiles = ref<File[]>([])
const isDragOver = ref(false)
const isProcessing = ref(false)
const fileInput = ref<HTMLInputElement>()

// File handling methods
const handleDrop = (event: DragEvent) => {
  event.preventDefault()
  isDragOver.value = false
  
  const files = Array.from(event.dataTransfer?.files || [])
  addFiles(files)
}

const handleDragOver = (event: DragEvent) => {
  event.preventDefault()
  isDragOver.value = true
}

const handleDragLeave = () => {
  isDragOver.value = false
}

const triggerFileInput = () => {
  fileInput.value?.click()
}

const handleFileSelect = (event: Event) => {
  const target = event.target as HTMLInputElement
  const files = Array.from(target.files || [])
  addFiles(files)
}

const addFiles = (files: File[]) => {
  const validFiles = files.filter(file => {
    // Check file type
    const validTypes = ['.pdf', '.doc', '.docx']
    const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase()
    
    if (!validTypes.includes(fileExtension)) {
      toast.add({
        severity: 'warn',
        summary: 'Geçersiz Dosya Türü',
        detail: `${file.name} desteklenmeyen bir dosya türü`,
        life: 3000
      })
      return false
    }
    
    // Check file size (10 MB limit)
    if (file.size > 10 * 1024 * 1024) {
      toast.add({
        severity: 'warn',
        summary: 'Dosya Çok Büyük',
        detail: `${file.name} 10 MB'dan büyük olamaz`,
        life: 3000
      })
      return false
    }
    
    return true
  })
  
  selectedFiles.value.push(...validFiles)
  
  if (validFiles.length > 0) {
    toast.add({
      severity: 'success',
      summary: 'Dosyalar Eklendi',
      detail: `${validFiles.length} dosya başarıyla eklendi`,
      life: 3000
    })
  }
}

const removeFile = (index: number) => {
  selectedFiles.value.splice(index, 1)
}

const clearFiles = () => {
  selectedFiles.value = []
  if (fileInput.value) {
    fileInput.value.value = ''
  }
}

const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

const processSignature = async () => {
  isProcessing.value = true
  
  try {
    // Simulate processing
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Add documents to dashboard store
    selectedFiles.value.forEach(file => {
      dashboardStore.addDocument({
        name: file.name,
        type: file.name.split('.').pop()?.toUpperCase() || 'FILE',
        size: formatFileSize(file.size),
        date: new Date().toISOString().split('T')[0],
        status: 'signed'
      })
    })
    
    toast.add({
      severity: 'success',
      summary: 'İmzalama Başarılı',
      detail: `${selectedFiles.value.length} dosya başarıyla imzalandı`,
      life: 5000
    })
    
    clearFiles()
  } catch (error) {
    toast.add({
      severity: 'error',
      summary: 'İmzalama Hatası',
      detail: 'Dosyalar imzalanırken bir hata oluştu',
      life: 5000
    })
  } finally {
    isProcessing.value = false
  }
}
</script>

<style scoped>
.quick-sign-section {
  border: none;
  border-radius: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  margin-bottom: 2rem;
}

.section-header {
  padding: 1.5rem 1.5rem 0;
}

.section-header h2 {
  font-size: 1.25rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
}

.upload-area {
  margin-bottom: 1.5rem;
}

.upload-zone {
  border: 2px dashed #d1d5db;
  border-radius: 12px;
  padding: 2rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  background: #fafafa;
}

.upload-zone:hover,
.upload-area.drag-over .upload-zone {
  border-color: #081e52;
  background: #f0f7ff;
}

.upload-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.upload-icon {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: #081e52;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.5rem;
}

.upload-text {
  font-size: 1rem;
  color: #374151;
  margin: 0;
  font-weight: 500;
}

.upload-info {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  font-size: 0.875rem;
  color: #6b7280;
}

.selected-files {
  margin-top: 1.5rem;
}

.selected-files h3 {
  font-size: 1rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 1rem 0;
}

.files-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}

.file-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem;
  background: #f8fafc;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
}

.file-info {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.file-icon {
  color: #081e52;
  font-size: 1.25rem;
}

.file-details {
  display: flex;
  flex-direction: column;
}

.file-name {
  font-weight: 500;
  color: #1f2937;
  font-size: 0.875rem;
}

.file-size {
  font-size: 0.75rem;
  color: #6b7280;
}

.remove-file-btn {
  width: 32px;
  height: 32px;
  border-radius: 6px;
}

.action-buttons {
  display: flex;
  gap: 0.75rem;
  justify-content: flex-start;
}

.sign-button {
  background: #081e52;
  border: none;
  color: white;
  font-weight: 600;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
}

.sign-button:hover {
  background: #0f2a6b;
}

.info-section {
  padding: 1.5rem;
  background: #f0f7ff;
  border-radius: 12px;
  border: 1px solid #e0f2fe;
  margin-top: 2rem;
}

.info-section h3 {
  font-size: 1.125rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 0.75rem 0;
}

.info-section p {
  font-size: 0.875rem;
  color: #374151;
  margin: 0;
  line-height: 1.6;
}

/* Responsive */
@media (max-width: 768px) {
  .upload-zone {
    padding: 1.5rem;
  }
  
  .upload-text {
    font-size: 0.875rem;
  }
  
  .action-buttons {
    flex-direction: column;
  }
  
  .file-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
  }
  
  .remove-file-btn {
    align-self: flex-end;
  }
}
</style>

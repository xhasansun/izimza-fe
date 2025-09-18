<template>
  <div class="login-mode-content">
    <div class="esignature-download-section">
      <p class="download-instruction">
        E-İmza ile giriş yapabilmek için önce imzalayıcı uygulamasını indirmeniz gerekmektedir.
      </p>
      
      <div class="download-buttons">
        <Button
          label="Windows için İmzalayıcıyı İndir"
          icon="pi pi-download"
          class="download-btn windows-btn"
          outlined
          @click="$emit('download-windows')"
        />
        <Button
          label="Mac için İmzalayıcıyı İndir"
          icon="pi pi-download"
          class="download-btn mac-btn"
          outlined
          @click="$emit('download-mac')"
        />
      </div>

      <div class="retry-section">
        <p class="retry-instruction">
          İmzalayıcıyı indirdikten ve kurduktantan sonra aşağıdaki butona tıklayın.
        </p>
        <Button
          label="Tekrar Dene"
          icon="pi pi-refresh"
          class="retry-btn"
          @click="$emit('retry')"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import Button from 'primevue/button'

// Emits
defineEmits<{
  'download-windows': []
  'download-mac': []
  'retry': []
}>()
</script>

<style scoped>
.login-mode-content {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  animation: fadeInUp 0.4s ease-out;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.esignature-download-section {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  text-align: center;
}

.download-instruction {
  color: #374151;
  font-size: 0.875rem;
  line-height: 1.5;
  margin: 0;
}

.download-buttons {
  display: flex;
  flex-direction: row;
  gap: 0.75rem;
}

.download-btn {
  width: 100%;
  padding: 0.875rem 1rem;
  border-radius: 10px;
  font-weight: 600;
  font-size: 0.875rem;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  color: #374151 !important;
  border: 1px solid #d1d5db !important;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.download-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08), 0 4px 10px rgba(0, 0, 0, 0.05);
  border-color: #081e52 !important;
}

.download-btn .pi {
  margin-right: 0.5rem;
}

.retry-section {
  border-top: 1px solid #e5e7eb;
  padding-top: 1.5rem;
  margin-top: 0.5rem;
}

.retry-instruction {
  color: #6b7280;
  font-size: 0.875rem;
  line-height: 1.5;
  margin: 0 0 1rem 0;
}

.retry-btn {
  background: #081e52 !important;
  border: none !important;
  border-radius: 10px;
  color: white !important;
  font-weight: 600;
  font-size: 0.875rem;
  padding: 0.75rem 1.5rem;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 2px 4px rgba(8, 30, 82, 0.2);
}

.retry-btn:hover {
  background: #0f2a6b !important;
  box-shadow: 0 8px 25px rgba(8, 30, 82, 0.25), 0 4px 12px rgba(8, 30, 82, 0.15);
  transform: translateY(-1px);
}

.retry-btn .pi {
  margin-right: 0.5rem;
}

/* Responsive Design */
@media (max-width: 768px) {
  .download-buttons {
    flex-direction: column;
    gap: 0.5rem;
  }
}
</style>

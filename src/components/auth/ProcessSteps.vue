<template>
  <div class="process-steps-section">
    <h3 class="process-title">{{ $t('howItWorks.title') }}</h3>
    <div class="process-steps">
      <div class="process-step">
        <div class="step-number">1</div>
        <div class="step-content">
          <h4 class="step-title">{{ $t('howItWorks.step1.title') }}</h4>
          <p class="step-description">{{ $t('howItWorks.step1.description') }}</p>
        </div>
      </div>
      
      <div class="process-step">
        <div class="step-number">2</div>
        <div class="step-content">
          <h4 class="step-title">{{ $t('howItWorks.step2.title') }}</h4>
          <p class="step-description">{{ $t('howItWorks.step2.description') }}</p>
        </div>
      </div>
      
      <div class="process-step">
        <div class="step-number">3</div>
        <div class="step-content">
          <h4 class="step-title">{{ $t('howItWorks.step3.title') }}</h4>
          <p class="step-description">{{ $t('howItWorks.step3.description') }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.process-steps-section {
  flex: 0.7;
  max-width: 260px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.process-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 1.5rem;
  text-align: center;
}

.process-steps {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.process-step {
  position: relative;
  padding: 1.25rem;
  background: rgba(255, 255, 255, 0.6);
  border-radius: 16px;
  border: 1px solid rgba(8, 30, 82, 0.1);
  transition: all 0.3s ease;
}

.process-step:hover {
  background: rgba(255, 255, 255, 0.8);
  border-color: rgba(8, 30, 82, 0.2);
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(8, 30, 82, 0.1);
}

.step-number {
  position: absolute;
  top: -12px;
  left: 1.25rem;
  width: 28px;
  height: 28px;
  background: #081e52;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.75rem;
  box-shadow: 0 4px 8px rgba(8, 30, 82, 0.3);
}

.step-content {
  margin-top: 0.5rem;
}

.step-title {
  font-size: 1rem;
  font-weight: 700;
  color: #081e52;
  margin-bottom: 0.5rem;
  letter-spacing: -0.025em;
}

.step-description {
  font-size: 0.875rem;
  color: #4b5563;
  line-height: 1.5;
  margin: 0;
}

/* Responsive Design */
@media (max-width: 768px) {
  .process-steps-section {
    flex: none;
    max-width: 100%;
    align-items: center;
  }
  
  .process-steps {
    width: 100%;
    max-width: 400px;
    margin: 0 auto;
  }
  
  .process-step {
    width: 100%;
    margin: 0 auto;
  }
  
  .process-title {
    text-align: center;
    margin-bottom: 2rem;
  }
}
</style>

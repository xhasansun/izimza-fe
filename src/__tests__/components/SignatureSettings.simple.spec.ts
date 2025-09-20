import { describe, it, expect } from 'vitest'
import { createTestWrapper } from '../test-utils'
import SignatureSettings from '../../components/profile/SignatureSettings.vue'

describe('SignatureSettings - Simple Tests', () => {
  it('renders without crashing', () => {
    const wrapper = createTestWrapper(SignatureSettings)
    expect(wrapper.exists()).toBe(true)
  })

  it('contains mobile signature information', () => {
    const wrapper = createTestWrapper(SignatureSettings)
    const text = wrapper.text()
    
    // Should contain mobile signature text
    expect(text).toContain('Mobil İmza Bilgileri')
  })

  it('has form elements', () => {
    const wrapper = createTestWrapper(SignatureSettings)
    
    // Should have input fields and dropdowns
    const inputs = wrapper.findAll('input')
    expect(inputs.length).toBeGreaterThan(0)
  })

  it('renders PrimeVue components', () => {
    const wrapper = createTestWrapper(SignatureSettings)
    
    // Should contain PrimeVue elements
    expect(wrapper.html()).toContain('p-card')
  })

  it('has signature preview section', () => {
    const wrapper = createTestWrapper(SignatureSettings)
    const text = wrapper.text()
    
    // Should contain signature preview with name
    expect(text).toContain('Hasan Sun')
  })
})

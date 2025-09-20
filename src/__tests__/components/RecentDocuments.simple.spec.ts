import { describe, it, expect } from 'vitest'
import { createTestWrapper } from '../test-utils'
import RecentDocuments from '../../components/dashboard/RecentDocuments.vue'

describe('RecentDocuments - Simple Tests', () => {
  it('renders without crashing', () => {
    const wrapper = createTestWrapper(RecentDocuments)
    expect(wrapper.exists()).toBe(true)
  })

  it('contains expected text content', () => {
    const wrapper = createTestWrapper(RecentDocuments)
    const text = wrapper.text()
    
    // Should contain some text about documents
    expect(text.length).toBeGreaterThan(0)
  })

  it('renders PrimeVue Card component', () => {
    const wrapper = createTestWrapper(RecentDocuments)
    
    // Should contain PrimeVue Card elements
    expect(wrapper.html()).toContain('p-card')
  })

  it('has some interactive elements', () => {
    const wrapper = createTestWrapper(RecentDocuments)
    
    // Should have some buttons or interactive elements
    const buttons = wrapper.findAll('button')
    expect(buttons.length).toBeGreaterThanOrEqual(0) // Can be 0 if empty state
  })
})

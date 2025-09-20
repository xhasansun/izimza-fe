import { describe, it, expect } from 'vitest'
import { createTestWrapper } from '../test-utils'
import StatsCards from '../../components/dashboard/StatsCards.vue'

describe('StatsCards - Simple Tests', () => {
  it('renders without crashing', () => {
    const wrapper = createTestWrapper(StatsCards)
    expect(wrapper.exists()).toBe(true)
  })

  it('contains stat numbers', () => {
    const wrapper = createTestWrapper(StatsCards)
    const text = wrapper.text()
    
    // Should contain some numbers
    expect(text).toMatch(/\d+/)
  })

  it('has multiple stat elements', () => {
    const wrapper = createTestWrapper(StatsCards)
    
    // Should have some div elements (stat cards)
    const divs = wrapper.findAll('div')
    expect(divs.length).toBeGreaterThan(0)
  })

  it('renders stat card components', () => {
    const wrapper = createTestWrapper(StatsCards)
    
    // Should contain stat card elements
    expect(wrapper.html()).toContain('stat-card')
  })
})

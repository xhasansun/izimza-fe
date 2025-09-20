import { describe, it, expect } from 'vitest'
import { createTestWrapper } from '../test-utils'
import ProfileInfo from '../../components/profile/ProfileInfo.vue'

describe('ProfileInfo - Simple Tests', () => {
  it('renders without crashing', () => {
    const wrapper = createTestWrapper(ProfileInfo)
    expect(wrapper.exists()).toBe(true)
  })

  it('contains user information', () => {
    const wrapper = createTestWrapper(ProfileInfo)
    const text = wrapper.text()
    
    // Should contain some user info like name or email
    expect(text).toContain('Hasan Sun')
  })

  it('has form inputs', () => {
    const wrapper = createTestWrapper(ProfileInfo)
    
    // Should have input fields
    const inputs = wrapper.findAll('input')
    expect(inputs.length).toBeGreaterThan(0)
  })

  it('renders PrimeVue Card component', () => {
    const wrapper = createTestWrapper(ProfileInfo)
    
    // Should contain PrimeVue Card elements
    expect(wrapper.html()).toContain('p-card')
  })

  it('has edit functionality', () => {
    const wrapper = createTestWrapper(ProfileInfo)
    
    // Should have edit button
    const buttons = wrapper.findAll('button')
    expect(buttons.length).toBeGreaterThan(0)
  })
})

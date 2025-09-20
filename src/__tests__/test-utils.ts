import { mount, VueWrapper } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'
import { createPinia } from 'pinia'
import PrimeVue from 'primevue/config'
import Aura from '@primevue/themes/aura'
import ToastService from 'primevue/toastservice'
import Tooltip from 'primevue/tooltip'
import { expect } from 'vitest'
import { ref } from 'vue'
import tr from '../locales/tr'
import en from '../locales/en'

// Mock matchMedia for PrimeVue components
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => {},
  }),
})

// Suppress warnings in tests
const originalWarn = console.warn
console.warn = (message: string, ...args: any[]) => {
  if (
    message.includes('Deprecated since v4') || 
    message.includes('Use Select component instead') ||
    message.includes('injection "Symbol(router)" not found') ||
    message.includes('Failed to resolve directive: tooltip')
  ) {
    return // Suppress test warnings
  }
  originalWarn(message, ...args)
}

// Use real translation files
const messages = {
  tr,
  en
}

// Create test utilities
export function createTestWrapper(component: any, options: any = {}) {
  const i18n = createI18n({
    locale: 'tr',
    messages,
    legacy: false
  })

  const pinia = createPinia()

  return mount(component, {
    global: {
      plugins: [
        i18n,
        pinia,
        [PrimeVue, { theme: { preset: Aura } }],
        ToastService
      ],
      directives: {
        tooltip: Tooltip
      },
      stubs: {
        // Stub complex components if needed
        'router-link': true,
        'router-view': true
      },
      mocks: {
        // Mock router
        $router: {
          push: () => {},
          replace: () => {},
          go: () => {},
          back: () => {},
          forward: () => {}
        },
        $route: {
          path: '/',
          params: {},
          query: {},
          hash: '',
          name: 'test'
        }
      },
      provide: {
        // Create a proper router mock with reactive currentRoute
        [Symbol('router')]: {
          push: () => Promise.resolve(),
          replace: () => Promise.resolve(),
          go: () => {},
          back: () => {},
          forward: () => {},
          currentRoute: ref({
            path: '/',
            params: {},
            query: {},
            hash: '',
            name: 'test',
            meta: {}
          }),
          resolve: () => ({ href: '/' })
        }
      }
    },
    ...options
  })
}

// Helper functions for common test assertions
export function expectToHaveText(wrapper: VueWrapper<any>, text: string) {
  expect(wrapper.text()).toContain(text)
}

export function expectToHaveElement(wrapper: VueWrapper<any>, selector: string) {
  expect(wrapper.find(selector).exists()).toBe(true)
}

export function expectToHaveClass(wrapper: VueWrapper<any>, selector: string, className: string) {
  expect(wrapper.find(selector).classes()).toContain(className)
}

// Helper to check text content in a specific element
export function expectElementToHaveText(wrapper: VueWrapper<any>, selector: string, text: string) {
  const element = wrapper.find(selector)
  expect(element.exists()).toBe(true)
  expect(element.text()).toContain(text)
}

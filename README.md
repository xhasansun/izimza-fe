# 🖋️ İzİmza - Digital Signature Platform

Modern Vue 3 based digital signature and document management platform. Features secure authentication, responsive dashboard, and comprehensive profile management.

## ✨ Features

- 🔐 **Multi Authentication**: Email, mobile signature, e-signature options
- 📊 **Dashboard**: Statistics, quick signing, recent documents
- 👤 **Profile Management**: 6-tab modern profile system
- 🌍 **Bilingual**: Turkish/English support
- 📱 **Responsive**: Perfect display on all devices
- 🧪 **Test Coverage**: Comprehensive tests with Vitest

## 🛠️ Tech Stack

- **Vue 3** (Composition API) + **TypeScript**
- **PrimeVue 4.3.9** (Aura Theme)
- **Pinia** (State Management)
- **Vue Router 4** + **Vue i18n 9**
- **Vite** + **Vitest** (Testing)
- **Yup + Vee-Validate** (Form Validation)

## 🚀 Installation & Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run tests
npm run test:unit

# Production build
npm run build
```

## 🔐 Authentication

Three different login methods:

1. **Email Login**: Classic email/password combination
2. **Mobile Signature**: Secure login via mobile operator
3. **E-Signature**: Certificate-based login

## 📊 Dashboard

- **Statistics Cards**: Total signatures, documents, credits, storage
- **Quick Signing**: Drag & drop file upload
- **Recent Documents**: List with filtering and pagination

## 👤 Profile System

6-tab modern profile management:
- Profile Information
- Signature Settings
- Registered Recipients
- Registered EYP Recipients
- Subscription & Billing
- EYP Definitions

## 🧪 Testing

Comprehensive test coverage with 18 test cases:

```bash
# Run all tests
npm run test:unit

# Run component tests only
npx vitest run src/__tests__/components/
```

## 📁 Project Structure

```
src/
├── components/     # Vue components
│   ├── auth/      # Authentication components
│   ├── dashboard/ # Dashboard components
│   ├── archive/   # Archive components
│   └── profile/   # Profile components
├── views/         # Page components
├── stores/        # Pinia state management
├── composables/   # Reusable logic (5 composables)
├── schemas/       # Validation schemas (Yup)
├── locales/       # i18n language files (TR/EN)
├── layouts/       # Layout components
├── __tests__/     # Test files
│   ├── components/ # Component tests
│   └── test-utils.ts # Test utility functions
└── router/        # Vue Router configuration
```

## 🌟 Demo

Run the project locally and explore these features:
- Modern glassmorphism design
- Smooth animations and transitions
- Responsive mobile-first approach
- Accessibility compliant UI/UX

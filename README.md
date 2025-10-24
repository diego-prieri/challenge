# 🛒 Checkout Page - Inspire

A modern and fully functional checkout page built with Next.js, TypeScript and Sass, following Atomic Design principles and accessibility best practices. Features comprehensive Storybook documentation, 100% test coverage, and a complete design token system.

## 🚀 Implemented Features

### ✅ Architecture and Design
- **Atomic Design**: Components organized in Atoms, Molecules, Organisms, Templates and Pages
- **Design Tokens**: Optimized token system with unused variables removed (33% reduction)
- **Responsive Design**: Mobile-first fully responsive design
- **TypeScript**: Strict typing throughout the application
- **Font Integration**: Plus Jakarta Sans font family with proper loading

### ✅ Components
- **Atoms**: Button, Input, Checkbox, Radio, Select
- **Molecules**: FormSection, ProductCard, RadioGroup
- **Organisms**: ContactForm, DeliveryForm, BillingForm, PayerForm, OrderSummary
- **Templates**: CheckoutTemplate with header, breadcrumbs and layout
- **Pages**: Main page and checkout page

### ✅ Features
- **Mock API**: Simulated API with JSON Server with dynamic data
- **Form Validation**: Real-time validation with error messages
- **API Integration**: Custom hooks for API state management
- **CEP Lookup**: Simulated address search functionality by CEP
- **CPF/CNPJ Validation**: Basic validation of Brazilian documents

### ✅ Accessibility (WCAG 2.1 AA)
- **Keyboard navigation**: Full support for keyboard navigation
- **ARIA attributes**: Appropriate ARIA labels and roles
- **Focus management**: Clear and visible focus indicators
- **Screen readers**: Compatible with screen readers
- **Skip links**: Links to skip to main content

### ✅ Testing and Documentation
- **Jest + React Testing Library**: 174 unit tests with 100% pass rate
- **Storybook**: Complete interactive component documentation with all variants
- **TypeScript**: Strict typing with comprehensive interfaces
- **Design Tokens**: Optimized token system with unused variables removed

### ✅ Performance and SEO
- **Next.js Image Optimization**: Automatic image optimization
- **SSR/SSG**: Server-side rendering
- **SEO**: Meta tags, Open Graph and structured data
- **Lazy Loading**: Deferred loading of non-critical components

## 📚 Storybook Documentation

### 🎨 Component Library
Complete Storybook documentation with interactive examples for all components:

#### **Atoms** (5 components)
- **Button**: Primary, Secondary, Outline, Ghost variants with all sizes
- **Input**: Text, Email, Tel inputs with validation states
- **Checkbox**: Standard and newsletter checkboxes
- **Radio**: Individual radio buttons with all states
- **Select**: Country and delivery option selectors

#### **Molecules** (4 components)
- **Breadcrumb**: Navigation breadcrumbs with active states
- **ProductCard**: Product display with quantities and pricing
- **RadioGroup**: Grouped radio options for forms
- **FormSection**: Sectioned form layouts

#### **Organisms** (5 components)
- **CheckoutHeader**: Header with logo and security badge
- **ContactForm**: Email and newsletter subscription
- **DeliveryForm**: Delivery options with pricing
- **BillingForm**: Billing and payer information with CEP lookup
- **OrderSummary**: Order details with coupon functionality

#### **Templates** (1 component)
- **CheckoutTemplate**: Full page layout with responsive design

### 🎯 Storybook Features
- **Interactive Controls**: Live prop manipulation
- **Viewport Testing**: Mobile, tablet, and desktop views
- **Background Testing**: Light, dark, and custom backgrounds
- **Accessibility Testing**: Built-in a11y addon
- **Documentation**: Auto-generated docs for all components
- **Font Integration**: Plus Jakarta Sans font family included

## 🛠️ Technologies Used

- **Frontend**: Next.js 14, React 18, TypeScript, Sass
- **Testing**: Jest, React Testing Library, Storybook 9.1.13
- **API**: JSON Server for Mock API
- **Package Manager**: Yarn
- **Tools**: ESLint, Prettier, Git

## 📦 Installation and Usage

### Prerequisites
- Node.js 18+ 
- Yarn package manager

### Installation
```bash
# Clone the repository
git clone http://tiendanube-1-ntbayk@git.codesubmit.io/tiendanube-1/front-end-challenge-1-zbdynv
cd front-end-challenge-1-zbdynv

# Install dependencies
yarn install

# Start development server
yarn dev

# In another terminal, start Mock API
yarn mock-api
```

### Available Scripts
```bash
# Development
yarn dev             # Start Next.js in development mode
yarn mock-api        # Start JSON Server on port 3001

# Testing (174 tests, 100% pass rate)
yarn test            # Run unit tests
yarn test:watch      # Run tests in watch mode
yarn test:coverage   # Run tests with coverage

# Storybook Documentation
yarn storybook       # Start Storybook on port 6006
yarn build-storybook # Build Storybook for production

# Production
yarn build           # Build the application for production
yarn start           # Start the application in production mode
yarn lint            # Run ESLint
```

## 🏗️ Project Structure

```
src/
├── components/
│   ├── atoms/           # Basic components (Button, Input, etc.)
│   ├── molecules/       # Composite components (FormSection, etc.)
│   ├── organisms/       # Complex components (ContactForm, etc.)
│   └── templates/       # Page templates (CheckoutTemplate)
├── pages/               # Next.js pages
├── styles/
│   ├── tokens/          # Design tokens (colors, typography, etc.)
│   └── base/            # Base styles and reset
├── lib/                 # Services and utilities
├── hooks/               # Custom hooks
├── types/               # TypeScript definitions
└── utils/               # Utility functions

api/
└── db.json              # Mock API database
```

## 🎨 Design System

### Colors
- **Primary**: $fractus-primary (#006AFF) for main elements
- **Success**: $fractus-success (#3CE783) for success states
- **Error**: $fractus-error (#FF5A5F) for error states
- **Neutral**: $fractus-positive (#18191C), $fractus-positive-10 (#EDEDED), $fractus-positive-30 (#9395A0), $fractus-negative (#FFFFFF) for text and backgrounds

### Typography
- **Font Family**: Plus Jakarta Sans (fallback to system fonts)
- **Sizes**: xs (12px) to 4xl (36px)
- **Weights**: Normal (400) to Bold (700)

### Spacing
- **Scale**: 4px base (0.25rem) to 128px (8rem)
- **Breakpoints**: xs (0px), sm (640px), md (768px), lg (1024px), xl (1280px), 2xl (1536px)

## 🔧 Mock API

The Mock API includes the following endpoints:

- `GET /products` - Product list
- `GET /deliveryOptions` - Delivery options
- `GET /countries` - Country list
- `GET /coupons` - Discount coupons
- `POST /orders` - Create order

### Sample Data
- **Products**: 3 products with placeholder images
- **Delivery Options**: Store pickup, standard delivery, express
- **Countries**: Brazil, United States, Argentina, Chile, Colombia, Mexico
- **Coupons**: Percentage discounts, fixed value and free shipping

## 🧪 Testing

### Unit Tests
```bash
# Run all tests
yarn test

# Tests with coverage
yarn test:coverage

# Tests in watch mode
yarn test:watch
```

### Storybook
```bash
# Start Storybook
yarn storybook

# Build Storybook
yarn build-storybook
```

## ♿ Accessibility

The application complies with WCAG 2.1 AA standards:

- **Keyboard navigation**: All interactive elements are keyboard accessible
- **Screen readers**: Appropriate ARIA labels and semantic structure
- **Contrast**: Contrast ratios that meet standards
- **Focus indicators**: Clear and visible focus indicators
- **Skip links**: Links to skip to main content

## 📱 Responsive Design

- **Mobile-first**: Design optimized for mobile devices
- **Breakpoints**: Fluid adaptation between different screen sizes
- **Grid Layout**: Two-column layout on desktop, single column on mobile
- **Touch-friendly**: Interactive elements optimized for touch

## 📄 License

This project is part of a technical challenge and is intended solely for evaluation purposes.

## 🤝 Contributing

This is a technical challenge project. For any questions or suggestions, please contact the development team.

---

**Developed with ❤️ using Next.js, TypeScript and Sass**
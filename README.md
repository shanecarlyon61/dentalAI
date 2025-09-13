# DentalAI - Ultra-Modern Dental Platform

A premium, ultra-modern website for a dental platform with AI-powered diagnosis, e-commerce capabilities, and 3D interactive elements.

## Features

### 🚀 Core Features
- **Interactive 3D Hero Section**: Built with React-Three-Fiber featuring rotating dental elements
- **Multi-language Support**: Spanish and English with next-i18next
- **E-commerce Integration**: Stripe and PayPal payment processing
- **Dentist Dashboard**: Credit management, purchase history, and analytics
- **Admin CMS Panel**: Content management and order processing
- **SEO Optimized**: Server-side rendering with proper metadata
- **Responsive Design**: Mobile-first approach with desktop enhancements

### 🎨 Design System
- **Premium Color Palette**: Medical blues, clean whites, and professional grays
- **Modern Typography**: Inter font with proper hierarchy
- **Smooth Animations**: Framer Motion for micro-interactions
- **Glass Morphism**: Subtle shadows and depth effects
- **Component Library**: Shadcn/ui with custom components

### 🛠 Tech Stack
- **Frontend**: Next.js 13+ with TypeScript
- **Styling**: TailwindCSS with custom design tokens
- **3D Graphics**: React-Three-Fiber with Three.js
- **State Management**: Zustand for global state
- **Payments**: Stripe integration with webhooks
- **Forms**: React Hook Form with Zod validation
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. **Install dependencies**:
```bash
npm install
```

2. **Set up environment variables**:
Create a `.env.local` file:
```env
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_key
STRIPE_SECRET_KEY=sk_test_your_stripe_key
NEXT_PUBLIC_PAYPAL_CLIENT_ID=your_paypal_client_id
```

3. **Run development server**:
```bash
npm run dev
```

4. **Open your browser**:
Visit [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── components/
│   ├── 3d/                 # 3D components (Three.js)
│   ├── dashboard/          # Dashboard components
│   ├── layout/             # Layout components
│   ├── sections/           # Page sections
│   └── ui/                 # Reusable UI components
├── lib/                    # Utilities and configurations
├── pages/                  # Next.js pages
│   ├── api/               # API routes
│   └── dashboard/         # Dashboard pages
├── public/
│   └── locales/           # Translation files
├── styles/                # Global styles
└── types/                 # TypeScript definitions
```

## Pages Overview

### Public Pages
- **Home** (`/`): Hero section with 3D elements, features, and pricing
- **How It Works** (`/how-it-works`): 3-step process explanation
- **Plans** (`/plans`): Pricing and package selection
- **Use Cases** (`/use-cases`): Testimonials and case studies
- **Blog** (`/blog`): SEO-optimized content
- **Contact** (`/contact`): Contact form and information

### Dashboard Pages
- **Overview** (`/dashboard`): Main dashboard with stats and activities
- **Purchase History** (`/dashboard/purchases`): Transaction history
- **Invoices** (`/dashboard/invoices`): Downloadable invoices
- **Settings** (`/dashboard/settings`): Account and preferences

### API Endpoints
- **Payments** (`/api/create-checkout-session`): Stripe checkout
- **Webhooks** (`/api/webhooks/stripe`): Payment confirmations
- **User Management**: CRUD operations for users and credits

## Multi-language Support

The application supports Spanish (default) and English:

```typescript
// Add translations in public/locales/[lang]/common.json
{
  "hero": {
    "title": "Revolución en Diagnóstico Dental",
    "subtitle": "Tecnología AI avanzada para diagnósticos precisos"
  }
}
```

## Payment Integration

### Stripe Setup
1. Create Stripe account
2. Get API keys from dashboard
3. Configure webhook endpoints
4. Test with provided test data

### PayPal Setup
1. Create PayPal developer account
2. Get client ID and secret
3. Configure sandbox environment
4. Test payment flows

## 3D Hero Section

The interactive 3D hero uses React-Three-Fiber:

- **Animated Dental Elements**: Rotating tooth model
- **Interactive Controls**: Mouse/touch orbit controls
- **Performance Optimized**: Lazy loading and efficient rendering
- **Responsive**: Adapts to different screen sizes

## Performance & SEO

- **Core Web Vitals**: Optimized for speed and user experience
- **Server-Side Rendering**: Fast initial page loads
- **Image Optimization**: Next.js automatic optimization
- **Meta Tags**: Proper OpenGraph and Twitter cards
- **Schema Markup**: Structured data for search engines

## Security Features

- **HTTPS Only**: Secure connections required
- **CSP Headers**: Content Security Policy implementation
- **Input Validation**: Zod schema validation
- **API Security**: Rate limiting and authentication
- **Payment Security**: PCI-compliant payment processing

## Development Commands

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # TypeScript type checking

# Testing
npm run test         # Run tests
npm run test:e2e     # End-to-end tests
npm run lighthouse   # Performance audit
```

## Deployment

### Vercel Deployment
1. Connect GitHub repository
2. Configure environment variables
3. Deploy automatically on push

### Custom Deployment
1. Build the application: `npm run build`
2. Deploy the `out` folder to your hosting provider
3. Configure environment variables
4. Set up webhook endpoints

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## Support

For support and questions:
- 📧 Email: info@dentalai.com
- 📞 Phone: +1 (555) 123-4567
- 💬 Live Chat: Available on the website

## License

This project is proprietary software. All rights reserved.
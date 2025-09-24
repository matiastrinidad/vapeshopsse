# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React vape shop e-commerce application built with Next.js 15, TypeScript, and Tailwind CSS. The app features age verification, product browsing with categories, and integration with Google Sheets as a data source.

## Development Commands

```bash
# Start development server (runs on port 3000)
pnpm dev

# Build for production
pnpm build

# Run linting
pnpm lint

# Start production server
pnpm start
```

## Architecture

### Core Technologies
- **Next.js 15** with App Router and Turbopack for the frontend
- **React 19** with TypeScript for components
- **Tailwind CSS v4** for styling with custom design system
- **Framer Motion** for animations
- **Lucide React** for icons
- **Better Auth** for authentication capabilities

### Project Structure
```
src/
├── app/                # Next.js App Router pages and layouts
│   ├── page.tsx        # Home page
│   ├── layout.tsx      # Root layout with Header/Footer
│   ├── globals.css     # Global styles
│   └── productos/      # Products pages
├── components/         # Reusable UI components
├── types/             # TypeScript type definitions
├── services/          # External API services
├── hooks/             # Custom React hooks
└── data/              # Static data files
```

### Key Components
- **AgeVerificationModal**: Handles age verification with localStorage persistence
- **ProductCard/ProductCarousel**: Product display components with optimized Next.js Image
- **Header/Footer**: Layout components with Next.js Link navigation
- **Hero**: Landing page hero section with animations
- **OptimizedImage**: Wrapper component using Next.js Image with performance optimization

### Data Flow
The app fetches product data from Google Sheets via CSV export:
- `sheetsService.ts` handles CSV parsing and data transformation
- Products are typed with the `Product` interface in `types/product.ts`
- Categories include: rechargeable, disposable, essence, resistance

### Styling System
- Custom Tailwind config with extended color palette (primary, accent, neutral)
- Custom fonts: BS Regular, Inter, Roboto, JetBrains Mono
- Pre-defined animations: float, glow, slide-up, fade-in
- Responsive design patterns throughout

### Routing (Next.js App Router)
- `/` - Home page with hero, featured products, and marketing sections
- `/productos` - All products page with Suspense boundary for search params
- `/productos/[categoria]` - Dynamic category-filtered products pages

### State Management
- Uses React hooks for local state
- localStorage for age verification persistence
- Custom hooks for product data fetching

## Development Notes

### Adding New Products
Products are managed via Google Sheets. The CSV structure expects:
- marca (brand)
- puff (puff count)
- sabor (flavor)
- imagen (image URL)
- categoria (category)
- precio (price)

### Styling Guidelines
- Follow the existing Tailwind custom classes
- Use the defined color system (primary, accent, neutral)
- Maintain responsive design patterns
- Utilize custom animations for interactive elements

### Component Patterns
- Functional components with TypeScript
- Props interfaces for type safety
- Responsive design with mobile-first approach
- Accessibility considerations (ARIA labels, semantic HTML)
- "use client" directive for client-side components

## Next.js Optimizations

### Image Optimization
- **OptimizedImage Component**: Wraps Next.js Image with fallback handling
- **Remote Image Domains**: Configured for Unsplash and Google services
- **Responsive Sizing**: Uses `fill` prop with responsive `sizes` attribute
- **Priority Loading**: First 2-4 images marked as priority for LCP optimization
- **Lazy Loading**: Automatic lazy loading for below-fold images

### Performance Features
- **Static Generation**: Home page pre-rendered at build time
- **Dynamic Routing**: Category pages generated on-demand
- **Turbopack**: Enabled for faster development builds
- **Code Splitting**: Automatic chunking for optimal loading
- **Bundle Analysis**: Route-based bundle size optimization

### SEO & Metadata
- **Dynamic Metadata**: Configured in layout.tsx with OpenGraph support
- **Semantic HTML**: Proper heading hierarchy and landmark elements
- **Spanish Locale**: Configured for Argentina market (es_AR)
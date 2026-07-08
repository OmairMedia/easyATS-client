# EasyATS Client 🌐

The customer-facing marketing website and public portal for the **EasyATS Resume SaaS** platform. Designed to attract, convert, and onboard users through a high-performance, SEO-optimized web experience. Built on **Next.js 16** with the App Router, leveraging React Server Components, Server Actions, and the latest React 19 features.

The site serves as the primary entry point for the EasyATS ecosystem, offering a free ATS resume checker as a lead capture tool, detailed pricing information, educational blog content, and a seamless authentication flow that redirects users to the dashboard application.

---

## 💻 Tech Stack

| Category            | Technology                                                                | Purpose                                                           |
| ------------------- | ------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| **Framework**       | [Next.js 16](https://nextjs.org/) (App Router)                            | React Server Components, Server Actions, streaming SSR            |
| **Language**        | [TypeScript](https://www.typescriptlang.org/)                             | Full-stack type safety across the entire codebase                 |
| **Styling**         | [Tailwind CSS v4](https://tailwindcss.com/)                               | Utility-first CSS framework with design tokens                    |
| **UI Components**   | [shadcn/ui](https://ui.shadcn.com/)                                       | Accessible Radix primitives with Tailwind styling                 |
| **Animations**      | [Framer Motion](https://www.framer.com/motion/)                           | Declarative animations, gestures, and layout transitions          |
| **Fonts**           | `next/font`                                                               | Optimized Inter + Outfit with zero layout shift                   |
| **Images**          | `next/image`                                                              | Automatic WebP/AVIF optimization, lazy loading, responsive sizing |
| **Forms**           | [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) | Performant forms with schema validation                           |
| **Server Logic**    | Server Actions (`'use server'`)                                           | Secure mutations without separate API routes                      |
| **Icons**           | [Lucide React](https://lucide.dev/)                                       | Consistent iconography paired with shadcn/ui                      |
| **Utilities**       | `clsx` + `tailwind-merge`                                                 | Conditional class merging with conflict resolution                |
| **Package Manager** | [Bun](https://bun.sh/)                                                    | Fast dependency installation and script execution                 |
| **Deployment**      | [Vercel](https://vercel.com/)                                             | Edge-optimized hosting with automatic previews                    |

---

## 🎨 Key Features

### 1. High-Conversion Landing Page

A visually striking, animation-rich landing page designed to convert visitors into trial users. Features include:

- **Hero Section**: Bold value proposition with animated gradient backgrounds and staggered text reveals
- **Feature Showcase**: 6 premium feature cards with scroll-triggered reveal animations
- **Social Proof**: Animated counter components (50K+ users, 120K+ resumes, +34pt score boost, 89% interview success)
- **How It Works**: 4-step visual flow with gradient step numbers and connector lines
- **Trust Signals**: Company logos, star ratings, and testimonial highlights
- **Glassmorphism Design**: Modern backdrop-blur cards with subtle border highlights
- **Responsive Design**: Fully responsive layout from mobile to ultrawide displays

### 2. Public ATS Checker (Lead Capture)

A free-tier resume analysis tool that serves as the primary lead generation mechanism:

- **File Upload**: Drag-and-drop interface with PDF, DOCX, and TXT support
- **Job Description Input**: Natural language input for targeted keyword matching
- **Instant Analysis**: Real-time ATS score calculation with visual feedback
- **Keyword Analysis**: Highlighted keyword matches and missing critical terms
- **Formatting Check**: Detection of ATS-unfriendly formatting issues
- **Score Visualization**: Animated circular progress indicator with score breakdown
- **Usage Limits**: 3 free checks with clear upgrade prompts

### 3. Pricing Page

A transparent subscription tier selector driving conversions:

- **Tier Comparison**: Free ($0), Pro ($19/mo), and Lifetime ($149 one-time) plans
- **Animated Toggle**: Monthly/annual billing toggle with price animations
- **Feature Checklists**: Visual checkmarks for plan differentiation
- **Comparison Table**: EasyATS vs Canva, MS Word, Resume.io across 10 features
- **FAQ Section**: 6 expanding accordion items covering common questions
- **CTA Integration**: Direct signup links from each pricing tier

### 4. Blog Engine

Content marketing platform to improve organic search visibility:

- **MDX Support**: Rich content with embedded React components
- **SEO Optimized**: Automatic Open Graph images, meta descriptions, and structured data
- **Category Filtering**: Tag-based navigation for topic discovery
- **Reading Time**: Automatic reading time estimation
- **Related Posts**: Context-aware article recommendations
- **Newsletter Integration**: Email capture forms embedded within articles

### 5. Authentication Pages

Beautiful, accessible authentication flows with seamless dashboard redirection:

- **Login Page**: Email/password authentication with social login options
- **Registration Page**: Streamlined signup with minimal required fields
- **Form Validation**: Real-time Zod schema validation with inline error messages
- **Loading States**: Skeleton loaders and button states during API calls
- **Error Handling**: User-friendly error messages for failed attempts
- **Post-Auth Redirect**: Automatic token storage and redirection to the dashboard application

### 6. AI Features Showcase

8 compact cards highlighting the platform's AI capabilities:

- Resume Rewrite, Grammar Fix, Professional Summary, Bullet Improver
- Skills Suggestions, Cover Letter AI, LinkedIn Summary, Job Match Analysis

### 7. Templates Gallery

Visual showcase of available resume templates:

- 6 template cards (Modern, Professional, Minimal, Executive, Creative, ATS Pro)
- Visual mockups with hover effects
- Link to full template gallery in the dashboard

---

## 📂 Project Directory Structure

```
client/
├── app/                              # Next.js 16 App Router
│   ├── layout.tsx                    # Root layout (fonts, metadata, providers)
│   ├── page.tsx                      # Landing page (/)
│   ├── globals.css                   # Tailwind directives + design tokens
│   ├── not-found.tsx                 # Custom 404 page
│   ├── error.tsx                     # Global error boundary
│   │
│   ├── (marketing)/                  # Marketing route group
│   │   ├── layout.tsx                # Marketing layout (Header, Footer)
│   │   ├── page.tsx                  # Landing page components
│   │   ├── pricing/
│   │   │   └── page.tsx              # Pricing page (/pricing)
│   │   ├── checker/
│   │   │   └── page.tsx              # ATS checker tool (/checker)
│   │   ├── blog/
│   │   │   ├── page.tsx              # Blog listing (/blog)
│   │   │   └── [slug]/
│   │   │       └── page.tsx          # Individual post (/blog/:slug)
│   │   ├── login/
│   │   │   └── page.tsx              # User login (/login)
│   │   └── register/
│   │       └── page.tsx              # User registration (/register)
│   │
│   └── actions/                      # Server Actions
│       └── signup.ts                 # Lead capture form submission
│
├── components/                       # React components
│   ├── ui/                           # shadcn/ui primitives
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── dialog.tsx
│   │   ├── dropdown-menu.tsx
│   │   └── ...
│   │
│   ├── landing/                      # Landing page sections
│   │   ├── Hero.tsx                  # Animated hero with CTA
│   │   ├── SocialProof.tsx           # Stats counters and reviews
│   │   ├── Features.tsx              # Feature cards with scroll reveals
│   │   ├── HowItWorks.tsx            # Step-by-step process flow
│   │   ├── ATSCheckerPreview.tsx     # ATS checker demo preview
│   │   ├── TemplatesGallery.tsx      # Template cards showcase
│   │   ├── AIFeatures.tsx            # AI capability highlights
│   │   ├── Pricing.tsx               # Subscription tier cards
│   │   ├── ComparisonTable.tsx       # Competitor comparison
│   │   ├── FAQ.tsx                   # Expanding accordion FAQs
│   │   ├── FinalCTA.tsx              # Bottom call-to-action
│   │   └── SignupForm.tsx            # Lead capture form
│   │
│   ├── blog/                         # Blog components
│   │   ├── BlogCard.tsx              # Article preview card
│   │   ├── BlogList.tsx              # Filterable article grid
│   │   └── BlogContent.tsx           # MDX content renderer
│   │
│   ├── auth/                         # Authentication components
│   │   ├── LoginForm.tsx             # Login form with validation
│   │   └── RegisterForm.tsx          # Registration form
│   │
│   ├── shared/                       # Shared components
│   │   ├── Header.tsx                # Responsive navigation
│   │   ├── Footer.tsx                # Site footer with links
│   │   ├── GlassCard.tsx             # Glassmorphism card wrapper
│   │   ├── MotionWrapper.tsx         # Reusable animation wrapper
│   │   ├── SectionHeading.tsx        # Consistent section titles
│   │   └── Logo.tsx                  # Animated logo component
│   │
│   └── providers/                    # Context providers
│       └── ApolloProvider.tsx        # Apollo Client provider
│
├── lib/                              # Utilities and configuration
│   ├── utils.ts                      # cn() helper, formatters
│   ├── constants.ts                  # Routes, plans, site config
│   └── validators.ts                 # Zod schemas for forms
│
├── hooks/                            # Custom React hooks
│   ├── useScrollAnimation.ts         # Scroll-triggered animations
│   └── useMediaQuery.ts              # Responsive breakpoint detection
│
├── content/                          # MDX blog content
│   └── blog/
│       ├── ats-tips-2025.mdx
│       ├── resume-keywords.mdx
│       └── beat-the-bots.mdx
│
├── public/                           # Static assets
│   ├── images/
│   │   ├── og-image.png              # Open Graph default image
│   │   ├── hero-illustration.svg     # Hero section illustration
│   │   ├── dashboard-preview.png     # Product dashboard mockup
│   │   └── templates/                # Template preview images
│   ├── fonts/                        # Self-hosted font files
│   └── favicon.ico
│
├── middleware.ts                     # Auth redirect middleware
├── next.config.ts                    # Next.js configuration
├── tailwind.config.ts                # Tailwind customization
├── postcss.config.mjs                # PostCSS configuration
├── components.json                   # shadcn/ui configuration
├── tsconfig.json                     # TypeScript configuration
├── package.json                      # Dependencies and scripts
├── bun.lock                          # Bun lockfile
└── .env.local                        # Environment variables
```

---

## 🚀 Getting Started

### Prerequisites

- **Bun** (v1.1.0 or later) — [Install Bun](https://bun.sh/)
- **Node.js** (v20 or later) — Used internally by Next.js

### 1. Installation

```bash
# Clone the repository
git clone https://github.com/your-org/easyats.git
cd easyats/apps/client

# Install dependencies
bun install
```

### 2. Environment Variables

Create a `.env.local` file in the project root:

```env
# GraphQL Backend API endpoint
NEXT_PUBLIC_API_URL="https://api.easyats.io/graphql"

# Dashboard application URL (for post-auth redirect)
NEXT_PUBLIC_DASHBOARD_URL="https://app.easyats.io"

# Current application URL
NEXT_PUBLIC_APP_URL="https://easyats.io"

# Analytics (optional)
NEXT_PUBLIC_ANALYTICS_ID="G-XXXXXXXXXX"
```

### 3. Local Development

```bash
# Start development server (http://localhost:3000)
bun run dev

# Type checking
bun run typecheck

# Linting
bun run lint

# Format code
bun run format

# Run tests
bun run test
```

### 4. Production Build

```bash
# Build for production
bun run build

# Preview production build locally
bun run start
```

---

## 🏗️ Architecture Decisions

### React Server Components by Default

All components are Server Components unless they require client-side interactivity. This maximizes performance by shipping minimal JavaScript to the browser. Components using `'use client'` are clearly marked and isolated to leaf nodes where interactivity is essential (animations, forms, event handlers).

**Server Components** (No JavaScript sent to client):

- Page layouts and static content sections
- Metadata exports
- Blog content rendering
- Template gallery (static display)

**Client Components** (Interactive features):

- Header with scroll detection and mobile menu
- Signup form with validation
- ATS checker file upload
- Animated sections with Framer Motion
- FAQ accordion

### Progressive Enhancement

Core functionality works without JavaScript enabled:

- Navigation works via standard anchor tags
- Forms submit via Server Actions (progressive enhancement over native form submission)
- Animations degrade gracefully to static content
- Authentication uses form POST as a fallback when JavaScript is unavailable

### Animation Strategy

Framer Motion animations follow consistent patterns:

- `MotionWrapper`: Reusable scroll-triggered reveal with configurable variants
- `staggerChildren`: Orchestrated child animations for lists and grids
- `GlassCard`: Hover and tap interactions on card components
- `whileInView`: Animations trigger when elements enter the viewport
- `once: true`: Animations play only once to respect user motion preferences

### SEO Architecture

- **Metadata API**: Each page exports a `metadata` object or `generateMetadata` function
- **Open Graph**: Automatic OG image generation with proper dimensions (1200×630)
- **Twitter Cards**: Summary large image cards for social sharing
- **Structured Data**: JSON-LD schema markup for articles, pricing, and organization
- **Semantic HTML**: Proper heading hierarchy (`h1` → `h2` → `h3`), landmark regions, and ARIA attributes
- **Canonical URLs**: Proper canonical tags to prevent duplicate content
- **Sitemap**: Automatic sitemap generation
- **Robots.txt**: Properly configured for search engine crawling

### Data Fetching

- **Server Components**: Direct data fetching at the component level (no `getServerSideProps`)
- **Client Components**: Apollo Client hooks for interactive data needs
- **Caching**: Next.js built-in fetch caching with revalidation strategies
- **Streaming**: Suspense boundaries for progressive page loading

---

## 🔐 Security Considerations

- **No API Keys Exposed**: All sensitive operations use Server Actions, keeping API keys server-side
- **CSRF Protection**: Next.js built-in CSRF protection for Server Actions
- **Content Security Policy**: CSP headers configured in `next.config.ts`
- **Input Validation**: All user inputs validated with Zod before processing
- **XSS Prevention**: React's built-in XSS protection with proper output encoding
- **Rate Limiting**: Server Actions implement rate limiting for public endpoints
- **Secure Headers**: `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy` configured

---

## 📈 Performance Targets

| Metric                        | Target  |
| ----------------------------- | ------- |
| **Lighthouse Performance**    | 95+     |
| **Lighthouse Accessibility**  | 100     |
| **Lighthouse Best Practices** | 95+     |
| **Lighthouse SEO**            | 100     |
| **First Contentful Paint**    | < 1.5s  |
| **Largest Contentful Paint**  | < 2.5s  |
| **Time to Interactive**       | < 3.0s  |
| **Cumulative Layout Shift**   | < 0.1   |
| **Total Blocking Time**       | < 200ms |
| **Speed Index**               | < 3.0s  |

### Optimization Strategies

- **Image Optimization**: All images use `next/image` with WebP/AVIF formats, proper sizing, and lazy loading. Above-the-fold images use `priority` attribute
- **Font Optimization**: Fonts optimized with `next/font` for zero-layout-shift loading. Subset to Latin characters to reduce file size
- **Code Splitting**: Route-based code splitting with dynamic imports for heavy components (`@next/bundle-analyzer` for regular audits)
- **Edge Caching**: Static pages cached at the edge via Vercel's CDN with appropriate `stale-while-revalidate` strategies
- **JavaScript Minimization**: Server Components ship zero JavaScript. Client Components are tree-shaken and minified
- **CSS Optimization**: Tailwind purges unused styles in production. Critical CSS inlined automatically

---

## 🧪 Testing Strategy

```bash
# Unit tests (Vitest)
bun run test

# Component tests (Testing Library)
bun run test:components

# E2E tests (Playwright)
bun run test:e2e

# Visual regression tests
bun run test:visual

# Coverage report
bun run test:coverage
```

### Testing Philosophy

- **Unit Tests**: Utility functions, validators, and hooks
- **Component Tests**: Interactive components (forms, modals, accordions)
- **Integration Tests**: Page-level tests for critical user flows
- **E2E Tests**: Full user journeys (landing → signup → redirect to dashboard)
- **Visual Regression**: Screenshot comparisons for design consistency
- **Accessibility Tests**: axe-core integration for WCAG compliance

---

## 📦 Deployment

The application is deployed to **Vercel** with the following configuration:

```json
// vercel.json (if custom config needed)
{
  "framework": "nextjs",
  "buildCommand": "bun run build",
  "installCommand": "bun install",
  "regions": ["iad1"]
}
```

### Deployment Environments

| Environment     | URL              | Branch  | Purpose                       |
| --------------- | ---------------- | ------- | ----------------------------- |
| **Production**  | `easyats.io`     | `main`  | Live customer-facing site     |
| **Preview**     | `*.vercel.app`   | All PRs | Automated preview deployments |
| **Development** | `localhost:3000` | Any     | Local development             |

### Deployment Pipeline

1. **Pull Request**: Automatic preview deployment on Vercel
2. **Code Review**: Reviewers test the preview deployment
3. **Merge to `main`**: Automatic production deployment
4. **Post-Deploy**: Lighthouse audit and E2E tests run against production

---

## 🤝 Related Projects

| Project                                      | Description                                                                             | Repository        |
| -------------------------------------------- | --------------------------------------------------------------------------------------- | ----------------- |
| **[Dashboard App](../dashboard/)**           | Authenticated user dashboard for resume building, ATS checking, and template management | `apps/dashboard`  |
| **[Backend API](../api/)**                   | GraphQL API powering both frontend applications with auth, payments, and AI services    | `apps/api`        |
| **[Shared Package](../../packages/shared/)** | Shared TypeScript types, constants, Zod schemas, and GraphQL fragments                  | `packages/shared` |

---

## 📝 Contributing

### Code Style

- Follow the established component patterns and naming conventions
- Use Server Components by default; only add `'use client'` when necessary
- Export a `metadata` object from every page
- Use semantic HTML elements (`<header>`, `<main>`, `<section>`, `<footer>`)
- Include only one `<h1>` per page
- Use `<Image>` from `next/image` instead of `<img>`

### Pull Request Process

1. Create a feature branch from `main`
2. Implement your changes following the code style guidelines
3. Ensure all tests pass: `bun run test`
4. Run linting: `bun run lint`
5. Format code: `bun run format`
6. Test the production build: `bun run build && bun run start`
7. Create a pull request with:
   - Clear description of changes
   - Screenshots or screen recordings for UI changes
   - Link to the preview deployment
   - Any breaking changes documented

### Commit Convention

```
feat: add animated pricing toggle
fix: correct mobile menu z-index overlap
docs: update README deployment instructions
style: format with biome
refactor: extract GlassCard into shared component
perf: lazy load template gallery images
test: add signup form validation tests
```

---

## 🔧 Troubleshooting

### Common Issues

**Build fails with "Module not found"**

```bash
# Clear cache and reinstall
rm -rf .next node_modules
bun install
bun run build
```

**Tailwind styles not applying**

```bash
# Regenerate Tailwind
bun x tailwindcss -i ./app/globals.css -o ./app/globals.css --watch
```

**Server Actions not working**

- Ensure the file has `'use server'` at the top
- Server Actions must be async functions
- They only work in App Router (not Pages Router)

**Framer Motion hydration mismatch**

- Wrap animated components in `'use client'`
- Use `useEffect` for browser-specific animations
- Add `suppressHydrationWarning` to the `<html>` tag if needed

---

## 📄 License

**Proprietary — All Rights Reserved**

This is a private commercial project. Unauthorized copying, distribution, or use of this codebase is strictly prohibited.

---

## 📬 Contact

- **Project Lead**: M.Omair
- **Email**: omairmedia2020@gmail.com
- **Documentation**: [Internal Wiki Link]
- **Issue Tracker**: [GitHub Issues Link]

---

<p align="center">
  <strong>Built with Next.js 16, TypeScript, and ❤️</strong>
</p>

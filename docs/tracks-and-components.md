# Tracks & Components — Technology Stack Matrix

## Primary Tracks (Choose ONE)

### 🚀 Website (Next.js)
- **Framework:** Next.js 14+ with App Router
- **Features:** SSR/SSG, SEO optimization, PWA install
- **Best for:** Content-heavy sites, SEO-critical applications
- **Deployment:** Vercel, Cloudflare Pages, cPanel

### 📱 App (React + Vite)
- **Framework:** React 18+ with Vite
- **Features:** SPA-first, PWA/offline emphasis
- **Best for:** Interactive applications, offline-first experiences
- **Deployment:** Vercel, Netlify, GitHub Pages

### 🔌 Node API (Express/Hono)
- **Framework:** Express.js or Hono
- **Features:** REST/JSON APIs, server-render optional
- **Best for:** Backend services, API-first applications
- **Deployment:** Railway, Fly.io, Render

### 🐍 Python Backend (FastAPI/Flask)
- **Framework:** FastAPI or Flask
- **Features:** API-first with Jinja or frontend-as-client
- **Best for:** Data-heavy applications, ML/AI services
- **Deployment:** Railway, Fly.io, Render

### 🔀 Hybrid (Next.js + Python FastAPI)
- **Frontend:** Next.js for UI
- **Backend:** Python FastAPI for API
- **Features:** Best of both worlds, split or monorepo
- **Best for:** Complex applications requiring both ecosystems
- **Deployment:** Vercel + Railway/Fly.io

### 📱 Mobile (React Native + Expo)
- **Framework:** React Native with Expo
- **Features:** Cross-platform mobile development
- **Best for:** Mobile-first applications
- **Deployment:** Expo EAS, App Store, Google Play

### 🤖 Agent/AI Service (LangChain/LlamaIndex)
- **Framework:** LangChain or LlamaIndex
- **Features:** AI/ML workflows, vector databases
- **Best for:** AI-powered applications, chatbots
- **Deployment:** Railway, Fly.io, specialized AI platforms

## Component Toggles (Select MANY)

### 🗄️ ORM & Database
| ORM | Database | Migrations | Use Case |
|-----|----------|------------|----------|
| **Drizzle** | Neon Postgres | ✅ | Type-safe, lightweight |
| **Prisma** | Supabase | ✅ | Full-featured, mature |
| **SQLAlchemy** | SQLite (dev) | ✅ | Python ecosystem |
| **None** | MySQL/Mongo | ❌ | Raw SQL/NoSQL |

### 🔐 Authentication
| Solution | Features | Best For |
|----------|----------|----------|
| **NextAuth.js** | OAuth, JWT, sessions | Next.js applications |
| **Clerk** | Complete auth solution | Production apps |
| **Firebase Auth** | Google services | Firebase ecosystem |
| **Auth.js (standalone)** | Framework agnostic | Custom solutions |
| **Custom** | Full control | Specialized requirements |

### 💾 Storage & Files
| Solution | Features | Best For |
|----------|----------|----------|
| **Cloudflare R2** | S3-compatible, global | Cost-effective cloud |
| **S3** | Industry standard | AWS ecosystem |
| **Supabase Storage** | Built-in auth | Supabase projects |
| **Local (dev)** | File system | Development only |

### 💳 Payments (Ghana-ready)
| Solution | Features | Ghana Support |
|----------|----------|---------------|
| **Paystack** | Local cards, mobile money | ✅ Excellent |
| **Flutterwave** | Multi-channel payments | ✅ Excellent |
| **MoMo via PSP** | Mobile money integration | ✅ Native |
| **Stripe (int'l)** | International cards | ⚠️ Limited local |
| **None** | No payments | ❌ |

### 🚀 Deployment
| Platform | Features | Best For |
|----------|----------|----------|
| **Vercel** | Next.js optimized | Next.js applications |
| **Cloudflare Pages/Workers** | Global edge | Static sites, APIs |
| **Railway** | Simple deployment | Full-stack apps |
| **Fly.io** | Global distribution | Performance-critical |
| **Render** | Easy scaling | Business applications |
| **Shared hosting** | Traditional | Budget constraints |

### 🧪 Testing & Quality
| Tool | Purpose | Integration |
|------|---------|-------------|
| **Vitest/Jest** | Unit testing | Standard |
| **Playwright** | E2E testing | Cross-browser |
| **ESLint** | Code quality | Standard |
| **Prettier** | Code formatting | Standard |
| **Zod/Valibot** | Runtime validation | Type safety |

### 🎨 UI & Theming
| Solution | Features | Best For |
|----------|----------|----------|
| **TailwindCSS** | Utility-first CSS | Rapid development |
| **shadcn/ui** | Component library | Consistent design |
| **CSS Variables** | Custom properties | Brand customization |
| **Storybook** | Component docs | Team development |

### 📊 Analytics & Monitoring
| Solution | Features | Privacy |
|----------|----------|---------|
| **PostHog** | Product analytics | Self-hosted option |
| **Plausible** | Privacy-focused | GDPR compliant |
| **Sentry** | Error tracking | Production apps |
| **OpenTelemetry** | Observability | Enterprise |

## Selection Guidelines

### For Insurance Brokers Website
**Recommended Track:** Website (Next.js)
- SEO critical for lead generation
- Content-heavy with multiple pages
- Professional appearance important

**Recommended Components:**
- **ORM:** Prisma + Supabase (reliable, good UI)
- **Auth:** Clerk (professional, easy setup)
- **Storage:** Supabase Storage (integrated with auth)
- **Payments:** Paystack (excellent Ghana support)
- **Deployment:** Vercel (Next.js optimized)
- **Testing:** Vitest + Playwright (comprehensive)
- **UI:** TailwindCSS + shadcn/ui (professional look)
- **Analytics:** Plausible (privacy-focused, business-friendly)

### For Mobile-First Applications
**Recommended Track:** App (React + Vite) or Mobile (React Native)
- Interactive user experience
- Offline capabilities important
- Touch-optimized interface

### For API Services
**Recommended Track:** Node API or Python Backend
- Data processing requirements
- Integration with external services
- Scalability needs
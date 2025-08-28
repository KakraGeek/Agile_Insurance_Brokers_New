# Product Requirements Document (PRD) – Agile Insurance Brokers Website

## Vision
Agile Insurance Brokers Ltd seeks a modern, responsive, and credible online presence that builds trust, communicates services, and facilitates engagement with potential and existing clients. The site will highlight expertise, showcase partnerships, and provide clear calls to action for prospects to request quotes or get in touch.

## Objectives & Outcomes
- **Inform:** Clearly communicate company services, products, team, and partners.  
- **Engage:** Provide multiple contact points and a future-ready “Request a Quote” form.  
- **Credibility:** Professional UI/UX with consistent branding, animations, and visual appeal.  
- **Scalability:** Content managed via Markdown for easy iteration.  
- **Performance:** Optimized for speed, SEO, accessibility, and mobile-first design.  

## Users
- **Prospective Clients:** Visitors seeking insurance products or partners.  
- **Existing Clients:** Returning users verifying credibility and engaging with the company.  
- **Partners & Stakeholders:** Businesses reviewing the firm’s capabilities.  
- **Internal Staff:** Content editors updating Markdown pages.

## Scope
### In-Scope
- Website as a **SPA** using Next.js + TypeScript + Tailwind + ShadCN + ReUI + Lucide React + Framer Motion.  
- Pages:
  - Home
  - About Us (with subpages: Our Services, Our Products, Our Team)
  - Our Partners & Clients
  - Contact Us
  - Request a Quote (future phase)  
- Features:
  - Markdown content management (`homepage.md`, `about_us.md`, etc.)
  - Navigation with dropdown for About Us subpages
  - Animations and parallax effects for interactivity
  - Mobile-first responsive design
  - Deployment to cPanel via static build (`dist/` upload + `.htaccess` SPA fallback)

### Out-of-Scope
- Backend CMS or API integrations (Markdown-only in this phase).  
- Advanced CRM, client portals, or payment integrations.  
- Mobile apps.

## Functional Requirements
- Markdown-driven static page generation.  
- Responsive layout (desktop, tablet, mobile).  
- Dropdown navigation for About Us section.  
- Parallax/fixed background effects (`bg-fixed bg-cover bg-center`).  
- Quote form (future, with validation and sanitization).  

## Non-Functional Requirements
- **Performance:** LCP < 2.5s, INP < 200ms.  
- **Accessibility:** WCAG AA compliance.  
- **Security:** OWASP Top 10 safeguards, input sanitization for form.  
- **Scalability:** Support future additions (e.g., client portal).  
- **Maintainability:** Clear file structure (`docs`, `brand`, `.cursor`, etc.).

## Risks
- Deployment issues on cPanel with SPA fallback.  
- Overuse of animations impacting performance.  
- Scope creep (adding backend too early).  

## Definitions
### Definition of Ready (DoR)
- User story/feature described.  
- Acceptance criteria clear.  
- Security & performance considerations noted.  
- Dependencies identified.  

### Definition of Done (DoD)
- Feature implemented & reviewed.  
- Passes unit and smoke tests.  
- Meets performance & accessibility criteria.  
- Approved by stakeholder (Notify → Approve → Proceed).  
- Deployed successfully to staging/production.  

## Prompt Objective
- **BUILD:** Scaffold and implement features per slice.  
- **FIX:** Debug, optimize, or refactor as per QA feedback.  
- **SHIP:** Deploy hardened release after unified smoke tests.  

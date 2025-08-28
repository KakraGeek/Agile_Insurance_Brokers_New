# Planning – Agile Insurance Brokers Website

## Phase: Repo Setup
**Goal:** Initialize project repo with baseline God-Mode 4 scaffolding.  
**Tasks:**  
- Create Next.js + TS + Tailwind + ShadCN + ReUI project.  
- Add Framer Motion, Lucide React.  
- Set up `.cursor/context.json`, `.cursor/rules.json`.  
- Add `/docs`, `/brand` folders.  
**Exit Criteria:** Repo compiles, passes initial smoke test.

---

## Phase: Brand Integration
**Goal:** Integrate company logo, color palette, typography tokens.  
**Tasks:**  
- Place assets in `/brand`.  
- Define Tailwind config tokens.  
- Apply brand palette globally.  
**Exit Criteria:** All pages use brand tokens; logo included in navbar/footer.

---

## Phase: Slicing
**Goal:** Define slices for incremental development.  
**Tasks:**  
- Slice 1: Navigation + Layout (Home placeholder).  
- Slice 2: About Us + subpages.  
- Slice 3: Partners & Clients.  
- Slice 4: Contact Us page.  
- Slice 5: Animations + Parallax.  
- Slice 6: Request a Quote (future).  
**Exit Criteria:** All slices defined with acceptance criteria.

---

## Phase: BUILD (repeatable per slice)
**Goal:** Implement slice functionality.  
**Tasks:**  
- Build component(s) using Next.js + Tailwind + ShadCN + ReUI.  
- Add Markdown parsing.  
- Integrate animations/UX effects if required.  
**Exit Criteria:** Slice compiles, meets acceptance criteria.

---

## Phase: FIX (repeatable per slice)
**Goal:** Debug and refine slice.  
**Tasks:**  
- Run per-feature smoke tests.  
- Apply OWASP Top 10 safeguards.  
- Optimize performance and accessibility.  
**Exit Criteria:** Slice passes QA, approved.

---

## Phase: Hardening
**Goal:** Prepare for production release.  
**Tasks:**  
- Unified smoke test (all slices together).  
- Accessibility & performance audits.  
- Security review.  
**Exit Criteria:** Meets DoD across all features.

---

## Phase: Ship
**Goal:** Deploy final hardened build.  
**Tasks:**  
- Run `npm run build`.  
- Upload `dist/` to cPanel `public_html/`.  
- Add `.htaccess` for SPA fallback.  
**Exit Criteria:** Site live, tested, signed off.

---

## Phase: Continuous Improvement (Dynamic, Unlimited)
**Goal:** Support future features and enhancements.  
**Tasks:**  
- Add “Request a Quote” form.  
- Consider CRM integration or client portal.  
- Iteratively improve SEO, analytics, UI polish.  
**Exit Criteria:** Enhancements delivered per slice → build/fix/ship.  

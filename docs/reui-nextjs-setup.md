# Cursor Agent Task: Setup ReUI in Next.js (App Router)

## TASK
Set up **ReUI** in this Next.js (App Router) project.

---

## STEPS

### 1) Ensure prerequisites (upgrade if needed)
- React ≥ 19, TypeScript ≥ 5.7, Tailwind CSS ≥ 4
- Radix UI, Base UI, Motion, Lucide

### 2) Install libraries
```bash
npm i radix-ui
npm i @base-ui-components/react
npm i motion
npm i lucide
```

### 3) Tailwind v4 global styles
Open `app/globals.css` (or `src/app/globals.css`) and **replace** its contents with:

```css
@import 'tailwindcss';
@import 'tw-animate-css';

/** Dark Mode Variant **/
@custom-variant dark (&:is(.dark *));

/** Colors **/
:root {
  --background: var(--color-white);
  --foreground: var(--color-zinc-950);
  --card: var(--color-white);
  --card-foreground: var(--color-zinc-950);
  --popover: var(--color-white);
  --popover-foreground: var(--color-zinc-950);
  --primary: var(--color-blue-500);
  --primary-foreground: var(--color-white);
  --secondary: var(--color-zinc-100);
  --secondary-foreground: var(--color-zinc-900);
  --muted: var(--color-zinc-100);
  --muted-foreground: var(--color-zinc-500);
  --accent: var(--color-zinc-100);
  --accent-foreground: var(--color-zinc-900);
  --destructive: var(--color-red-600);
  --destructive-foreground: var(--color-white);
  --chart-1: var(--color-blue-500);
  --chart-2: var(--color-green-500);
  --chart-3: var(--color-yellow-500);
  --chart-4: var(--color-red-500);
  --chart-5: var(--color-purple-500);
  --border: oklch(94% 0.004 286.32);
  --input: var(--color-zinc-200);
  --ring: var(--color-zinc-400);
  --radius: 0.5 rem;
}

.dark {
  --background: var(--color-zinc-950);
  --foreground: var(--color-zinc-50);
  --card: var(--color-zinc-950);
  --card-foreground: var(--color-zinc-50);
  --popover: var(--color-zinc-950);
  --popover-foreground: var(--color-zinc-50);
  --primary: var(--color-blue-600);
  --primary-foreground: var(--color-white);
  --secondary: var(--color-zinc-800);
  --secondary-foreground: var(--color-zinc-50);
  --muted: var(--color-zinc-900);
  --muted-foreground: var(--color-zinc-500);
  --accent: var(--color-zinc-900);
  --accent-foreground: var(--color-zinc-50);
  --destructive: var(--color-red-600);
  --destructive-foreground: var(--color-white);
  --chart-1: var(--color-blue-500);
  --chart-2: var(--color-green-500);
  --chart-3: var(--color-yellow-500);
  --chart-4: var(--color-red-500);
  --chart-5: var(--color-purple-500);
  --border: var(--color-zinc-800);
  --input: var(--color-zinc-800);
  --ring: var(--color-zinc-600);
}

/** Theme Setup **/
@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-chart-1: var(--chart-1);
  --color-chart-2: var(--chart-2);
  --color-chart-3: var(--chart-3);
  --color-chart-4: var(--chart-4);
  --color-chart-5: var(--chart-5);
  --radius-xl: calc(var(--radius) + 4px);
  --radius-lg: var(--radius);
  --radius-md: calc(var(--radius) - 2px);
  --radius-sm: calc(var(--radius) - 4px);
  --animate-marquee: marquee var(--duration) infinite linear;
  --animate-marquee-vertical: marquee-vertical var(--duration) linear infinite;

  @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(calc(-100% - var(--gap))); } }
  @keyframes marquee-vertical { from { transform: translateY(0); } to { transform: translateY(calc(-100% - var(--gap))); } }
}

/** Global Styles **/
@layer base {
  * { @apply border-border; }
  *:focus-visible { @apply outline-ring rounded-xs shadow-none outline-2 outline-offset-3 transition-none!; }
}

/** Custom Scrollbar **/
@layer base {
  ::-webkit-scrollbar { width: 5 px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--input); border-radius: 5 px; }
  * { scrollbar-width: thin; scrollbar-color: var(--input) transparent; }
}

/** Custom Container **/
@utility container {
  margin-inline: auto;
  padding-inline: 1.5rem;
  @media (width >= --theme(--breakpoint-sm)) { max-width: none; }
  @media (width >= 1440 px) { padding-inline: 2rem; max-width: 1440px; }
}

/** Smooth scroll **/
html { scroll-behavior: smooth; }
```

### 4) Next.js font setup (Inter)
Edit `app/layout.tsx` (or `src/app/layout.tsx`). At the top add:

```ts
import { Inter } from 'next/font/google';
import { cn } from '@/utils/cn'; // create cn helper if missing
const inter = Inter({ subsets: ['latin'] });
```
Wrap `<body className={cn('text-base antialiased', inter.className)}>` around `{children}`.

### 5) Create smoke test page
`app/page.tsx`:
```tsx
"use client";
import { ArrowRight } from "lucide-react";

export default function Page() {
  return (
    <main className="container py-10">
      <h1 className="text-3xl font-semibold mb-6">ReUI Setup Check</h1>
      <button className="inline-flex items-center gap-2 rounded-md bg-[--color-primary] text-[--color-primary-foreground] px-4 py-2">
        Primary Button <ArrowRight size={16} />
      </button>
    </main>
  );
}
```

### 6) Run dev server
```bash
npm run dev
```

Check the themed button renders.

---

## NOTES
- If Tailwind v4 isn’t installed, upgrade it first (follow shadcn guide). 
- ReUI provides copy-paste components + CSS tokens, not an `@reui/reui` npm component library.

## DONE

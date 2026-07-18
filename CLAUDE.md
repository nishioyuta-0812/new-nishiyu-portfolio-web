# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production (static export)
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Architecture Overview

This is a Next.js portfolio website for a software engineer with static export configuration. The site integrates with Contentful CMS for blog content management.

### Key Technologies
- **Next.js 13.5.1** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling with custom theme
- **shadcn/ui** component library
- **Contentful** as headless CMS for blog posts
- **Static export** configuration for deployment

### Component Architecture

The project follows atomic design principles:

- **`components/atoms/`** - Basic UI elements (Logo, HudCorners, TagChip, StatusIndicator, SystemClock)
- **`components/molecules/`** - Composite components (HudCard, SectionHeader, PageHero, Reveal, Navigation, ExperienceCard, etc.)
- **`components/organisms/`** - Complex sections (Header, Footer, ContactForm, BlogCard, CtaPanel)
- **`components/home/`** - Homepage feature components (HeroSection, SeedAwakening, BootSequence, Starfield, TypingTitle, SkillsSection)
- **`components/template/`** - Page layout templates (PageShell, BlogPageLayout)
- **`components/ui/`** - shadcn/ui components

Shared building blocks:
- `HudCard` is THE cockpit card (hairline border + corner brackets). Do not hand-roll card recipes.
- `PageShell` wraps every route (grid/noise/vignette ambient layers + container). Server-safe.
- `hooks/use-scroll-reveal.ts` + `Reveal` handle scroll entrance animations. Do not add per-page IntersectionObservers.
- `hooks/use-seed-awakening.ts` owns the SEED awakening state machine (phase timings are protected behavior).
- `lib/navigation.ts` is the single source for nav items.

### Data Management

- **`lib/contentful.ts`** - Contentful client configuration and data fetching functions
  - `getAllPosts()` - Fetch all blog posts
  - `getPostById(id)` - Fetch single blog post by ID
- **`lib/utils.ts`** - Utility functions (cn for class merging)

Environment variables required:
- `CONTENTFUL_SPACE_ID` - Contentful space identifier
- `CONTENTFUL_ACCESS_TOKEN` - Contentful API access token

### Routing Structure

- **`/`** - Homepage with hero, skills overview, and CTA
- **`/about`** - About page
- **`/blog`** - Blog listing page
- **`/blog/[id]`** - Individual blog post pages
- **`/contact`** - Contact page with form
- **`/projects`** - Projects showcase
- **`/skills`** - Skills detailed view

### Styling Configuration

- **Design direction: "Refined HUD Minimal"** — Gundam SEED cockpit identity with a subtraction aesthetic (hairline borders, generous whitespace, restrained glow)
- **Dark theme forced** via ThemeProvider
- **Single token source**: HSL CSS variables in `app/globals.css`, consumed via Tailwind semantic classes (`primary` = Freedom blue, `secondary` = SEED gold, `accent` = Kira awakening purple). Never hardcode hex values in components — the only quarantine zone is the cinematic literals inside `components/home/SeedAwakening.tsx`
- **Fonts**: Inter (latin) + Noto Sans JP (`font-jp`) + JetBrains Mono (`font-mono`, the HUD voice) loaded via next/font
- **Type scale**: `--text-display` / `--text-h1` / `--text-h2` clamp() variables
- **Animations**: CSS keyframes only (no motion library). Awakening keyframes live in `app/seed-awakening.css`
- **Responsive design** with mobile-first approach

### Content Management

Blog posts are managed through Contentful with the following structure:
- Content type: `blog`
- Fields: title, thumbnail, readTime, content
- Rich text content support via `@contentful/rich-text-react-renderer`

### Static Export Configuration

The site is configured for static export (`output: 'export'`) with:
- Unoptimized images for static hosting
- ESLint disabled during builds
- All pages pre-rendered at build time
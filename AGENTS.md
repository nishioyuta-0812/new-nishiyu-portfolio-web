# AGENTS.md

This guide is for Claude Code and Codex when working in this repository.

## Development Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production (static export)
- `npx tsc --noEmit` - Check types
- `npm test` - Run the Node tests for contact mail and blog excerpts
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

- `components/atoms/` contains Logo and TagChip.
- `components/molecules/` contains Navigation, MobileMenu, PageHero, SectionHeader, TagList, Reveal, ExperienceCard, ValueCard, ProjectCard, BlogPostHeader, BlogPostContent, PostMeta, RelatedPosts and ContactInfoCard.
- `components/organisms/` contains Header, Footer, CtaPanel, BlogCard, ContactInfo and ContactForm.
- `components/home/` contains HeroSection, Starfield, SeedAwakening, BootSequence, ProjectsSection and SkillsSection.
- `components/template/` contains PageShell and BlogPageLayout.
- `components/ui/` contains shared shadcn/ui components.

Use PageShell on inner pages for width and vertical spacing. PageHero combines the English and Japanese titles in one h1. Articles use BlogPostHeader for the h1 and render Markdown h1 as h2. SectionHeader pairs a gold dot with an h2. Use CtaPanel for closing links and TagList with `size="sm"` for flush-left tags. BlogCard also renders related posts.

Use Reveal with `hooks/use-scroll-reveal.ts` for short entrances. Do not add per-page IntersectionObservers. Keep content visible with reduced motion. Preserve the timing in `hooks/use-seed-awakening.ts`, the effect in `components/home/SeedAwakening.tsx` and the keyframes in `app/seed-awakening.css`. Keep the avatar centered horizontally.

### Data Management

- **`lib/contentful.ts`** - Contentful client configuration and data fetching functions
  - `getAllPosts()` - Fetch blog posts in a single Contentful query
  - `getPostById(id)` - Fetch single blog post by ID
- `lib/navigation.ts` defines nav items. `lib/projects.ts` supplies projects to both the homepage and the projects page.
- `lib/blog-excerpt.ts` extracts plain text for the list. BlogPostContent renders the original Markdown with react-markdown.
- `lib/contact-mail.ts` builds a mailto URL and the message body. ContactForm adds the recipient and subject when copying. The visitor sends the message in their mail app. Keep form inputs intact.
- **`lib/utils.ts`** - Utility functions (cn for class merging)

Environment variables required:
- `CONTENTFUL_SPACE_ID` - Contentful space identifier
- `CONTENTFUL_ACCESS_TOKEN` - Contentful API access token

### Routing Structure

- **`/`** - Homepage with hero, project highlights, skills overview, and contact CTA
- **`/about`** - About page
- **`/blog`** - Blog listing page
- **`/blog/[id]`** - Individual blog post pages
- **`/contact`** - Contact page with form
- **`/projects`** - Projects showcase
- **`/skills`** - Skills detailed view

### Styling Configuration

Orbital keeps the SEED cockpit orbit, sight marks and stars in the homepage hero. Use thin dividers, space and small dots on inner pages. Keep the first content visible above the fold. Show images without dark overlays.

- ThemeProvider forces dark mode. Use the HSL tokens in `app/globals.css` through `tailwind.config.ts`. Use foreground and subtle for text, line for dividers, blue for actions, gold for small accents and purple only during awakening.
- Do not hardcode color values in components. Exceptions are limited to the color literals already used for the effects in `components/home/SeedAwakening.tsx`, the purple awakening effects in `components/home/HeroSection.tsx` and the blue and gold SVG shapes in `components/atoms/Logo.tsx`.
- Use CSS alone for animations. Do not add animation libraries.
- `app/layout.tsx` loads Inter, Noto Sans JP and JetBrains Mono. Use the mono face for dates, periods and technology names. PageHero uses `--text-display`.
- Start with the mobile layout. At wide widths, place the profile beside the timeline and contact information beside the form. Separate blog dates from titles and keep articles in one reading column.

### Content Management

Contentful entries of type `blog` supply title, description, thumbnail, readTime, tags and Markdown content. The date comes from the update timestamp.

### Static Export Configuration

The site is configured for static export (`output: 'export'`) with:
- Unoptimized images for static hosting
- ESLint disabled during builds
- All pages pre-rendered at build time

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Next.js version warning

This project uses Next.js **16.2.4** with React **19.2.4**. Both are newer than most training data. APIs, conventions, and file structure may differ from what you know. Before writing any Next.js-specific code, check `node_modules/next/dist/docs/` for the authoritative guides and heed any deprecation notices.

## Commands

```bash
npm run dev      # start dev server on localhost:3000 (hot reload)
npm run build    # production build
npm run start    # serve production build
npm run lint     # ESLint
```

No test runner is configured yet.

## Architecture

**Framework**: Next.js App Router (`app/` directory). All files under `app/` are React Server Components by default; add `"use client"` only when browser APIs or client-side interactivity are required.

**Styling**: Tailwind CSS 4 via PostCSS (`postcss.config.mjs`). Import order matters — `@tailwind` directives are in `app/globals.css`, which is imported in the root layout. Dark mode is handled via the `prefers-color-scheme` media query using CSS custom properties.

**Path alias**: `@/*` resolves to the project root, so `import Foo from "@/app/components/Foo"` works from anywhere.

**Fonts**: Geist and Geist Mono are loaded server-side via `next/font/google` in `app/layout.tsx` and exposed as CSS variables (`--font-geist-sans`, `--font-geist-mono`).

**TypeScript**: Strict mode enabled. Module resolution is `bundler` (not `node`), so avoid patterns that rely on Node.js resolution semantics.

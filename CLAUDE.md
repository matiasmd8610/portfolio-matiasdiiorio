# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Personal portfolio site for Matias Di Iorio, at an early scaffold stage: the page components are placeholders. Client-only SPA built with React 19, TypeScript, Vite 8, Tailwind CSS 4 and React Router 7. `README.md` is the unmodified Vite template text and says nothing about this project.

## Commands

- `npm run dev`: dev server
- `npm run build`: type-check (`tsc -b`), then `vite build`. Type errors fail the build.
- `npm run lint`: ESLint
- `npm run preview`: serve the built `dist/`
- `npx tsc -b`: type-check only

There is no test runner configured.

## Architecture

- `src/main.tsx` mounts `App`. `src/App.tsx` holds the `BrowserRouter`, the layout shared by all routes (`Header` plus `<main>`) and the route table. Route components go in `src/pages/`, and the sections and shared UI they compose go in `src/components/`.
- The header's "Proyectos" and "Sobre mi" links point to hashes on the home page (`/#proyects`, `/#about`), not to routes. Matching sections don't exist yet. React Router's `BrowserRouter` doesn't scroll to hashes, and `NavLink`'s `isActive` ignores them, so all three links count as active on `/`. Both need explicit handling.
- Visible copy is in Spanish; identifiers are in English.

## Styling

- Tailwind 4 runs through `@tailwindcss/vite`. There is no `tailwind.config.js`; theme customization belongs in CSS (`@theme`) in `src/assets/styles/index.css`.
- That file also defines the CSS variables left from the Vite template (`--text`, `--bg`, `--accent`, etc.), with dark values under `prefers-color-scheme: dark`. They aren't registered in `@theme`, so they generate no Tailwind utilities; use `bg-(--bg)` syntax or register them.
- `public/icons.svg` is an SVG sprite, used as `<use href="/icons.svg#github-icon" />`.

## TypeScript constraints

- `noUnusedLocals` is on and JSX uses the automatic runtime, so `import React from 'react'` fails the build when `React` isn't referenced. ESLint doesn't report it.
- `verbatimModuleSyntax` requires `import type` for type-only imports.
- `erasableSyntaxOnly` disallows enums, parameter properties and runtime namespaces.

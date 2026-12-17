## Overview & Motivation

**ProGiple's Portfolio** is my personal developer SPA built to present my engineering background, commercial experience, tech stack, and 47 open-source and closed commercial projects in one interactive place.

## Problem It Solves

Static PDF resumes cannot show live GitHub activity, interactive stack levels, or deep architectural breakdowns of dozens of projects. This SPA acts as an interactive engineering hub with real-time GitHub API metrics and dedicated project documentation pages.

## Internal Architecture

- **SPA Routing & Transitions**: Powered by `react-router-dom` v7 with `AnimatePresence` route transitions and a session-scoped Linux TTY + 3D hexagon intro.
- **Safe Markdown Pipeline**: Project pages are dynamically bundled via Vite's `import.meta.glob`, parsed with `marked`, and sanitized through `DOMPurify` before rendering.
- **Live GitHub Analytics**: Queries GitHub's public REST API directly with `sessionStorage` TTL caching to compute language distribution, stars, forks, and recent commits.

## Target Platforms & Stack

- **Platforms**: Web (responsive desktop & mobile browsers).
- **Tech Stack**: `React 19`, `Vite`, `SCSS Modules`, `Framer Motion`, `React Router`, `DOMPurify`.

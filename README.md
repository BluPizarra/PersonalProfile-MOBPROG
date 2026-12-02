# PersonalProfile - MOBPROG

[![Live Website](https://img.shields.io/badge/Live%20Website-Personal%20Profile-404258?style=for-the-badge&logo=githubpages&logoColor=white)](https://blupizarra.github.io/PersonalProfile-MOBPROG/)
[![React](https://img.shields.io/badge/React-19-474E68?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-50577A?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-6B728E?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Sass](https://img.shields.io/badge/Sass-1.108-404258?style=for-the-badge&logo=sass&logoColor=white)](https://sass-lang.com/)

> **Personal academic and engineering portfolio for Bludylan Cyrus Pizarra (`@BluPizarra`), built with React 19, Vite, Tailwind CSS, and Sass.**

## Overview

A multi-route React portfolio showcasing coursework, frontend builds, algorithms, and hardware projects with light and dark theme switching, accessible dialog portals, filterable project archives, and client-side contact validation.

## Features

- **Routing & Code Splitting**: Multi-page navigation (`/`, `/projects`, `/contact`) via React Router with lazy-loaded `ContactForm` (`React.lazy` + `Suspense`) and a fallback 404 route.
- **Theming & Design Tokens**: Light and dark themes managed with `ThemeContext` (`useReducer`) and CSS custom properties paired with Tailwind CSS v4 and Sass (`variables.scss`).
- **Accessible Primitives**: Portal-based project detail `Dialog` with `Escape` closing, `Tab` focus trapping, and opener focus restoration, plus an accessible `ContactForm` with `forwardRef`, `useRef`, inline validation, and a focusable error summary.
- **Interactive Filtering**: Real-time repository search and completion-status filtering (`useTransition`, `useMemo`, `useCallback`) with explicit empty-state resets.

## Local Development

```bash
npm install
npm run dev
```

## Build & Lint

```bash
npm run lint
npm run build
```

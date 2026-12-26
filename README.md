<div align="center">

# ✦ portfolio-dev

*A cosmic-themed personal developer portfolio built for speed, motion, and clean presentation.*

[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit_Site-2563eb?style=for-the-badge&logo=cloudflare&logoColor=white)](https://developer-portfolio.adisakx2548.workers.dev)
[![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

</div>

---

## Overview

`portfolio-dev` is a responsive single-page developer portfolio featuring a dark cosmic aesthetic, interactive micro-animations, bilingual content switching, and zero-backend static hosting on **Cloudflare Workers**.

## ✨ Highlights

| Feature | Description |
| --- | --- |
| **Cosmic Interface** | Animated starfield with shooting stars, drifting nebulas, and a `LightningShader` intro splash screen |
| **Motion & Feedback** | Cursor-tracking spotlight glow, subtle 3D card tilt, scroll-reveal entrances, and smooth fade modals |
| **Built-in Audio Player** | Multi-track preview player with seekable progress bar, cover artwork, mute control, and auto-next |
| **Tabbed Showcase** | Spring-animated segmented bar organizing projects, certificates, awards, and tech stack |
| **Bilingual & Responsive** | Instant `TH / EN` language switcher tuned for mobile, tablet, and desktop viewports |

## 🗂️ Project Structure

```text
src/
├── components/
│   ├── effects/      # Starfield, LightningShader, CursorSpotlight, ScrollProgressBar
│   ├── layout/       # Floating pill Navbar & Footer
│   ├── sections/     # Hero, About, Education/Strengths, Portfolio, Contact
│   └── ui/           # Modals, ScrollReveal & custom SVG icons
├── context/          # Language context (TH / EN)
├── data/             # Portfolio content & configuration
└── styles/           # Cosmic design tokens & animations
```

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start local development server
npm run dev
```

## ☁️ Build & Deploy

Deployed as static assets on **Cloudflare Workers** (free tier, unlimited static requests).

```bash
# Type-check and build production bundle into dist/
npm run build

# Deploy to Cloudflare Workers
npx cf deploy dist
```

---

<div align="center">
  <sub>Powered by React · TypeScript · Vite · Tailwind CSS · Cloudflare Workers</sub>
</div>

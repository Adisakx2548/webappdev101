# Adisak Kaosang — Developer Portfolio

Personal portfolio website built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**, deployed on **Cloudflare Workers (Static Assets)**.

🌐 **Live Demo:** https://developer-portfolio.adisakx2548.workers.dev

## Features
- Cosmic starry dark theme with animated **LightningShader** splash screen, shooting stars, and cursor spotlight effects
- **Daily Rotation** audio player featuring real 30-second song previews by วสันต์17
- **About Me** showcase with custom cartoon avatar, **Education (University of Phayao)**, and **Strengths**
- **Portfolio** with spring-animated tabs:
  - **Projects:** Bottle2cash (Smart Recycling & Rewards) & GoodNight (AI-Powered Sleep Tracking)
  - **Certificates:** freeCodeCamp JavaScript & Responsive Web Design certifications
  - **Tech Stack:** 15 tools across Frontend, Backend & DB, and Tools & API
- Bilingual **TH / EN** toggle & responsive layout for Mobile, Tablet, and Desktop
- Built-in **Resume PDF** preview modal (`/Adisak_Resume.pdf`)

## Local Development

```bash
npm install
npm run dev
```

## Build & Deploy (Cloudflare Workers)

```bash
npm run build
cf deploy dist
```

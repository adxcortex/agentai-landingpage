<div align="center">

<br />

<!-- LOGO -->
<img src="https://res.cloudinary.com/dhymf0ogg/image/upload/v1780571317/create_a_second_k_video_of_1_w2fu5h.jpg" alt="AgentAI Banner" width="100%" style="border-radius: 12px;" />

<br /><br />

# ⬤⬤ AgentAI

### Your AI. Thinks Fast. Acts Faster.

**The autonomous agent platform for engineers who ship at the speed of thought.**  
Deploy intelligent agents that connect your data, reason in real time, and take precise action — all without a human in the loop.

<br />

[![MIT License](https://img.shields.io/badge/License-MIT-red.svg?style=flat-square)](LICENSE)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Motion](https://img.shields.io/badge/Motion-12-FF4154?style=flat-square)](https://motion.dev)
[![Google GenAI](https://img.shields.io/badge/Google_GenAI-2.4-4285F4?style=flat-square&logo=google&logoColor=white)](https://ai.google.dev)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat-square)](CONTRIBUTING.md)

<br />

[**Live Demo**](https://agentai.vercel.app) · [**Report a Bug**](https://github.com/YOUR_USERNAME/agentai/issues/new?template=bug_report.md) · [**Request a Feature**](https://github.com/YOUR_USERNAME/agentai/issues/new?template=feature_request.md) · [**Roadmap**](https://github.com/YOUR_USERNAME/agentai/projects)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
  - [Running Locally](#running-locally)
- [Building for Production](#-building-for-production)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [Roadmap](#-roadmap)
- [License](#-license)
- [Acknowledgements](#-acknowledgements)

---

## 🧠 Overview

**AgentAI** is a premium, production-ready landing page and platform UI for an autonomous AI agent product. It showcases a fully immersive dark-mode experience, cinematic background video, glassmorphism components, and buttery-smooth motion — all built with modern React + TypeScript + Vite.

This project serves as:
- ✅ A **product landing page** for an AI agent platform
- ✅ A **design system reference** for dark-first, AI-native UIs
- ✅ A **component playground** for Motion (Framer Motion), Tailwind v4, and Google GenAI integration

> **2.4M+ active users · 1.8B tasks automated monthly · 99.9% uptime SLA**

---

## ✨ Features

| Feature | Description |
|---|---|
| 🎥 **Cinematic Hero** | Full-viewport background video loop with ambient color glows |
| 🌑 **Dark-first Design** | Obsidian blacks, zinc grays, and red-600 accents — zero compromise |
| 💎 **Glassmorphism Nav** | Frosted glass capsule nav with animated active-tab indicator |
| ⚡ **Framer Motion** | Layout animations, spring transitions, and scroll-aware reveals |
| 📊 **Bento Metric Cards** | Live-style metric tiles: active users, tasks automated, uptime |
| 🔴 **Animated Data Flow** | SVG `animateMotion` pulses showing real-time data ingestion |
| 📈 **Reasoning Signal Chart** | Live line graph with confidence bubble, grid overlay, and glow |
| 🛡️ **Orbital Security Viz** | Concentric spinning rings with glow-node and shield icon |
| 🤖 **Google GenAI Ready** | `@google/genai` wired in — drop your API key and extend |
| 📱 **Fully Responsive** | Mobile-first grid with desktop viewport lock on hero |
| ♿ **Accessible** | Semantic HTML, keyboard navigation, proper heading hierarchy |

---

## 🛠️ Tech Stack

```
Frontend     React 19 + TypeScript 5.8
Bundler      Vite 6
Styling      Tailwind CSS v4 (Vite plugin)
Animation    Motion (Framer Motion) v12
AI           @google/genai v2.4
Server       Express 4 (API proxy)
Icons        Lucide React
Runtime      Node.js 18+
Package Mgr  pnpm (workspaces)
```

---

## 📁 Project Structure

```
agentai/
├── src/
│   ├── App.tsx          # Root component — hero + platform views
│   ├── main.tsx         # React entry point
│   └── index.css        # Global design tokens & utilities
├── assets/              # Static assets (fonts, images)
├── index.html           # HTML shell
├── vite.config.ts       # Vite + Tailwind + React plugin config
├── tsconfig.json        # TypeScript config
├── package.json         # Dependencies & scripts
├── pnpm-workspace.yaml  # pnpm monorepo config
└── .env.example         # Environment variable template
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** `>= 18.0.0`
- **pnpm** `>= 8.0.0` (recommended) or npm/yarn

```bash
# Install pnpm globally if you don't have it
npm install -g pnpm
```

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/agentai.git
cd agentai

# 2. Install dependencies
pnpm install

# 3. Set up environment variables
cp .env.example .env
```

### Environment Variables

Create a `.env` file at the root (or copy `.env.example`):

```env
# ──────────────────────────────────────────────
# Google GenAI — Required for AI features
# Get your key at: https://aistudio.google.com
# ──────────────────────────────────────────────
GEMINI_API_KEY=your_google_genai_api_key_here

# ──────────────────────────────────────────────
# App Config — Optional
# ──────────────────────────────────────────────
VITE_APP_URL=http://localhost:3000
DISABLE_HMR=false
```

> ⚠️ **Never commit your `.env` file.** It's already in `.gitignore`.

### Running Locally

```bash
# Start the Vite dev server (with HMR)
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

```bash
# Type-check without emitting (lint)
pnpm lint
```

---

## 📦 Building for Production

```bash
# Build optimized production bundle → /dist
pnpm build

# Preview the production build locally
pnpm preview
```

---

## ☁️ Deployment

### Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/agentai)

1. Push to GitHub
2. Import the repo on [vercel.com](https://vercel.com)
3. Add `GEMINI_API_KEY` in **Project Settings → Environment Variables**
4. Deploy 🚀

### Netlify

```bash
# Build command
pnpm build

# Publish directory
dist
```

### Docker

```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
RUN npm install -g pnpm
COPY . .
RUN pnpm install && pnpm build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

---

## 🤝 Contributing

Contributions are what make open source amazing. Any contribution you make is **greatly appreciated**.

1. **Fork** the repository
2. **Create** your feature branch: `git checkout -b feat/amazing-feature`
3. **Commit** your changes: `git commit -m 'feat: add amazing feature'`
4. **Push** to the branch: `git push origin feat/amazing-feature`
5. **Open** a Pull Request

Please follow [Conventional Commits](https://www.conventionalcommits.org/) for commit messages.

### Commit Types

| Prefix | When to use |
|---|---|
| `feat:` | New feature |
| `fix:` | Bug fix |
| `docs:` | Documentation only |
| `style:` | Formatting, no logic change |
| `refactor:` | Code restructure |
| `perf:` | Performance improvement |
| `chore:` | Build process or tooling |

---

## 🗺️ Roadmap

- [x] Hero section with bento metric cards
- [x] Platform deep-dive view (Connect → Reason → Act)
- [x] Animated SVG data flow visualizations
- [x] Google GenAI integration scaffold
- [ ] Agent chat interface with streaming
- [ ] Dashboard with live agent task logs
- [ ] Multi-step agent workflow builder (drag & drop)
- [ ] Auth — GitHub OAuth + magic link
- [ ] Supabase / Postgres agent memory store
- [ ] Agent marketplace / template gallery
- [ ] Mobile app (React Native)

See the [open issues](https://github.com/YOUR_USERNAME/agentai/issues) for a full list of proposed features and known bugs.

---

## 📄 License

Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for more information.

---

## 🙏 Acknowledgements

- [React](https://react.dev) — The UI library that makes this possible
- [Vite](https://vitejs.dev) — Blazing-fast build tooling
- [Motion (Framer Motion)](https://motion.dev) — Production-grade animation
- [Tailwind CSS](https://tailwindcss.com) — Utility-first styling
- [Google AI Studio](https://aistudio.google.com) — GenAI API
- [Lucide React](https://lucide.dev) — Beautiful, consistent icons
- [Cloudinary](https://cloudinary.com) — Video & image CDN
- [Shields.io](https://shields.io) — README badges

---

<div align="center">

**Built with ❤️ and a lot of ☕**

⭐ **Star this repo** if it helped you — it means the world!

[![GitHub stars](https://img.shields.io/github/stars/YOUR_USERNAME/agentai?style=social)](https://github.com/YOUR_USERNAME/agentai/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/YOUR_USERNAME/agentai?style=social)](https://github.com/YOUR_USERNAME/agentai/network/members)
[![Twitter Follow](https://img.shields.io/twitter/follow/YOUR_TWITTER?style=social)](https://twitter.com/YOUR_TWITTER)

<br />

*AgentAI — Because the future doesn't wait.*

</div>

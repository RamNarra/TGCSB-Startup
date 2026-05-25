# TGCSB | Cybersecurity from a Hacker's Perspective

A world-class, premium cybersecurity brand landing page and product dashboard, built with Next.js, React, Tailwind CSS v4, and Framer Motion. 

Live Deployment: [https://tgcsb-startup.vercel.app](https://tgcsb-startup.vercel.app)
GitHub Repository: [https://github.com/RamNarra/TGCSB-Startup](https://github.com/RamNarra/TGCSB-Startup)

---

## 🛡️ Project Overview

**TGCSB** (Threat Group Cyber Security Bureau) represents a paradigm shift in defensive infrastructure auditing. By approaching enterprise security **from a hacker's perspective**, the bureau exposes lateral vulnerability pivots, scans external attack surfaces, and simulates advanced persistent threat (APT) attacks before actual malicious actors do.

This repository features the completely redesigned, high-performance, dark-mode first web application that replaces a legacy static framework with a high-fidelity cinematic interface.

---

## ⚡ Tech Stack

- **Core Framework**: [Next.js (v16 App Router)](https://nextjs.org/) for optimized static generation, code splitting, and React Server Components.
- **Styling**: [Tailwind CSS (v4)](https://tailwindcss.com/) for fluid styling, modern grid systems, and custom utility classes.
- **Animations**: [Framer Motion](https://www.framer.com/motion/) for premium entry triggers, state-based tab transitions, and reactive micro-interactions.
- **Icons**: [Lucide React](https://lucide.dev/) for security, terminal, and operational iconography.
- **Canvas Graphics**: HTML5 Canvas API for performant real-time vector animations and background effects.

---

## 🏗️ Architecture

```mermaid
graph TD
    A[Root Layout] --> B[Navbar Glassmorphic]
    A --> C[Page Router]
    A --> D[Footer System Status]
    
    C --> E[Home Page]
    C --> F[Services Page]
    C --> G[Contact Page]
    
    E --> H[ThreatMap Simulation Canvas]
    E --> I[Matrix Rain Background]
    
    F --> J[Red Team Operations]
    F --> K[Blue Team Operations]
    F --> L[Alpha Products SentinX/Vigil/Aegis]
    
    G --> M[Secure Terminal Form]
```

- **`src/components/`**: Modular, reusable UI components.
  - `navbar.tsx`: Glassmorphic dynamic navbar with mobile menus and active indicators.
  - `footer.tsx`: Standard footer mapping company, products, social widgets, and status checks.
  - `matrix-rain.tsx`: Canvas binary waterfall creating depth.
  - `threat-map.tsx`: Active cyber threat visualization HUD with real-time log event streaming.
- **`src/app/`**: App Router path definitions.
  - `page.tsx`: Landing page featuring live console simulations, CTAs, and capabilities.
  - `services/page.tsx`: Breakdown of tactical Blue Team, Red Team, and product roadmaps.
  - `contact/page.tsx`: Fully validated contact panel forwarding to `https://formsubmit.co/info.abcsservices@gmail.com`.
  - `about/page.tsx`: Preemptive routing redirect mapping to `/services` for backward compatibility.

---

## ⚙️ Setup Instructions

### Prerequisites
- Node.js version `22.x` or higher
- npm version `10.x` or higher

### Local Development

1. Clone the repository:
   ```bash
   git clone https://github.com/RamNarra/TGCSB-Startup.git
   cd TGCSB-Startup
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to inspect the console locally.

4. Compile a production build:
   ```bash
   npm run build
   ```

---

## 🛰️ Production Deployment

The project is configured for automated deployment to **Vercel** with zero-configuration serverless functions and static page optimizations:

```bash
# Deployed using the Vercel CLI
vercel --prod
```

---

## 🎯 Features

1. **Cinematic Dark Theme**: Customized cyberpunk theme prioritizing deep blacks, slate frames, and glowing neon green signals.
2. **Interactive HUD Simulation**: Canvas-based real-time nodes tracking simulated packet deliveries, ping waves, and attack origins.
3. **Live Terminal Logging**: Event logging queue showing threat types (SQLi, DDoS, Phishing) and auto-mitigation notifications.
4. **Secure Console Contact Form**: Formsubmit-integrated secure communications panel.
5. **Mobile-First Responsiveness**: Complete CSS flex/grid layout matching high-fidelity displays from mobile devices to ultra-wides.

---

## 🗺️ Future Roadmap

- [ ] **Threat Feed Integration**: Connect actual threat feeds to the `ThreatMap` component via WebSockets.
- [ ] **SentinX Console**: Build the early access alpha dashboard for the autonomous agent platform.
- [ ] **Vigil External Scan**: Implement visual mockups of system scanning results for vulnerability assessment users.
- [ ] **Client Logins**: Secure login page integration via Firebase Auth or Clerk.

---
*Developed under AB Cybersecurity Services LLP.*

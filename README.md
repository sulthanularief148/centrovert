# Centrovert — AI Solutions Company Website

**Marketing website for Centrovert, a Singapore-based AI and IT services startup: services, AI workflow process, FAQ, contact form, WhatsApp button and a chat widget.**

A responsive single-page site built with React, TypeScript and Vite, styled with Tailwind CSS and shadcn/ui. It presents the company's services and delivery process and captures leads through an EmailJS contact form and a floating WhatsApp link.

---

## Features

- **Hero, About and Services** — six service cards: AI Solutions, Website Development, SaaS Products, AI Agent Development, Digital Marketing, Consulting & Support.
- **AI Workflows** — a four-step delivery process: Data Collection & Analysis → AI Model Development → Integration & Automation → Optimization & Scaling.
- **FAQ** — accordion of common questions.
- **Contact form** — name, email, company and message sent directly from the browser with EmailJS, with toast feedback.
- **WhatsApp button** — floating `wa.me` link with a pre-filled message.
- **Chat widget** — floating chat panel with canned replies that point visitors to the team (no AI back end yet).
- **Projects and Testimonials** sections are built but currently commented out in `src/pages/Index.tsx`.
- **SEO basics** — title, description and Open Graph tags in `index.html`, `robots.txt`.

## Tech stack

| Layer | Technology |
|---|---|
| Framework | React 18, TypeScript, Vite (SWC plugin) |
| Styling / UI | Tailwind CSS, shadcn/ui (Radix UI primitives), `lucide-react` icons |
| Routing | React Router v6 (home and 404) |
| Data | TanStack Query provider |
| Email | EmailJS (`@emailjs/browser`) |
| Tooling | ESLint 9, PostCSS, Autoprefixer |

## Project structure

```
src/
  App.tsx              Router and providers
  pages/Index.tsx      Page composition (section order)
  pages/NotFound.tsx   404 page
  components/          Navigation, Hero, About, Services, AIWorkflows, Projects,
                       Testimonials, FAQ, Contact, Footer, Chatbot, WhatsAppButton
  components/ui/       shadcn/ui components
  assets/              Logo and hero background
public/                Favicon/logo, WhatsApp icon, robots.txt
```

## Getting started

### Prerequisites

- Node.js 18+ and npm
- An EmailJS account (service, template and public key) for the contact form

### Install and run

```bash
git clone https://github.com/sulthanularief148/centrovert.git
cd centrovert
npm install
npm run dev
```

### Configuration

The EmailJS service ID, template ID and public key, and the WhatsApp number, are set directly in `src/components/Contact.tsx` and `src/components/WhatsAppButton.tsx`. To use your own, replace them there, or move them into environment variables such as:

```env
VITE_EMAILJS_SERVICE_ID=<service-id>
VITE_EMAILJS_TEMPLATE_ID=<template-id>
VITE_EMAILJS_PUBLIC_KEY=<public-key>
```

and read them with `import.meta.env`.

## Available scripts

| Script | What it does |
|---|---|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Production build into `dist/` |
| `npm run build:dev` | Build in development mode |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |

## Deployment

`npm run build` produces a static site in `dist/` that can be hosted on any static host (with a single-page-app fallback to `index.html`).

---

Built by Sulthanul Arief — WebFarm Technovate (https://webfarmtech.com) · https://arief.pro

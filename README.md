# Forge — Premium AI Development Workspace

Forge is a premium landing page implementation for an AI-powered development workspace. This project demonstrates high-fidelity frontend execution, focusing on typography, layout precision, restrained animations, and a polished dark-mode aesthetic.

## Overview
The landing page showcases a conceptual developer tool designed for speed and efficiency. It leverages a dark, technical interface with a molten ember accent to create a serious, premium product feel. 

## Features
- **Hero Section:** High-impact typography with glowing gradient primary CTAs.
- **Product Preview Masterpiece:** A detailed, non-functional UI mockup featuring a file explorer, an AI chat panel with syntax-highlighted responses, and a responsive analytics dashboard preview.
- **Interactive Features Section:** The "Generate", "Iterate", and "Ship" workflows are supported by compact, static UI demonstrations.
- **Responsive Layout:** Carefully tested and fluid across mobile (390px), tablet (768px), and desktop (1440px) breakpoints without relying on horizontal scrolling or overflow.
- **Restrained Motion:** Tasteful scroll-reveal animations and micro-interactions powered by Framer Motion, enhancing the UI without overwhelming the user.

## Tech Stack
- **Framework:** React 19
- **Tooling:** Vite, TypeScript
- **Styling:** Tailwind CSS v4 (via `@tailwindcss/vite` plugin)
- **Animations:** Framer Motion
- **Icons:** Lucide React

## Getting Started

1. **Clone the repository** (or navigate to the project directory):
   ```bash
   cd "Acdyon Project"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

## Project Structure
```text
src/
├── components/
│   ├── Features.tsx          # Generate/Iterate/Ship section with UI mockups
│   ├── FinalCTA.tsx          # Bottom call-to-action
│   ├── Footer.tsx            # Minimal footer
│   ├── Hero.tsx              # Main headline and CTA
│   ├── Navbar.tsx            # Header with logo and secondary CTA
│   └── ProductPreview.tsx    # Complex application interface mockup
├── App.tsx                   # Main layout aggregator
├── index.css                 # Tailwind v4 @theme configuration
└── main.tsx                  # React entry point
```

## Design System
- **Background:** Deep near-black (`#0B0D10`) with elevated panel tones (`#14171C`).
- **Accent:** A deliberate ember/orange gradient (`#FF6A3D` to `#C9491F`) used exclusively for primary CTAs and glowing highlights.
- **Typography:** A combination of modern sans-serif and monospace fonts (Space Grotesk, Inter, IBM Plex Mono) establishing a robust "developer workspace" feel.

## Project Status
This repository represents a completed frontend landing-page implementation / take-home frontend challenge.

# 🌌 Galaxy — Explore The Infinite Universe

A cinematic, interactive space-themed landing page built with React, Three.js, and Framer Motion. Immerse yourself in a full-screen cosmic experience complete with animated planets, black holes, wormholes, constellations, and procedurally generated ambient music.

![Galaxy Landing Page](src/assets/hero.png)

---

## ✨ Features

- **Cinematic Loading Screen** — Animated intro before the main experience loads
- **Interactive Hero Section** — Parallax planet with Saturn-like rings, particle field, HUD elements, and a typewriter subtitle
- **Planets Section** — Explore detailed 3D-style planet cards
- **Journey Section** — Scroll-driven narrative timeline
- **Features Section** — Highlights of the cosmic experience
- **Black Hole (Singularity)** — Animated gravitational singularity effect
- **Wormhole Section** — Immersive tunnel animation
- **Constellation Section** — Interactive star constellation map
- **Astronaut Section** — Floating astronaut scene
- **Contact Section** — Reach out from across the cosmos
- **Space Ambient Music Player** — Procedurally generated drone music via Web Audio API (no external audio files)
- **Hologram Radar** — Floating sci-fi radar widget
- **Cosmic Cursor** — Custom animated cursor trail
- **Scroll Progress Bar** — Gradient progress indicator at the top of the page
- **Responsive Navbar** — Transparent-to-frosted-glass navbar with mobile hamburger menu
- **Star Field & Meteor Shower** — Animated background layers
- **Nebula Background & Galaxy Canvas** — Deep-space atmosphere rendered with Three.js

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| [React 19](https://react.dev/) | UI framework |
| [Vite 8](https://vitejs.dev/) | Build tool & dev server |
| [Three.js](https://threejs.org/) | 3D galaxy canvas rendering |
| [@react-three/fiber](https://docs.pmnd.rs/react-three-fiber) | React renderer for Three.js |
| [@react-three/drei](https://github.com/pmndrs/drei) | Three.js helpers & abstractions |
| [Framer Motion](https://www.framer.com/motion/) | Animations & transitions |
| [GSAP](https://gsap.com/) | Advanced scroll animations |
| [Tailwind CSS 4](https://tailwindcss.com/) | Utility-first styling |
| [Web Audio API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API) | Procedural ambient music |
| [Google Fonts](https://fonts.google.com/) | Orbitron & Exo 2 typefaces |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd galaxy-landing

# Install dependencies
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

Output is placed in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

---

## 📁 Project Structure

```
galaxy-landing/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   │   └── hero.png
│   ├── components/
│   │   ├── AstronautSection.jsx
│   │   ├── BlackHoleSection.jsx
│   │   ├── ConstellationSection.jsx
│   │   ├── ContactSection.jsx
│   │   ├── CosmicCursor.jsx
│   │   ├── FeaturesSection.jsx
│   │   ├── GalaxyCanvas.jsx
│   │   ├── HeroSection.jsx
│   │   ├── HologramRadar.jsx
│   │   ├── JourneySection.jsx
│   │   ├── LoadingScreen.jsx
│   │   ├── MeteorShower.jsx
│   │   ├── MusicPlayer.jsx
│   │   ├── Navbar.jsx
│   │   ├── NebulaBackground.jsx
│   │   ├── PlanetScene.jsx
│   │   ├── PlanetsSection.jsx
│   │   ├── StarField.jsx
│   │   └── WormholeSection.jsx
│   ├── utils/
│   │   ├── hooks.js        # Custom React hooks (scroll progress, mouse parallax)
│   │   └── random.js       # Random utility helpers
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── vite.config.js
├── eslint.config.js
└── package.json
```

---

## 🎨 Design System

- **Color Palette** — Deep space black (`#020408`), cosmic violet (`#7c3aed`), cyan (`#06b6d4`), sky blue (`#38bdf8`)
- **Typography** — [Orbitron](https://fonts.google.com/specimen/Orbitron) for headings & UI labels, [Exo 2](https://fonts.google.com/specimen/Exo+2) for body text
- **Motion** — Framer Motion for component animations, GSAP for scroll-driven effects, CSS keyframes for ambient loops

---

## 📄 License

This project is private. All rights reserved.

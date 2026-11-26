# North Star Studios — Codebase Architecture & System Reference ("brain.md")

> **Official Living Documentation for North Star Studios Interactive 3D Portfolio**  
> *Last Updated: November 2026*

---

## 1. Executive Summary & Vision

**North Star Studios** is a high-performance, real-time 3D interactive web portfolio. Moving away from static portfolio pages, the site immerses the visitor into an interactive Miami coastal boulevard driving experience. Visitors can drive a sports car down the highway, cruise along the beach at 60–140 MPH, engage an intelligent autopilot to cruise to different studio sectors, or open rich cinematic modal overlays covering the studio's story, games, and team.

### Core Highlights
* **Zero Bloat Real-Time 3D**: Hand-crafted Three.js WebGL world with instanced Art Deco skyscrapers, procedural palm trees, animated GLSL ocean shader, and sports car physics.
* **Procedural V8 Engine Synthesis**: Real-time Web Audio API sound generator simulating crossplane V8 firing order, cam lope idle, exhaust resonance, and gear shifts with zero static audio files for the car engine.
* **Cinematic Team Section**: Miami Vice / GTA 6 dusk aesthetic featuring high-resolution transparent portraits, smooth member navigation, and ambient background music (`miami-walk.mp3`).
* **Dual Theme Engine**: Seamless switching between **Tropical Day** (crisp sunlight, warm cream, turquoise waters) and **Neon Night** (dusk sky, glowing neon roadside gantries, emissive headlights).
* **Deterministic Navigation**: Mathematically centered checkpoint tabs that persist seamlessly across both the 3D HUD and full-page overlays.

---

## 2. Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | **React 18.3.1** | Component lifecycle, declarative UI, hooks, and overlay modals |
| **Bundler & Tooling** | **Vite 5.4.11** | Fast HMR dev server and Rollup-optimized production builds |
| **3D Graphics** | **Three.js (r187)** | WebGL scene graph, perspective camera, shaders, shadows, instancing |
| **Styling** | **Tailwind CSS 3.4** + Custom CSS | Design system tokens, glassmorphism, responsive grid layouts |
| **Motion** | **Framer Motion 14.14** | Smooth transitions, modal spring entrances, animated UI pills |
| **Typography & Icons** | **Lucide React** & Google Fonts | Crisp vector icons, *Chakra Petch*, *Plus Jakarta Sans*, *JetBrains Mono* |
| **Audio** | **Web Audio API** + HTML5 Audio | Custom procedural car engine synthesis + stereo music stem |
| **VFX** | **Canvas Confetti** | Celebratory particle burst upon collaboration form submission |

---

## 3. Directory & File Structure

```text
c:\DHRUV PORTFOLIO WEBSITE\
├── index.html                           # Entry HTML (favicons, font preloads, viewport meta)
├── package.json                         # Project dependencies, build scripts, engine configs
├── vite.config.js                       # Vite dev & build configuration (port 5173, host 0.0.0.0)
├── tailwind.config.js                   # Tailwind color palettes, fonts, custom box shadows
├── postcss.config.js                    # PostCSS plugin pipeline (Tailwind & Autoprefixer)
├── brain.md                             # Complete codebase reference and architectural map
├── public/                              # Static public assets
│   ├── northstar-gold-logo.png          # Studio emblem with golden metallic rim
│   ├── about-studio-showcase.jpg        # Sticky showcase photograph in About Us section
│   ├── audio/
│   │   └── miami-walk.mp3               # Smooth retro-wave background audio for Team section
│   └── team/
│       ├── Varad.png                    # Transparent cutout portrait (Varad Pimple)
│       ├── zilal-zarqi.png              # Transparent cutout portrait (Zilal Zarqi)
│       └── adarsh-pandit-gaikwad.png    # Transparent cutout portrait (Adarsh Pandit Gaikwad)
└── src/
    ├── main.jsx                         # Application entrypoint (DOM root mount & stylesheet)
    ├── App.jsx                          # Main state coordinator (theme, autopilot, HUD, modal routing)
    ├── index.css                        # Design system tokens, glassmorphism, and keyframe animations
    ├── components/                      # UI Components & Overlay Modals
    │   ├── DriveHUD.jsx                 # Top checkpoint navbar, speedometer, controls overlay, telemetry
    │   ├── DestinationOverlayModal.jsx  # Full-screen drawer modal for sectors with sticky navbar
    │   ├── AboutStudio.jsx              # About Us editorial layout (2-column scroll + sticky image)
    │   ├── FeaturedGames.jsx            # Game showcase container
    │   ├── MeetTheTeam.jsx              # Miami dusk editorial team profile viewer with audio player
    │   ├── DevelopmentExpertise.jsx     # Studio capabilities and technical disciplines breakdown
    │   ├── ContactSection.jsx           # Studio contact and inquiries section
    │   └── CollaborateModal.jsx         # "Let's Build Something Together" proposal popup with confetti
    ├── data/                            # Static data definitions
    │   ├── destinations.js              # Highway checkpoint coordinates, colors, landmarks, and road config
    │   ├── studioData.js                # Studio vision, philosophy, stats, and capabilities
    │   └── team.js                      # Team member records (portraits, bios, disciplines, tools)
    ├── three/                           # Three.js 3D WebGL Engine
    │   ├── ThreeCityScene.jsx           # Canvas lifecycle, car physics loop, camera easing, autopilot PID
    │   ├── CityAssets.js                # Procedural Art Deco skyscrapers, checkpoint gantries, sports car mesh
    │   ├── BeachAssets.js               # Coastal sand, umbrellas, beach rocks, sun loungers, ocean boundary
    │   ├── OceanShader.js               # Custom GLSL ocean vertex & fragment shader with Fresnel reflection
    │   └── PalmTreeGenerator.js         # Instanced procedural palm tree trunks and curved fronds
    └── utils/
        └── audio.js                     # Procedural V8 engine audio synthesizer and sound controller
```

---

## 4. Key Architectural Subsystems

### 4.1. The 3D Driving Engine (`ThreeCityScene.jsx`)
* **Physics Model**:
  * Simulated vehicle dynamics: throttle acceleration, rolling resistance, aerodynamic drag, reverse gear, and steering turning radii.
  * Drift physics: pressing `[SPACE]` reduces lateral friction, allowing the car to slide sideways with visual chassis roll and tilt.
  * Highway bounds: the car is clamped within the 4-lane highway boundaries (`-11.5 < x < 11.5`) and can travel from `Z = 20` to `Z = -1150`.
* **Autopilot Controller**:
  * Triggered by selecting any destination from the HUD or modal navbar.
  * Calculates smooth exponential deceleration towards the checkpoint's `targetZ`.
  * Gently steers the vehicle into the center lane (`X = 0`) and coasts to a smooth halt within the checkpoint zone.
* **Dynamic Time of Day (Theme Sync)**:
  * **Day Mode**: Directional sunlight with warm amber shadows, clear blue sky dome, turquoise tropical ocean water, crisp building facades.
  * **Night Mode**: Deep midnight navy sky, roadside neon strip lights, emissive building signage, illuminated sports car headlights with dual spotlights casting real-time road shadows.
* **Camera System (`cameraMode`)**:
  1. `chase`: Dynamic 3rd-person chase camera with inertia smoothing behind the car.
  2. `cinematic`: Wide low-angle orbital camera that drifts smoothly around the vehicle.
  3. `close`: Tightly bounded hood/cockpit perspective for a high-speed arcade feel.

---

### 4.2. Procedural V8 Audio Synthesizer (`src/utils/audio.js`)
Instead of shipping heavy audio samples, the car engine audio is synthesized entirely in real-time using the **Web Audio API**:
* **Cylinder Pulses**: Sawtooth oscillator tuned to 4-cylinder firing intervals per revolution (~48–240 Hz).
* **Cam Lope LFO**: Low-frequency oscillator (~6.2 Hz) modulating the gain at idle to create the iconic uneven muscle car cam chop.
* **Dual Chamber Mufflers**: Biquad low-pass and peaking filters shaping a baritone throatiness.
* **Analog Tube Saturation**: Custom Waveshaper curve adding warmth and harmonic distortion.
* **Modal Silencer (`silenceEngine(bool)`)**: When a visitor enters any overlay modal (About Us, Games, Team), the car engine gain ramps down to `0.0` over 60ms, preventing engine rumble from leaking into reading pages.

---

### 4.3. Navigation & Checkpoints (`destinations.js`)
The highway features 5 primary sectors:
1. **`about` (01 — ABOUT US)**: `targetZ: -140` | Neon Purple (`#9B5DE5`) | Flagship Art Deco Glass Spire.
2. **`games` (02 — GAME SHOWCASE)**: `targetZ: -380` | Hot Pink (`#FF3D9A`) | Hologram Billboards & Entertainment Complex.
3. **`team` (03 — TEAM)**: `targetZ: -620` | Tropical Turquoise (`#00D5D8`) | Oceanfront Atrium & Holographic Avatars.
4. **`expertise` (04 — TECH LAB)**: `targetZ: -860` | Sunset Orange (`#FF8B48`) | R&D Hangar with Volumetric Wireframes.
5. **`contact` (05 — THE COAST)**: `targetZ: -1100` | Ocean Blue (`#078BCB`) | Luxury Beachfront Resort & Ocean Arrival Plaza.

> *Note: By design, the primary visible navbar highlights the three core destinations: **ABOUT US**, **GAME SHOWCASE**, and **TEAM**, with the checkpoint tabs pinned mathematically dead-center across all screens.*

---

### 4.4. The Team Experience (`MeetTheTeam.jsx`)
* **Visual Language**: Inspired by GTA 6 / Miami Vice sunsets — vibrant purple-to-pink gradient, glowing backdrop rings, and prominent editorial typography.
* **Member Profiles**:
  * **Varad Pimple**: Lead Systems & Engine Architecture (`/team/Varad.png`)
  * **Zilal Zarqi**: Gameplay Programming & Interaction Design (`/team/zilal-zarqi.png`)
  * **Adarsh Pandit Gaikwad**: Immersive Tech & XR Developer (`/team/adarsh-pandit-gaikwad.png`)
* **Audio Player**: Integrated HTML5 audio element playing `/audio/miami-walk.mp3` at 50% volume with interactive toggle pill.

---

## 5. User Controls & Keybindings

| Key / Action | Function |
| :--- | :--- |
| `W` / `Up Arrow` | Accelerate / Drive Forward |
| `S` / `Down Arrow` | Brake / Reverse |
| `A` / `Left Arrow` | Steer Left |
| `D` / `Right Arrow` | Steer Right |
| `Space` | Handbrake / Drift |
| `C` | Cycle Camera Mode (*Chase → Cinematic → Close*) |
| `R` | Reset Vehicle to Start Position |
| `E` | Explore / Open Overlay for nearest checkpoint |
| `Esc` | Close any open modal and return to driving |
| `Click on Checkpoint` | Engages Autopilot to drive directly to that location |

---

## 6. Development & Deployment Guide

### Prerequisites
* **Node.js**: v18.0.0 or higher
* **npm**: v9.0.0 or higher

### Local Development
```bash
# 1. Install dependencies
npm install

# 2. Start Vite development server
npm run dev
# Server runs by default at http://localhost:5173/
```

### Production Build
```bash
# 1. Build optimized bundle
npm run build

# 2. Preview production build locally
npm run preview
```
* The production build compiles into the `dist/` directory with CSS minification and tree-shaking.

---

## 7. Maintenance & Contribution Rules
1. **Preserve Audio Boundaries**: Always ensure `sound.silenceEngine(true)` is triggered when opening full-screen modals to avoid audio pollution.
2. **Keep Navbar Centered**: Checkpoint tabs in `DriveHUD.jsx` and `DestinationOverlayModal.jsx` use `absolute left-1/2 -translate-x-1/2` to prevent layout shift.
3. **Asset Optimization**: All new portraits placed in `public/team/` should be transparent PNGs, cropped to a 1:1 or 4:5 aspect ratio, and compressed for web delivery (< 1 MB).
4. **Clean WebGL Lifecycles**: When altering `ThreeCityScene.jsx`, dispose of geometry, materials, and requestAnimationFrame loops cleanly in the `useEffect` cleanup return.


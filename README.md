# Zoology Bench — Interactive 3D Entomology & Zoology Atlas

**Live Demo:** [https://zology.vercel.app](https://zology.vercel.app)

A production-ready interactive 3D WebGL Zoology & Entomology studio built with **Next.js (App Router)**, **TypeScript**, **Three.js / React Three Fiber / Drei**, **Zustand**, and **Tailwind CSS**.

## Highlights
- **26 Interactive 3D Specimens** spanning **all 9 Major Animal Phyla** (*Porifera, Cnidaria, Platyhelminthes, Nematoda, Mollusca, Annelida, Arthropoda, Echinodermata, Chordata*), **11 Insect Species across 9 Orders**, **all 6 Vertebrate Classes** (*Chondrichthyes, Actinopterygii, Amphibia, Reptilia, Aves, Mammalia*), and the **Eukaryotic Animal Cell**.
- **Sunlit Naturalist Workbench 3D Studio**: ACESFilmic tone mapping, Venetian limewash studio wall with morning window shadows, honey-oak workbench, natural cork mat, Lathe-turned ceramics, wall shelf with apothecary specimen jars, brass magnifying glass, lush Monstera foliage, and a dynamic illustrated field card.
- **Interactive Anatomy & Dissection Controls**:
  - Unobstructed numbered 3D hotspot pins revealing part names on hover/click
  - Smooth camera lerping presets (*Whole, Head, Mid, Tail, Top*) + Zoom In / Zoom Out buttons & keyboard shortcuts (`+` / `-` / `Esc`)
  - **Exploded View** tagmata separation & **X-Ray / Exoskeleton Opacity** slider revealing internal anatomy (dorsal vessel, digestive tract, ventral nerve cord, hearts, lungs, swim bladder, water vascular system, spongocoel)
  - **Bench / Studio / UV Fluorescence** lighting modes (including real arachnid UV glow on *Pandinus imperator*)
- **All 12 Levels of Life & Comparative Phylogeny**: Interactive 12-scale biological hierarchy ($10^{-10}\text{ m}$ to $10^7\text{ m}$), complete 9-phylum comparison matrix, and applied wildlife physiology case studies.
- **3D Practical Lab Exam (Quiz Mode)**: Hides 3D labels, prompts direct clicks on the 3D specimen, tracks accuracy, and provides instant physiological explanations and exam notes.
- **Hybrid 3D Loader**: Supports external Draco-compressed `.glb` models via `useGLTF` with automatic fallback to procedural PBR 3D specimens.

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

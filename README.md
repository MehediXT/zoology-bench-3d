# Zoology Bench — Interactive 3D Entomology & Zoology Atlas

**Live Demo:** [https://zology.vercel.app](https://zology.vercel.app)

A production-ready interactive 3D WebGL Zoology & Entomology studio built with **Next.js (App Router)**, **TypeScript**, **Three.js / React Three Fiber / Drei**, **Zustand**, and **Tailwind CSS**.

## Highlights
- **26 Interactive 3D Specimens** spanning **all 9 Major Animal Phyla** (*Porifera, Cnidaria, Platyhelminthes, Nematoda, Mollusca, Annelida, Arthropoda, Echinodermata, Chordata*), **11 Insect Species across 9 Orders**, **all 6 Vertebrate Classes** (*Chondrichthyes, Actinopterygii, Amphibia, Reptilia, Aves, Mammalia*), and the **Eukaryotic Animal Cell**.
- **Sunlit Naturalist Workbench 3D Studio**: ACESFilmic tone mapping, Venetian limewash studio wall with morning window shadows, honey-oak workbench, natural cork mat, Lathe-turned ceramics, wall shelf with apothecary specimen jars, brass magnifying glass, lush Monstera foliage, and a dynamic illustrated field card.
- **Interactive Anatomy, Virtual Dissection & Physiology Controls**:
  - Unobstructed numbered 3D hotspot pins revealing part names on hover/click
  - Smooth camera lerping presets (*Whole, Head, Mid, Tail, Top*) + Zoom In / Zoom Out buttons & keyboard shortcuts (`+` / `-` / `Esc`)
  - **Real-Time 3D Dissection Slicer** (`Sagittal X`, `Coronal Y`, `Transverse Z` clipping planes) & **Organ System Layer Toggles** (*Circulatory, Digestive, Nervous*)
  - **Animated Circulatory Flow** (hemolymph, copper-based blue hemocyanin, red hemoglobin, water vascular canal particles), **Motion Speed Scrubber (`0.1x–2.0x`)**, and **Brown Bear Winter Hibernation Torpor (`8 bpm ↔ 45 bpm`)**
  - **3D Metamorphosis / Life-Cycle Scrubber** (*Egg → Larva/Tadpole → Pupa/Chrysalis → Adult*)
  - **Exploded View** tagmata separation, **X-Ray Opacity**, and **Bench / Studio / UV Fluorescence** lighting modes (including real arachnid UV glow on *Pandinus imperator*)
- **Side-by-Side 3D Comparative Anatomy Studio (`Compare` tab)**: Dual synchronized interactive 3D stages with curated exam presets (*Shark vs. Trout, Honey Bee vs. Scorpion, Liver Fluke vs. Roundworm, Roundworm vs. Earthworm, Monarch vs. Dragonfly, Brown Bear vs. Secretary Bird*) and a live diagnostic trait matrix.
- **Compound Light Microscope (`4x/10x/40x/100x`) & Web Audio Bioacoustics**: Procedural brightfield histology slides with fine-focus blur & condenser brightness, plus browser-synthesized wingbeats, cicada tymbal choruses, stridulation, frog calls, and comparative heartbeats.
- **3D Practical Lab Exam & Interactive Dichotomous Taxonomic Key**: Identify structures directly on 3D specimens or trace mystery specimens across all 9 animal phyla using classic binary couplets, with `localStorage`-persisted student mastery and **1-Click Printable Illustrated PDF Lab Worksheet Export**.
- **Custom `.glb` Specimen Importer**: Upload any local `.glb` / `.gltf` 3D specimen directly onto the sunlit cork workbench with automatic scale & bounding-box normalization.
- **Bilingual English & Bangla (`EN / বাংলা`) Support**: Instant top-bar language toggle with `Noto Sans Bengali` typography covering navigation, all 26 species names, all 9 animal phyla & textbook identifying characteristics, all 12 Levels of Life, dissection controls, comparative studio, microscope, and quiz lab.
- **All 12 Levels of Life & Comparative Phylogeny**: Interactive 12-scale biological hierarchy ($10^{-10}\text{ m}$ to $10^7\text{ m}$), complete 9-phylum comparison matrix, and applied wildlife physiology case studies.

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

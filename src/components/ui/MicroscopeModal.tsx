"use client";

import { useEffect, useRef, useState } from "react";
import { Microscope, SlidersHorizontal, X } from "lucide-react";
import { getSpecimenById } from "@/data/insects";
import { getSpecimenName, UI_TEXT } from "@/lib/i18n";
import { useEntomologyStore } from "@/store/useEntomologyStore";

type Objective = "4x" | "10x" | "40x" | "100x";

interface HistologySlide {
  title: string;
  stain: string;
  caption: string;
  mode:
    | "ommatidia"
    | "wing_scales"
    | "choanocytes"
    | "flame_cells"
    | "denticles"
    | "erythrocytes"
    | "mitosis";
}

function getSlideForSpecimen(specimenId: string, phylum: string): HistologySlide {
  if (specimenId === "danaus-plexippus") {
    return {
      title: "Overlapping Pigmented Wing Scales (Lepidoptera)",
      stain: "Unstained Natural Brightfield",
      caption:
        "Shingled chitinous micro-scales diffract sunlight and store milkweed cardenolide pigments.",
      mode: "wing_scales",
    };
  }
  if (specimenId === "scypha-sponge" || phylum === "Porifera") {
    return {
      title: "Radial Canal & Flagellated Choanocytes (Porifera)",
      stain: "H&E Transverse Section",
      caption:
        "Collar cells (choanocytes) line the radial chambers, pumping water through ostia into the spongocoel.",
      mode: "choanocytes",
    };
  }
  if (specimenId === "fasciola-hepatica" || phylum === "Platyhelminthes") {
    return {
      title: "Protonephridial Flame Cells & Syncytial Tegument",
      stain: "Carmine Whole-Mount Stain",
      caption:
        "Ciliated flame-cell bulbs flicker continuously to drive osmotic excretion in acoelomate flatworms.",
      mode: "flame_cells",
    };
  }
  if (specimenId === "carcharodon-carcharias") {
    return {
      title: "Dermal Placoid Denticles (Chondrichthyes)",
      stain: "Polarized Reflected Microscopy",
      caption:
        "Tooth-like enameloid micro-ridges channel boundary-layer water to reduce hydrodynamic drag.",
      mode: "denticles",
    };
  }
  if (specimenId === "eukaryotic-cell") {
    return {
      title: "Somatic Mitosis (Metaphase & Anaphase)",
      stain: "Giemsa Chromosomal Stain",
      caption:
        "Condensed sister chromatids align along the metaphase plate before spindle fibers pull them to opposite poles.",
      mode: "mitosis",
    };
  }
  if (phylum === "Chordata") {
    return {
      title: "Vertebrate Erythrocytes & Vascular Capillary Bed",
      stain: "Wright-Giemsa Blood Smear",
      caption:
        "Compare non-nucleated biconcave mammalian RBCs (Bear) against oval nucleated RBCs in Fish, Frogs, Turtles, and Birds.",
      mode: "erythrocytes",
    };
  }
  return {
    title: "Hexagonal Ommatidia Corneal Facets (Arthropoda)",
    stain: "Reflected Macro Microscopy",
    caption:
      "Thousands of hexagonal corneal lenses focus light onto individual rhabdom photoreceptors for high-speed motion vision.",
    mode: "ommatidia",
  };
}

export function MicroscopeModal() {
  const language = useEntomologyStore((s) => s.language);
  const open = useEntomologyStore((s) => s.microscopeOpen);
  const setOpen = useEntomologyStore((s) => s.setMicroscopeOpen);
  const selectedInsectId = useEntomologyStore((s) => s.selectedInsectId);
  const t = UI_TEXT[language];

  const [objective, setObjective] = useState<Objective>("40x");
  const [focusOffset, setFocusOffset] = useState(0); // 0 = sharp focal plane
  const [illumination, setIllumination] = useState(0.95);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const specimen = getSpecimenById(selectedInsectId);
  const slide = getSlideForSpecimen(specimen.id, specimen.taxonomy.phylum);

  useEffect(() => {
    if (!open || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const zoom =
      objective === "4x"
        ? 0.55
        : objective === "10x"
          ? 0.85
          : objective === "40x"
            ? 1.35
            : 2.1;

    // Brightfield circular condenser backdrop
    const bg = ctx.createRadialGradient(w / 2, h / 2, 20, w / 2, h / 2, w / 2);
    bg.addColorStop(0, "#fdfbf6");
    bg.addColorStop(0.78, "#f0eadc");
    bg.addColorStop(1, "#c8bea8");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.scale(zoom, zoom);
    ctx.translate(-w / 2, -h / 2);

    if (slide.mode === "ommatidia") {
      const r = 18;
      const dx = r * 1.75;
      const dy = r * 1.52;
      for (let row = -4; row < h / dy + 4; row++) {
        for (let col = -4; col < w / dx + 4; col++) {
          const cx = col * dx + (row % 2 === 0 ? 0 : dx / 2);
          const cy = row * dy;
          ctx.beginPath();
          for (let k = 0; k < 6; k++) {
            const a = (k * Math.PI) / 3 + Math.PI / 6;
            const px = cx + Math.cos(a) * r;
            const py = cy + Math.sin(a) * r;
            if (k === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fillStyle = "#c98b32";
          ctx.fill();
          ctx.strokeStyle = "#3a2510";
          ctx.lineWidth = 2;
          ctx.stroke();

          ctx.fillStyle = "rgba(255, 245, 215, 0.55)";
          ctx.beginPath();
          ctx.arc(cx - 4, cy - 4, 4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (slide.mode === "wing_scales") {
      for (let row = -2; row < 18; row++) {
        for (let col = -2; col < 18; col++) {
          const x = col * 28 + (row % 2) * 14;
          const y = row * 24;
          ctx.fillStyle =
            (col + row) % 7 === 0
              ? "#221d1a"
              : (col + row) % 3 === 0
                ? "#e06214"
                : "#f28524";
          ctx.beginPath();
          ctx.roundRect(x, y, 22, 30, [6, 6, 2, 2]);
          ctx.fill();
          ctx.strokeStyle = "rgba(30,20,10,0.35)";
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      }
    } else if (slide.mode === "choanocytes") {
      // Cross-section of circular radial canals ringed by pink/purple collar cells
      const centers = [
        [160, 160],
        [320, 175],
        [240, 310],
        [120, 330],
        [365, 325],
      ];
      for (const [cx, cy] of centers) {
        ctx.beginPath();
        ctx.arc(cx, cy, 58, 0, Math.PI * 2);
        ctx.fillStyle = "#e6f2f5";
        ctx.fill();
        ctx.strokeStyle = "#9c4a7d";
        ctx.lineWidth = 10;
        ctx.stroke();

        // Flagellated collar cells around perimeter
        for (let i = 0; i < 16; i++) {
          const a = (i / 16) * Math.PI * 2;
          const px = cx + Math.cos(a) * 52;
          const py = cy + Math.sin(a) * 52;
          ctx.fillStyle = "#6e2959";
          ctx.beginPath();
          ctx.arc(px, py, 5, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "#b5528a";
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(cx + Math.cos(a) * 28, cy + Math.sin(a) * 28);
          ctx.stroke();
        }
      }
    } else if (slide.mode === "flame_cells") {
      // Branching excretory tubules & glowing flame bulbs
      ctx.strokeStyle = "#a64d5c";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(40, 240);
      ctx.bezierCurveTo(160, 180, 280, 300, 440, 220);
      ctx.stroke();

      const bulbs = [
        [135, 165],
        [235, 295],
        [330, 175],
        [195, 115],
        [365, 305],
      ];
      for (const [bx, by] of bulbs) {
        ctx.fillStyle = "#d97882";
        ctx.beginPath();
        ctx.arc(bx, by, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#7a2c38";
        ctx.lineWidth = 2;
        ctx.stroke();
        // Flickering ciliary flame tuft
        ctx.fillStyle = "#facc15";
        ctx.beginPath();
        ctx.moveTo(bx, by - 14);
        ctx.quadraticCurveTo(bx + 12, by, bx, by + 16);
        ctx.quadraticCurveTo(bx - 12, by, bx, by - 14);
        ctx.fill();
      }
    } else if (slide.mode === "denticles") {
      for (let row = 0; row < 12; row++) {
        for (let col = 0; col < 12; col++) {
          const x = col * 42 + (row % 2) * 20;
          const y = row * 38;
          ctx.fillStyle = "#708496";
          ctx.beginPath();
          ctx.moveTo(x, y - 16);
          ctx.lineTo(x + 15, y + 10);
          ctx.lineTo(x, y + 18);
          ctx.lineTo(x - 15, y + 10);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = "#2d3b47";
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }
      }
    } else if (slide.mode === "mitosis") {
      // Mitotic cell with purple chromatids & radiating spindle fibers
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, 130, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(210, 232, 248, 0.55)";
      ctx.fill();
      ctx.strokeStyle = "#3b7699";
      ctx.lineWidth = 3;
      ctx.stroke();

      // Spindle fibers from centrosomes
      ctx.strokeStyle = "rgba(180, 140, 50, 0.55)";
      ctx.lineWidth = 1.4;
      for (let i = -5; i <= 5; i++) {
        ctx.beginPath();
        ctx.moveTo(w / 2 - 96, h / 2);
        ctx.quadraticCurveTo(w / 2, h / 2 + i * 24, w / 2 + 96, h / 2);
        ctx.stroke();
      }
      // Chromosomes along metaphase plate
      ctx.strokeStyle = "#6d28d9";
      ctx.lineWidth = 7;
      ctx.lineCap = "round";
      for (let i = -3; i <= 3; i++) {
        const cy = h / 2 + i * 26;
        ctx.beginPath();
        ctx.moveTo(w / 2 - 12, cy - 8);
        ctx.lineTo(w / 2 + 12, cy + 8);
        ctx.moveTo(w / 2 + 12, cy - 8);
        ctx.lineTo(w / 2 - 12, cy + 8);
        ctx.stroke();
      }
    } else {
      // Erythrocytes blood smear
      const nucleated = specimen.taxonomy.class !== "Mammalia";
      let seed = 551;
      const rand = () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      };
      for (let i = 0; i < 42; i++) {
        const cx = 40 + rand() * (w - 80);
        const cy = 40 + rand() * (h - 80);
        ctx.fillStyle = "#d95b66";
        ctx.beginPath();
        ctx.ellipse(
          cx,
          cy,
          nucleated ? 20 : 15,
          nucleated ? 13 : 15,
          rand() * Math.PI,
          0,
          Math.PI * 2
        );
        ctx.fill();
        ctx.strokeStyle = "#9c2d38";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.fillStyle = nucleated ? "#5b2a86" : "#f09ea6";
        ctx.beginPath();
        ctx.ellipse(cx, cy, nucleated ? 8 : 6, nucleated ? 5 : 6, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();

    // Fine ocular micrometer scale reticle
    ctx.strokeStyle = "rgba(35, 33, 27, 0.35)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(w / 2 - 90, h / 2);
    ctx.lineTo(w / 2 + 90, h / 2);
    ctx.stroke();
    for (let x = -80; x <= 80; x += 20) {
      ctx.beginPath();
      ctx.moveTo(w / 2 + x, h / 2 - (x === 0 ? 10 : 5));
      ctx.lineTo(w / 2 + x, h / 2 + (x === 0 ? 10 : 5));
      ctx.stroke();
    }
  }, [open, objective, slide.mode, specimen.taxonomy.class]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm">
      <div className="w-full max-w-xl overflow-hidden rounded-3xl border border-[#e3ddd0] bg-[#faf8f3] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#ece7db] px-5 py-3.5">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#4a5a2b] text-white">
              <Microscope className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#23211b]">
                {t.microscopeTitle} · {getSpecimenName(specimen, language)}
              </h3>
              <p className="text-[11px] text-[#6e695c]">{slide.stain}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close microscope"
            className="rounded-full p-1.5 text-[#6e695c] hover:bg-[#ece7db] hover:text-[#23211b] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Circular Optical Ocular View */}
        <div className="flex flex-col items-center gap-4 p-5">
          <div className="relative flex h-72 w-72 items-center justify-center overflow-hidden rounded-full border-8 border-[#2b2822] bg-[#1a1814] shadow-inner">
            <canvas
              ref={canvasRef}
              width={480}
              height={480}
              className="h-full w-full transition-all duration-150"
              style={{
                filter: `blur(${Math.abs(focusOffset) * 1.4}px) brightness(${illumination})`,
              }}
            />
            <span className="pointer-events-none absolute bottom-3 rounded-full bg-black/65 px-2.5 py-0.5 font-mono text-[10px] font-bold text-white">
              {objective} Objective ·{" "}
              {objective === "4x"
                ? "40× Total"
                : objective === "10x"
                  ? "100× Total"
                  : objective === "40x"
                    ? "400× Total"
                    : "1000× Oil"}
            </span>
          </div>

          <div className="text-center">
            <h4 className="text-sm font-bold text-[#23211b]">{slide.title}</h4>
            <p className="mt-0.5 max-w-md text-xs leading-relaxed text-[#6b6659]">
              {slide.caption}
            </p>
          </div>

          {/* Objective Turret + Fine Focus + Condenser Controls */}
          <div className="w-full space-y-3 rounded-2xl border border-[#e6e0d3] bg-white p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] font-bold tracking-wider text-[#6e695c] uppercase">
                Objective Lens Turret
              </span>
              <div className="flex gap-1 rounded-full bg-[#ece7db] p-0.5">
                {(["4x", "10x", "40x", "100x"] as Objective[]).map((obj) => (
                  <button
                    key={obj}
                    type="button"
                    onClick={() => setObjective(obj)}
                    className={`rounded-full px-3 py-1 font-mono text-[11px] font-bold transition cursor-pointer ${
                      objective === obj
                        ? "bg-[#4a5a2b] text-white"
                        : "text-[#5e594d] hover:text-[#23211b]"
                    }`}
                  >
                    {obj}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <label className="flex flex-col gap-1">
                <span className="flex items-center justify-between text-[10px] font-semibold text-[#6e695c]">
                  <span className="flex items-center gap-1">
                    <SlidersHorizontal className="h-3 w-3" />
                    {t.fineFocus}
                  </span>
                  <span className="font-mono">
                    {Math.abs(focusOffset) < 0.4 ? "Sharp" : "Soft"}
                  </span>
                </span>
                <input
                  type="range"
                  min={-4}
                  max={4}
                  step={0.2}
                  value={focusOffset}
                  onChange={(e) => setFocusOffset(parseFloat(e.target.value))}
                  className="h-1.5 cursor-pointer accent-[#4a5a2b]"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="flex items-center justify-between text-[10px] font-semibold text-[#6e695c]">
                  <span>{t.condenserLamp}</span>
                  <span className="font-mono">
                    {Math.round(illumination * 100)}%
                  </span>
                </span>
                <input
                  type="range"
                  min={0.55}
                  max={1.25}
                  step={0.05}
                  value={illumination}
                  onChange={(e) => setIllumination(parseFloat(e.target.value))}
                  className="h-1.5 cursor-pointer accent-[#cc6822]"
                />
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

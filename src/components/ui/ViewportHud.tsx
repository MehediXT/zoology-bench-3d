"use client";

import { useEffect } from "react";
import {
  Activity,
  Crosshair,
  Eye,
  EyeOff,
  Pause,
  Play,
  RotateCw,
  ScanEye,
  Sparkles,
  Sun,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { getSpecimenById } from "@/data/insects";
import {
  getPhylumLabel,
  getRegionLabel,
  getSpecimenName,
  UI_TEXT,
} from "@/lib/i18n";
import {
  CameraPreset,
  LightingPreset,
  useEntomologyStore,
} from "@/store/useEntomologyStore";

function getTelemetryProfile(
  specimenId: string,
  phylum: string,
  hibernationMode: boolean
) {
  if (specimenId === "ursus-arctos") {
    return {
      bpm: hibernationMode ? 8 : 45,
      circuit: "Closed · 4-Chamber Double",
      pigment: "Hemoglobin (Fe²⁺)",
      oxyHex: "#f42842",
      deoxyHex: "#3b4d8a",
    };
  }
  if (specimenId === "panthera-tigris") {
    return {
      bpm: 65,
      circuit: "Closed · 4-Chamber Double",
      pigment: "Hemoglobin (Fe²⁺)",
      oxyHex: "#f42842",
      deoxyHex: "#3b4d8a",
    };
  }
  if (specimenId === "tursiops-truncatus") {
    return {
      bpm: 72,
      circuit: "Closed · 4-Chamber Diving",
      pigment: "Hemoglobin + Myoglobin",
      oxyHex: "#f42842",
      deoxyHex: "#3b4d8a",
    };
  }
  if (specimenId === "sagittarius-serpentarius") {
    return {
      bpm: 135,
      circuit: "Closed · 4-Chamber Avian",
      pigment: "Hemoglobin (Fe²⁺)",
      oxyHex: "#f42842",
      deoxyHex: "#3b4d8a",
    };
  }
  if (specimenId === "ophiophagus-hannah" || specimenId === "chelonia-mydas") {
    return {
      bpm: specimenId === "ophiophagus-hannah" ? 36 : 24,
      circuit: "Closed · 3-Chamber Reptilian",
      pigment: "Hemoglobin (Fe²⁺)",
      oxyHex: "#f42842",
      deoxyHex: "#3b4d8a",
    };
  }
  if (specimenId === "agalychnis-callidryas") {
    return {
      bpm: 58,
      circuit: "Closed · 3-Chamber Pulmocutaneous",
      pigment: "Hemoglobin (Fe²⁺)",
      oxyHex: "#f42842",
      deoxyHex: "#3b4d8a",
    };
  }
  if (
    specimenId === "carcharodon-carcharias" ||
    specimenId === "salvelinus-malma" ||
    specimenId === "labeo-rohita"
  ) {
    return {
      bpm:
        specimenId === "carcharodon-carcharias"
          ? 42
          : specimenId === "labeo-rohita"
            ? 62
            : 68,
      circuit:
        specimenId === "labeo-rohita"
          ? "Closed · 2-Chamber Venous Heart"
          : "Closed · 2-Chamber Single Gill",
      pigment: "Hemoglobin (Fe²⁺)",
      oxyHex: "#f42842",
      deoxyHex: "#3b4d8a",
    };
  }
  if (
    specimenId === "octopus-vulgaris" ||
    specimenId === "pandinus-imperator" ||
    specimenId === "macrobrachium-rosenbergii"
  ) {
    return {
      bpm:
        specimenId === "octopus-vulgaris"
          ? 38
          : specimenId === "macrobrachium-rosenbergii"
            ? 85
            : 54,
      circuit:
        specimenId === "octopus-vulgaris"
          ? "Closed · 3-Heart Branchial"
          : "Open · Dorsal Ostiate Heart",
      pigment: "Hemocyanin (Cu²⁺)",
      oxyHex: "#38bdf8",
      deoxyHex: "#475569",
    };
  }
  if (phylum === "Annelida") {
    return {
      bpm: 28,
      circuit: "Closed · 5 Aortic Pseudohearts",
      pigment: "Plasma Hemoglobin",
      oxyHex: "#f42842",
      deoxyHex: "#3b4d8a",
    };
  }
  if (phylum === "Porifera" || phylum === "Echinodermata" || phylum === "Cnidaria") {
    return {
      bpm: 22,
      circuit: "Hydraulic / Canal Circulation",
      pigment: "Seawater / Coelomic Fluid",
      oxyHex: "#38bdf8",
      deoxyHex: "#0284c7",
    };
  }
  return {
    bpm: 92,
    circuit: "Open · Peristaltic Dorsal Heart",
    pigment: "Trehalose Hemolymph",
    oxyHex: "#fbbf24",
    deoxyHex: "#b45309",
  };
}

export function ViewportHud() {
  const language = useEntomologyStore((s) => s.language);
  const selectedInsectId = useEntomologyStore((s) => s.selectedInsectId);
  const selectedPartId = useEntomologyStore((s) => s.selectedPartId);
  const hoveredPartId = useEntomologyStore((s) => s.hoveredPartId);
  const cameraPreset = useEntomologyStore((s) => s.cameraPreset);
  const showLabels = useEntomologyStore((s) => s.showLabels);
  const xrayOpacity = useEntomologyStore((s) => s.xrayOpacity);
  const sliceAxis = useEntomologyStore((s) => s.sliceAxis);
  const organLayers = useEntomologyStore((s) => s.organLayers);
  const hibernationMode = useEntomologyStore((s) => s.hibernationMode);
  const motionSpeed = useEntomologyStore((s) => s.motionSpeed);
  const autoRotate = useEntomologyStore((s) => s.autoRotate);
  const liveMotion = useEntomologyStore((s) => s.liveMotion);
  const lightingPreset = useEntomologyStore((s) => s.lightingPreset);
  const lifeStageIndex = useEntomologyStore((s) => s.lifeStageIndex);
  const customGlbName = useEntomologyStore((s) => s.customGlbName);
  const quizState = useEntomologyStore((s) => s.quizState);

  const setCameraPreset = useEntomologyStore((s) => s.setCameraPreset);
  const selectPart = useEntomologyStore((s) => s.selectPart);
  const setLifeStageIndex = useEntomologyStore((s) => s.setLifeStageIndex);
  const setCustomGlb = useEntomologyStore((s) => s.setCustomGlb);
  const zoomIn = useEntomologyStore((s) => s.zoomIn);
  const zoomOut = useEntomologyStore((s) => s.zoomOut);
  const toggleLabels = useEntomologyStore((s) => s.toggleLabels);
  const setXrayOpacity = useEntomologyStore((s) => s.setXrayOpacity);
  const toggleAutoRotate = useEntomologyStore((s) => s.toggleAutoRotate);
  const toggleLiveMotion = useEntomologyStore((s) => s.toggleLiveMotion);
  const setLightingPreset = useEntomologyStore((s) => s.setLightingPreset);

  // Keyboard shortcuts: + / - to zoom smoothly, Esc to clear active part selection
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "+" || e.key === "=") {
        zoomIn();
      } else if (e.key === "-" || e.key === "_") {
        zoomOut();
      } else if (e.key === "Escape" && !quizState.active) {
        selectPart(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [zoomIn, zoomOut, selectPart, quizState.active]);

  const specimen = getSpecimenById(selectedInsectId);
  const t = UI_TEXT[language];
  const cameraPresetsLocalized: { id: CameraPreset; label: string }[] = [
    { id: "whole", label: t.whole },
    { id: "head", label: t.head },
    { id: "thorax", label: t.mid },
    { id: "abdomen", label: t.tail },
    { id: "dorsal", label: t.top },
  ];
  const lightingPresetsLocalized: { id: LightingPreset; label: string }[] = [
    { id: "museum", label: t.bench },
    { id: "cryo", label: t.studio },
    { id: "uv", label: t.uv },
  ];
  const selectedPartIndex = specimen.parts.findIndex(
    (p) => p.id === selectedPartId
  );
  const selectedPart =
    selectedPartIndex >= 0 ? specimen.parts[selectedPartIndex] : null;
  const hoveredPart = specimen.parts.find((p) => p.id === hoveredPartId);

  const currentQuizTarget =
    quizState.active && !quizState.completed
      ? specimen.parts.find(
          (p) => p.id === quizState.questionPartIds[quizState.currentIndex]
        )
      : null;

  const isUv = lightingPreset === "uv";
  const showTelemetry =
    !quizState.active &&
    !customGlbName &&
    specimen.category !== "Cellular" &&
    organLayers.circulatory &&
    (xrayOpacity < 0.85 || sliceAxis !== "off");
  const telemetry = getTelemetryProfile(
    specimen.id,
    specimen.taxonomy.phylum,
    hibernationMode
  );
  const effectiveBpm = Math.max(4, Math.round(telemetry.bpm * motionSpeed));
  const ecgDurationSec = Math.max(0.7, Math.min(8, 120 / effectiveBpm));

  return (
    <>
      {/* Seamless Soft Radial Top-Left Scrim + Direct Museum Editorial Typography */}
      <div
        className="pointer-events-none absolute top-0 left-0 z-10 h-60 w-[440px]"
        style={{
          background: isUv
            ? "radial-gradient(ellipse 85% 80% at 0% 0%, rgba(9,13,24,0.78) 0%, rgba(9,13,24,0.34) 48%, rgba(9,13,24,0) 78%)"
            : "radial-gradient(ellipse 85% 80% at 0% 0%, rgba(238,231,218,0.74) 0%, rgba(238,231,218,0.28) 46%, rgba(238,231,218,0) 76%)",
        }}
      />
      <div className="pointer-events-none absolute top-5 left-6 z-10 max-w-[245px] sm:max-w-[285px]">
        <div className="inline-flex items-center gap-1.5">
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{
              backgroundColor: isUv ? "#2dd4bf" : specimen.accentColor,
            }}
          />
          <p
            className={`font-mono text-[10px] font-bold tracking-[0.14em] uppercase ${
              isUv ? "text-teal-300" : "text-[#6e6757]"
            }`}
          >
            {selectedPart && !quizState.active
              ? `PART ${String(selectedPartIndex + 1).padStart(2, "0")} · ${getRegionLabel(selectedPart.region, language)}`
              : `${getPhylumLabel(specimen.taxonomy.phylum, language)} · ${specimen.taxonomy.order}`}
          </p>
        </div>

        <h2
          className={`mt-1 font-serif text-[26px] font-semibold leading-[1.06] tracking-tight sm:text-[32px] ${
            isUv ? "text-white" : "text-[#1f1c16]"
          }`}
        >
          {selectedPart && !quizState.active
            ? selectedPart.name
            : getSpecimenName(specimen, language)}
        </h2>

        {!selectedPart && !quizState.active && (
          <p
            className={`mt-0.5 font-serif text-xs italic ${
              isUv ? "text-teal-200/80" : "text-[#4e602c]"
            }`}
          >
            {specimen.scientificName}
          </p>
        )}

        <p
          className={`mt-1.5 line-clamp-3 text-[12px] leading-relaxed ${
            isUv ? "text-slate-300" : "text-[#4c473c]"
          }`}
        >
          {selectedPart && !quizState.active
            ? selectedPart.summary
            : specimen.ecologicalRole}
        </p>

        {/* Subtle Hover Pill */}
        {hoveredPart && !quizState.active && hoveredPart.id !== selectedPartId && (
          <div className="museum-dock mt-2.5 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold text-[#332f26]">
            <Crosshair className="h-3 w-3 text-[#bd5d1d]" />
            <span>{hoveredPart.name}</span>
          </div>
        )}
      </div>

      {/* Active Custom .glb or Early Life Stage Banner */}
      {(customGlbName ||
        (lifeStageIndex >= 0 &&
          lifeStageIndex < specimen.lifeCycle.length - 1)) &&
        !quizState.active && (
          <div className="absolute top-4 right-4 z-10 flex items-center gap-2 rounded-full border border-[#dfd8c9] bg-[#faf8f3]/95 px-3 py-1.5 text-[11px] font-semibold text-[#23211b] shadow-sm backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-[#cc6822]" />
            <span>
              {customGlbName
                ? `Custom .glb: ${customGlbName}`
                : `Stage ${lifeStageIndex + 1}: ${specimen.lifeCycle[lifeStageIndex]?.stage}`}
            </span>
            <button
              type="button"
              onClick={() => {
                if (customGlbName) setCustomGlb(null, null);
                else setLifeStageIndex(-1);
              }}
              className="ml-1 rounded-full bg-[#4a5a2b] px-2 py-0.5 text-[10px] font-bold text-white hover:bg-[#36441e] cursor-pointer"
            >
              {customGlbName ? "Reset" : "Adult"}
            </button>
          </div>
        )}

      {/* Live Hemodynamic ECG & Oxygenation Telemetry Card (Visible during X-Ray or Dissection!) */}
      {showTelemetry && (
        <div
          className={`pointer-events-none absolute top-4 right-4 z-10 hidden w-56 rounded-2xl p-3 sm:block ${
            isUv
              ? "border border-slate-700/80 bg-slate-900/86 text-slate-100 shadow-lg backdrop-blur-md"
              : "museum-dock text-[#211e18]"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 font-mono text-[9px] font-bold tracking-widest uppercase opacity-75">
              <Activity
                className="h-3 w-3"
                style={{ color: telemetry.oxyHex }}
              />
              Live Hemodynamics
            </span>
            <span
              className="font-mono text-xs font-bold tabular-nums"
              style={{ color: telemetry.oxyHex }}
            >
              {effectiveBpm} BPM
            </span>
          </div>

          {/* Real-Time Scrolling Cardiac ECG Waveform */}
          <div
            className={`mt-1.5 h-8 overflow-hidden rounded-lg border px-1 ${
              isUv
                ? "border-slate-700/80 bg-slate-950/75"
                : "border-[#dfd8c8] bg-[#211d16]/94"
            }`}
          >
            <svg
              viewBox="0 0 240 32"
              className={`h-full w-[200%] ${liveMotion ? "ecg-trace" : ""}`}
              style={{ animationDuration: `${ecgDurationSec.toFixed(2)}s` }}
            >
              <path
                d="M0 18 L18 18 L24 14 L29 18 L35 18 L39 22 L44 4 L49 27 L54 18 L64 18 L70 13 L77 18 L120 18 L138 18 L144 14 L149 18 L155 18 L159 22 L164 4 L169 27 L174 18 L184 18 L190 13 L197 18 L240 18"
                fill="none"
                stroke={telemetry.oxyHex}
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="mt-2 space-y-1 text-[10px]">
            <div className="flex items-center justify-between gap-2">
              <span className="opacity-70">Circuit</span>
              <span className="truncate font-semibold">{telemetry.circuit}</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="opacity-70">Pigment</span>
              <span className="truncate font-semibold">{telemetry.pigment}</span>
            </div>
            <div className="flex items-center justify-between gap-1.5 pt-1">
              <span className="flex items-center gap-1 text-[9px] font-medium opacity-80">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: telemetry.deoxyHex }}
                />
                Venous
              </span>
              <div
                className="h-1 flex-1 rounded-full"
                style={{
                  background: `linear-gradient(90deg, ${telemetry.deoxyHex}, ${telemetry.oxyHex})`,
                }}
              />
              <span className="flex items-center gap-1 text-[9px] font-medium opacity-80">
                O₂ Arterial
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: telemetry.oxyHex }}
                />
              </span>
            </div>
          </div>
        </div>
      )}

      {/* UV Scorpion Natural Fluorescence Discovery Chip */}
      {specimen.id === "pandinus-imperator" &&
        lightingPreset !== "uv" &&
        !quizState.active && (
          <button
            type="button"
            onClick={() => setLightingPreset("uv")}
            className="absolute top-4 right-4 z-10 hidden items-center gap-1.5 rounded-full border border-[#d6d0c2] bg-[#faf8f3]/92 px-3 py-1.5 text-[11px] font-semibold text-[#3d5620] shadow-xs backdrop-blur-sm transition hover:bg-white cursor-pointer sm:flex"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#c96722]" />
            <span>{t.viewUv}</span>
          </button>
        )}

      {/* Active Quiz Prompt Banner */}
      {currentQuizTarget && (
        <div className="pointer-events-none absolute top-4 right-4 left-4 z-20 flex justify-center sm:left-auto sm:right-4">
          <div className="pointer-events-auto rounded-2xl border border-[#4a5a2b] bg-[#faf8f3]/96 px-4 py-2.5 shadow-lg backdrop-blur-md">
            <div className="flex items-center gap-2 font-mono text-[10px] font-bold tracking-wider text-[#4a5a2b] uppercase">
              <span>
                Practical Quiz · Q{quizState.currentIndex + 1}/
                {quizState.questionPartIds.length}
              </span>
              <span className="rounded bg-[#e8efd9] px-1.5 py-0.5 text-[#36441e]">
                {currentQuizTarget.region}
              </span>
            </div>
            <p className="mt-0.5 text-sm font-bold text-[#23211b]">
              {t.clickSpecimenPrompt}{" "}
              <span className="text-[#c96722]">{currentQuizTarget.name}</span>
            </p>
          </div>
        </div>
      )}

      {/* Tactile Vertical Zoom In / Zoom Out Optical Rocker (Bottom-Right of 3D Frame) */}
      <div
        className={`pointer-events-auto absolute right-4 bottom-16 z-10 flex flex-col overflow-hidden rounded-2xl transition sm:bottom-4 ${
          isUv
            ? "border border-slate-700/80 bg-slate-900/85 text-slate-200 shadow-lg backdrop-blur-md"
            : "museum-dock text-[#3a362d]"
        }`}
      >
        <button
          type="button"
          onClick={zoomIn}
          title="Zoom In (+)"
          aria-label="Zoom In"
          className={`flex h-9 w-9 items-center justify-center transition active:scale-95 cursor-pointer ${
            isUv
              ? "hover:bg-teal-600 hover:text-white"
              : "hover:bg-[#415225] hover:text-white"
          }`}
        >
          <ZoomIn className="h-4 w-4" />
        </button>
        <div
          className={`h-px w-full ${isUv ? "bg-slate-700/80" : "bg-[#e2dacb]"}`}
        />
        <button
          type="button"
          onClick={zoomOut}
          title="Zoom Out (-)"
          aria-label="Zoom Out"
          className={`flex h-9 w-9 items-center justify-center transition active:scale-95 cursor-pointer ${
            isUv
              ? "hover:bg-teal-600 hover:text-white"
              : "hover:bg-[#415225] hover:text-white"
          }`}
        >
          <ZoomOut className="h-4 w-4" />
        </button>
      </div>

      {/* Zeiss-Style Floating Optical Control Dock inside the 3D Bench Frame */}
      <div className="pointer-events-none absolute right-4 bottom-3.5 left-4 z-10 flex justify-center">
        <div
          className={`pointer-events-auto flex flex-wrap items-center justify-center gap-1.5 rounded-full px-2.5 py-1.5 transition ${
            isUv
              ? "border border-slate-700/80 bg-slate-900/85 text-slate-200 shadow-xl backdrop-blur-md"
              : "museum-dock"
          }`}
        >
          {/* Camera Angle Pills */}
          <div
            className={`flex items-center rounded-full p-0.5 ${
              isUv ? "bg-slate-800" : "bg-[#ebe5d8]"
            }`}
          >
            {cameraPresetsLocalized.map((preset) => {
              const active = cameraPreset === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setCameraPreset(preset.id)}
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition cursor-pointer ${
                    active
                      ? isUv
                        ? "bg-teal-500 text-slate-950 shadow-2xs"
                        : "bg-gradient-to-b from-[#495b29] to-[#3a4a1f] text-white shadow-2xs"
                      : isUv
                        ? "text-slate-300 hover:text-white"
                        : "text-[#5a5448] hover:text-[#211e18]"
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>

          <span
            className={`hidden h-4 w-px sm:block ${isUv ? "bg-slate-700" : "bg-[#dcd4c3]"}`}
          />

          {/* X-Ray Slider */}
          <div
            className={`flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 ${
              isUv
                ? "border-slate-700 bg-slate-800/90"
                : "border-[#e2dacb] bg-white/95"
            }`}
          >
            <ScanEye
              className={`h-3 w-3 ${
                xrayOpacity < 0.7
                  ? isUv
                    ? "text-teal-400"
                    : "text-[#415225]"
                  : isUv
                    ? "text-slate-400"
                    : "text-[#8c8575]"
              }`}
            />
            <span
              className={`text-[10px] font-semibold ${
                isUv ? "text-slate-300" : "text-[#5a5448]"
              }`}
            >
              {t.xray}
            </span>
            <input
              type="range"
              min={0.12}
              max={1}
              step={0.04}
              value={xrayOpacity}
              onChange={(e) => setXrayOpacity(parseFloat(e.target.value))}
              aria-label="Exoskeleton X-Ray opacity"
              className="h-1 w-16 cursor-pointer accent-[#415225]"
            />
          </div>

          {/* Lighting Preset (Bench / Studio / UV) */}
          <div
            className={`hidden items-center gap-0.5 rounded-full p-0.5 md:flex ${
              isUv ? "bg-slate-800" : "bg-[#ebe5d8]"
            }`}
          >
            <Sun
              className={`mx-1.5 h-3 w-3 ${
                isUv ? "text-purple-400" : "text-[#bd5d1d]"
              }`}
            />
            {lightingPresetsLocalized.map((lp) => {
              const active = lightingPreset === lp.id;
              return (
                <button
                  key={lp.id}
                  type="button"
                  onClick={() => setLightingPreset(lp.id)}
                  className={`rounded-full px-2 py-0.5 text-[10px] font-semibold transition cursor-pointer ${
                    active
                      ? lp.id === "uv"
                        ? "bg-purple-600 text-white shadow-2xs"
                        : "bg-white text-[#211e18] shadow-2xs"
                      : isUv
                        ? "text-slate-400 hover:text-white"
                        : "text-[#6a6456] hover:text-[#211e18]"
                  }`}
                >
                  {lp.label}
                </button>
              );
            })}
          </div>

          <span
            className={`hidden h-4 w-px md:block ${isUv ? "bg-slate-700" : "bg-[#dcd4c3]"}`}
          />

          {/* Labels Toggle */}
          <button
            type="button"
            onClick={toggleLabels}
            disabled={quizState.active}
            title="Toggle 3D anatomical pins"
            className={`flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold transition ${
              quizState.active
                ? "cursor-not-allowed border-transparent bg-[#ece7db] text-[#a6a092]"
                : showLabels
                  ? isUv
                    ? "cursor-pointer border-teal-500/40 bg-teal-500/20 text-teal-200"
                    : "cursor-pointer border-[#415225]/30 bg-[#e6eed6] text-[#32401b]"
                  : isUv
                    ? "cursor-pointer border-slate-700 bg-slate-800 text-slate-300"
                    : "cursor-pointer border-[#e2dacb] bg-white text-[#6a6456] hover:text-[#211e18]"
            }`}
          >
            {showLabels && !quizState.active ? (
              <Eye className="h-3 w-3" />
            ) : (
              <EyeOff className="h-3 w-3" />
            )}
            <span className="hidden sm:inline">{t.pins}</span>
          </button>

          {/* Motion Toggle */}
          <button
            type="button"
            onClick={toggleLiveMotion}
            title="Toggle natural life motion"
            className={`flex h-6 w-6 items-center justify-center rounded-full border transition cursor-pointer ${
              liveMotion
                ? isUv
                  ? "border-teal-500/40 bg-teal-500/20 text-teal-200"
                  : "border-[#415225]/30 bg-[#e6eed6] text-[#32401b]"
                : isUv
                  ? "border-slate-700 bg-slate-800 text-slate-400"
                  : "border-[#e2dacb] bg-white text-[#6a6456]"
            }`}
          >
            {liveMotion ? (
              <Pause className="h-3 w-3" />
            ) : (
              <Play className="h-3 w-3" />
            )}
          </button>

          {/* Auto-Rotate Toggle */}
          <button
            type="button"
            onClick={toggleAutoRotate}
            title="Toggle turntable rotation"
            className={`flex h-6 w-6 items-center justify-center rounded-full border transition cursor-pointer ${
              autoRotate
                ? "border-[#bd5d1d]/40 bg-[#fae7d4] text-[#964611]"
                : isUv
                  ? "border-slate-700 bg-slate-800 text-slate-400"
                  : "border-[#e2dacb] bg-white text-[#6a6456]"
            }`}
          >
            <RotateCw
              className={`h-3 w-3 ${autoRotate ? "animate-spin" : ""}`}
              style={{ animationDuration: "5s" }}
            />
          </button>
        </div>
      </div>
    </>
  );
}

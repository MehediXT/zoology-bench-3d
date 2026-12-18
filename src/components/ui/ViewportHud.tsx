"use client";

import { useEffect } from "react";
import {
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

export function ViewportHud() {
  const language = useEntomologyStore((s) => s.language);
  const selectedInsectId = useEntomologyStore((s) => s.selectedInsectId);
  const selectedPartId = useEntomologyStore((s) => s.selectedPartId);
  const hoveredPartId = useEntomologyStore((s) => s.hoveredPartId);
  const cameraPreset = useEntomologyStore((s) => s.cameraPreset);
  const showLabels = useEntomologyStore((s) => s.showLabels);
  const xrayOpacity = useEntomologyStore((s) => s.xrayOpacity);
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

  return (
    <>
      {/* Top-Left Direct Editorial Typography on the Sunlit Studio Wall (Exact Potting Bench Style!) */}
      <div className="pointer-events-none absolute top-5 left-6 z-10 max-w-[235px] sm:max-w-[270px]">
        <p
          className={`font-mono text-[10px] font-bold tracking-widest uppercase ${
            isUv ? "text-teal-300" : "text-[#7a7364]"
          }`}
        >
          {selectedPart && !quizState.active
            ? `PART ${String(selectedPartIndex + 1).padStart(2, "0")} · ${getRegionLabel(selectedPart.region, language)}`
            : `${getPhylumLabel(specimen.taxonomy.phylum, language)} · ${specimen.taxonomy.order}`}
        </p>

        <h2
          className={`mt-1 text-2xl font-extrabold leading-[1.1] tracking-tight sm:text-3xl ${
            isUv ? "text-white" : "text-[#24211b]"
          }`}
        >
          {selectedPart && !quizState.active
            ? selectedPart.name
            : getSpecimenName(specimen, language)}
        </h2>

        <p
          className={`mt-2 text-xs leading-relaxed ${
            isUv ? "text-slate-300" : "text-[#544f44]"
          }`}
        >
          {selectedPart && !quizState.active
            ? selectedPart.summary
            : specimen.ecologicalRole}
        </p>

        {/* Subtle Hover Pill */}
        {hoveredPart && !quizState.active && hoveredPart.id !== selectedPartId && (
          <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-[#dfd8c9] bg-[#faf8f3]/92 px-2.5 py-1 text-[11px] font-semibold text-[#3f3b32] shadow-xs backdrop-blur-sm">
            <Crosshair className="h-3 w-3 text-[#c96722]" />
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

      {/* Tactile Vertical Zoom In / Zoom Out Control Pill (Bottom-Right of 3D Frame) */}
      <div className="pointer-events-auto absolute right-4 bottom-16 z-10 flex flex-col overflow-hidden rounded-2xl border border-[#e2dcd0] bg-[#faf8f3]/94 shadow-md backdrop-blur-md sm:bottom-4">
        <button
          type="button"
          onClick={zoomIn}
          title="Zoom In"
          aria-label="Zoom In"
          className="flex h-9 w-9 items-center justify-center text-[#3f3b32] transition hover:bg-[#4a5a2b] hover:text-white active:scale-95 cursor-pointer"
        >
          <ZoomIn className="h-4 w-4" />
        </button>
        <div className="h-px w-full bg-[#e6e0d3]" />
        <button
          type="button"
          onClick={zoomOut}
          title="Zoom Out"
          aria-label="Zoom Out"
          className="flex h-9 w-9 items-center justify-center text-[#3f3b32] transition hover:bg-[#4a5a2b] hover:text-white active:scale-95 cursor-pointer"
        >
          <ZoomOut className="h-4 w-4" />
        </button>
      </div>

      {/* Clean Minimal Floating Bottom Controls Pill inside the 3D Bench Frame */}
      <div className="pointer-events-none absolute right-4 bottom-3.5 left-4 z-10 flex justify-center">
        <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-[#e2dcd0] bg-[#faf8f3]/90 px-2.5 py-1.5 shadow-md backdrop-blur-md">
          {/* Camera Angle Pills */}
          <div className="flex items-center rounded-full bg-[#ece7db] p-0.5">
            {cameraPresetsLocalized.map((preset) => {
              const active = cameraPreset === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setCameraPreset(preset.id)}
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition cursor-pointer ${
                    active
                      ? "bg-[#4a5a2b] text-white shadow-2xs"
                      : "text-[#5e594d] hover:text-[#23211b]"
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>

          {/* X-Ray Slider */}
          <div className="flex items-center gap-1.5 rounded-full border border-[#e3ddd0] bg-white px-2.5 py-0.5">
            <ScanEye
              className={`h-3 w-3 ${
                xrayOpacity < 0.7 ? "text-[#4a5a2b]" : "text-[#8c8678]"
              }`}
            />
            <span className="text-[10px] font-semibold text-[#5e594d]">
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
              className="h-1 w-16 cursor-pointer accent-[#4a5a2b]"
            />
          </div>

          {/* Lighting Preset (Bench / Studio / UV) */}
          <div className="hidden items-center gap-0.5 rounded-full bg-[#ece7db] p-0.5 md:flex">
            <Sun className="mx-1.5 h-3 w-3 text-[#c96722]" />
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
                        ? "bg-purple-700 text-white"
                        : "bg-white text-[#23211b] shadow-2xs"
                      : "text-[#6e695c] hover:text-[#23211b]"
                  }`}
                >
                  {lp.label}
                </button>
              );
            })}
          </div>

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
                  ? "cursor-pointer border-[#4a5a2b]/30 bg-[#e8efd9] text-[#36441e]"
                  : "cursor-pointer border-[#e3ddd0] bg-white text-[#6e695c] hover:text-[#23211b]"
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
                ? "border-[#4a5a2b]/30 bg-[#e8efd9] text-[#36441e]"
                : "border-[#e3ddd0] bg-white text-[#6e695c]"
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
                ? "border-[#c96722]/40 bg-[#fae9d8] text-[#9a4b14]"
                : "border-[#e3ddd0] bg-white text-[#6e695c]"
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

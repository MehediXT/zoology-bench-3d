"use client";

import { Suspense, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer, PerformanceMonitor } from "@react-three/drei";
import { getSpecimenById } from "@/data/insects";
import { useEntomologyStore } from "@/store/useEntomologyStore";
import { CameraRig } from "./CameraRig";
import { HybridSpecimenModel } from "./HybridSpecimenModel";
import { NaturalistBenchProps } from "./NaturalistBenchProps";
import { SceneEffects } from "./SceneEffects";

const MARINE_IDS = new Set([
  "octopus-vulgaris",
  "aurelia-aurita",
  "asterias-rubens",
  "carcharodon-carcharias",
  "chelonia-mydas",
  "salvelinus-malma",
  "scypha-sponge",
  "tursiops-truncatus",
  "macrobrachium-rosenbergii",
  "hydra-vulgaris",
  "labeo-rohita",
]);

export default function EntomologyScene() {
  const [dpr, setDpr] = useState(1.5);
  const [quality, setQuality] = useState<"high" | "balanced">("high");
  const pinElementsRef = useRef<Map<string, HTMLDivElement>>(new Map());

  const selectedInsectId = useEntomologyStore((s) => s.selectedInsectId);
  const selectedPartId = useEntomologyStore((s) => s.selectedPartId);
  const hoveredPartId = useEntomologyStore((s) => s.hoveredPartId);
  const cameraPreset = useEntomologyStore((s) => s.cameraPreset);
  const cameraNonce = useEntomologyStore((s) => s.cameraNonce);
  const zoomSignal = useEntomologyStore((s) => s.zoomSignal);
  const showLabels = useEntomologyStore((s) => s.showLabels);
  const explodedView = useEntomologyStore((s) => s.explodedView);
  const xrayOpacity = useEntomologyStore((s) => s.xrayOpacity);
  const autoRotate = useEntomologyStore((s) => s.autoRotate);
  const liveMotion = useEntomologyStore((s) => s.liveMotion);
  const motionSpeed = useEntomologyStore((s) => s.motionSpeed);
  const hibernationMode = useEntomologyStore((s) => s.hibernationMode);
  const lightingPreset = useEntomologyStore((s) => s.lightingPreset);
  const sliceAxis = useEntomologyStore((s) => s.sliceAxis);
  const sliceOffset = useEntomologyStore((s) => s.sliceOffset);
  const organLayers = useEntomologyStore((s) => s.organLayers);
  const lifeStageIndex = useEntomologyStore((s) => s.lifeStageIndex);
  const customGlbUrl = useEntomologyStore((s) => s.customGlbUrl);
  const quizActive = useEntomologyStore((s) => s.quizState.active);

  const selectPart = useEntomologyStore((s) => s.selectPart);
  const selectPartByMeshId = useEntomologyStore((s) => s.selectPartByMeshId);
  const setHoveredPartId = useEntomologyStore((s) => s.setHoveredPartId);
  const setHoveredByMeshId = useEntomologyStore((s) => s.setHoveredByMeshId);

  const specimen = getSpecimenById(selectedInsectId);

  const isEarlyLifeStage =
    lifeStageIndex >= 0 && lifeStageIndex < specimen.lifeCycle.length - 1;

  const visiblePins = useMemo(() => {
    if (!showLabels || quizActive || isEarlyLifeStage || customGlbUrl) {
      return [];
    }
    return specimen.parts.filter((part) => {
      if (specimen.category === "Cellular") return true;
      if (part.region === "Internal") {
        return xrayOpacity < 0.72 || part.id === selectedPartId;
      }
      return true;
    });
  }, [
    showLabels,
    quizActive,
    isEarlyLifeStage,
    customGlbUrl,
    specimen.parts,
    specimen.category,
    xrayOpacity,
    selectedPartId,
  ]);

  const biome: "terrestrial" | "marine" | "cellular" =
    specimen.category === "Cellular"
      ? "cellular"
      : MARINE_IDS.has(specimen.id)
        ? "marine"
        : "terrestrial";

  const uvMode = lightingPreset === "uv";
  const studioMode = lightingPreset === "cryo";

  const bgHex = uvMode
    ? "#090d18"
    : studioMode
      ? "#f3f1eb"
      : "#e8dfd0";

  return (
    <div className="relative h-full w-full">
      <Canvas
        shadows="percentage"
        dpr={dpr}
        camera={{
          position: specimen.cameraPresets.whole.position,
          fov: 36,
          near: 0.1,
          far: 100,
        }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          localClippingEnabled: true,
          preserveDrawingBuffer: true,
          // Keep renderer un-tonemapped so SceneEffects <ToneMapping mode={AGX} /> performs single-pass filmic AgX
          toneMapping: THREE.NoToneMapping,
          toneMappingExposure: uvMode ? 1.0 : studioMode ? 1.06 : 1.08,
        }}
        onPointerMissed={() => {
          if (!quizActive) {
            selectPart(null);
          }
        }}
      >
        <color attach="background" args={[bgHex]} />
        <fog attach="fog" args={[bgHex, 15, 32]} />

        <PerformanceMonitor
          onIncline={() => {
            setDpr(2);
            setQuality("high");
          }}
          onDecline={() => {
            setDpr(1);
            setQuality("balanced");
          }}
        />

        {/* Photographic Morning Window Sun / Crisp Studio Softbox / 365nm UV Lab */}
        <hemisphereLight
          args={[
            uvMode ? "#3b0764" : studioMode ? "#f8fbff" : "#fffaf0",
            uvMode ? "#0f172a" : studioMode ? "#d8d3c8" : "#c7ae88",
            uvMode ? 0.45 : studioMode ? 0.65 : 0.58,
          ]}
        />
        <directionalLight
          position={studioMode ? [-4.5, 9.2, 7.2] : [-6.8, 8.8, 6.0]}
          intensity={uvMode ? 0.95 : studioMode ? 2.15 : 2.45}
          color={uvMode ? "#a855f7" : studioMode ? "#fcfdff" : "#ffefd2"}
          castShadow
          shadow-mapSize={[2048, 2048]}
          shadow-bias={-0.00025}
          shadow-normalBias={0.018}
          shadow-radius={4}
          shadow-camera-near={1}
          shadow-camera-far={26}
          shadow-camera-left={-9}
          shadow-camera-right={9}
          shadow-camera-top={8}
          shadow-camera-bottom={-5}
        />
        {/* Cool Sky Rim / Backlight to separate fine setae & silhouettes */}
        <directionalLight
          position={[6.2, 5.4, -3.6]}
          intensity={uvMode ? 1.25 : studioMode ? 0.9 : 0.78}
          color={uvMode ? "#2dd4bf" : studioMode ? "#dcebfa" : "#e2eefb"}
        />
        {/* Warm Cork-Bench Upward Bounce Fill */}
        {!uvMode && (
          <pointLight
            position={[0.8, 0.35, 2.2]}
            intensity={studioMode ? 0.32 : 0.48}
            distance={7.5}
            decay={2}
            color={studioMode ? "#f5f2eb" : "#ffdfad"}
          />
        )}

        {/* Real photographed CC0 interior HDRI (Poly Haven) for physically-based reflections,
            blended with soft-box lightformers that shape the key highlights. */}
        <Suspense fallback={null}>
          <Environment
            files={
              uvMode || studioMode
                ? "/hdri/studio_1k.hdr"
                : "/hdri/workshop_1k.hdr"
            }
            environmentIntensity={uvMode ? 0.24 : studioMode ? 0.72 : 0.64}
            resolution={256}
          >
            <group rotation={[-Math.PI / 3, 0, 0.5]}>
              <Lightformer
                form="rect"
                intensity={uvMode ? 0.8 : studioMode ? 2.1 : 2.4}
                position={[-6, 6, 5]}
                scale={[8, 7, 1]}
                color={uvMode ? "#a855f7" : studioMode ? "#ffffff" : "#fff5e2"}
              />
              <Lightformer
                form="rect"
                intensity={uvMode ? 1.15 : studioMode ? 1.45 : 1.25}
                position={[6, 4.5, -3.5]}
                scale={[8, 4, 1]}
                color={uvMode ? "#2dd4bf" : "#e8f2fc"}
              />
              <Lightformer
                form="ring"
                intensity={uvMode ? 0.4 : 0.85}
                position={[0, 7.5, 1.5]}
                rotation={[Math.PI / 2, 0, 0]}
                scale={6}
                color={studioMode ? "#f5f9ff" : "#fff8eb"}
              />
              <Lightformer
                form="rect"
                intensity={uvMode ? 0.3 : 0.9}
                position={[0, -5, 0]}
                scale={[14, 14, 1]}
                color={studioMode ? "#dfd8cc" : "#d8bc92"}
              />
            </group>
          </Environment>
        </Suspense>

        {/* Active Organic 3D Specimen resting on the Cork Mat */}
        <HybridSpecimenModel
          specimen={specimen}
          selectedPartId={selectedPartId}
          hoveredPartId={hoveredPartId}
          showLabels={showLabels}
          quizActive={quizActive}
          explodedView={explodedView}
          xrayOpacity={xrayOpacity}
          liveMotion={liveMotion}
          motionSpeed={motionSpeed}
          hibernationMode={hibernationMode}
          uvMode={uvMode}
          sliceAxis={sliceAxis}
          sliceOffset={sliceOffset}
          organLayers={organLayers}
          lifeStageIndex={lifeStageIndex}
          customGlbUrl={customGlbUrl}
          pinElementsRef={pinElementsRef}
          onSelectPart={selectPart}
          onSelectMesh={selectPartByMeshId}
          onHoverPart={setHoveredPartId}
          onHoverMesh={setHoveredByMeshId}
        />

        {/* Sculpted Naturalist Workbench, Shelf, Pottery, Magnifier, Monstera & Dynamic Field Card */}
        <Suspense fallback={null}>
          <NaturalistBenchProps
            specimen={specimen}
            biome={biome}
            uvMode={uvMode}
          />
        </Suspense>

        <CameraRig
          specimen={specimen}
          cameraPreset={cameraPreset}
          selectedPartId={selectedPartId}
          cameraNonce={cameraNonce}
          zoomSignal={zoomSignal}
          explodedView={explodedView}
          autoRotate={autoRotate}
        />

        <SceneEffects
          quality={quality}
          uvMode={uvMode}
          focusAll={sliceAxis !== "off" || xrayOpacity < 0.9}
        />
      </Canvas>

      {/* React-19-native 2D overlay layer for 3D-projected anatomical hotspot pins */}
      {visiblePins.length > 0 && (
        <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
          {visiblePins.map((part) => {
            const partNumber =
              specimen.parts.findIndex((p) => p.id === part.id) + 1;
            const isSelected = part.id === selectedPartId;
            const isHovered = part.id === hoveredPartId;
            const showTitle = isSelected || isHovered;

            return (
              <div
                key={part.id}
                ref={(el) => {
                  if (el) pinElementsRef.current.set(part.id, el);
                  else pinElementsRef.current.delete(part.id);
                }}
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  opacity: 0,
                  zIndex: isSelected ? 30 : isHovered ? 20 : 10,
                  willChange: "transform",
                }}
                className="flex items-center"
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    selectPart(part.id);
                  }}
                  onMouseEnter={() => setHoveredPartId(part.id)}
                  onMouseLeave={() => setHoveredPartId(null)}
                  aria-label={`${partNumber}. ${part.name}`}
                  className={`flex h-5.5 w-5.5 items-center justify-center rounded-full border font-mono text-[10px] font-bold tabular-nums shadow-md backdrop-blur-xs transition-transform duration-150 cursor-pointer select-none ${
                    isSelected
                      ? "scale-120 border-[#fbf9f3] bg-[#bd5d1d] text-white ring-4 ring-[#bd5d1d]/30"
                      : isHovered
                        ? "scale-110 border-[#fbf9f3] bg-[#415225] text-white ring-4 ring-[#415225]/25"
                        : part.region === "Internal"
                          ? "border-emerald-700/75 bg-[#eef5e6]/94 text-[#2b471b] hover:bg-[#415225] hover:text-white"
                          : "border-[#b89044]/75 bg-[#fcfaf4]/94 text-[#2b2419] hover:border-[#415225] hover:bg-[#415225] hover:text-white"
                  }`}
                >
                  {partNumber}
                </button>

                {showTitle && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      selectPart(part.id);
                    }}
                    className={`ml-1.5 flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap shadow-lg backdrop-blur-md transition-all cursor-pointer select-none ${
                      isSelected
                        ? "border-[#36441e] bg-[#3f5023] text-[#fbf9f3]"
                        : "border-[#ddd5c5] bg-[#fcfaf5]/96 text-[#211e18]"
                    }`}
                  >
                    <span>{part.name}</span>
                    <span
                      className={`font-serif text-[11px] italic ${
                        isSelected ? "text-[#dbe4c8]" : "text-[#6c6557]"
                      }`}
                    >
                      · {part.region}
                    </span>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

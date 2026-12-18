"use client";

import { useState } from "react";
import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer, PerformanceMonitor } from "@react-three/drei";
import { getSpecimenById } from "@/data/insects";
import { useEntomologyStore } from "@/store/useEntomologyStore";
import { CameraRig } from "./CameraRig";
import { HybridSpecimenModel } from "./HybridSpecimenModel";
import { NaturalistBenchProps } from "./NaturalistBenchProps";

const MARINE_IDS = new Set([
  "octopus-vulgaris",
  "aurelia-aurita",
  "asterias-rubens",
  "carcharodon-carcharias",
  "chelonia-mydas",
  "salvelinus-malma",
  "scypha-sponge",
]);

export default function EntomologyScene() {
  const [dpr, setDpr] = useState(1.5);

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

  const biome: "terrestrial" | "marine" | "cellular" =
    specimen.category === "Cellular"
      ? "cellular"
      : MARINE_IDS.has(specimen.id)
        ? "marine"
        : "terrestrial";

  const uvMode = lightingPreset === "uv";

  const bgHex = uvMode
    ? "#0b0f1c"
    : lightingPreset === "cryo"
      ? "#f6f4ee"
      : "#eae3d5";

  return (
    <div className="relative h-full w-full">
      <Canvas
        shadows="percentage"
        dpr={dpr}
        camera={{
          position: specimen.cameraPresets.whole.position,
          fov: 37,
          near: 0.1,
          far: 100,
        }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          localClippingEnabled: true,
          preserveDrawingBuffer: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: uvMode ? 1.0 : 1.06,
        }}
        onPointerMissed={() => {
          if (!quizActive) {
            selectPart(null);
          }
        }}
      >
        <color attach="background" args={[bgHex]} />
        <fog attach="fog" args={[bgHex, 14, 30]} />

        <PerformanceMonitor
          onIncline={() => setDpr(2)}
          onDecline={() => setDpr(1)}
        />

        {/* Photographic Morning Window Sun + Warm Studio Bounce */}
        <hemisphereLight
          args={[
            uvMode ? "#3b0764" : "#fffbf2",
            uvMode ? "#0f172a" : "#cbb492",
            uvMode ? 0.5 : 0.95,
          ]}
        />
        <directionalLight
          position={[-6.5, 8.8, 6.2]}
          intensity={uvMode ? 0.95 : 2.35}
          color={uvMode ? "#a855f7" : "#fff1d6"}
          castShadow
          shadow-mapSize={[2048, 2048]}
          shadow-bias={-0.0003}
          shadow-radius={4}
          shadow-camera-near={1}
          shadow-camera-far={26}
          shadow-camera-left={-9}
          shadow-camera-right={9}
          shadow-camera-top={8}
          shadow-camera-bottom={-5}
        />
        <directionalLight
          position={[6, 5, -3]}
          intensity={uvMode ? 1.15 : 0.65}
          color={uvMode ? "#2dd4bf" : "#e3effa"}
        />

        <Environment resolution={256}>
          <group rotation={[-Math.PI / 3, 0, 0.5]}>
            <Lightformer
              form="rect"
              intensity={uvMode ? 0.8 : 2.4}
              position={[-6, 6, 5]}
              scale={[8, 7, 1]}
              color={uvMode ? "#a855f7" : "#fff6e5"}
            />
            <Lightformer
              form="rect"
              intensity={uvMode ? 1.1 : 1.2}
              position={[6, 4, -3]}
              scale={[8, 4, 1]}
              color={uvMode ? "#2dd4bf" : "#eaf3fc"}
            />
            <Lightformer
              form="rect"
              intensity={uvMode ? 0.35 : 0.95}
              position={[0, -5, 0]}
              scale={[14, 14, 1]}
              color="#d8be96"
            />
          </group>
        </Environment>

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
          onSelectPart={selectPart}
          onSelectMesh={selectPartByMeshId}
          onHoverPart={setHoveredPartId}
          onHoverMesh={setHoveredByMeshId}
        />

        {/* Sculpted Naturalist Workbench, Shelf, Pottery, Magnifier, Monstera & Dynamic Field Card */}
        <NaturalistBenchProps
          specimen={specimen}
          biome={biome}
          uvMode={uvMode}
        />

        <CameraRig
          specimen={specimen}
          cameraPreset={cameraPreset}
          selectedPartId={selectedPartId}
          cameraNonce={cameraNonce}
          zoomSignal={zoomSignal}
          explodedView={explodedView}
          autoRotate={autoRotate}
        />
      </Canvas>
    </div>
  );
}

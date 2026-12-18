"use client";

import { useState } from "react";
import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls,
} from "@react-three/drei";
import { ZoologySpecimen } from "@/data/insects";
import { HybridSpecimenModel } from "./HybridSpecimenModel";

interface MiniSpecimenCanvasProps {
  specimen: ZoologySpecimen;
  xrayOpacity: number;
  autoRotate: boolean;
  onPartInspect?: (partName: string | null) => void;
}

export default function MiniSpecimenCanvas({
  specimen,
  xrayOpacity,
  autoRotate,
  onPartInspect,
}: MiniSpecimenCanvasProps) {
  const [selectedPartId, setSelectedPartId] = useState<string | null>(null);
  const [hoveredPartId, setHoveredPartId] = useState<string | null>(null);

  const handleSelectMesh = (meshId: string) => {
    const part = specimen.parts.find((p) => p.meshId === meshId) ?? null;
    setSelectedPartId(part?.id ?? null);
    onPartInspect?.(part ? `${part.name} (${part.scientificTerm})` : null);
  };

  const handleHoverMesh = (meshId: string | null) => {
    if (!meshId) {
      setHoveredPartId(null);
      return;
    }
    const part = specimen.parts.find((p) => p.meshId === meshId) ?? null;
    setHoveredPartId(part?.id ?? null);
  };

  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      camera={{
        position: specimen.cameraPresets.whole.position,
        fov: 39,
        near: 0.1,
        far: 80,
      }}
      gl={{
        antialias: true,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.04,
      }}
      onPointerMissed={() => {
        setSelectedPartId(null);
        onPartInspect?.(null);
      }}
    >
      <color attach="background" args={["#ede7da"]} />

      <hemisphereLight args={["#fffbf2", "#cbb492", 1.0]} />
      <directionalLight
        position={[-5.5, 7.5, 5.5]}
        intensity={2.1}
        color="#fff2d9"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight position={[5, 4, -3]} intensity={0.65} color="#e3effa" />

      <Environment resolution={128}>
        <group rotation={[-Math.PI / 3, 0, 0.5]}>
          <Lightformer
            form="rect"
            intensity={2.2}
            position={[-6, 6, 5]}
            scale={[8, 7, 1]}
            color="#fff6e5"
          />
          <Lightformer
            form="rect"
            intensity={1.1}
            position={[6, 4, -3]}
            scale={[8, 4, 1]}
            color="#eaf3fc"
          />
        </group>
      </Environment>

      {/* Sunlit Naturalist Cork Specimen Pad */}
      <mesh
        position={[0, -0.52, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <circleGeometry args={[2.55, 48]} />
        <meshStandardMaterial color="#d2b68c" roughness={0.92} />
      </mesh>
      <ContactShadows
        position={[0, -0.5, 0]}
        opacity={0.34}
        scale={7}
        blur={2.2}
        far={3}
      />

      <HybridSpecimenModel
        specimen={specimen}
        selectedPartId={selectedPartId}
        hoveredPartId={hoveredPartId}
        showLabels={false}
        quizActive={false}
        explodedView={false}
        xrayOpacity={specimen.category === "Cellular" ? Math.min(0.45, xrayOpacity) : xrayOpacity}
        liveMotion
        motionSpeed={0.9}
        uvMode={false}
        onSelectPart={(id) => {
          setSelectedPartId(id);
          const part = specimen.parts.find((p) => p.id === id);
          onPartInspect?.(part ? `${part.name} (${part.scientificTerm})` : null);
        }}
        onSelectMesh={handleSelectMesh}
        onHoverPart={setHoveredPartId}
        onHoverMesh={handleHoverMesh}
      />

      <OrbitControls
        makeDefault
        enableDamping
        dampingFactor={0.08}
        minDistance={2.2}
        maxDistance={12}
        autoRotate={autoRotate}
        autoRotateSpeed={1.25}
      />
    </Canvas>
  );
}

"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls,
  useTexture,
} from "@react-three/drei";
import { ZoologySpecimen } from "@/data/insects";
import { HybridSpecimenModel } from "./HybridSpecimenModel";

function CorkPadStage() {
  const raw = useTexture({
    map: "/textures/cork_diff.jpg",
    normalMap: "/textures/cork_nor.jpg",
    roughnessMap: "/textures/cork_rough.jpg",
  });

  const maps = useMemo(() => {
    const cloneMap = (t: THREE.Texture, srgb: boolean) => {
      const c = t.clone();
      c.wrapS = THREE.RepeatWrapping;
      c.wrapT = THREE.RepeatWrapping;
      c.repeat.set(1.3, 1.3);
      c.anisotropy = 8;
      c.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
      c.needsUpdate = true;
      return c;
    };
    return {
      map: cloneMap(raw.map, true),
      normalMap: cloneMap(raw.normalMap, false),
      roughnessMap: cloneMap(raw.roughnessMap, false),
    };
  }, [raw]);

  useEffect(() => {
    return () => {
      maps.map.dispose();
      maps.normalMap.dispose();
      maps.roughnessMap.dispose();
    };
  }, [maps]);

  return (
    <group position={[0, -0.56, 0]}>
      {/* Beveled Cork Specimen Plinth */}
      <mesh receiveShadow castShadow>
        <cylinderGeometry args={[2.5, 2.58, 0.1, 64]} />
        <meshStandardMaterial
          {...maps}
          color="#f2e2c8"
          roughness={0.94}
          metalness={0}
        />
      </mesh>
      {/* Brushed Brass Museum Rim Ring */}
      <mesh position={[0, -0.04, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.56, 0.025, 12, 64]} />
        <meshStandardMaterial color="#b89044" roughness={0.32} metalness={0.82} />
      </mesh>
    </group>
  );
}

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
      shadows="percentage"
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
        toneMapping: THREE.AgXToneMapping,
        toneMappingExposure: 1.08,
      }}
      onPointerMissed={() => {
        setSelectedPartId(null);
        onPartInspect?.(null);
      }}
    >
      <color attach="background" args={["#eae2d3"]} />

      <hemisphereLight args={["#fffaf0", "#c7ae88", 0.65]} />
      <directionalLight
        position={[-5.5, 7.8, 5.5]}
        intensity={2.25}
        color="#ffefd4"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0003}
      />
      <directionalLight position={[5.2, 4.4, -3.2]} intensity={0.78} color="#e2eefb" />

      <Suspense fallback={null}>
        <Environment
          files="/hdri/workshop_1k.hdr"
          environmentIntensity={0.62}
          resolution={128}
        >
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
              intensity={1.2}
              position={[6, 4, -3]}
              scale={[8, 4, 1]}
              color="#eaf3fc"
            />
          </group>
        </Environment>

        {/* Scanned Cork & Brass Museum Plinth */}
        <CorkPadStage />
      </Suspense>
      <ContactShadows
        position={[0, -0.5, 0]}
        opacity={0.42}
        scale={7}
        blur={2.1}
        far={3}
        color="#362819"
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

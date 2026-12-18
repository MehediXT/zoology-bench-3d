"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";

import { OrganLayers } from "@/store/useEntomologyStore";

interface InternalAnatomyProps {
  insectId: string;
  selectedMeshId: string | null;
  hoveredMeshId: string | null;
  xrayOpacity: number;
  organLayers?: OrganLayers;
  onSelectMesh: (meshId: string) => void;
  onHoverMesh: (meshId: string | null) => void;
}

export function InternalAnatomy({
  insectId,
  selectedMeshId,
  hoveredMeshId,
  xrayOpacity,
  organLayers = { circulatory: true, digestive: true, nervous: true },
  onSelectMesh,
  onHoverMesh,
}: InternalAnatomyProps) {
  const heartRef = useRef<THREE.Group>(null);

  // Species-specific internal length scaling
  const dims = useMemo(() => {
    switch (insectId) {
      case "pachydiplax-longipennis":
        return { zStart: 1.15, zEnd: -2.65, yScale: 0.72, radius: 0.045 };
      case "locusta-migratoria":
        return { zStart: 1.35, zEnd: -2.2, yScale: 0.95, radius: 0.055 };
      case "mantis-religiosa":
      case "rhombodera-basalis":
        return { zStart: 1.25, zEnd: -2.05, yScale: 0.85, radius: 0.05 };
      case "oryctes-nasicornis":
        return { zStart: 1.15, zEnd: -1.45, yScale: 1.0, radius: 0.068 };
      case "magicicada-septendecim":
        return { zStart: 1.08, zEnd: -1.6, yScale: 0.96, radius: 0.058 };
      case "musca-domestica":
        return { zStart: 0.98, zEnd: -1.45, yScale: 0.88, radius: 0.052 };
      case "aedes-aegypti":
        return { zStart: 1.08, zEnd: -1.85, yScale: 0.7, radius: 0.036 };
      case "lasius-niger":
        return { zStart: 1.12, zEnd: -1.65, yScale: 0.78, radius: 0.044 };
      case "danaus-plexippus":
        return { zStart: 1.02, zEnd: -1.85, yScale: 0.76, radius: 0.044 };
      default: // apis-mellifera
        return { zStart: 1.15, zEnd: -1.78, yScale: 0.92, radius: 0.056 };
    }
  }, [insectId]);

  const length = dims.zStart - dims.zEnd;
  const centerZ = (dims.zStart + dims.zEnd) / 2;

  useEffect(() => {
    return () => {
      document.body.style.cursor = "auto";
    };
  }, []);

  // Subtle dorsal vessel heartbeat animation
  useFrame((state) => {
    if (heartRef.current) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 5.2) * 0.08;
      heartRef.current.scale.set(pulse, pulse, 1);
    }
  });

  const isVisible = xrayOpacity < 0.95;
  const internalOpacity = isVisible
    ? Math.min(1, 0.35 + (1 - xrayOpacity) * 0.9)
    : 0;

  if (!isVisible) return null;

  const makeHandlers = (meshId: string) => ({
    onClick: (e: ThreeEvent<MouseEvent>) => {
      e.stopPropagation();
      onSelectMesh(meshId);
    },
    onPointerOver: (e: ThreeEvent<PointerEvent>) => {
      e.stopPropagation();
      onHoverMesh(meshId);
      document.body.style.cursor = "pointer";
    },
    onPointerOut: (e: ThreeEvent<PointerEvent>) => {
      e.stopPropagation();
      onHoverMesh(null);
      document.body.style.cursor = "auto";
    },
  });

  const getEmissive = (meshId: string, baseHex: string) => {
    if (selectedMeshId === meshId) {
      return { color: new THREE.Color("#38bdf8"), intensity: 1.2 };
    }
    if (hoveredMeshId === meshId) {
      return { color: new THREE.Color(baseHex), intensity: 0.75 };
    }
    return { color: new THREE.Color(baseHex), intensity: 0.25 };
  };

  const heartEmissive = getEmissive("dorsal_vessel", "#ef4444");
  const gutEmissive = getEmissive("digestive_tract", "#10b981");
  const nerveEmissive = getEmissive("ventral_nerve_cord", "#fbbf24");

  const chamberPositions = [-0.45, -0.75, -1.05, -1.35].filter(
    (z) => z > dims.zEnd + 0.15
  );
  const gangliaPositions = [
    dims.zStart - 0.1,
    0.4,
    0.05,
    -0.35,
    -0.8,
    -1.25,
    -1.7,
  ].filter((z) => z > dims.zEnd + 0.15);

  return (
    <group name="internal_anatomy">
      {/* 1. Dorsal Vessel (Heart & Aorta) */}
      {organLayers.circulatory && (
        <group ref={heartRef} {...makeHandlers("dorsal_vessel")}>
        <mesh
          position={[0, 0.19 * dims.yScale, centerZ]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <cylinderGeometry
            args={[dims.radius * 0.65, dims.radius * 0.85, length * 0.85, 12]}
          />
          <meshStandardMaterial
            color="#ef4444"
            emissive={heartEmissive.color}
            emissiveIntensity={heartEmissive.intensity}
            roughness={0.35}
            transparent
            opacity={internalOpacity}
          />
        </mesh>
        {chamberPositions.map((z, idx) => (
          <mesh key={idx} position={[0, 0.19 * dims.yScale, z]}>
            <sphereGeometry args={[dims.radius * 1.15, 12, 12]} />
            <meshStandardMaterial
              color="#dc2626"
              emissive={heartEmissive.color}
              emissiveIntensity={heartEmissive.intensity}
              roughness={0.3}
              transparent
              opacity={internalOpacity}
            />
          </mesh>
        ))}
        </group>
      )}

      {/* 2. Digestive Tract (Foregut/Crop, Midgut, Hindgut) */}
      {organLayers.digestive && (
        <group {...makeHandlers("digestive_tract")}>
        {/* Main alimentary canal */}
        <mesh
          position={[0, 0.01 * dims.yScale, centerZ]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <cylinderGeometry
            args={[dims.radius * 0.8, dims.radius * 0.9, length * 0.92, 14]}
          />
          <meshStandardMaterial
            color="#10b981"
            emissive={gutEmissive.color}
            emissiveIntensity={gutEmissive.intensity}
            roughness={0.45}
            transparent
            opacity={internalOpacity}
          />
        </mesh>
        {/* Expandable Crop / Midgut bulb */}
        <mesh
          position={[0, 0.01 * dims.yScale, centerZ - 0.12]}
          scale={[1.45, 1.25, 2.2]}
        >
          <sphereGeometry args={[dims.radius * 1.2, 16, 16]} />
          <meshStandardMaterial
            color="#34d399"
            emissive={gutEmissive.color}
            emissiveIntensity={gutEmissive.intensity}
            roughness={0.4}
            transparent
            opacity={internalOpacity}
          />
        </mesh>
        </group>
      )}

      {/* 3. Ventral Nerve Cord & Segmental Ganglia */}
      {organLayers.nervous && (
        <group {...makeHandlers("ventral_nerve_cord")}>
        {/* Double longitudinal cords */}
        {[-0.025, 0.025].map((xOffset, i) => (
          <mesh
            key={i}
            position={[xOffset, -0.15 * dims.yScale, centerZ]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <cylinderGeometry
              args={[dims.radius * 0.25, dims.radius * 0.25, length * 0.9, 8]}
            />
            <meshStandardMaterial
              color="#fbbf24"
              emissive={nerveEmissive.color}
              emissiveIntensity={nerveEmissive.intensity}
              roughness={0.3}
              transparent
              opacity={internalOpacity}
            />
          </mesh>
        ))}

        {/* Brain + Segmental Ganglia nodes */}
        {gangliaPositions.map((z, idx) => (
          <mesh
            key={idx}
            position={[
              0,
              idx === 0 ? 0.1 * dims.yScale : -0.15 * dims.yScale,
              z,
            ]}
          >
            <sphereGeometry
              args={[
                idx === 0 ? dims.radius * 1.55 : dims.radius * 0.72,
                10,
                10,
              ]}
            />
            <meshStandardMaterial
              color={idx === 0 ? "#fde047" : "#f59e0b"}
              emissive={nerveEmissive.color}
              emissiveIntensity={nerveEmissive.intensity}
              roughness={0.25}
              transparent
              opacity={internalOpacity}
            />
          </mesh>
        ))}
        </group>
      )}
    </group>
  );
}

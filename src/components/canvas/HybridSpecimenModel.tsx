"use client";

import React, { Component, Suspense, useEffect, useMemo, useRef } from "react";
import { Html, useGLTF } from "@react-three/drei";
import { ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import { AnatomicalPart, ZoologySpecimen } from "@/data/insects";
import { OrganLayers, SliceAxis } from "@/store/useEntomologyStore";
import { ProceduralInsect } from "./ProceduralInsect";
import { ProceduralZoologySpecimen } from "./ProceduralZoologySpecimen";
import {
  CirculatoryFlowParticles,
  DissectionSlicerVisual,
  LifeStageModel,
} from "./DissectionOverlays";

interface HybridSpecimenModelProps {
  specimen: ZoologySpecimen;
  selectedPartId: string | null;
  hoveredPartId: string | null;
  showLabels: boolean;
  quizActive: boolean;
  explodedView: boolean;
  xrayOpacity: number;
  liveMotion: boolean;
  motionSpeed?: number;
  hibernationMode?: boolean;
  uvMode: boolean;
  sliceAxis?: SliceAxis;
  sliceOffset?: number;
  organLayers?: OrganLayers;
  lifeStageIndex?: number;
  customGlbUrl?: string | null;
  onSelectPart: (partId: string) => void;
  onSelectMesh: (meshId: string) => void;
  onHoverPart: (partId: string | null) => void;
  onHoverMesh: (meshId: string | null) => void;
}

class GlbErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode; resetKey: string },
  { hasError: boolean }
> {
  constructor(props: {
    fallback: React.ReactNode;
    children: React.ReactNode;
    resetKey: string;
  }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidUpdate(prevProps: { resetKey: string }) {
    if (prevProps.resetKey !== this.props.resetKey && this.state.hasError) {
      this.setState({ hasError: false });
    }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface GlbSpecimenProps {
  url: string;
  selectedMeshId: string | null;
  hoveredMeshId: string | null;
  xrayOpacity: number;
  onSelectMesh: (meshId: string) => void;
  onHoverMesh: (meshId: string | null) => void;
}

function GlbSpecimen({
  url,
  selectedMeshId,
  hoveredMeshId,
  xrayOpacity,
  onSelectMesh,
  onHoverMesh,
}: GlbSpecimenProps) {
  const gltf = useGLTF(url, true);

  const clonedScene = useMemo(() => {
    const clone = gltf.scene.clone(true);
    // Auto-normalize scale and center any uploaded or external .glb onto the cork mat
    const box = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);
    const maxDim = Math.max(size.x, size.y, size.z, 0.001);
    const scale = 2.85 / maxDim;
    clone.scale.setScalar(scale);
    clone.position.set(
      -center.x * scale,
      -box.min.y * scale - 0.56,
      -center.z * scale
    );
    clone.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
    });
    return clone;
  }, [gltf.scene]);

  useEffect(() => {
    clonedScene.traverse((obj) => {
      if (obj instanceof THREE.Mesh && obj.material) {
        const mats = Array.isArray(obj.material)
          ? obj.material
          : [obj.material];
        mats.forEach((m) => {
          const mat = m as THREE.MeshStandardMaterial;
          if ("opacity" in mat) {
            mat.transparent = xrayOpacity < 0.99;
            mat.opacity = xrayOpacity;
            mat.depthWrite = xrayOpacity > 0.65;
          }
          if ("emissive" in mat && mat.emissive) {
            const isSelected = obj.name === selectedMeshId;
            const isHovered = obj.name === hoveredMeshId;
            mat.emissive.set(
              isSelected ? "#38bdf8" : isHovered ? "#f59e0b" : "#000000"
            );
            mat.emissiveIntensity = isSelected ? 0.65 : isHovered ? 0.35 : 0;
          }
        });
      }
    });
  }, [clonedScene, selectedMeshId, hoveredMeshId, xrayOpacity]);

  useEffect(() => {
    return () => {
      document.body.style.cursor = "auto";
    };
  }, []);

  return (
    <primitive
      object={clonedScene}
      onClick={(e: ThreeEvent<MouseEvent>) => {
        e.stopPropagation();
        if (e.object?.name) onSelectMesh(e.object.name);
      }}
      onPointerOver={(e: ThreeEvent<PointerEvent>) => {
        e.stopPropagation();
        if (e.object?.name) onHoverMesh(e.object.name);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={(e: ThreeEvent<PointerEvent>) => {
        e.stopPropagation();
        onHoverMesh(null);
        document.body.style.cursor = "auto";
      }}
    />
  );
}

function getExplodedPinPosition(
  part: AnatomicalPart,
  isInsect: boolean,
  explodedView: boolean
): [number, number, number] {
  if (!explodedView) return part.position;
  const [x, y, z] = part.position;
  if (!isInsect) {
    return [x * 1.15, y + (part.region === "Head" ? 0.35 : 0), z * 1.15];
  }
  if (part.region === "Head") return [x, y, z + 0.58];
  if (part.meshId === "wings" || part.meshId === "halteres") {
    return [x, y + 0.52, z];
  }
  if (part.meshId === "legs") return [x, y - 0.44, z];
  if (part.region === "Abdomen") return [x, y, z - 0.68];
  return [x, y, z];
}

const DEFAULT_ORGAN_LAYERS: OrganLayers = {
  circulatory: true,
  digestive: true,
  nervous: true,
};

export function HybridSpecimenModel({
  specimen,
  selectedPartId,
  hoveredPartId,
  showLabels,
  quizActive,
  explodedView,
  xrayOpacity,
  liveMotion,
  motionSpeed = 1,
  hibernationMode = false,
  uvMode,
  sliceAxis = "off",
  sliceOffset = 0.15,
  organLayers = DEFAULT_ORGAN_LAYERS,
  lifeStageIndex = -1,
  customGlbUrl = null,
  onSelectPart,
  onSelectMesh,
  onHoverPart,
  onHoverMesh,
}: HybridSpecimenModelProps) {
  const specimenGroupRef = useRef<THREE.Group>(null);

  const selectedPart = useMemo(
    () => specimen.parts.find((p) => p.id === selectedPartId) ?? null,
    [specimen.parts, selectedPartId]
  );
  const hoveredPart = useMemo(
    () => specimen.parts.find((p) => p.id === hoveredPartId) ?? null,
    [specimen.parts, hoveredPartId]
  );

  const selectedMeshId = selectedPart?.meshId ?? null;
  const hoveredMeshId = hoveredPart?.meshId ?? null;
  const isInsect = specimen.category === "Insects";

  const effectiveSpeed =
    specimen.id === "ursus-arctos" && hibernationMode
      ? Math.min(0.2, motionSpeed * 0.2)
      : motionSpeed;

  const isEarlyLifeStage =
    lifeStageIndex >= 0 && lifeStageIndex < specimen.lifeCycle.length - 1;
  const activeGlbUrl = customGlbUrl ?? specimen.glbUrl ?? null;

  // Apply real-time 3D virtual dissection clipping plane to specimen meshes only (never the workbench!)
  useEffect(() => {
    const group = specimenGroupRef.current;
    if (!group) return;

    const planes: THREE.Plane[] = [];
    if (sliceAxis === "x") {
      planes.push(new THREE.Plane(new THREE.Vector3(-1, 0, 0), sliceOffset));
    } else if (sliceAxis === "y") {
      planes.push(
        new THREE.Plane(new THREE.Vector3(0, -1, 0), sliceOffset + 0.15)
      );
    } else if (sliceAxis === "z") {
      planes.push(new THREE.Plane(new THREE.Vector3(0, 0, -1), sliceOffset));
    }

    group.traverse((obj) => {
      if (obj instanceof THREE.Mesh && obj.material) {
        const mats = Array.isArray(obj.material)
          ? obj.material
          : [obj.material];
        mats.forEach((m) => {
          m.clippingPlanes = planes;
          m.clipShadows = planes.length > 0;
          if (planes.length > 0) {
            m.side = THREE.DoubleSide;
          }
          m.needsUpdate = true;
        });
      }
    });
  }, [
    sliceAxis,
    sliceOffset,
    specimen.id,
    xrayOpacity,
    isEarlyLifeStage,
    activeGlbUrl,
  ]);

  const proceduralFallback = isInsect ? (
    <ProceduralInsect
      insectId={specimen.id}
      selectedMeshId={selectedMeshId}
      hoveredMeshId={hoveredMeshId}
      explodedView={explodedView}
      xrayOpacity={xrayOpacity}
      forceOrgansVisible={sliceAxis !== "off"}
      liveMotion={liveMotion}
      motionSpeed={effectiveSpeed}
      organLayers={organLayers}
      uvMode={uvMode}
      onSelectMesh={onSelectMesh}
      onHoverMesh={onHoverMesh}
    />
  ) : (
    <ProceduralZoologySpecimen
      specimenId={specimen.id}
      selectedMeshId={selectedMeshId}
      hoveredMeshId={hoveredMeshId}
      explodedView={explodedView}
      xrayOpacity={xrayOpacity}
      forceOrgansVisible={sliceAxis !== "off"}
      liveMotion={liveMotion}
      motionSpeed={effectiveSpeed}
      hibernationMode={hibernationMode}
      organLayers={organLayers}
      uvMode={uvMode}
      onSelectMesh={onSelectMesh}
      onHoverMesh={onHoverMesh}
    />
  );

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

  return (
    <group position={[0, 0.15, 0]}>
      <group ref={specimenGroupRef}>
        {isEarlyLifeStage && !customGlbUrl ? (
          <LifeStageModel specimen={specimen} stageIndex={lifeStageIndex} />
        ) : activeGlbUrl ? (
          <GlbErrorBoundary
            resetKey={activeGlbUrl}
            fallback={proceduralFallback}
          >
            <Suspense fallback={proceduralFallback}>
              <GlbSpecimen
                url={activeGlbUrl}
                selectedMeshId={selectedMeshId}
                hoveredMeshId={hoveredMeshId}
                xrayOpacity={xrayOpacity}
                onSelectMesh={onSelectMesh}
                onHoverMesh={onHoverMesh}
              />
            </Suspense>
          </GlbErrorBoundary>
        ) : (
          proceduralFallback
        )}

        {/* Live Circulatory / Hemolymph / Water Vascular Flow in X-Ray mode */}
        <CirculatoryFlowParticles
          specimen={specimen}
          visible={
            !isEarlyLifeStage &&
            !customGlbUrl &&
            xrayOpacity < 0.78 &&
            organLayers.circulatory
          }
          motionSpeed={motionSpeed}
          hibernationMode={hibernationMode}
        />
      </group>

      {/* Surgical Dissection Clipping Plane Visual Indicator */}
      <DissectionSlicerVisual axis={sliceAxis} offset={sliceOffset} />

      {/* Clean Numbered Botanical Hotspot Pins (keeps the 3D specimen 100% unobstructed; full name appears on hover/select!) */}
      {visiblePins.map((part) => {
        const partNumber =
          specimen.parts.findIndex((p) => p.id === part.id) + 1;
        const isSelected = part.id === selectedPartId;
        const isHovered = part.id === hoveredPartId;
        const showTitle = isSelected || isHovered;
        const pinPos = getExplodedPinPosition(part, isInsect, explodedView);

        return (
          <Html
            key={part.id}
            position={pinPos}
            center
            zIndexRange={isSelected ? [40, 30] : isHovered ? [30, 20] : [10, 0]}
          >
            <div className="relative flex items-center">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectPart(part.id);
                }}
                onMouseEnter={() => onHoverPart(part.id)}
                onMouseLeave={() => onHoverPart(null)}
                aria-label={`${partNumber}. ${part.name}`}
                className={`flex h-5 w-5 items-center justify-center rounded-full border font-mono text-[9px] font-bold shadow-sm transition-all duration-150 cursor-pointer select-none ${
                  isSelected
                    ? "scale-125 border-white bg-[#cc6822] text-white ring-2 ring-[#cc6822]/40"
                    : isHovered
                      ? "scale-115 border-white bg-[#4a5a2b] text-white ring-2 ring-[#4a5a2b]/30"
                      : part.region === "Internal"
                        ? "border-emerald-700/70 bg-[#eef4e4]/90 text-[#2e4a1e] hover:bg-[#4a5a2b] hover:text-white"
                        : "border-[#23211b]/25 bg-[#faf8f3]/88 text-[#23211b] hover:border-[#4a5a2b] hover:bg-[#4a5a2b] hover:text-white"
                }`}
              >
                {partNumber}
              </button>

              {showTitle && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectPart(part.id);
                  }}
                  className={`ml-1.5 flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap shadow-md backdrop-blur-md transition-all cursor-pointer select-none ${
                    isSelected
                      ? "border-[#4a5a2b] bg-[#4a5a2b] text-white"
                      : "border-[#dfd8c8] bg-[#faf8f3]/96 text-[#23211b]"
                  }`}
                >
                  <span>{part.name}</span>
                  <span
                    className={`font-serif text-[10px] italic ${
                      isSelected ? "text-[#dbe4c8]" : "text-[#6e695c]"
                    }`}
                  >
                    · {part.region}
                  </span>
                </button>
              )}
            </div>
          </Html>
        );
      })}
    </group>
  );
}

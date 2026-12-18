"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { ZoologySpecimen } from "@/data/insects";
import { SliceAxis } from "@/store/useEntomologyStore";

interface CirculatoryFlowProps {
  specimen: ZoologySpecimen;
  visible: boolean;
  motionSpeed: number;
  hibernationMode: boolean;
}

/**
 * Animated biological circulatory fluid particles flowing through the specimen
 * in X-Ray mode (golden hemolymph for insects, blue hemocyanin for octopus/scorpion,
 * crimson hemoglobin for vertebrates & annelids).
 */
export function CirculatoryFlowParticles({
  specimen,
  visible,
  motionSpeed,
  hibernationMode,
}: CirculatoryFlowProps) {
  const instRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const count = 24;

  const pigmentColor = useMemo(() => {
    if (
      specimen.id === "octopus-vulgaris" ||
      specimen.id === "pandinus-imperator"
    ) {
      return "#0ea5e9"; // Copper-based blue hemocyanin
    }
    if (
      specimen.taxonomy.phylum === "Chordata" ||
      specimen.taxonomy.phylum === "Annelida"
    ) {
      return "#ef4444"; // Iron-based red hemoglobin
    }
    if (
      specimen.taxonomy.phylum === "Porifera" ||
      specimen.taxonomy.phylum === "Echinodermata"
    ) {
      return "#38bdf8"; // Seawater canal / water vascular flow
    }
    return "#f59e0b"; // Insect open hemolymph
  }, [specimen.id, specimen.taxonomy.phylum]);

  useFrame((state) => {
    if (!visible || !instRef.current) return;
    const rate =
      specimen.id === "ursus-arctos" && hibernationMode
        ? 0.18 * motionSpeed
        : 0.72 * motionSpeed;
    const tBase = state.clock.elapsedTime * rate;

    for (let i = 0; i < count; i++) {
      const phase = (tBase + i / count) % 1;
      if (specimen.id === "scypha-sponge") {
        // Water flowing in laterally and up out the osculum
        const angle = (i / count) * Math.PI * 2;
        const y = -0.55 + phase * 1.95;
        const r = phase < 0.3 ? 0.45 * (1 - phase * 2) : 0.14;
        dummy.position.set(Math.cos(angle) * r, y, Math.sin(angle) * r);
      } else if (specimen.id === "asterias-rubens") {
        // Pentaradial water vascular system flow along all 5 rays
        const arm = i % 5;
        const a = (arm * Math.PI * 2) / 5;
        const r = 0.25 + phase * 1.6;
        dummy.position.set(Math.sin(a) * r, 0.14, Math.cos(a) * r);
      } else if (specimen.category === "Cellular") {
        // Cytoplasmic streaming around nucleus
        const a = phase * Math.PI * 2 + (i % 3) * 2.1;
        const rad = 0.85 + (i % 2) * 0.35;
        dummy.position.set(
          Math.cos(a) * rad,
          0.15 + Math.sin(a * 2) * 0.35,
          Math.sin(a) * rad
        );
      } else {
        // Closed loop or dorsal-forward hemolymph loop along body axis
        const loopAngle = phase * Math.PI * 2;
        const z = Math.cos(loopAngle) * 1.15;
        const y =
          (specimen.taxonomy.phylum === "Chordata" ? 0.12 : 0.14) +
          Math.sin(loopAngle) * 0.22;
        const x = Math.sin(loopAngle * 2 + i) * 0.08;
        dummy.position.set(x, y, z);
      }
      const s = 0.032 + Math.sin(phase * Math.PI) * 0.015;
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      instRef.current.setMatrixAt(i, dummy.matrix);
    }
    instRef.current.instanceMatrix.needsUpdate = true;
  });

  if (!visible) return null;

  return (
    <instancedMesh ref={instRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 10, 10]} />
      <meshStandardMaterial
        color={pigmentColor}
        emissive={pigmentColor}
        emissiveIntensity={0.95}
      />
    </instancedMesh>
  );
}

/**
 * Translucent surgical visual indicator showing the active 3D Dissection Clipping Plane.
 */
export function DissectionSlicerVisual({
  axis,
  offset,
}: {
  axis: SliceAxis;
  offset: number;
}) {
  const edgesGeo = useMemo(() => {
    const plane = new THREE.PlaneGeometry(4.2, 3.2);
    const edges = new THREE.EdgesGeometry(plane);
    plane.dispose();
    return edges;
  }, []);

  useEffect(() => {
    return () => {
      edgesGeo.dispose();
    };
  }, [edgesGeo]);

  if (axis === "off") return null;

  const pos: [number, number, number] =
    axis === "x"
      ? [offset, 0.25, 0]
      : axis === "y"
        ? [0, offset, 0]
        : [0, 0.25, offset];

  const rot: [number, number, number] =
    axis === "x"
      ? [0, Math.PI / 2, 0]
      : axis === "y"
        ? [Math.PI / 2, 0, 0]
        : [0, 0, 0];

  return (
    <group position={pos} rotation={rot}>
      <mesh>
        <planeGeometry args={[4.2, 3.2]} />
        <meshBasicMaterial
          color="#4a5a2b"
          transparent
          opacity={0.08}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      <lineSegments geometry={edgesGeo}>
        <lineBasicMaterial color="#cc6822" transparent opacity={0.65} />
      </lineSegments>
    </group>
  );
}

/**
 * 3D Life-Cycle / Metamorphosis Stage Sculpture (Egg -> Larva/Nymph/Tadpole -> Pupa/Chrysalis)
 * rendered when the student scrubs an early stage in the Life Cycle timeline!
 */
export function LifeStageModel({
  specimen,
  stageIndex,
}: {
  specimen: ZoologySpecimen;
  stageIndex: number;
}) {
  const stage = specimen.lifeCycle[stageIndex];
  const stageName = (stage?.stage ?? "").toLowerCase();

  if (stageName.includes("egg") || stageName.includes("spawn") || stageName.includes("ootheca") || stageName.includes("nest")) {
    // Organic Egg Clutch resting on a fresh botanical leaf
    return (
      <group position={[0, -0.42, 0]}>
        <mesh position={[0, -0.22, 0]} rotation={[-Math.PI / 2, 0, 0.2]} receiveShadow>
          <circleGeometry args={[1.3, 32]} />
          <meshPhysicalMaterial color="#588034" roughness={0.55} side={THREE.DoubleSide} />
        </mesh>
        {[
          [-0.32, 0.02, 0.15],
          [0.24, 0.05, 0.22],
          [-0.08, 0.08, -0.2],
          [0.42, 0.0, -0.18],
          [-0.45, -0.02, -0.28],
          [0.08, 0.04, 0.45],
        ].map((pos, i) => (
          <mesh
            key={i}
            position={pos as [number, number, number]}
            scale={[0.24, 0.34, 0.24]}
            castShadow
          >
            <sphereGeometry args={[1, 22, 20]} />
            <meshPhysicalMaterial
              color={specimen.id === "danaus-plexippus" ? "#f7f1d5" : "#faf5e6"}
              roughness={0.28}
              clearcoat={0.6}
            />
          </mesh>
        ))}
      </group>
    );
  }

  if (stageName.includes("pupa") || stageName.includes("chrysalis") || stageName.includes("cocoon") || stageName.includes("puparium")) {
    // Suspended Jade-Gold Monarch Chrysalis / Silken Pupa
    const isMonarch = specimen.id === "danaus-plexippus";
    return (
      <group position={[0, 0.15, 0]}>
        {/* Supporting wooden twig */}
        <mesh position={[0, 1.15, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.06, 0.07, 2.8, 12]} />
          <meshStandardMaterial color="#6e4b2c" roughness={0.9} />
        </mesh>
        {/* Cremaster silk stem */}
        <mesh position={[0, 0.96, 0]}>
          <cylinderGeometry args={[0.02, 0.03, 0.28, 8]} />
          <meshStandardMaterial color="#2b2620" roughness={0.8} />
        </mesh>
        {/* Sculpted Chrysalis / Pupa capsule */}
        <mesh position={[0, 0.2, 0]} scale={[0.48, 0.85, 0.46]} castShadow>
          <sphereGeometry args={[1, 28, 24]} />
          <meshPhysicalMaterial
            color={isMonarch ? "#3da369" : "#b88a54"}
            roughness={isMonarch ? 0.18 : 0.65}
            clearcoat={isMonarch ? 0.92 : 0.2}
          />
        </mesh>
        {/* Signature metallic gold crown dots on Monarch Chrysalis */}
        {isMonarch &&
          Array.from({ length: 10 }, (_, i) => {
            const a = (i / 10) * Math.PI * 2;
            return (
              <mesh
                key={i}
                position={[Math.cos(a) * 0.45, 0.56, Math.sin(a) * 0.43]}
              >
                <sphereGeometry args={[0.042, 10, 10]} />
                <meshStandardMaterial
                  color="#facc15"
                  metalness={0.85}
                  roughness={0.18}
                />
              </mesh>
            );
          })}
      </group>
    );
  }

  // Larva / Caterpillar / Tadpole / Nymph / Juvenile Stage
  const isTadpole = stageName.includes("tadpole");
  const isMonarch = specimen.id === "danaus-plexippus";
  return (
    <group position={[0, -0.35, 0]}>
      {isTadpole ? (
        <group>
          <mesh position={[0, 0.2, 0.5]} scale={[0.52, 0.44, 0.68]} castShadow>
            <sphereGeometry args={[1, 24, 20]} />
            <meshPhysicalMaterial color="#4e6b3a" roughness={0.2} clearcoat={0.95} />
          </mesh>
          <mesh position={[0, 0.18, -0.75]} rotation={[-Math.PI / 2, 0, 0]} scale={[0.14, 1.55, 0.52]}>
            <coneGeometry args={[0.6, 1.2, 10]} />
            <meshPhysicalMaterial color="#68854f" roughness={0.3} transparent opacity={0.85} />
          </mesh>
        </group>
      ) : (
        /* Segmented Caterpillar / Larva */
        <group>
          {Array.from({ length: 9 }, (_, i) => {
            const z = 1.25 - i * 0.31;
            const y = Math.sin((i / 8) * Math.PI) * 0.16;
            const color = isMonarch
              ? i % 3 === 0
                ? "#facc15"
                : i % 3 === 1
                  ? "#1c1a18"
                  : "#faf8f3"
              : "#e3d5a8";
            return (
              <mesh key={i} position={[0, y, z]} scale={[0.32, 0.3, 0.24]} castShadow>
                <sphereGeometry args={[1, 20, 18]} />
                <meshPhysicalMaterial color={color} roughness={0.55} clearcoat={0.2} />
              </mesh>
            );
          })}
        </group>
      )}
    </group>
  );
}

"use client";

import { useEffect, useRef } from "react";
import { OrbitControls } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { ZoologySpecimen } from "@/data/insects";
import { CameraPreset } from "@/store/useEntomologyStore";

interface CameraRigProps {
  specimen: ZoologySpecimen;
  cameraPreset: CameraPreset | null;
  selectedPartId: string | null;
  cameraNonce: number;
  zoomSignal: { direction: "in" | "out"; nonce: number } | null;
  explodedView: boolean;
  autoRotate: boolean;
}

export function CameraRig({
  specimen,
  cameraPreset,
  selectedPartId,
  cameraNonce,
  zoomSignal,
  explodedView,
  autoRotate,
}: CameraRigProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const { camera } = useThree();

  const desiredPos = useRef(
    new THREE.Vector3(...specimen.cameraPresets.whole.position)
  );
  const desiredTarget = useRef(
    new THREE.Vector3(...specimen.cameraPresets.whole.target)
  );
  const isAnimating = useRef(false);

  useEffect(() => {
    if (selectedPartId) {
      const part = specimen.parts.find((p) => p.id === selectedPartId);
      if (part) {
        const [px, py, pz] = part.position;
        const [ox, oy, oz] = part.cameraOffset;

        let adjustedY = py + 0.15;
        let adjustedZ = pz;
        if (explodedView && specimen.category === "Insects") {
          if (part.region === "Head") adjustedZ += 0.58;
          else if (part.meshId === "wings" || part.meshId === "halteres")
            adjustedY += 0.52;
          else if (part.meshId === "legs") adjustedY -= 0.44;
          else if (part.region === "Abdomen") adjustedZ -= 0.68;
        }

        desiredTarget.current.set(px, adjustedY, adjustedZ);
        desiredPos.current.set(px + ox, adjustedY + oy, adjustedZ + oz);
        isAnimating.current = true;
        return;
      }
    }

    const presetKey = cameraPreset ?? "whole";
    const preset =
      specimen.cameraPresets[presetKey] ?? specimen.cameraPresets.whole;
    desiredPos.current.set(...preset.position);
    desiredTarget.current.set(
      preset.target[0],
      preset.target[1] + 0.15,
      preset.target[2]
    );
    isAnimating.current = true;
  }, [specimen, cameraPreset, selectedPartId, cameraNonce, explodedView]);

  // Smoothly dolly camera in or out when the Zoom In / Zoom Out buttons are clicked
  useEffect(() => {
    if (!zoomSignal || !controlsRef.current) return;
    const target = controlsRef.current.target;
    const basePos = isAnimating.current ? desiredPos.current : camera.position;
    const offset = basePos.clone().sub(target);
    const currentDist = offset.length();
    const factor = zoomSignal.direction === "in" ? 0.76 : 1.32;
    const nextDist = THREE.MathUtils.clamp(currentDist * factor, 1.15, 10.5);

    if (currentDist > 0.0001) {
      offset.normalize().multiplyScalar(nextDist);
      desiredTarget.current.copy(target);
      desiredPos.current.copy(target).add(offset);
      isAnimating.current = true;
    }
  }, [zoomSignal, camera]);

  useFrame((_, delta) => {
    if (!isAnimating.current || !controlsRef.current) return;

    const factor = Math.min(1, delta * 5.2);
    camera.position.lerp(desiredPos.current, factor);
    controlsRef.current.target.lerp(desiredTarget.current, factor);
    controlsRef.current.update();

    if (
      camera.position.distanceTo(desiredPos.current) < 0.025 &&
      controlsRef.current.target.distanceTo(desiredTarget.current) < 0.025
    ) {
      isAnimating.current = false;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.075}
      minDistance={1.15}
      maxDistance={10.5}
      maxPolarAngle={Math.PI * 0.96}
      autoRotate={autoRotate}
      autoRotateSpeed={1.25}
      onStart={() => {
        isAnimating.current = false;
      }}
    />
  );
}

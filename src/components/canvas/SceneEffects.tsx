"use client";

import { useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import {
  Bloom,
  DepthOfField,
  EffectComposer,
  N8AO,
  Noise,
  SMAA,
  ToneMapping,
  Vignette,
} from "@react-three/postprocessing";
import {
  BlendFunction,
  DepthOfFieldEffect,
  ToneMappingMode,
} from "postprocessing";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";

interface SceneEffectsProps {
  /** "high" enables macro depth-of-field + full-res ambient occlusion. */
  quality: "high" | "balanced";
  uvMode: boolean;
  /** Disable depth-of-field while dissecting / x-raying so every structure stays crisp. */
  focusAll?: boolean;
}

const tmpTarget = new THREE.Vector3();

/**
 * Photographic post-processing stack:
 *  - N8AO screen-space ambient occlusion (contact darkening in crevices, under legs, between segments)
 *  - Macro-lens depth of field auto-focused on the orbit target (like a real specimen photo)
 *  - Gentle highlight bloom, AgX filmic tone mapping, lens vignette and fine sensor grain
 */
export function SceneEffects({
  quality,
  uvMode,
  focusAll = false,
}: SceneEffectsProps) {
  const dofRef = useRef<DepthOfFieldEffect>(null);
  const controls = useThree((s) => s.controls) as OrbitControlsImpl | null;
  const camera = useThree((s) => s.camera);

  useFrame(() => {
    const dof = dofRef.current;
    if (!dof || !dof.target) return;
    if (controls?.target) {
      tmpTarget.copy(controls.target);
    } else {
      tmpTarget.set(0, 0.2, 0);
    }
    dof.target.lerp(tmpTarget, 0.25);
    // Macro lenses have a focus band that widens as you pull back from the subject.
    const dist = camera.position.distanceTo(dof.target);
    dof.cocMaterial.worldFocusRange = THREE.MathUtils.clamp(
      dist * 0.62,
      1.35,
      7.0
    );
  });

  const highQuality = quality === "high";
  const enableDof = highQuality && !focusAll && !uvMode;

  return (
    <EffectComposer multisampling={0} enableNormalPass={false}>
      <N8AO
        halfRes={!highQuality}
        quality={highQuality ? "high" : "medium"}
        aoRadius={0.48}
        distanceFalloff={0.65}
        intensity={uvMode ? 1.2 : 1.95}
        color={uvMode ? "#020617" : "#1c1208"}
      />
      {enableDof ? (
        <DepthOfField
          ref={dofRef}
          target={[0, 0.2, 0]}
          worldFocusRange={3.4}
          focalLength={0.042}
          bokehScale={2.35}
          resolutionScale={0.5}
        />
      ) : (
        <></>
      )}
      <Bloom
        mipmapBlur
        intensity={uvMode ? 0.95 : 0.18}
        luminanceThreshold={uvMode ? 0.35 : 0.94}
        luminanceSmoothing={0.22}
        radius={0.68}
      />
      <ToneMapping mode={ToneMappingMode.AGX} />
      <Vignette
        eskil={false}
        offset={0.32}
        darkness={uvMode ? 0.72 : 0.34}
      />
      <Noise
        premultiply
        blendFunction={BlendFunction.SOFT_LIGHT}
        opacity={0.14}
      />
      <SMAA />
    </EffectComposer>
  );
}

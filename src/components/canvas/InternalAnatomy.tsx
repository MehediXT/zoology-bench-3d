"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import { OrganLayers } from "@/store/useEntomologyStore";
import {
  createOrganAlbedoTexture,
  createOrganTissueTexture,
} from "./insectTextures";

interface InternalAnatomyProps {
  insectId: string;
  selectedMeshId: string | null;
  hoveredMeshId: string | null;
  xrayOpacity: number;
  forceVisible?: boolean;
  liveMotion?: boolean;
  motionSpeed?: number;
  organLayers?: OrganLayers;
  onSelectMesh: (meshId: string) => void;
  onHoverMesh: (meshId: string | null) => void;
}

/**
 * Realistic wet-tissue 3D Insect Internal Anatomy across all 11 insect species:
 *  - Circulatory (`dorsal_vessel`): Segmented ostiate dorsal heart with travelling peristaltic wave,
 *    fan-shaped alary muscles, and curved thoracic aorta.
 *  - Digestive & Respiratory (`digestive_tract`): Curved esophagus, bulbous crop (honey stomach),
 *    ribbed proventriculus, pleated ventriculus midgut with finger-like gastric caeca,
 *    sinuous golden Malpighian tubules, coiled hindgut & rectum, plus pearlescent tracheal air sacs.
 *  - Nervous (`ventral_nerve_cord`): Bilobed supraesophageal brain + optic lobes, circumesophageal
 *    connectives, subesophageal ganglion, paired ventral cords, thoracic/abdominal ganglia & lateral nerves.
 */
export function InternalAnatomy({
  insectId,
  selectedMeshId,
  hoveredMeshId,
  xrayOpacity,
  forceVisible = false,
  liveMotion = true,
  motionSpeed = 1,
  organLayers = { circulatory: true, digestive: true, nervous: true },
  onSelectMesh,
  onHoverMesh,
}: InternalAnatomyProps) {
  const heartChambersRef = useRef<THREE.Group>(null);
  const alaryRef = useRef<THREE.Group>(null);
  const midgutRingsRef = useRef<THREE.Group>(null);
  const airSacsRef = useRef<THREE.Group>(null);
  const nerveImpulsesRef = useRef<THREE.Group>(null);

  const dims = useMemo(() => {
    switch (insectId) {
      case "pachydiplax-longipennis":
        return { zStart: 1.12, zEnd: -2.58, yScale: 0.72, radius: 0.044 };
      case "locusta-migratoria":
        return { zStart: 1.32, zEnd: -2.16, yScale: 0.96, radius: 0.056 };
      case "mantis-religiosa":
      case "rhombodera-basalis":
        return { zStart: 1.22, zEnd: -2.02, yScale: 0.86, radius: 0.05 };
      case "oryctes-nasicornis":
        return { zStart: 1.12, zEnd: -1.42, yScale: 1.02, radius: 0.068 };
      case "magicicada-septendecim":
        return { zStart: 1.06, zEnd: -1.56, yScale: 0.96, radius: 0.058 };
      case "musca-domestica":
        return { zStart: 0.96, zEnd: -1.42, yScale: 0.88, radius: 0.052 };
      case "aedes-aegypti":
        return { zStart: 1.05, zEnd: -1.8, yScale: 0.7, radius: 0.036 };
      case "lasius-niger":
        return { zStart: 1.08, zEnd: -1.62, yScale: 0.78, radius: 0.044 };
      case "danaus-plexippus":
        return { zStart: 1.0, zEnd: -1.82, yScale: 0.76, radius: 0.044 };
      default: // apis-mellifera
        return { zStart: 1.12, zEnd: -1.75, yScale: 0.92, radius: 0.056 };
    }
  }, [insectId]);

  const textures = useMemo(() => {
    return {
      vascular: createOrganTissueTexture("vascular"),
      mucosa: createOrganTissueTexture("mucosa"),
      neural: createOrganTissueTexture("neural"),
      heartAlbedo: createOrganAlbedoTexture("heart"),
      gutAlbedo: createOrganAlbedoTexture("gut"),
      brainAlbedo: createOrganAlbedoTexture("brain"),
    };
  }, []);

  useEffect(() => {
    return () => {
      textures.vascular.dispose();
      textures.mucosa.dispose();
      textures.neural.dispose();
      textures.heartAlbedo.dispose();
      textures.gutAlbedo.dispose();
      textures.brainAlbedo.dispose();
      document.body.style.cursor = "auto";
    };
  }, [textures]);

  // Pre-build realistic curved anatomical TubeGeometries for this insect's proportions
  const geos = useMemo(() => {
    const { zStart, zEnd, yScale, radius } = dims;
    const midZ = (zStart + zEnd) * 0.5;
    const abdStart = -0.32;

    // 1. Curved Dorsal Aorta (from anterior abdominal heart through thorax arch into head)
    const aortaCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.21 * yScale, zEnd + 0.14),
      new THREE.Vector3(0, 0.24 * yScale, abdStart),
      new THREE.Vector3(0, 0.28 * yScale, 0.25),
      new THREE.Vector3(0, 0.18 * yScale, zStart - 0.12),
    ]);
    const aortaGeo = new THREE.TubeGeometry(
      aortaCurve,
      28,
      radius * 0.52,
      10,
      false
    );

    // 2. Curved Foregut Esophagus (head -> thorax -> crop)
    const esophCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.02 * yScale, zStart - 0.04),
      new THREE.Vector3(0, 0.03 * yScale, 0.45),
      new THREE.Vector3(0, 0.02 * yScale, -0.05),
    ]);
    const esophGeo = new THREE.TubeGeometry(
      esophCurve,
      18,
      radius * 0.58,
      10,
      false
    );

    // 3. Curved & coiled Hindgut Ileum (midgut -> sigmoid loop -> rectum)
    const hindStartZ = Math.max(zEnd + 0.55, midZ - 0.35);
    const hindEndZ = zEnd + 0.08;
    const hindCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.01 * yScale, hindStartZ),
      new THREE.Vector3(radius * 1.5, -0.04 * yScale, (hindStartZ + hindEndZ) * 0.58),
      new THREE.Vector3(-radius * 1.4, 0.05 * yScale, (hindStartZ + hindEndZ) * 0.44),
      new THREE.Vector3(0, 0.0 * yScale, hindEndZ),
    ]);
    const hindGeo = new THREE.TubeGeometry(
      hindCurve,
      22,
      radius * 0.62,
      10,
      false
    );

    // 4. Sinuous Malpighian Tubules (6 golden excretory filaments radiating from midgut-hindgut junction)
    const malpighianGeos: THREE.TubeGeometry[] = [];
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.3;
      const sx = Math.cos(a) * radius * 0.9;
      const sy = Math.sin(a) * radius * 0.9;
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(sx, sy, hindStartZ + 0.04),
        new THREE.Vector3(
          sx * 2.8,
          sy * 2.5 + 0.04,
          hindStartZ - 0.14 + (i % 2) * 0.24
        ),
        new THREE.Vector3(
          sx * 3.4 * Math.cos(0.45),
          sy * 2.6 - 0.04,
          hindStartZ + 0.18 - (i % 3) * 0.16
        ),
        new THREE.Vector3(
          sx * 2.2,
          sy * 1.8,
          Math.max(zEnd + 0.22, hindStartZ - 0.28)
        ),
      ]);
      malpighianGeos.push(
        new THREE.TubeGeometry(curve, 16, radius * 0.16, 6, false)
      );
    }

    // 5. Paired Ventral Nerve Connectives (curving cleanly along the floor of thorax & abdomen)
    const nerveLeftCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-radius * 0.55, 0.08 * yScale, zStart - 0.12),
      new THREE.Vector3(-radius * 0.65, -0.14 * yScale, 0.55),
      new THREE.Vector3(-radius * 0.48, -0.16 * yScale, 0.0),
      new THREE.Vector3(-radius * 0.42, -0.15 * yScale, zEnd + 0.22),
    ]);
    const nerveRightCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(radius * 0.55, 0.08 * yScale, zStart - 0.12),
      new THREE.Vector3(radius * 0.65, -0.14 * yScale, 0.55),
      new THREE.Vector3(radius * 0.48, -0.16 * yScale, 0.0),
      new THREE.Vector3(radius * 0.42, -0.15 * yScale, zEnd + 0.22),
    ]);
    const nerveLeftGeo = new THREE.TubeGeometry(
      nerveLeftCurve,
      24,
      radius * 0.18,
      7,
      false
    );
    const nerveRightGeo = new THREE.TubeGeometry(
      nerveRightCurve,
      24,
      radius * 0.18,
      7,
      false
    );

    // 6. Lateral Longitudinal Tracheal Trunks (pearlescent respiratory tubes)
    const trachLeft = new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-radius * 3.1, 0.08 * yScale, 0.65),
        new THREE.Vector3(-radius * 3.5, 0.06 * yScale, -0.35),
        new THREE.Vector3(-radius * 2.7, 0.03 * yScale, zEnd + 0.35),
      ]),
      18,
      radius * 0.22,
      7,
      false
    );
    const trachRight = new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(radius * 3.1, 0.08 * yScale, 0.65),
        new THREE.Vector3(radius * 3.5, 0.06 * yScale, -0.35),
        new THREE.Vector3(radius * 2.7, 0.03 * yScale, zEnd + 0.35),
      ]),
      18,
      radius * 0.22,
      7,
      false
    );

    return {
      aortaGeo,
      esophGeo,
      hindGeo,
      malpighianGeos,
      nerveLeftGeo,
      nerveRightGeo,
      trachLeft,
      trachRight,
      hindStartZ,
      hindEndZ,
    };
  }, [dims]);

  useEffect(() => {
    return () => {
      geos.aortaGeo.dispose();
      geos.esophGeo.dispose();
      geos.hindGeo.dispose();
      geos.malpighianGeos.forEach((g) => g.dispose());
      geos.nerveLeftGeo.dispose();
      geos.nerveRightGeo.dispose();
      geos.trachLeft.dispose();
      geos.trachRight.dispose();
    };
  }, [geos]);

  // Posterior-to-anterior peristaltic cardiac wave, alary tension, gut peristalsis, breathing & neural firing
  useFrame((state) => {
    if (!liveMotion) return;
    const t = state.clock.elapsedTime * motionSpeed;
    if (heartChambersRef.current) {
      const n = heartChambersRef.current.children.length;
      heartChambersRef.current.children.forEach((child, idx) => {
        // Real insects pump posterior (higher idx) -> anterior (idx 0) toward the head aorta!
        const revIdx = n - 1 - idx;
        const phase = t * 5.6 - revIdx * 0.72;
        const systole = Math.pow(Math.max(0, Math.sin(phase)), 2.2);
        const swell = 1.0 + systole * 0.22 - Math.max(0, -Math.sin(phase)) * 0.08;
        child.scale.set(swell * 1.12, swell * 1.02, 1.36 - systole * 0.14);
      });
    }
    if (alaryRef.current) {
      const n = alaryRef.current.children.length;
      alaryRef.current.children.forEach((child, idx) => {
        const revIdx = n - 1 - idx;
        const pull = 1 + Math.sin(t * 5.6 - revIdx * 0.72 + Math.PI * 0.8) * 0.08;
        child.scale.set(pull, 1, 1);
      });
    }
    if (midgutRingsRef.current) {
      midgutRingsRef.current.children.forEach((child, idx) => {
        const peristalsis = 1 + Math.sin(t * 2.1 - idx * 0.85) * 0.075;
        child.scale.x = (1.18 - Math.abs(idx - 2) * 0.11) * peristalsis;
        child.scale.y = (1.18 - Math.abs(idx - 2) * 0.11) * 0.94 * peristalsis;
      });
    }
    if (airSacsRef.current) {
      const breath = 1 + Math.sin(t * 2.4) * 0.075;
      airSacsRef.current.scale.set(breath, breath, 1 + (breath - 1) * 0.35);
    }
    if (nerveImpulsesRef.current) {
      nerveImpulsesRef.current.children.forEach((pulse, i) => {
        const u = ((t * 0.85 + i * 0.33) % 1);
        const z = THREE.MathUtils.lerp(dims.zStart - 0.14, dims.zEnd + 0.25, u);
        const y = u < 0.18 ? THREE.MathUtils.lerp(0.08, -0.14, u / 0.18) * dims.yScale : -0.15 * dims.yScale;
        const x = (i % 2 === 0 ? -1 : 1) * dims.radius * 0.5;
        pulse.position.set(x, y, z);
        const glow = 0.75 + Math.sin(u * Math.PI) * 0.65;
        pulse.scale.setScalar(glow);
      });
    }
  });

  const isVisible = forceVisible || xrayOpacity < 0.95;
  const internalOpacity = forceVisible
    ? 1
    : isVisible
      ? Math.min(1, 0.45 + (1 - xrayOpacity) * 0.85)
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
      return { color: new THREE.Color("#38bdf8"), intensity: 0.85 };
    }
    if (hoveredMeshId === meshId) {
      return { color: new THREE.Color(baseHex), intensity: 0.45 };
    }
    return { color: new THREE.Color(baseHex), intensity: 0.08 };
  };

  const heartEm = getEmissive("dorsal_vessel", "#8b1e28");
  const gutEm = getEmissive("digestive_tract", "#7d6844");
  const nerveEm = getEmissive("ventral_nerve_cord", "#d6b868");

  const { zStart, zEnd, yScale, radius } = dims;
  const chamberPositions = [-0.42, -0.7, -0.98, -1.26, -1.54].filter(
    (z) => z > zEnd + 0.16
  );
  const gangliaPositions = [
    zStart - 0.12, // Supraesophageal Brain
    0.52, // Prothoracic ganglion
    0.18, // Mesothoracic ganglion
    -0.12, // Metathoracic ganglion
    -0.55,
    -0.92,
    -1.28,
    -1.64,
  ].filter((z) => z > zEnd + 0.18);

  const midgutZ = -0.58;

  return (
    <group name="internal_anatomy">
      {/* 1. DORSAL VESSEL — Segmented Ostiate Heart, Alary Muscles & Curved Aorta */}
      {organLayers.circulatory && (
        <group {...makeHandlers("dorsal_vessel")}>
          {/* Anterior curved thoracic aorta */}
          <mesh geometry={geos.aortaGeo}>
            <meshPhysicalMaterial
              map={textures.heartAlbedo}
              color="#d4727c"
              bumpMap={textures.vascular}
              bumpScale={0.018}
              emissive={heartEm.color}
              emissiveIntensity={heartEm.intensity}
              roughness={0.28}
              clearcoat={0.86}
              clearcoatRoughness={0.16}
              sheen={0.25}
              sheenColor="#ffccd2"
              transparent
              opacity={internalOpacity * 0.9}
            />
          </mesh>

          {/* Pulsating ostiate heart chambers with lateral valve ostia */}
          <group ref={heartChambersRef}>
            {chamberPositions.map((z, idx) => (
              <group
                key={idx}
                position={[0, 0.22 * yScale, z]}
                scale={[1.12, 1.02, 1.36]}
              >
                <mesh>
                  <sphereGeometry args={[radius * 0.98, 18, 16]} />
                  <meshPhysicalMaterial
                    map={textures.heartAlbedo}
                    color="#c65d68"
                    bumpMap={textures.vascular}
                    bumpScale={0.022}
                    emissive={heartEm.color}
                    emissiveIntensity={heartEm.intensity}
                    roughness={0.24}
                    clearcoat={0.92}
                    clearcoatRoughness={0.14}
                    sheen={0.3}
                    sheenColor="#ffd6db"
                    transparent
                    opacity={internalOpacity}
                  />
                </mesh>
                {/* Paired lateral incurrent ostia valve slits */}
                {[-1, 1].map((side) => (
                  <mesh
                    key={side}
                    position={[side * radius * 0.88, -0.005, 0]}
                    rotation={[0, 0, Math.PI / 2]}
                  >
                    <cylinderGeometry args={[radius * 0.22, radius * 0.16, radius * 0.22, 8]} />
                    <meshPhysicalMaterial
                      color="#4a0e18"
                      roughness={0.28}
                      clearcoat={0.8}
                      transparent
                      opacity={internalOpacity}
                    />
                  </mesh>
                ))}
              </group>
            ))}
          </group>

          {/* Paired fan-shaped alary muscles anchoring each heart chamber */}
          <group ref={alaryRef}>
            {chamberPositions.map((z, idx) => (
              <group key={`alary-${idx}`} position={[0, 0.21 * yScale, z]}>
                {[-1, 1].map((side) => (
                  <mesh
                    key={side}
                    position={[side * radius * 2.1, 0.01, 0]}
                    rotation={[0, 0, side * 0.12]}
                    scale={[1.6, 0.12, 0.95]}
                  >
                    <coneGeometry args={[radius * 0.95, radius * 1.4, 6]} />
                    <meshPhysicalMaterial
                      color="#cf8f8c"
                      bumpMap={textures.vascular}
                      bumpScale={0.01}
                      roughness={0.48}
                      clearcoat={0.45}
                      transparent
                      opacity={internalOpacity * 0.75}
                    />
                  </mesh>
                ))}
              </group>
            ))}
          </group>
        </group>
      )}

      {/* 2. ALIMENTARY CANAL, MALPIGHIAN TUBULES & TRACHEAL AIR SACS */}
      {organLayers.digestive && (
        <group {...makeHandlers("digestive_tract")}>
          {/* Curved Esophagus */}
          <mesh geometry={geos.esophGeo}>
            <meshPhysicalMaterial
              color="#a48466"
              bumpMap={textures.mucosa}
              bumpScale={0.015}
              emissive={gutEm.color}
              emissiveIntensity={gutEm.intensity}
              roughness={0.44}
              clearcoat={0.62}
              transparent
              opacity={internalOpacity}
            />
          </mesh>

          {/* Expandable Muscular Crop (Honey Stomach in Bees) */}
          <mesh position={[0, 0.02 * yScale, -0.14]} scale={[1.38, 1.15, 1.75]}>
            <sphereGeometry args={[radius * 1.12, 18, 16]} />
            <meshPhysicalMaterial
              color={insectId === "apis-mellifera" ? "#c99642" : "#b18d64"}
              bumpMap={textures.mucosa}
              bumpScale={0.016}
              emissive={gutEm.color}
              emissiveIntensity={gutEm.intensity}
              roughness={0.38}
              clearcoat={0.75}
              transparent
              opacity={internalOpacity}
            />
          </mesh>

          {/* Muscular Ribbed Proventriculus (Gizzard) */}
          <mesh position={[0, 0.01 * yScale, -0.34]} scale={[0.92, 0.92, 1.05]}>
            <sphereGeometry args={[radius * 0.95, 14, 12]} />
            <meshPhysicalMaterial
              color="#8d5d46"
              bumpMap={textures.mucosa}
              bumpScale={0.02}
              roughness={0.42}
              clearcoat={0.65}
              transparent
              opacity={internalOpacity}
            />
          </mesh>

          {/* Pleated Ventriculus (Midgut) — 5 organic annulated peristaltic rings */}
          <group ref={midgutRingsRef}>
            {Array.from({ length: 5 }, (_, i) => {
              const z = midgutZ + 0.16 - i * (radius * 1.48);
              if (z < zEnd + 0.35) return null;
              const rScale = 1.18 - Math.abs(i - 2) * 0.11;
              return (
                <mesh
                  key={`mid-${i}`}
                  position={[0, 0.01 * yScale, z]}
                  scale={[rScale, rScale * 0.94, 0.9]}
                >
                  <sphereGeometry args={[radius * 1.18, 16, 14]} />
                  <meshPhysicalMaterial
                    map={textures.gutAlbedo}
                    color="#c8b88a"
                    bumpMap={textures.mucosa}
                    bumpScale={0.025}
                    emissive={gutEm.color}
                    emissiveIntensity={gutEm.intensity}
                    roughness={0.38}
                    clearcoat={0.75}
                    clearcoatRoughness={0.18}
                    transparent
                    opacity={internalOpacity}
                  />
                </mesh>
              );
            })}
          </group>

          {/* Ring of 6 finger-like Gastric Caeca at the anterior midgut */}
          {Array.from({ length: 6 }, (_, i) => {
            const a = (i / 6) * Math.PI * 2;
            return (
              <mesh
                key={`caeca-${i}`}
                position={[
                  Math.cos(a) * radius * 1.32,
                  0.01 * yScale + Math.sin(a) * radius * 1.15,
                  -0.42,
                ]}
                rotation={[Math.PI / 2, 0, 0]}
                scale={[0.42, 1.15, 0.42]}
              >
                <capsuleGeometry args={[radius * 0.55, radius * 1.4, 6, 10]} />
                <meshPhysicalMaterial
                  color="#96814c"
                  roughness={0.42}
                  clearcoat={0.62}
                  transparent
                  opacity={internalOpacity}
                />
              </mesh>
            );
          })}

          {/* Sinuous Golden Malpighian Tubules (Insect Renal Excretory Filaments) */}
          {geos.malpighianGeos.map((g, i) => (
            <mesh key={`malp-${i}`} geometry={g}>
              <meshPhysicalMaterial
                color="#caa149"
                roughness={0.38}
                clearcoat={0.72}
                transparent
                opacity={internalOpacity * 0.92}
              />
            </mesh>
          ))}

          {/* Coiled Hindgut Ileum */}
          <mesh geometry={geos.hindGeo}>
            <meshPhysicalMaterial
              color="#8d7858"
              bumpMap={textures.mucosa}
              bumpScale={0.016}
              emissive={gutEm.color}
              emissiveIntensity={gutEm.intensity}
              roughness={0.46}
              clearcoat={0.58}
              transparent
              opacity={internalOpacity}
            />
          </mesh>

          {/* Pleated Bulbous Rectum with Rectal Pads */}
          <mesh
            position={[0, 0.0 * yScale, geos.hindEndZ + 0.04]}
            scale={[1.15, 0.95, 1.45]}
          >
            <sphereGeometry args={[radius * 0.95, 14, 12]} />
            <meshPhysicalMaterial
              color="#7a6449"
              bumpMap={textures.mucosa}
              bumpScale={0.018}
              roughness={0.48}
              clearcoat={0.55}
              transparent
              opacity={internalOpacity}
            />
          </mesh>

          {/* Silvery-Pearlescent Tracheal Trunks & Breathing Air Sacs */}
          <group ref={airSacsRef}>
            <mesh geometry={geos.trachLeft}>
              <meshPhysicalMaterial
                color="#dde5ea"
                roughness={0.28}
                clearcoat={0.8}
                transparent
                opacity={internalOpacity * 0.65}
              />
            </mesh>
            <mesh geometry={geos.trachRight}>
              <meshPhysicalMaterial
                color="#dde5ea"
                roughness={0.28}
                clearcoat={0.8}
                transparent
                opacity={internalOpacity * 0.65}
              />
            </mesh>
            {[-1, 1].map((side) => (
              <mesh
                key={`sac-${side}`}
                position={[side * radius * 2.6, 0.06 * yScale, -0.58]}
                scale={[0.82, 0.72, 2.3]}
              >
                <sphereGeometry args={[radius * 1.15, 14, 12]} />
                <meshPhysicalMaterial
                  color="#e7eef2"
                  roughness={0.24}
                  clearcoat={0.88}
                  transparent
                  opacity={internalOpacity * 0.48}
                />
              </mesh>
            ))}
          </group>
        </group>
      )}

      {/* 3. NERVOUS SYSTEM — Bilobed Brain, Optic Lobes, Paired Ventral Nerve Cord & Ganglia */}
      {organLayers.nervous && (
        <group {...makeHandlers("ventral_nerve_cord")}>
          {/* Paired longitudinal ventral connectives */}
          <mesh geometry={geos.nerveLeftGeo}>
            <meshPhysicalMaterial
              color="#e6d39c"
              bumpMap={textures.neural}
              bumpScale={0.01}
              emissive={nerveEm.color}
              emissiveIntensity={nerveEm.intensity}
              roughness={0.34}
              clearcoat={0.6}
              transparent
              opacity={internalOpacity}
            />
          </mesh>
          <mesh geometry={geos.nerveRightGeo}>
            <meshPhysicalMaterial
              color="#e6d39c"
              bumpMap={textures.neural}
              bumpScale={0.01}
              emissive={nerveEm.color}
              emissiveIntensity={nerveEm.intensity}
              roughness={0.34}
              clearcoat={0.6}
              transparent
              opacity={internalOpacity}
            />
          </mesh>

          {/* Bilobed Supraesophageal Brain + Flared Optic Lobes */}
          <group position={[0, 0.11 * yScale, zStart - 0.12]}>
            {[-1, 1].map((side) => (
              <group key={`brain-${side}`}>
                {/* Cerebral Protocerebrum Hemisphere */}
                <mesh
                  position={[side * radius * 0.82, 0.01, 0]}
                  scale={[1.05, 0.92, 0.96]}
                >
                  <sphereGeometry args={[radius * 1.05, 16, 14]} />
                  <meshPhysicalMaterial
                    map={textures.brainAlbedo}
                    color="#f6e9c4"
                    bumpMap={textures.neural}
                    bumpScale={0.018}
                    emissive={nerveEm.color}
                    emissiveIntensity={nerveEm.intensity}
                    roughness={0.28}
                    clearcoat={0.72}
                    transparent
                    opacity={internalOpacity}
                  />
                </mesh>
                {/* Flared Optic Lobe reaching compound eye */}
                <mesh
                  position={[side * radius * 2.05, 0.02, 0.02]}
                  rotation={[0, 0, side * Math.PI * 0.45]}
                  scale={[0.82, 1.35, 0.85]}
                >
                  <capsuleGeometry args={[radius * 0.48, radius * 0.9, 6, 10]} />
                  <meshPhysicalMaterial
                    color="#e7d49a"
                    roughness={0.36}
                    clearcoat={0.62}
                    transparent
                    opacity={internalOpacity}
                  />
                </mesh>
              </group>
            ))}
          </group>

          {/* Segmental Thoracic & Abdominal Ganglia + Lateral Nerves */}
          {gangliaPositions.slice(1).map((z, idx) => {
            const isThoracic = idx < 3;
            const gScale = isThoracic ? 1.15 : 0.78;
            return (
              <group key={`gang-${idx}`} position={[0, -0.15 * yScale, z]}>
                <mesh scale={[1.25 * gScale, 0.72 * gScale, 1.05 * gScale]}>
                  <sphereGeometry args={[radius * 0.78, 12, 10]} />
                  <meshPhysicalMaterial
                    color="#ebd79b"
                    bumpMap={textures.neural}
                    bumpScale={0.012}
                    emissive={nerveEm.color}
                    emissiveIntensity={nerveEm.intensity}
                    roughness={0.34}
                    clearcoat={0.62}
                    transparent
                    opacity={internalOpacity}
                  />
                </mesh>
                {/* Delicate paired lateral segmental nerve branches */}
                {[-1, 1].map((side) => (
                  <mesh
                    key={side}
                    position={[side * radius * 1.65, 0.02, 0]}
                    rotation={[0, 0, side * Math.PI * 0.46]}
                  >
                    <cylinderGeometry
                      args={[radius * 0.09, radius * 0.14, radius * 2.2, 6]}
                    />
                    <meshPhysicalMaterial
                      color="#dfd09f"
                      roughness={0.4}
                      transparent
                      opacity={internalOpacity * 0.78}
                    />
                  </mesh>
                ))}
              </group>
            );
          })}

          {/* Subtle travelling bioelectric action-potential impulses along ventral connectives */}
          <group ref={nerveImpulsesRef}>
            {[0, 1, 2].map((idx) => (
              <mesh key={`imp-${idx}`}>
                <sphereGeometry args={[radius * 0.34, 10, 8]} />
                <meshStandardMaterial
                  color="#fef08a"
                  emissive="#facc15"
                  emissiveIntensity={1.6}
                  transparent
                  opacity={internalOpacity * 0.85}
                />
              </mesh>
            ))}
          </group>
        </group>
      )}
    </group>
  );
}

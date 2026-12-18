"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { MeshSurfaceSampler } from "three/examples/jsm/math/MeshSurfaceSampler.js";

export interface FurRegion {
  /** Surface the hairs grow from (in the region's local space). */
  geometry: THREE.BufferGeometry;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: [number, number, number];
  count: number;
  /** Min / max strand length in world units. */
  length: [number, number];
  /** Strand root radius. */
  width: number;
  /** Random palette (used when no colorMap is supplied, or blended with it). */
  colors: string[];
  /** Optional canvas texture whose pixels tint each hair (e.g. bee abdomen bands). */
  colorMap?: THREE.Texture | null;
  /** 0..1 how much the colorMap overrides the palette. */
  colorMapMix?: number;
  /** Direction the coat is "combed" toward (hairs lean & curl toward it). */
  comb?: [number, number, number];
  /** 0 = hairs stand straight out of the surface, 1 = lie flat along the comb. */
  combStrength?: number;
  /** Random directional jitter. */
  jitter?: number;
  /** Bend of the strand toward the comb direction (0 = straight). */
  curl?: number;
  /** Discard samples (e.g. keep only the dorsal side). Receives region-space point & normal. */
  filter?: (p: THREE.Vector3, n: THREE.Vector3) => boolean;
  seed?: number;
}

interface SetaeFurProps {
  regions: FurRegion[];
  visible?: boolean;
  highlight?: "selected" | "hovered" | null;
  roughness?: number;
}

const STRAND_CURL = 1.85;

/** Soft tapered, gently curved strand with subtle root-to-tip depth shading. */
function createStrandGeometry(): THREE.BufferGeometry {
  const rings = [
    { y: 0, r: 1, shade: 0.72 },
    { y: 0.32, r: 0.76, shade: 0.86 },
    { y: 0.66, r: 0.45, shade: 0.98 },
    { y: 0.9, r: 0.18, shade: 1.04 },
  ];
  const sides = 3;
  const positions: number[] = [];
  const colors: number[] = [];
  const indices: number[] = [];

  rings.forEach((ring) => {
    // Curl along local +Z, expressed in strand-radius units (instance Z axis is scaled by width)
    const bend = STRAND_CURL * ring.y * ring.y;
    for (let s = 0; s < sides; s++) {
      const a = (s / sides) * Math.PI * 2;
      positions.push(
        Math.cos(a) * ring.r,
        ring.y,
        Math.sin(a) * ring.r + bend
      );
      colors.push(ring.shade, ring.shade, ring.shade);
    }
  });
  // Tip vertex
  const tipIndex = positions.length / 3;
  positions.push(0, 1, STRAND_CURL);
  colors.push(1.08, 1.08, 1.08);

  for (let r = 0; r < rings.length - 1; r++) {
    for (let s = 0; s < sides; s++) {
      const a = r * sides + s;
      const b = r * sides + ((s + 1) % sides);
      const c = (r + 1) * sides + s;
      const d = (r + 1) * sides + ((s + 1) % sides);
      indices.push(a, c, b, b, c, d);
    }
  }
  const last = (rings.length - 1) * sides;
  for (let s = 0; s < sides; s++) {
    indices.push(last + s, tipIndex, last + ((s + 1) % sides));
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function makeRand(seedInit: number) {
  let seed = seedInit;
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

function readTexturePixels(
  tex: THREE.Texture | null | undefined
): { data: Uint8ClampedArray; w: number; h: number } | null {
  const img = tex?.image as HTMLCanvasElement | HTMLImageElement | undefined;
  if (!img || !("width" in img) || !img.width) return null;
  try {
    const scratch = document.createElement("canvas");
    scratch.width = img.width;
    scratch.height = img.height;
    const ctx = scratch.getContext("2d", { willReadFrequently: true });
    if (!ctx) return null;
    ctx.drawImage(img, 0, 0);
    return {
      data: ctx.getImageData(0, 0, scratch.width, scratch.height).data,
      w: scratch.width,
      h: scratch.height,
    };
  } catch {
    return null;
  }
}

const NO_RAYCAST = () => null;

/**
 * Real 3D setae (insect hair) / pelage grown procedurally across any surface with
 * MeshSurfaceSampler. Each strand is individually oriented, combed, curled and tinted
 * so fuzzy specimens (honey bee, monarch, house fly…) read like macro photographs
 * instead of smooth clay.
 */
export function SetaeFur({
  regions,
  visible = true,
  highlight = null,
  roughness = 0.72,
}: SetaeFurProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const strandGeo = useMemo(() => createStrandGeometry(), []);
  const total = useMemo(
    () => regions.reduce((sum, r) => sum + r.count, 0),
    [regions]
  );

  useLayoutEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;

    const m = new THREE.Matrix4();
    const basis = new THREE.Matrix4();
    const regionMatrix = new THREE.Matrix4();
    const normalMatrix = new THREE.Matrix3();
    const p = new THREE.Vector3();
    const n = new THREE.Vector3();
    const uv = new THREE.Vector2();
    const dir = new THREE.Vector3();
    const comb = new THREE.Vector3();
    const side = new THREE.Vector3();
    const bendAxis = new THREE.Vector3();
    const color = new THREE.Color();
    const mapColor = new THREE.Color();
    const pos = new THREE.Vector3();
    const quat = new THREE.Quaternion();
    const scl = new THREE.Vector3();
    const euler = new THREE.Euler();

    let index = 0;

    regions.forEach((region, regionIdx) => {
      const rand = makeRand((region.seed ?? 1337) + regionIdx * 7919);
      const temp = new THREE.Mesh(region.geometry);
      const sampler = new MeshSurfaceSampler(temp).build();
      const pixels = readTexturePixels(region.colorMap);
      const palette = region.colors.map((c) => new THREE.Color(c));

      pos.set(...(region.position ?? [0, 0, 0]));
      euler.set(...(region.rotation ?? [0, 0, 0]));
      quat.setFromEuler(euler);
      scl.set(...(region.scale ?? [1, 1, 1]));
      regionMatrix.compose(pos, quat, scl);
      normalMatrix.getNormalMatrix(regionMatrix);

      comb.set(...(region.comb ?? [0, 0, -1])).normalize();
      const combStrength = region.combStrength ?? 0.45;
      const jitter = region.jitter ?? 0.25;
      const curl = region.curl ?? 0.35;

      let placed = 0;
      let attempts = 0;
      while (placed < region.count && attempts < region.count * 6) {
        attempts++;
        sampler.sample(p, n, undefined, uv);
        if (region.filter && !region.filter(p, n)) continue;

        p.applyMatrix4(regionMatrix);
        n.applyMatrix3(normalMatrix).normalize();

        // Hair direction: surface normal blended toward comb, plus organic jitter
        dir
          .copy(n)
          .multiplyScalar(1 - combStrength)
          .addScaledVector(comb, combStrength)
          .add(
            side.set(
              (rand() - 0.5) * jitter,
              (rand() - 0.5) * jitter,
              (rand() - 0.5) * jitter
            )
          );
        // Never grow into the body
        if (dir.dot(n) < 0.18) dir.addScaledVector(n, 0.18 - dir.dot(n));
        dir.normalize();

        // Local frame: Y = strand axis, Z = curl toward comb
        bendAxis.copy(comb).addScaledVector(dir, -comb.dot(dir));
        if (bendAxis.lengthSq() < 1e-5) bendAxis.set(rand() - 0.5, 0, rand() - 0.5);
        bendAxis.normalize();
        side.crossVectors(dir, bendAxis).normalize();

        const len =
          region.length[0] + rand() * (region.length[1] - region.length[0]);
        const w = region.width * (0.75 + rand() * 0.5);
        // Z scale drives curl amount (geometry curl is in radius units)
        const c = Math.max(0.45, (curl / 0.35) * (0.6 + rand() * 0.8));

        basis.makeBasis(
          side.multiplyScalar(w),
          dir.clone().multiplyScalar(len),
          bendAxis.multiplyScalar(w * c)
        );
        basis.setPosition(p.addScaledVector(n, -w * 0.5));
        m.copy(basis);
        mesh.setMatrixAt(index, m);

        // Tint
        color.copy(palette[Math.floor(rand() * palette.length)]);
        if (pixels) {
          const px = Math.min(
            pixels.w - 1,
            Math.max(0, Math.floor((((uv.x % 1) + 1) % 1) * pixels.w))
          );
          const py = Math.min(
            pixels.h - 1,
            Math.max(0, Math.floor((1 - (((uv.y % 1) + 1) % 1)) * pixels.h))
          );
          const o = (py * pixels.w + px) * 4;
          mapColor.setRGB(
            pixels.data[o] / 255,
            pixels.data[o + 1] / 255,
            pixels.data[o + 2] / 255,
            THREE.SRGBColorSpace
          );
          color.lerp(mapColor, region.colorMapMix ?? 0.8);
        }
        const v = 0.85 + rand() * 0.3;
        color.multiplyScalar(v);
        mesh.setColorAt(index, color);

        index++;
        placed++;
      }
    });

    // Collapse any unused instances
    m.makeScale(0, 0, 0);
    for (let i = index; i < total; i++) mesh.setMatrixAt(i, m);

    mesh.count = total;
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [regions, total]);

  useLayoutEffect(() => () => strandGeo.dispose(), [strandGeo]);

  return (
    <instancedMesh
      key={total}
      ref={meshRef}
      args={[strandGeo, undefined, Math.max(1, total)]}
      visible={visible}
      raycast={NO_RAYCAST}
      frustumCulled={false}
      receiveShadow
    >
      <meshStandardMaterial
        vertexColors
        roughness={roughness}
        metalness={0}
        emissive={
          highlight === "selected"
            ? "#c26d1f"
            : highlight === "hovered"
              ? "#d97706"
              : "#000000"
        }
        emissiveIntensity={highlight ? 0.35 : 0}
      />
    </instancedMesh>
  );
}

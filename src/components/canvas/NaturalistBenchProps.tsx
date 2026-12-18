"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import {
  ContactShadows,
  RoundedBox,
  Sparkles,
  useTexture,
} from "@react-three/drei";
import { ZoologySpecimen } from "@/data/insects";
import {
  createCurvedLimbGeometry,
  createNaturalHabitatGroundTexture,
} from "./insectTextures";

/** Real scanned CC0 surface textures (Poly Haven oak veneer + plaster, ambientCG cork). */
const PBR_TEXTURE_PATHS = {
  oakDiff: "/textures/oak_diff.jpg",
  oakNor: "/textures/oak_nor.jpg",
  oakRough: "/textures/oak_rough.jpg",
  corkDiff: "/textures/cork_diff.jpg",
  corkNor: "/textures/cork_nor.jpg",
  corkRough: "/textures/cork_rough.jpg",
  plasterDiff: "/textures/plaster_diff.jpg",
  plasterNor: "/textures/plaster_nor.jpg",
};

type PbrSet = {
  map: THREE.Texture;
  normalMap: THREE.Texture;
  roughnessMap?: THREE.Texture;
};

function tiled(
  tex: THREE.Texture,
  repeat: [number, number],
  srgb: boolean,
  rotation = 0
): THREE.Texture {
  const t = tex.clone();
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat[0], repeat[1]);
  t.rotation = rotation;
  t.center.set(0.5, 0.5);
  t.anisotropy = 8;
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.needsUpdate = true;
  return t;
}

function usePbrSurfaces() {
  const raw = useTexture(PBR_TEXTURE_PATHS);

  const surfaces = useMemo(() => {
    const make = (
      prefix: "oak" | "cork" | "plaster",
      repeat: [number, number],
      rotation = 0
    ): PbrSet => ({
      map: tiled(raw[`${prefix}Diff`], repeat, true, rotation),
      normalMap: tiled(raw[`${prefix}Nor`], repeat, false, rotation),
      roughnessMap:
        prefix === "plaster"
          ? undefined
          : tiled(raw[`${prefix}Rough`], repeat, false, rotation),
    });

    return {
      benchTop: make("oak", [3.2, 1.9]),
      shelf: make("oak", [1.2, 0.25]),
      stool: make("oak", [0.6, 0.55], Math.PI / 2),
      corkMat: make("cork", [1.6, 1.35]),
      corkSmall: make("cork", [0.25, 0.25]),
      wall: make("plaster", [5, 2.4]),
    };
  }, [raw]);

  useEffect(() => {
    return () => {
      Object.values(surfaces).forEach((s) => {
        s.map.dispose();
        s.normalMap.dispose();
        s.roughnessMap?.dispose();
      });
    };
  }, [surfaces]);

  return surfaces;
}

interface NaturalistBenchProps {
  specimen: ZoologySpecimen;
  biome: "terrestrial" | "marine" | "cellular";
  uvMode: boolean;
}

function createLeafGeometry(length: number, width: number): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(
    width * 0.65,
    length * 0.28,
    width * 0.55,
    length * 0.72,
    0,
    length
  );
  shape.bezierCurveTo(
    -width * 0.55,
    length * 0.72,
    -width * 0.65,
    length * 0.28,
    0,
    0
  );
  shape.closePath();

  const geo = new THREE.ShapeGeometry(shape, 18);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const t = y / Math.max(0.001, length);
    const z = Math.sin(t * Math.PI) * length * 0.14 - Math.abs(x) * 0.18;
    pos.setZ(i, z);
  }
  geo.computeVertexNormals();
  return geo;
}

function createStonewareTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#ece4d4";
    ctx.fillRect(0, 0, size, size);
    let seed = 4812;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < 650; i++) {
      ctx.fillStyle =
        rand() > 0.35
          ? "rgba(130, 112, 88, 0.28)"
          : "rgba(92, 76, 56, 0.36)";
      ctx.beginPath();
      ctx.arc(rand() * size, rand() * size, 0.6 + rand() * 1.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Dynamically paints a vintage archival Naturalist Field Specimen Card matching the active organism!
 */
function createDynamicFieldCardTexture(
  commonName: string,
  scientificName: string,
  orderLabel: string,
  accentHex: string
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 320;
  canvas.height = 400;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#faf6ec";
    ctx.fillRect(0, 0, 320, 400);

    // Double archival plate frame
    ctx.strokeStyle = "#d9d0bd";
    ctx.lineWidth = 6;
    ctx.strokeRect(12, 12, 296, 376);
    ctx.strokeStyle = "#e6dfd0";
    ctx.lineWidth = 2;
    ctx.strokeRect(22, 22, 276, 356);

    // Order header
    ctx.fillStyle = "#6e6858";
    ctx.font = "bold 13px monospace";
    ctx.textAlign = "center";
    ctx.fillText(orderLabel.toUpperCase(), 160, 56);

    // Common Name
    ctx.fillStyle = "#23211b";
    ctx.font = "bold 22px Georgia, serif";
    const shortName =
      commonName.length > 18 ? commonName.slice(0, 17) + "…" : commonName;
    ctx.fillText(shortName, 160, 88);

    // Latin Binomial
    ctx.fillStyle = "#4a5a2b";
    ctx.font = "italic 16px Georgia, serif";
    const shortSci =
      scientificName.length > 22
        ? scientificName.slice(0, 21) + "…"
        : scientificName;
    ctx.fillText(shortSci, 160, 114);

    // Delicate illustrated botanical medallion in center
    ctx.fillStyle = "#f2ecdd";
    ctx.beginPath();
    ctx.arc(160, 212, 66, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#dfd7c5";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Botanical olive sprig
    ctx.strokeStyle = "#4d6b32";
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(160, 268);
    ctx.quadraticCurveTo(155, 212, 160, 158);
    ctx.stroke();

    ctx.fillStyle = "#5c7d3b";
    [
      [136, 198, -0.5],
      [184, 188, 0.5],
      [138, 232, -0.45],
      [182, 222, 0.45],
    ].forEach(([x, y, rot]) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.beginPath();
      ctx.ellipse(0, 0, 20, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Species Accent Seal Dot
    ctx.fillStyle = accentHex;
    ctx.beginPath();
    ctx.arc(160, 174, 13, 0, Math.PI * 2);
    ctx.fill();

    // Fine catalog plate footer lines
    ctx.fillStyle = "#c2b9a5";
    ctx.fillRect(68, 314, 184, 3);
    ctx.fillStyle = "#8a8272";
    ctx.font = "11px monospace";
    ctx.fillText("ZOOLOGIA NATURAL BENCH", 160, 344);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Dynamically paints a brushed antique-brass museum specimen plaque engraved with the active species.
 */
function createBrassPlaqueTexture(
  commonName: string,
  scientificName: string
): THREE.CanvasTexture {
  const w = 512;
  const h = 112;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#c8a355");
    grad.addColorStop(0.5, "#dfc078");
    grad.addColorStop(1, "#a98238");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Fine horizontal brushed brass grain
    for (let y = 0; y < h; y += 2) {
      ctx.fillStyle =
        y % 4 === 0 ? "rgba(255,248,220,0.08)" : "rgba(65,45,12,0.07)";
      ctx.fillRect(0, y, w, 1);
    }

    // Recessed double engraved frame
    ctx.strokeStyle = "rgba(58, 38, 10, 0.72)";
    ctx.lineWidth = 3;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.strokeStyle = "rgba(255, 245, 210, 0.35)";
    ctx.lineWidth = 1;
    ctx.strokeRect(13, 13, w - 26, h - 26);

    // Corner slotted brass mounting screws
    [
      [26, 26],
      [w - 26, 26],
      [26, h - 26],
      [w - 26, h - 26],
    ].forEach(([sx, sy]) => {
      ctx.fillStyle = "#7a5b20";
      ctx.beginPath();
      ctx.arc(sx, sy, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#3a2708";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(sx - 4, sy - 2);
      ctx.lineTo(sx + 4, sy + 2);
      ctx.stroke();
    });

    // Engraved Binomial & Common Name
    ctx.textAlign = "center";
    ctx.fillStyle = "#2d1d06";
    ctx.font = "italic bold 31px Georgia, serif";
    const sci =
      scientificName.length > 26
        ? scientificName.slice(0, 25) + "…"
        : scientificName;
    ctx.fillText(sci, w / 2, 54);

    ctx.fillStyle = "#47310e";
    ctx.font = "bold 16px monospace";
    const common =
      commonName.length > 30
        ? commonName.slice(0, 29).toUpperCase() + "…"
        : commonName.toUpperCase();
    ctx.fillText(common, w / 2, 83);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

export function NaturalistBenchProps({
  specimen,
  biome,
  uvMode,
}: NaturalistBenchProps) {
  const grainsRef = useRef<THREE.InstancedMesh>(null);
  const pbr = usePbrSurfaces();

  const staticAssets = useMemo(() => {
    const stonewareTex = createStonewareTexture();

    const pitcherGeo = new THREE.LatheGeometry(
      [
        new THREE.Vector2(0.01, 0),
        new THREE.Vector2(0.56, 0),
        new THREE.Vector2(0.62, 0.25),
        new THREE.Vector2(0.54, 0.85),
        new THREE.Vector2(0.41, 1.38),
        new THREE.Vector2(0.45, 1.48),
        new THREE.Vector2(0.39, 1.48),
        new THREE.Vector2(0.36, 1.32),
      ],
      36
    );
    const spoutGeo = createCurvedLimbGeometry(
      [
        [0.44, 0.34, 0],
        [0.86, 0.68, 0],
        [1.18, 1.18, 0],
        [1.36, 1.44, 0],
      ],
      0.11,
      0.048,
      14,
      20
    );
    const handleGeo = createCurvedLimbGeometry(
      [
        [-0.38, 1.28, 0],
        [-0.78, 1.16, 0],
        [-0.84, 0.65, 0],
        [-0.52, 0.24, 0],
      ],
      0.048,
      0.048,
      12,
      20
    );

    const bowlGeo = new THREE.LatheGeometry(
      [
        new THREE.Vector2(0.01, 0),
        new THREE.Vector2(0.56, 0),
        new THREE.Vector2(0.84, 0.26),
        new THREE.Vector2(0.95, 0.62),
        new THREE.Vector2(0.96, 0.72),
        new THREE.Vector2(0.88, 0.72),
        new THREE.Vector2(0.84, 0.56),
        new THREE.Vector2(0.54, 0.14),
        new THREE.Vector2(0.01, 0.12),
      ],
      40
    );

    const oliveCupGeo = new THREE.LatheGeometry(
      [
        new THREE.Vector2(0.01, 0),
        new THREE.Vector2(0.24, 0),
        new THREE.Vector2(0.3, 0.44),
        new THREE.Vector2(0.33, 0.52),
        new THREE.Vector2(0.29, 0.52),
        new THREE.Vector2(0.26, 0.44),
        new THREE.Vector2(0.21, 0.08),
      ],
      28
    );

    const terracottaPotGeo = new THREE.LatheGeometry(
      [
        new THREE.Vector2(0.01, 0),
        new THREE.Vector2(0.36, 0),
        new THREE.Vector2(0.46, 0.78),
        new THREE.Vector2(0.52, 0.82),
        new THREE.Vector2(0.53, 1.04),
        new THREE.Vector2(0.45, 1.04),
        new THREE.Vector2(0.42, 0.84),
      ],
      36
    );

    // Turned walnut handle for vintage magnifying loupe
    const loupeHandleGeo = new THREE.LatheGeometry(
      [
        new THREE.Vector2(0.01, 0),
        new THREE.Vector2(0.06, 0.04),
        new THREE.Vector2(0.075, 0.26),
        new THREE.Vector2(0.055, 0.55),
        new THREE.Vector2(0.042, 0.72),
        new THREE.Vector2(0.01, 0.74),
      ],
      20
    );

    const tableLeafGeo = createLeafGeometry(0.5, 0.28);
    const swordLeafGeo = createLeafGeometry(1.5, 0.26);
    const monsteraLeafGeo = createLeafGeometry(1.25, 0.92);

    return {
      stonewareTex,
      pitcherGeo,
      spoutGeo,
      handleGeo,
      bowlGeo,
      oliveCupGeo,
      terracottaPotGeo,
      loupeHandleGeo,
      tableLeafGeo,
      swordLeafGeo,
      monsteraLeafGeo,
    };
  }, []);

  const habitatTex = useMemo(
    () => createNaturalHabitatGroundTexture(biome),
    [biome]
  );

  const fieldCardTex = useMemo(
    () =>
      createDynamicFieldCardTexture(
        specimen.commonName,
        specimen.scientificName,
        specimen.taxonomy.order,
        specimen.accentColor
      ),
    [
      specimen.commonName,
      specimen.scientificName,
      specimen.taxonomy.order,
      specimen.accentColor,
    ]
  );

  const brassPlaqueTex = useMemo(
    () =>
      createBrassPlaqueTexture(specimen.commonName, specimen.scientificName),
    [specimen.commonName, specimen.scientificName]
  );

  useEffect(() => {
    return () => {
      Object.values(staticAssets).forEach((item) => item.dispose());
    };
  }, [staticAssets]);

  useEffect(() => {
    return () => {
      habitatTex.dispose();
    };
  }, [habitatTex]);

  useEffect(() => {
    return () => {
      fieldCardTex.dispose();
    };
  }, [fieldCardTex]);

  useEffect(() => {
    return () => {
      brassPlaqueTex.dispose();
    };
  }, [brassPlaqueTex]);

  useEffect(() => {
    const mesh = grainsRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    let seed = 7331;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < 160; i++) {
      if (i < 85) {
        const angle = rand() * Math.PI * 2;
        const rad = 1.45 + rand() * 0.58;
        dummy.position.set(
          Math.cos(angle) * rad,
          0.082 + rand() * 0.015,
          -0.15 + Math.sin(angle) * rad * 0.82
        );
      } else {
        const angle = rand() * Math.PI * 2;
        const rad = Math.sqrt(rand()) * 0.74;
        dummy.position.set(
          3.95 + Math.cos(angle) * rad,
          0.56 + (1 - rad / 0.8) * 0.14 + rand() * 0.03,
          -0.85 + Math.sin(angle) * rad
        );
      }
      const s = 0.018 + rand() * 0.028;
      dummy.scale.set(s * 1.2, s * 0.7, s);
      dummy.rotation.set(rand() * 3, rand() * 3, rand() * 3);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, [biome]);

  return (
    <group position={[0, -1.05, 0]}>
      {/* Subtle Golden Sunlit Dust Motes drifting in the Morning Window Light */}
      {!uvMode && (
        <Sparkles
          count={22}
          scale={[7, 3.6, 5]}
          position={[-0.6, 2.2, 0]}
          size={1.35}
          speed={0.14}
          opacity={0.34}
          color="#fff6dd"
        />
      )}

      {/* Broad Sunlit Honey-Oak Workbench Tabletop + Solid Carpenter Apron */}
      <RoundedBox
        args={[20, 0.44, 12]}
        radius={0.07}
        smoothness={4}
        position={[0, -0.23, -0.6]}
        receiveShadow
      >
        <meshPhysicalMaterial
          {...pbr.benchTop}
          normalScale={[0.6, 0.6]}
          color={uvMode ? "#262b38" : "#f4e6d2"}
          roughness={0.85}
          metalness={0}
          clearcoat={uvMode ? 0 : 0.35}
          clearcoatRoughness={0.42}
        />
      </RoundedBox>
      {/* Solid Timber Under-Apron Beam */}
      <mesh position={[0, -0.68, 4.95]}>
        <boxGeometry args={[18, 0.52, 0.35]} />
        <meshStandardMaterial
          {...pbr.shelf}
          color={uvMode ? "#1c202c" : "#c9a57c"}
          roughness={0.9}
        />
      </mesh>

      {/* Textured Sunlit Limewash Plaster Studio Wall */}
      <mesh position={[0, 3.8, -5.8]} receiveShadow>
        <planeGeometry args={[32, 15]} />
        <meshStandardMaterial
          {...pbr.wall}
          normalScale={[0.8, 0.8]}
          color={uvMode ? "#111626" : "#efe4d2"}
          roughness={0.96}
          metalness={0}
        />
      </mesh>

      {/* Subtle Wooden Baseboard Molding along the Wall */}
      <mesh position={[0, 0.38, -5.72]} receiveShadow>
        <boxGeometry args={[30, 0.76, 0.12]} />
        <meshStandardMaterial
          color={uvMode ? "#151a28" : "#e3dac7"}
          roughness={0.86}
        />
      </mesh>

      {/* Architectural Window-Frame Shadow Caster (real diagonal sunlit window panes on wall!) */}
      {!uvMode && (
        <group position={[-4.5, 4.8, 3.2]} rotation={[0, 0.42, 0]}>
          <mesh position={[-1.4, 0, 0]} castShadow>
            <boxGeometry args={[0.35, 8.5, 0.1]} />
            <meshBasicMaterial colorWrite={false} depthWrite={false} />
          </mesh>
          <mesh position={[1.4, 0, 0]} castShadow>
            <boxGeometry args={[0.35, 8.5, 0.1]} />
            <meshBasicMaterial colorWrite={false} depthWrite={false} />
          </mesh>
          <mesh position={[0, 0.9, 0]} castShadow>
            <boxGeometry args={[6.5, 0.32, 0.1]} />
            <meshBasicMaterial colorWrite={false} depthWrite={false} />
          </mesh>
        </group>
      )}

      {/* WALL-MOUNTED NATURALIST OAK SHELF (Back-Left / Center-Back with Cast Brackets, Books & Glass Specimen Jars!) */}
      <group position={[-2.2, 3.95, -5.35]}>
        <RoundedBox
          args={[5.2, 0.16, 0.78]}
          radius={0.03}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            {...pbr.shelf}
            color={uvMode ? "#1e2430" : "#e0c49c"}
            roughness={0.85}
          />
        </RoundedBox>

        {/* Cast Antique-Brass L-Brackets anchoring the shelf to the plaster wall */}
        {[-1.95, 1.95].map((bx, bIdx) => (
          <group key={bIdx} position={[bx, -0.26, -0.18]}>
            <mesh position={[0, 0.16, 0.08]} castShadow>
              <boxGeometry args={[0.08, 0.05, 0.52]} />
              <meshStandardMaterial
                color={uvMode ? "#334155" : "#4a3f32"}
                roughness={0.48}
                metalness={0.72}
              />
            </mesh>
            <mesh position={[0, -0.06, -0.16]} castShadow>
              <boxGeometry args={[0.08, 0.48, 0.05]} />
              <meshStandardMaterial
                color={uvMode ? "#334155" : "#4a3f32"}
                roughness={0.48}
                metalness={0.72}
              />
            </mesh>
            <mesh position={[0, 0.02, -0.02]} rotation={[0.78, 0, 0]} castShadow>
              <boxGeometry args={[0.05, 0.42, 0.04]} />
              <meshStandardMaterial
                color={uvMode ? "#334155" : "#4a3f32"}
                roughness={0.48}
                metalness={0.72}
              />
            </mesh>
          </group>
        ))}

        {/* Stacked Cloth-Bound Zoology Field Volumes */}
        <group position={[-1.55, 0.18, 0]}>
          <RoundedBox args={[1.15, 0.18, 0.62]} radius={0.02} castShadow>
            <meshStandardMaterial
              color={uvMode ? "#1a261f" : "#4a5a2b"}
              roughness={0.88}
            />
          </RoundedBox>
          <RoundedBox
            args={[1.05, 0.16, 0.58]}
            radius={0.02}
            position={[0.04, 0.17, 0]}
            rotation={[0, 0.06, 0]}
            castShadow
          >
            <meshStandardMaterial
              color={uvMode ? "#331e18" : "#c56028"}
              roughness={0.88}
            />
          </RoundedBox>
          <RoundedBox
            args={[0.96, 0.14, 0.54]}
            radius={0.02}
            position={[-0.02, 0.32, 0]}
            rotation={[0, -0.05, 0]}
            castShadow
          >
            <meshStandardMaterial
              color={uvMode ? "#262c38" : "#ece4d2"}
              roughness={0.85}
            />
          </RoundedBox>
        </group>

        {/* Two Apothecary Glass Specimen Jars with Preserved Amber Fluid, Stems & Natural Cork Stoppers */}
        {[
          [0.35, 0.44, 0.04, 0.22, 0.72, "#d8a84a"],
          [0.98, 0.34, -0.04, 0.19, 0.52, "#b5853b"],
        ].map(([x, y, z, r, h, fluidHex], idx) => (
          <group key={idx} position={[x as number, y as number, z as number]}>
            {/* Preserved Amber Specimen Fluid */}
            <mesh position={[0, -(h as number) * 0.08, 0]}>
              <cylinderGeometry
                args={[(r as number) * 0.88, (r as number) * 0.9, (h as number) * 0.72, 20]}
              />
              <meshPhysicalMaterial
                color={uvMode ? "#0e7490" : (fluidHex as string)}
                roughness={0.14}
                clearcoat={0.8}
                transparent
                opacity={0.42}
              />
            </mesh>
            {/* Outer Blown Apothecary Glass Vessel */}
            <mesh castShadow>
              <cylinderGeometry
                args={[r as number, (r as number) * 1.04, h as number, 24]}
              />
              <meshPhysicalMaterial
                color={uvMode ? "#1e3a4c" : "#f4faf8"}
                roughness={0.05}
                clearcoat={1}
                clearcoatRoughness={0.05}
                ior={1.52}
                reflectivity={0.9}
                transparent
                opacity={0.34}
              />
            </mesh>
            {/* Blown Glass Lip Ring */}
            <mesh
              position={[0, (h as number) / 2, 0]}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <torusGeometry args={[(r as number) * 0.86, 0.022, 10, 24]} />
              <meshPhysicalMaterial
                color={uvMode ? "#38bdf8" : "#eef6f3"}
                roughness={0.08}
                clearcoat={1}
                transparent
                opacity={0.55}
              />
            </mesh>
            {/* Natural Cork Stopper */}
            <mesh position={[0, (h as number) / 2 + 0.06, 0]} castShadow>
              <cylinderGeometry
                args={[(r as number) * 0.74, (r as number) * 0.66, 0.14, 18]}
              />
              <meshStandardMaterial
                {...pbr.corkSmall}
                color={uvMode ? "#334155" : "#e8cfa8"}
                roughness={0.92}
              />
            </mesh>
          </group>
        ))}

        {/* Small Ceramic Bud Vase with Trailing Botanical Sprigs */}
        <group position={[1.95, 0.28, 0.02]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.14, 0.2, 0.42, 20]} />
            <meshPhysicalMaterial
              map={staticAssets.stonewareTex}
              color={uvMode ? "#1e2533" : "#ffffff"}
              roughness={0.55}
            />
          </mesh>
          {[
            [-0.12, 0.25, 0.1, 0.6, 0.4],
            [0.14, 0.22, 0.14, 0.85, -0.5],
            [0.02, 0.32, 0.08, 0.35, 0.1],
          ].map(([lx, ly, lz, rx, rz], li) => (
            <mesh
              key={li}
              geometry={staticAssets.tableLeafGeo}
              position={[lx, ly, lz]}
              rotation={[rx, 0, rz]}
            >
              <meshPhysicalMaterial
                side={THREE.DoubleSide}
                color={uvMode ? "#173321" : "#557a34"}
                roughness={0.55}
              />
            </mesh>
          ))}
        </group>
      </group>

      {/* Central Beveled Cork Specimen Mat */}
      <RoundedBox
        args={[4.5, 0.085, 3.8]}
        radius={0.04}
        smoothness={4}
        position={[0, 0.032, -0.15]}
        receiveShadow
        castShadow
      >
        <meshStandardMaterial
          {...pbr.corkMat}
          color={uvMode ? "#2c3345" : "#f2e2c8"}
          roughness={0.95}
          metalness={0}
        />
      </RoundedBox>

      {/* Habitat Micro-Ground Disc resting subtly on the Cork Mat */}
      <mesh position={[0, 0.078, -0.15]} receiveShadow>
        <cylinderGeometry args={[1.62, 1.72, 0.022, 64]} />
        <meshStandardMaterial
          map={habitatTex}
          color={uvMode ? "#334155" : "#ffffff"}
          roughness={biome === "cellular" ? 0.2 : 0.92}
          metalness={0}
        />
      </mesh>

      {/* Engraved Warm Brushed-Brass Museum Specimen Plaque (Updates Live per Species!) */}
      <group position={[0, 0.088, 1.56]} rotation={[-0.26, 0, 0]}>
        <RoundedBox
          args={[1.28, 0.048, 0.26]}
          radius={0.012}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color={uvMode ? "#475569" : "#b89044"}
            roughness={0.32}
            metalness={0.78}
          />
        </RoundedBox>
        <mesh position={[0, 0.025, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.22, 0.23]} />
          <meshStandardMaterial
            map={brassPlaqueTex}
            color={uvMode ? "#94a3b8" : "#ffffff"}
            roughness={0.34}
            metalness={0.68}
          />
        </mesh>
      </group>

      {/* Vintage Turned-Walnut & Brushed-Brass Magnifying Glass resting beside the Cork Mat */}
      <group
        position={[-2.62, 0.06, 1.55]}
        rotation={[0, 0.62, 0]}
      >
        {/* Brushed Brass Lens Bezel */}
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <torusGeometry args={[0.38, 0.036, 14, 32]} />
          <meshStandardMaterial
            color={uvMode ? "#64748b" : "#c49b4d"}
            roughness={0.28}
            metalness={0.84}
          />
        </mesh>
        {/* Brass Ferrule Collar joining Lens & Walnut Handle */}
        <mesh position={[0, 0, 0.41]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.056, 0.064, 0.11, 16]} />
          <meshStandardMaterial
            color={uvMode ? "#64748b" : "#c49b4d"}
            roughness={0.26}
            metalness={0.86}
          />
        </mesh>
        {/* Clear Optical Crown-Glass Lens */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.36, 0.36, 0.025, 28]} />
          <meshPhysicalMaterial
            color="#f0f9fd"
            roughness={0.03}
            clearcoat={1}
            clearcoatRoughness={0.03}
            ior={1.52}
            reflectivity={0.95}
            transparent
            opacity={0.32}
          />
        </mesh>
        {/* Turned Walnut Handle */}
        <mesh
          geometry={staticAssets.loupeHandleGeo}
          position={[0, 0, 0.44]}
          rotation={[Math.PI / 2, 0, 0]}
          castShadow
        >
          <meshPhysicalMaterial
            color={uvMode ? "#1e293b" : "#56331b"}
            roughness={0.42}
            clearcoat={0.35}
            clearcoatRoughness={0.32}
          />
        </mesh>
      </group>

      {/* Fine Stainless-Steel Entomology Pinning Forceps resting beside the Cork Mat */}
      <group position={[-2.92, 0.022, 0.62]} rotation={[0, -0.32, 0]}>
        {[-1, 1].map((side) => (
          <mesh
            key={side}
            position={[side * 0.028, 0, 0]}
            rotation={[0, side * 0.045, 0]}
            castShadow
          >
            <boxGeometry args={[0.014, 0.016, 1.18]} />
            <meshStandardMaterial
              color={uvMode ? "#64748b" : "#d7dde3"}
              roughness={0.22}
              metalness={0.92}
            />
          </mesh>
        ))}
        {/* Welded Posterior Spring Joint */}
        <mesh position={[0, 0, -0.58]} castShadow>
          <boxGeometry args={[0.056, 0.018, 0.14]} />
          <meshStandardMaterial
            color={uvMode ? "#64748b" : "#cdd4db"}
            roughness={0.26}
            metalness={0.9}
          />
        </mesh>
      </group>

      {/* Brass Precision Specimen Ruler resting along front-right of Cork Mat */}
      <group position={[2.68, 0.016, 1.38]} rotation={[0, -0.18, 0]}>
        <RoundedBox args={[1.38, 0.024, 0.19]} radius={0.006} castShadow receiveShadow>
          <meshStandardMaterial
            color={uvMode ? "#475569" : "#c69e50"}
            roughness={0.3}
            metalness={0.82}
          />
        </RoundedBox>
      </group>

      {/* Instanced Scattered Natural Granules */}
      {biome !== "cellular" && (
        <instancedMesh
          ref={grainsRef}
          args={[undefined, undefined, 160]}
          castShadow
          receiveShadow
        >
          <dodecahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color={
              uvMode
                ? "#1e293b"
                : biome === "marine"
                  ? "#cbbda0"
                  : "#523a23"
            }
            roughness={0.95}
          />
        </instancedMesh>
      )}

      {/* LEFT BENCH PROP: Lathe-Turned Matte Cream Pitcher + Dynamic Illustrated Species Plate */}
      <group position={[-4.25, 0, -1.25]} rotation={[0, 0.32, 0]}>
        <mesh geometry={staticAssets.pitcherGeo} castShadow receiveShadow>
          <meshPhysicalMaterial
            color={uvMode ? "#1f2433" : "#f0e8d6"}
            roughness={0.48}
            clearcoat={0.22}
          />
        </mesh>
        <mesh geometry={staticAssets.spoutGeo} castShadow>
          <meshPhysicalMaterial
            color={uvMode ? "#1f2433" : "#f0e8d6"}
            roughness={0.48}
            clearcoat={0.22}
          />
        </mesh>
        <mesh position={[1.42, 1.5, 0]} rotation={[0, 0, -0.78]} castShadow>
          <cylinderGeometry args={[0.16, 0.06, 0.14, 20]} />
          <meshPhysicalMaterial
            color={uvMode ? "#1f2433" : "#ece2cc"}
            roughness={0.5}
          />
        </mesh>
        <mesh geometry={staticAssets.handleGeo} castShadow>
          <meshPhysicalMaterial
            color={uvMode ? "#1f2433" : "#f0e8d6"}
            roughness={0.48}
            clearcoat={0.22}
          />
        </mesh>

        {/* Dynamic Species Archival Plate Card updating live per specimen! */}
        <mesh
          position={[1.05, 0.56, 0.82]}
          rotation={[-0.24, 0.26, 0.03]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[0.96, 1.18, 0.025]} />
          <meshStandardMaterial
            map={fieldCardTex}
            color={uvMode ? "#334155" : "#ffffff"}
            roughness={0.86}
          />
        </mesh>
      </group>

      {/* RIGHT BENCH PROPS: Hollow Speckled Stoneware Bowl + Soil Mound + Olive Cup + Curved Leaves */}
      <group position={[3.95, 0, -0.85]}>
        <mesh geometry={staticAssets.bowlGeo} castShadow receiveShadow>
          <meshPhysicalMaterial
            map={staticAssets.stonewareTex}
            color={uvMode ? "#1e2533" : "#ffffff"}
            roughness={0.62}
            clearcoat={0.18}
          />
        </mesh>
        <mesh position={[0, 0.48, 0]} scale={[0.82, 0.22, 0.82]} receiveShadow>
          <sphereGeometry args={[1, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
          <meshStandardMaterial
            color={
              uvMode
                ? "#1e293b"
                : biome === "marine"
                  ? "#cfc1a3"
                  : "#5a3f25"
            }
            roughness={0.96}
          />
        </mesh>
        <group position={[0.18, 0.78, 0.05]} rotation={[0.22, -0.45, 0.34]}>
          <RoundedBox args={[0.92, 0.16, 0.34]} radius={0.06} castShadow>
            <meshPhysicalMaterial
              map={staticAssets.stonewareTex}
              color={uvMode ? "#1e2533" : "#f2eadb"}
              roughness={0.55}
            />
          </RoundedBox>
        </group>

        <mesh
          geometry={staticAssets.oliveCupGeo}
          position={[-1.18, 0, 1.25]}
          castShadow
          receiveShadow
        >
          <meshPhysicalMaterial
            color={uvMode ? "#1b2824" : "#6b7b3e"}
            roughness={0.55}
            clearcoat={0.18}
          />
        </mesh>

        {[
          [-0.78, 0.02, 1.72, -Math.PI / 2 + 0.08, 0.65],
          [-0.45, 0.02, 1.56, -Math.PI / 2 + 0.1, 2.25],
          [-1.58, 0.02, 1.76, -Math.PI / 2 + 0.07, -0.9],
        ].map(([x, y, z, rx, ry], idx) => (
          <mesh
            key={idx}
            geometry={staticAssets.tableLeafGeo}
            position={[x, y, z]}
            rotation={[rx, 0, ry]}
            castShadow
            receiveShadow
          >
            <meshPhysicalMaterial
              side={THREE.DoubleSide}
              color={uvMode ? "#173321" : idx % 2 === 0 ? "#5a8034" : "#6a913d"}
              roughness={0.52}
              clearcoat={0.22}
            />
          </mesh>
        ))}
      </group>

      {/* BACK-RIGHT BACKGROUND: Oak Plant Stool + Terracotta Snake Plant + Lush Monstera Canopy */}
      <group position={[5.05, 0, -3.75]}>
        <RoundedBox
          args={[1.65, 1.48, 1.45]}
          radius={0.05}
          position={[0, 0.74, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            {...pbr.stool}
            color={uvMode ? "#1e2430" : "#ead2ab"}
            roughness={0.85}
          />
        </RoundedBox>
        <mesh
          geometry={staticAssets.terracottaPotGeo}
          position={[0, 1.48, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color={uvMode ? "#3b231b" : "#c65e26"}
            roughness={0.86}
          />
        </mesh>
        {[
          [-0.12, 2.38, 0.04, 0.08, 0.25, 0.12],
          [0.14, 2.38, -0.04, -0.06, 1.2, -0.14],
          [0.02, 2.4, 0.08, 0.04, 2.4, 0.04],
          [-0.16, 2.36, -0.08, -0.12, 3.8, 0.18],
          [0.18, 2.36, 0.08, 0.1, 5.1, -0.18],
        ].map(([x, y, z, rx, ry, rz], idx) => (
          <mesh
            key={idx}
            geometry={staticAssets.swordLeafGeo}
            position={[x, y, z]}
            rotation={[rx, ry, rz]}
            castShadow
          >
            <meshPhysicalMaterial
              side={THREE.DoubleSide}
              color={uvMode ? "#143023" : idx % 2 === 0 ? "#42632b" : "#557d36"}
              roughness={0.5}
              clearcoat={0.2}
            />
          </mesh>
        ))}

        {/* Lush Broad Tropical Monstera Leaves framing the right wall edge (exact Potting Bench detail!) */}
        <group position={[1.45, 1.25, -0.35]}>
          {[
            [0, 1.65, 0.4, 0.42, -0.65, 0.35],
            [-0.45, 2.2, 0.15, 0.28, -0.9, 0.55],
            [0.32, 2.6, 0.25, 0.18, -0.45, 0.22],
            [-0.25, 1.15, 0.55, 0.65, -0.8, 0.45],
            [0.25, 3.15, 0.05, 0.12, -0.6, 0.32],
          ].map(([x, y, z, rx, ry, rz], idx) => (
            <mesh
              key={idx}
              geometry={staticAssets.monsteraLeafGeo}
              position={[x, y, z]}
              rotation={[rx, ry, rz]}
              castShadow
            >
              <meshPhysicalMaterial
                side={THREE.DoubleSide}
                color={
                  uvMode ? "#12291c" : idx % 2 === 0 ? "#3b6127" : "#4b7532"
                }
                roughness={0.42}
                clearcoat={0.32}
              />
            </mesh>
          ))}
        </group>
      </group>

      {/* Soft Realistic Daylight Contact Shadows */}
      <ContactShadows
        position={[0, 0.092, -0.15]}
        opacity={uvMode ? 0.55 : 0.42}
        scale={8.8}
        blur={2.1}
        far={3.8}
        color="#362819"
      />
    </group>
  );
}

"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import {
  createAirfoilWingGeometry,
  createBearFurTexture,
  createChitinBumpTexture,
  createCobraScaleTexture,
  createCurvedLimbGeometry,
  createDolphinSkinTexture,
  createFrogSkinTexture,
  createHydraTissueTexture,
  createOctopusSkinTexture,
  createPrawnShellTexture,
  createRuiScaleTexture,
  createSharkSkinTexture,
  createTigerFurTexture,
  createTroutSkinTexture,
  createTurtleShellTexture,
} from "./insectTextures";
import { OrganLayers } from "@/store/useEntomologyStore";
import { AnimalInternalOrgans } from "./AnimalInternalOrgans";
import { FurRegion, SetaeFur } from "./SetaeFur";

interface ProceduralZoologySpecimenProps {
  specimenId: string;
  selectedMeshId: string | null;
  hoveredMeshId: string | null;
  explodedView: boolean;
  xrayOpacity: number;
  forceOrgansVisible?: boolean;
  liveMotion: boolean;
  motionSpeed?: number;
  hibernationMode?: boolean;
  organLayers?: OrganLayers;
  uvMode: boolean;
  onSelectMesh: (meshId: string) => void;
  onHoverMesh: (meshId: string | null) => void;
}

const NO_RAYCAST = () => null;

export function ProceduralZoologySpecimen({
  specimenId,
  selectedMeshId,
  hoveredMeshId,
  explodedView,
  xrayOpacity,
  forceOrgansVisible = false,
  liveMotion,
  motionSpeed = 1,
  hibernationMode = false,
  organLayers,
  uvMode,
  onSelectMesh,
  onHoverMesh,
}: ProceduralZoologySpecimenProps) {
  const rootRef = useRef<THREE.Group>(null);
  const animGroupRef = useRef<THREE.Group>(null);
  const secondaryAnimRef = useRef<THREE.Group>(null);
  const starfishOssiclesRef = useRef<THREE.InstancedMesh>(null);

  const textures = useMemo(() => {
    const chitinBump = createChitinBumpTexture("chitin");
    const spinyBump = createChitinBumpTexture("spiny");
    const fuzzyBump = createChitinBumpTexture("fuzzy");
    const turtleShell =
      specimenId === "chelonia-mydas" ? createTurtleShellTexture() : null;
    const octopusSkin =
      specimenId === "octopus-vulgaris" ? createOctopusSkinTexture() : null;
    const troutSkin =
      specimenId === "salvelinus-malma" ? createTroutSkinTexture() : null;
    const bearFur =
      specimenId === "ursus-arctos" ? createBearFurTexture() : null;
    const frogSkin =
      specimenId === "agalychnis-callidryas" ? createFrogSkinTexture() : null;
    const sharkSkin =
      specimenId === "carcharodon-carcharias" ? createSharkSkinTexture() : null;
    const tigerFur =
      specimenId === "panthera-tigris" ? createTigerFurTexture() : null;
    const cobraScale =
      specimenId === "ophiophagus-hannah" ? createCobraScaleTexture() : null;
    const dolphinSkin =
      specimenId === "tursiops-truncatus" ? createDolphinSkinTexture() : null;
    const prawnShell =
      specimenId === "macrobrachium-rosenbergii" ? createPrawnShellTexture() : null;
    const ruiScale =
      specimenId === "labeo-rohita" ? createRuiScaleTexture() : null;
    const hydraTissue =
      specimenId === "hydra-vulgaris" ? createHydraTissueTexture() : null;
    return {
      chitinBump,
      spinyBump,
      fuzzyBump,
      turtleShell,
      octopusSkin,
      troutSkin,
      bearFur,
      frogSkin,
      sharkSkin,
      tigerFur,
      cobraScale,
      dolphinSkin,
      prawnShell,
      ruiScale,
      hydraTissue,
    };
  }, [specimenId]);

  // Sculpted Octopus sinuous arm TubeGeometries
  const octopusArmGeos = useMemo(() => {
    if (specimenId !== "octopus-vulgaris") return null;
    return Array.from({ length: 8 }, (_, idx) => {
      const angle = (idx / 8) * Math.PI * 2;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(cos * 0.25, 0.05, sin * 0.25),
        new THREE.Vector3(cos * 0.85, -0.35, sin * 0.85),
        new THREE.Vector3(cos * 1.48 + sin * 0.28, -0.58, sin * 1.48 - cos * 0.28),
        new THREE.Vector3(cos * 1.92 - sin * 0.22, -0.42, sin * 1.92 + cos * 0.22),
        new THREE.Vector3(cos * 2.18, -0.22, sin * 2.18),
      ]);
      const geo = new THREE.TubeGeometry(curve, 26, 0.12, 10, false);
      // Taper radius along arm from base to tip
      const pos = geo.attributes.position;
      const v = new THREE.Vector3();
      const center = new THREE.Vector3();
      for (let i = 0; i < pos.count; i++) {
        const ringIndex = Math.floor(i / 11);
        const t = ringIndex / 26;
        curve.getPointAt(Math.min(1, t), center);
        v.fromBufferAttribute(pos, i).sub(center);
        const taper = 1 - t * 0.78;
        v.multiplyScalar(taper).add(center);
        pos.setXYZ(i, v.x, v.y, v.z);
      }
      geo.computeVertexNormals();
      return { geo, curve, angle };
    });
  }, [specimenId]);

  // Sculpted Shark fusiform torpedo body LatheGeometry
  const sharkBodyGeo = useMemo(() => {
    if (specimenId !== "carcharodon-carcharias") return null;
    const pts: THREE.Vector2[] = [
      new THREE.Vector2(0.01, -2.35), // tail peduncle tip
      new THREE.Vector2(0.11, -1.9),
      new THREE.Vector2(0.24, -1.35),
      new THREE.Vector2(0.42, -0.65),
      new THREE.Vector2(0.56, 0.1), // widest dorsal trunk
      new THREE.Vector2(0.55, 0.75),
      new THREE.Vector2(0.46, 1.35),
      new THREE.Vector2(0.32, 1.85),
      new THREE.Vector2(0.14, 2.25),
      new THREE.Vector2(0.01, 2.48), // pointed snout
    ];
    const geo = new THREE.LatheGeometry(pts, 32);
    geo.rotateX(Math.PI / 2);
    geo.scale(0.95, 1.05, 1);
    geo.computeVertexNormals();
    return geo;
  }, [specimenId]);

  // Curved organic Emperor Scorpion walking legs & gracefully arched metasoma tail
  const scorpionGeos = useMemo(() => {
    if (specimenId !== "pandinus-imperator") return null;
    const legGeos: THREE.BufferGeometry[] = [];
    const legZ = [0.68, 0.36, 0.04, -0.28];
    for (let i = 0; i < legZ.length; i++) {
      const z = legZ[i];
      for (const side of [-1, 1]) {
        legGeos.push(
          createCurvedLimbGeometry(
            [
              [side * 0.44, 0.04, z],
              [side * 0.88, 0.14, z - i * 0.08],
              [side * 1.15, -0.42, z - i * 0.14],
              [side * 1.24, -1.04, z - i * 0.2],
            ],
            0.068,
            0.022,
            10,
            20
          )
        );
      }
    }
    const tailGeo = createCurvedLimbGeometry(
      [
        [0, 0.16, -0.95],
        [0, 0.36, -1.52],
        [0, 0.88, -1.72],
        [0, 1.38, -1.42],
        [0, 1.54, -0.96],
      ],
      0.21,
      0.1,
      14,
      30
    );
    return { legGeos, tailGeo };
  }, [specimenId]);

  // Dolly Varden Trout streamlined LatheGeometry body
  const troutBodyGeo = useMemo(() => {
    if (specimenId !== "salvelinus-malma") return null;
    const pts: THREE.Vector2[] = [
      new THREE.Vector2(0.01, -1.9),
      new THREE.Vector2(0.09, -1.55),
      new THREE.Vector2(0.22, -1.05),
      new THREE.Vector2(0.36, -0.35),
      new THREE.Vector2(0.41, 0.25),
      new THREE.Vector2(0.38, 0.85),
      new THREE.Vector2(0.28, 1.38),
      new THREE.Vector2(0.14, 1.72),
      new THREE.Vector2(0.01, 1.88),
    ];
    const geo = new THREE.LatheGeometry(pts, 32);
    geo.rotateX(Math.PI / 2);
    geo.scale(0.66, 1.05, 1);
    geo.computeVertexNormals();
    return geo;
  }, [specimenId]);

  // Secretary Bird graceful curved neck, curved scaly legs, sweeping feathered wings & crest plumes
  const birdGeos = useMemo(() => {
    if (specimenId !== "sagittarius-serpentarius") return null;
    const neckGeo = createCurvedLimbGeometry(
      [
        [0, 0.78, 0.42],
        [0, 1.12, 0.56],
        [0, 1.48, 0.62],
        [0, 1.66, 0.68],
      ],
      0.17,
      0.11,
      14,
      20
    );
    const wingGeo = createAirfoilWingGeometry(1.75, 0.72, 0.14);
    const primaryTipGeo = createAirfoilWingGeometry(0.75, 0.44, 0.06);
    const legGeo = createCurvedLimbGeometry(
      [
        [0, 0.0, 0.02],
        [0, -0.58, -0.06],
        [0, -1.36, 0.06],
      ],
      0.044,
      0.026,
      10,
      18
    );
    return { neckGeo, wingGeo, primaryTipGeo, legGeo };
  }, [specimenId]);

  // Sculpted organic Bear continuous torso + curved plantigrade legs (no cartoon capsule sticks!)
  const bearGeos = useMemo(() => {
    if (specimenId !== "ursus-arctos") return null;
    const bodyPts: THREE.Vector2[] = [
      new THREE.Vector2(0.02, -1.52),
      new THREE.Vector2(0.48, -1.3),
      new THREE.Vector2(0.68, -0.82),
      new THREE.Vector2(0.74, -0.15),
      new THREE.Vector2(0.76, 0.48),
      new THREE.Vector2(0.62, 0.96),
      new THREE.Vector2(0.42, 1.24),
      new THREE.Vector2(0.02, 1.32),
    ];
    const bodyGeo = new THREE.LatheGeometry(bodyPts, 32);
    bodyGeo.rotateX(Math.PI / 2);
    bodyGeo.scale(0.92, 0.96, 1);
    bodyGeo.computeVertexNormals();

    const foreLegGeo = createCurvedLimbGeometry(
      [
        [0, 0.12, 0],
        [0, -0.35, 0.08],
        [0, -0.88, 0.02],
        [0, -1.04, 0.16],
      ],
      0.24,
      0.16,
      14,
      20
    );
    const hindLegGeo = createCurvedLimbGeometry(
      [
        [0, 0.16, 0],
        [0, -0.32, -0.14],
        [0, -0.86, -0.06],
        [0, -1.04, 0.12],
      ],
      0.27,
      0.16,
      14,
      20
    );
    const humpGeo = new THREE.SphereGeometry(1, 24, 20);
    const craniumGeo = new THREE.SphereGeometry(1, 24, 20);
    return { bodyGeo, foreLegGeo, hindLegGeo, humpGeo, craniumGeo };
  }, [specimenId]);

  // Swept curved organic hydrofoil Shark / Trout fin geometry (replaces pyramid cones!)
  const sweptFinGeo = useMemo(() => {
    if (
      specimenId !== "carcharodon-carcharias" &&
      specimenId !== "salvelinus-malma"
    ) {
      return null;
    }
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.bezierCurveTo(0.18, 0.52, 0.42, 0.88, 0.56, 1.05);
    shape.bezierCurveTo(0.32, 0.72, 0.24, 0.36, 0.38, 0.02);
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.055,
      bevelEnabled: true,
      bevelThickness: 0.022,
      bevelSize: 0.018,
      bevelSegments: 4,
    });
    geo.translate(-0.2, 0, -0.028);
    geo.rotateY(Math.PI / 2);
    geo.computeVertexNormals();
    return geo;
  }, [specimenId]);

  // Sculpted organic Red-Eyed Tree Frog crouching body & curved limbs
  const frogGeos = useMemo(() => {
    if (specimenId !== "agalychnis-callidryas") return null;
    const pts: THREE.Vector2[] = [
      new THREE.Vector2(0.02, -0.95),
      new THREE.Vector2(0.36, -0.78),
      new THREE.Vector2(0.56, -0.3),
      new THREE.Vector2(0.58, 0.2),
      new THREE.Vector2(0.52, 0.62),
      new THREE.Vector2(0.38, 0.92),
      new THREE.Vector2(0.18, 1.08),
      new THREE.Vector2(0.02, 1.14),
    ];
    const torsoGeo = new THREE.LatheGeometry(pts, 30);
    torsoGeo.rotateX(Math.PI / 2);
    torsoGeo.scale(1.0, 0.72, 1.0);
    torsoGeo.computeVertexNormals();

    const foreGeos = [-1, 1].map((side) =>
      createCurvedLimbGeometry(
        [
          [side * 0.44, 0.02, 0.56],
          [side * 0.62, -0.18, 0.7],
          [side * 0.68, -0.52, 0.84],
        ],
        0.088,
        0.056,
        12,
        18
      )
    );
    const hindGeos = [-1, 1].map((side) =>
      createCurvedLimbGeometry(
        [
          [side * 0.36, -0.02, -0.58],
          [side * 0.86, 0.08, -0.78],
          [side * 0.94, -0.26, -0.34],
          [side * 1.02, -0.54, -0.08],
        ],
        0.15,
        0.064,
        12,
        24,
        0.03
      )
    );
    return { torsoGeo, foreGeos, hindGeos };
  }, [specimenId]);

  // Calcareous Sponge (Scypha) hollow vase LatheGeometry
  const spongeGeo = useMemo(() => {
    if (specimenId !== "scypha-sponge") return null;
    const pts: THREE.Vector2[] = [
      new THREE.Vector2(0.02, -0.82),
      new THREE.Vector2(0.28, -0.78),
      new THREE.Vector2(0.42, -0.42),
      new THREE.Vector2(0.56, 0.25),
      new THREE.Vector2(0.54, 0.85),
      new THREE.Vector2(0.38, 1.24),
      new THREE.Vector2(0.32, 1.28),
      new THREE.Vector2(0.24, 1.22),
      new THREE.Vector2(0.22, -0.5),
      new THREE.Vector2(0.02, -0.58),
    ];
    const geo = new THREE.LatheGeometry(pts, 32);
    geo.computeVertexNormals();
    return geo;
  }, [specimenId]);

  // Liver Fluke (Fasciola hepatica) dorsoventrally flattened leaf-like body ExtrudeGeometry
  const flukeGeo = useMemo(() => {
    if (specimenId !== "fasciola-hepatica") return null;
    const shape = new THREE.Shape();
    shape.moveTo(0, 1.55); // Anterior cephalic cone tip
    shape.bezierCurveTo(0.18, 1.48, 0.24, 1.15, 0.56, 0.95); // Shoulders
    shape.bezierCurveTo(0.88, 0.65, 0.82, -0.45, 0.36, -1.25);
    shape.bezierCurveTo(0.15, -1.55, -0.15, -1.55, -0.36, -1.25);
    shape.bezierCurveTo(-0.82, -0.45, -0.88, 0.65, -0.56, 0.95);
    shape.bezierCurveTo(-0.24, 1.15, -0.18, 1.48, 0, 1.55);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.08,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.04,
      bevelSegments: 4,
    });
    geo.rotateX(-Math.PI / 2);
    geo.computeVertexNormals();
    return geo;
  }, [specimenId]);

  // Roundworm (Ascaris) smooth unsegmented cylindrical S-coiled TubeGeometry
  const ascarisGeo = useMemo(() => {
    if (specimenId !== "ascaris-lumbricoides") return null;
    return createCurvedLimbGeometry(
      [
        [1.18, 0.12, 0.96],
        [0.75, 0.2, 0.32],
        [-0.08, 0.18, 0.68],
        [-0.78, 0.16, 0.05],
        [-0.42, 0.14, -0.78],
        [-1.08, 0.1, -0.88],
        [-1.18, 0.06, -0.68],
      ],
      0.045,
      0.036,
      16,
      64,
      0.115
    );
  }, [specimenId]);

  // Earthworm (Metaphire posthuma) curved metameric ring-segmented body (real annuli grooves!)
  const earthwormGeos = useMemo(() => {
    if (specimenId !== "metaphire-posthuma") return null;
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.1, 1.64),
      new THREE.Vector3(0.08, 0.12, 0.95),
      new THREE.Vector3(0.02, 0.12, 0.25),
      new THREE.Vector3(-0.18, 0.1, -0.55),
      new THREE.Vector3(-0.12, 0.09, -1.35),
      new THREE.Vector3(0.05, 0.08, -1.95),
    ]);
    const tubularSegs = 120;
    const radialSegs = 16;
    const geo = new THREE.TubeGeometry(curve, tubularSegs, 1, radialSegs, false);
    const pos = geo.attributes.position;
    const v = new THREE.Vector3();
    const center = new THREE.Vector3();

    for (let i = 0; i < pos.count; i++) {
      const ringIdx = Math.floor(i / (radialSegs + 1));
      const t = Math.min(1, ringIdx / tubularSegs);
      curve.getPointAt(t, center);
      v.fromBufferAttribute(pos, i).sub(center);
      const ends =
        Math.sin(Math.min(1, t * 9) * (Math.PI / 2)) *
        Math.sin(Math.min(1, (1 - t) * 8) * (Math.PI / 2));
      // Crisp ring-like annuli (true metamerism!) except smooth clitellum band around t=0.26..0.34
      const inClitellum = t > 0.24 && t < 0.34;
      const ringGroove = inClitellum
        ? 1.12
        : 1 - 0.09 * Math.abs(Math.sin(t * 44 * Math.PI));
      const radius = Math.max(0.015, 0.185 * ends * ringGroove);
      v.multiplyScalar(radius).add(center);
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    geo.computeVertexNormals();
    return { bodyGeo: geo, curve };
  }, [specimenId]);

  // Sleek Royal Bengal Tiger sculpted athletic feline body, digitigrade legs & curved tail
  const tigerGeos = useMemo(() => {
    if (specimenId !== "panthera-tigris") return null;
    const pts: THREE.Vector2[] = [
      new THREE.Vector2(0.02, -1.45),
      new THREE.Vector2(0.36, -1.24),
      new THREE.Vector2(0.49, -0.78),
      new THREE.Vector2(0.52, -0.18),
      new THREE.Vector2(0.59, 0.45), // powerful deep felid chest
      new THREE.Vector2(0.54, 0.96),
      new THREE.Vector2(0.36, 1.24),
      new THREE.Vector2(0.02, 1.32),
    ];
    const bodyGeo = new THREE.LatheGeometry(pts, 32);
    bodyGeo.rotateX(Math.PI / 2);
    bodyGeo.scale(0.86, 0.96, 1);
    bodyGeo.computeVertexNormals();

    const foreLegGeo = createCurvedLimbGeometry(
      [
        [0, 0.14, 0],
        [0, -0.32, 0.08],
        [0, -0.78, -0.02],
        [0, -1.04, 0.12],
      ],
      0.19,
      0.11,
      14,
      20
    );
    const hindLegGeo = createCurvedLimbGeometry(
      [
        [0, 0.16, 0],
        [0, -0.28, -0.22],
        [0, -0.72, -0.18],
        [0, -1.04, 0.06],
      ],
      0.22,
      0.11,
      14,
      20
    );
    const tailGeo = createCurvedLimbGeometry(
      [
        [0, 0.48, -1.35],
        [0.06, 0.34, -1.85],
        [0.14, 0.38, -2.35],
        [0.1, 0.62, -2.68],
      ],
      0.088,
      0.042,
      12,
      24
    );
    const craniumGeo = new THREE.SphereGeometry(1, 24, 20);
    return { bodyGeo, foreLegGeo, hindLegGeo, tailGeo, craniumGeo };
  }, [specimenId]);

  const tigerFurRegions = useMemo<{
    torso: FurRegion[];
    head: FurRegion[];
  } | null>(() => {
    if (specimenId !== "panthera-tigris" || !tigerGeos) return null;
    return {
      torso: [
        {
          geometry: tigerGeos.bodyGeo,
          position: [0, 0.42, 0],
          count: 2600,
          length: [0.042, 0.078],
          width: 0.0072,
          colors: ["#df7c24", "#1b1714", "#f2e2c8", "#c86218"],
          colorMap: textures.tigerFur,
          colorMapMix: 0.9,
          comb: [0, -0.3, -0.94],
          combStrength: 0.84,
          jitter: 0.15,
          curl: 0.16,
          seed: 7717,
        },
      ],
      head: [
        {
          geometry: tigerGeos.craniumGeo,
          position: [0, 0.64, 1.38],
          scale: [0.39, 0.36, 0.41],
          count: 680,
          length: [0.032, 0.062],
          width: 0.0065,
          colors: ["#e07e26", "#f5e8d2", "#1b1714"],
          colorMap: textures.tigerFur,
          colorMapMix: 0.85,
          comb: [0, 0.0, -1],
          combStrength: 0.82,
          jitter: 0.16,
          curl: 0.16,
          filter: (p) => p.z < 0.65,
          seed: 7729,
        },
      ],
    };
  }, [specimenId, tigerGeos, textures.tigerFur]);

  // Sculpted King Cobra S-coiled serpentine body + flared cervical threat hood
  const cobraGeos = useMemo(() => {
    if (specimenId !== "ophiophagus-hannah") return null;
    const bodyGeo = createCurvedLimbGeometry(
      [
        [0, 1.15, 0.68],
        [0, 0.86, 0.56],
        [0, 0.44, 0.36],
        [0.18, -0.14, 0.18],
        [0.72, -0.34, -0.12],
        [0.42, -0.38, -0.82],
        [-0.45, -0.38, -0.88],
        [-0.92, -0.38, -0.25],
        [-0.52, -0.4, 0.45],
        [0.18, -0.42, 0.82],
        [0.82, -0.43, 0.52],
        [1.18, -0.44, -0.18],
      ],
      0.13,
      0.028,
      16,
      72,
      0.045
    );
    const hoodShape = new THREE.Shape();
    hoodShape.moveTo(0, -0.45);
    hoodShape.bezierCurveTo(0.46, -0.32, 0.54, 0.16, 0.24, 0.44);
    hoodShape.bezierCurveTo(0.08, 0.54, -0.08, 0.54, -0.24, 0.44);
    hoodShape.bezierCurveTo(-0.54, 0.16, -0.46, -0.32, 0, -0.45);
    hoodShape.closePath();
    const hoodGeo = new THREE.ExtrudeGeometry(hoodShape, {
      depth: 0.075,
      bevelEnabled: true,
      bevelThickness: 0.032,
      bevelSize: 0.028,
      bevelSegments: 4,
    });
    hoodGeo.translate(0, 0, -0.038);
    hoodGeo.computeVertexNormals();
    return { bodyGeo, hoodGeo };
  }, [specimenId]);

  // Sculpted Bottlenose Dolphin fusiform cetacean body, falcate dorsal fin, flippers & horizontal tail flukes
  const dolphinGeos = useMemo(() => {
    if (specimenId !== "tursiops-truncatus") return null;
    const pts: THREE.Vector2[] = [
      new THREE.Vector2(0.01, -2.2),
      new THREE.Vector2(0.11, -1.8),
      new THREE.Vector2(0.24, -1.25),
      new THREE.Vector2(0.42, -0.55),
      new THREE.Vector2(0.51, 0.2),
      new THREE.Vector2(0.48, 0.85),
      new THREE.Vector2(0.39, 1.32), // acoustic melon forehead bulge
      new THREE.Vector2(0.19, 1.62), // sharp melon-to-rostrum step
      new THREE.Vector2(0.12, 2.02),
      new THREE.Vector2(0.02, 2.25), // bottlenose beak tip
    ];
    const bodyGeo = new THREE.LatheGeometry(pts, 36);
    bodyGeo.rotateX(Math.PI / 2);
    bodyGeo.scale(0.88, 1.0, 1);
    bodyGeo.computeVertexNormals();

    // Falcate dorsal fin
    const dShape = new THREE.Shape();
    dShape.moveTo(0, 0);
    dShape.bezierCurveTo(0.14, 0.36, 0.34, 0.62, 0.52, 0.68);
    dShape.bezierCurveTo(0.32, 0.42, 0.28, 0.16, 0.46, 0);
    dShape.closePath();
    const dorsalGeo = new THREE.ExtrudeGeometry(dShape, {
      depth: 0.055,
      bevelEnabled: true,
      bevelThickness: 0.022,
      bevelSize: 0.018,
      bevelSegments: 4,
    });
    dorsalGeo.translate(-0.22, 0, -0.028);
    dorsalGeo.rotateY(Math.PI / 2);
    dorsalGeo.computeVertexNormals();

    // Swept hydrofoil pectoral flipper
    const fShape = new THREE.Shape();
    fShape.moveTo(0, 0);
    fShape.bezierCurveTo(0.26, 0.14, 0.64, 0.05, 0.92, -0.18);
    fShape.bezierCurveTo(0.62, -0.24, 0.24, -0.2, 0, -0.12);
    fShape.closePath();
    const flipperGeo = new THREE.ExtrudeGeometry(fShape, {
      depth: 0.04,
      bevelEnabled: true,
      bevelThickness: 0.018,
      bevelSize: 0.014,
      bevelSegments: 3,
    });
    flipperGeo.translate(0, 0, -0.02);
    flipperGeo.computeVertexNormals();

    // Horizontal tail flukes (iconic cetacean horizontal plane!)
    const flShape = new THREE.Shape();
    flShape.moveTo(0, 0.16);
    flShape.bezierCurveTo(0.28, 0.12, 0.68, -0.04, 0.88, -0.28);
    flShape.bezierCurveTo(0.52, -0.26, 0.16, -0.14, 0, -0.06);
    flShape.bezierCurveTo(-0.16, -0.14, -0.52, -0.26, -0.88, -0.28);
    flShape.bezierCurveTo(-0.68, -0.04, -0.28, 0.12, 0, 0.16);
    flShape.closePath();
    const flukeGeo = new THREE.ExtrudeGeometry(flShape, {
      depth: 0.036,
      bevelEnabled: true,
      bevelThickness: 0.016,
      bevelSize: 0.012,
      bevelSegments: 3,
    });
    flukeGeo.rotateX(Math.PI / 2);
    flukeGeo.computeVertexNormals();

    return { bodyGeo, dorsalGeo, flipperGeo, flukeGeo };
  }, [specimenId]);

  // Sculpted Giant Freshwater Prawn (Macrobrachium rosenbergii) decapod crustacean
  const prawnGeos = useMemo(() => {
    if (specimenId !== "macrobrachium-rosenbergii") return null;
    const cPts: THREE.Vector2[] = [
      new THREE.Vector2(0.02, -0.25),
      new THREE.Vector2(0.36, -0.12),
      new THREE.Vector2(0.41, 0.32),
      new THREE.Vector2(0.35, 0.78),
      new THREE.Vector2(0.2, 1.08),
      new THREE.Vector2(0.04, 1.56), // serrated rostrum tip
    ];
    const carapaceGeo = new THREE.LatheGeometry(cPts, 28);
    carapaceGeo.rotateX(Math.PI / 2);
    carapaceGeo.scale(0.84, 0.88, 1);
    carapaceGeo.computeVertexNormals();

    const pleonGeo = createCurvedLimbGeometry(
      [
        [0, 0.24, -0.18],
        [0, 0.28, -0.78],
        [0, 0.18, -1.38],
        [0, 0.0, -1.86],
      ],
      0.32,
      0.11,
      16,
      28
    );

    // Iconic elongated cobalt-blue 2nd chelipeds (pincer arms)
    const chelipeds = [-1, 1].map((side) =>
      createCurvedLimbGeometry(
        [
          [side * 0.26, 0.02, 0.65],
          [side * 0.66, -0.04, 1.12],
          [side * 0.84, -0.02, 1.65],
          [side * 0.64, 0.04, 2.15],
        ],
        0.056,
        0.068,
        10,
        24
      )
    );

    // 4 remaining walking leg pairs (total 10 decapod legs!)
    const legs: THREE.BufferGeometry[] = [];
    [0.75, 0.48, 0.22, -0.02].forEach((z, idx) => {
      [-1, 1].forEach((side) => {
        legs.push(
          createCurvedLimbGeometry(
            [
              [side * 0.28, 0.0, z],
              [side * (0.64 + idx * 0.04), 0.04, z + 0.1 - idx * 0.08],
              [side * (0.86 + idx * 0.05), -0.34, z - idx * 0.14],
              [side * (0.94 + idx * 0.04), -0.62, z - idx * 0.18],
            ],
            0.032,
            0.012,
            8,
            16
          )
        );
      });
    });

    // Two pairs of sweeping antennae (short antennules + ultra-long 2nd antennae)
    const antennae: THREE.BufferGeometry[] = [];
    [-1, 1].forEach((side) => {
      // Long sweeping 2nd antenna
      antennae.push(
        createCurvedLimbGeometry(
          [
            [side * 0.14, 0.2, 1.06],
            [side * 0.45, 0.32, 1.56],
            [side * 1.05, 0.36, 1.12],
            [side * 1.48, 0.24, 0.18],
            [side * 1.52, 0.18, -0.82],
          ],
          0.02,
          0.004,
          7,
          28
        )
      );
      // Shorter anterior 1st antennule
      antennae.push(
        createCurvedLimbGeometry(
          [
            [side * 0.08, 0.26, 1.12],
            [side * 0.22, 0.34, 1.52],
            [side * 0.38, 0.38, 1.88],
          ],
          0.013,
          0.003,
          6,
          14
        )
      );
    });

    return { carapaceGeo, pleonGeo, chelipeds, legs, antennae };
  }, [specimenId]);

  // Sculpted Freshwater Hydra (Hydra vulgaris) diploblastic polyp column, undulating tentacles & daughter bud
  const hydraGeos = useMemo(() => {
    if (specimenId !== "hydra-vulgaris") return null;
    const colPts: THREE.Vector2[] = [
      new THREE.Vector2(0.02, -0.82),
      new THREE.Vector2(0.36, -0.8), // flared glandular pedal disc
      new THREE.Vector2(0.24, -0.68),
      new THREE.Vector2(0.15, -0.35), // slender peduncle stalk
      new THREE.Vector2(0.22, 0.12), // budding & gastric zone
      new THREE.Vector2(0.25, 0.65),
      new THREE.Vector2(0.22, 1.12), // tentacle crown ring
      new THREE.Vector2(0.11, 1.34), // conical hypostome
      new THREE.Vector2(0.03, 1.44),
    ];
    const columnGeo = new THREE.LatheGeometry(colPts, 32);
    columnGeo.computeVertexNormals();

    // 7 undulating curved hollow tentacles radiating around the hypostome
    const tentacles = Array.from({ length: 7 }, (_, idx) => {
      const a = (idx / 7) * Math.PI * 2;
      const c = Math.cos(a);
      const s = Math.sin(a);
      const wave = idx % 2 === 0 ? 0.16 : -0.14;
      const geo = createCurvedLimbGeometry(
        [
          [c * 0.19, 1.18, s * 0.19],
          [c * 0.56 - s * wave, 1.42, s * 0.56 + c * wave],
          [c * 1.02 + s * wave, 1.56, s * 1.02 - c * wave],
          [c * 1.38 - s * wave * 0.7, 1.32, s * 1.38 + c * wave * 0.7],
        ],
        0.044,
        0.011,
        10,
        24
      );
      return { geo, a };
    });

    // Lateral asexual daughter bud with 5 mini tentacles
    const budBody = createCurvedLimbGeometry(
      [
        [0.18, -0.14, 0.12],
        [0.42, -0.02, 0.24],
        [0.62, 0.24, 0.34],
      ],
      0.085,
      0.068,
      12,
      16
    );
    const budTentacles = Array.from({ length: 5 }, (_, idx) => {
      const a = (idx / 5) * Math.PI * 2;
      return createCurvedLimbGeometry(
        [
          [0.62, 0.24, 0.34],
          [0.62 + Math.cos(a) * 0.2, 0.42, 0.34 + Math.sin(a) * 0.2],
          [0.62 + Math.cos(a) * 0.34, 0.5, 0.34 + Math.sin(a) * 0.34],
        ],
        0.018,
        0.005,
        6,
        12
      );
    });

    return { columnGeo, tentacles, budBody, budTentacles };
  }, [specimenId]);

  // Sculpted Rui Fish (Labeo rohita) fusiform cyprinid body, rayed dorsal/paired fins & deeply forked homocercal tail
  const ruiGeos = useMemo(() => {
    if (specimenId !== "labeo-rohita") return null;
    const pts: THREE.Vector2[] = [
      new THREE.Vector2(0.01, -1.85), // caudal peduncle
      new THREE.Vector2(0.11, -1.52),
      new THREE.Vector2(0.24, -1.02),
      new THREE.Vector2(0.42, -0.35),
      new THREE.Vector2(0.5, 0.22), // deep-bodied carp mid-trunk
      new THREE.Vector2(0.46, 0.8),
      new THREE.Vector2(0.34, 1.32),
      new THREE.Vector2(0.16, 1.66),
      new THREE.Vector2(0.02, 1.82), // rounded cyprinid snout
    ];
    const bodyGeo = new THREE.LatheGeometry(pts, 36);
    bodyGeo.rotateX(Math.PI / 2);
    bodyGeo.scale(0.62, 1.1, 1);
    bodyGeo.computeVertexNormals();

    // Soft-rayed Cyprinid Dorsal Fin
    const dShape = new THREE.Shape();
    dShape.moveTo(0, 0);
    dShape.bezierCurveTo(0.08, 0.44, 0.22, 0.58, 0.54, 0.48);
    dShape.bezierCurveTo(0.68, 0.34, 0.72, 0.14, 0.68, 0);
    dShape.closePath();
    const dorsalGeo = new THREE.ExtrudeGeometry(dShape, {
      depth: 0.032,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.01,
      bevelSegments: 3,
    });
    dorsalGeo.translate(-0.34, 0, -0.016);
    dorsalGeo.rotateY(Math.PI / 2);
    dorsalGeo.computeVertexNormals();

    // Deeply Forked Symmetrical Homocercal Caudal Fin
    const cShape = new THREE.Shape();
    cShape.moveTo(0, 0.14);
    cShape.bezierCurveTo(0.32, 0.38, 0.62, 0.68, 0.88, 0.78);
    cShape.bezierCurveTo(0.66, 0.44, 0.44, 0.18, 0.34, 0);
    cShape.bezierCurveTo(0.44, -0.18, 0.66, -0.44, 0.88, -0.78);
    cShape.bezierCurveTo(0.62, -0.68, 0.32, -0.38, 0, -0.14);
    cShape.closePath();
    const caudalGeo = new THREE.ExtrudeGeometry(cShape, {
      depth: 0.028,
      bevelEnabled: true,
      bevelThickness: 0.01,
      bevelSize: 0.008,
      bevelSegments: 3,
    });
    caudalGeo.translate(0, 0, -0.014);
    caudalGeo.rotateY(Math.PI / 2);
    caudalGeo.computeVertexNormals();

    // Pectoral / Pelvic paired steering fin
    const pShape = new THREE.Shape();
    pShape.moveTo(0, 0);
    pShape.bezierCurveTo(0.24, 0.06, 0.54, -0.08, 0.68, -0.26);
    pShape.bezierCurveTo(0.44, -0.32, 0.18, -0.22, 0, -0.12);
    pShape.closePath();
    const pairedFinGeo = new THREE.ExtrudeGeometry(pShape, {
      depth: 0.024,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.008,
      bevelSegments: 2,
    });
    pairedFinGeo.translate(0, 0, -0.012);
    pairedFinGeo.computeVertexNormals();

    // Short maxillary carp barbels
    const barbels = [-1, 1].map((side) =>
      createCurvedLimbGeometry(
        [
          [side * 0.06, -0.08, 1.7],
          [side * 0.14, -0.14, 1.76],
          [side * 0.19, -0.2, 1.7],
        ],
        0.012,
        0.004,
        6,
        10
      )
    );

    return { bodyGeo, dorsalGeo, caudalGeo, pairedFinGeo, barbels };
  }, [specimenId]);

  useEffect(() => {
    return () => {
      document.body.style.cursor = "auto";
      textures.chitinBump.dispose();
      textures.spinyBump.dispose();
      textures.fuzzyBump.dispose();
      textures.turtleShell?.dispose();
      textures.octopusSkin?.dispose();
      textures.troutSkin?.dispose();
      textures.bearFur?.dispose();
      textures.frogSkin?.dispose();
      textures.sharkSkin?.dispose();
      textures.tigerFur?.dispose();
      textures.cobraScale?.dispose();
      textures.dolphinSkin?.dispose();
      textures.prawnShell?.dispose();
      textures.ruiScale?.dispose();
      textures.hydraTissue?.dispose();
      octopusArmGeos?.forEach((a) => a.geo.dispose());
      sharkBodyGeo?.dispose();
      scorpionGeos?.legGeos.forEach((g) => g.dispose());
      scorpionGeos?.tailGeo.dispose();
      troutBodyGeo?.dispose();
      birdGeos?.neckGeo.dispose();
      birdGeos?.wingGeo.dispose();
      birdGeos?.primaryTipGeo.dispose();
      birdGeos?.legGeo.dispose();
      bearGeos?.bodyGeo.dispose();
      bearGeos?.foreLegGeo.dispose();
      bearGeos?.hindLegGeo.dispose();
      bearGeos?.humpGeo.dispose();
      bearGeos?.craniumGeo.dispose();
      tigerGeos?.bodyGeo.dispose();
      tigerGeos?.foreLegGeo.dispose();
      tigerGeos?.hindLegGeo.dispose();
      tigerGeos?.tailGeo.dispose();
      tigerGeos?.craniumGeo.dispose();
      cobraGeos?.bodyGeo.dispose();
      cobraGeos?.hoodGeo.dispose();
      dolphinGeos?.bodyGeo.dispose();
      dolphinGeos?.dorsalGeo.dispose();
      dolphinGeos?.flipperGeo.dispose();
      dolphinGeos?.flukeGeo.dispose();
      prawnGeos?.carapaceGeo.dispose();
      prawnGeos?.pleonGeo.dispose();
      prawnGeos?.chelipeds.forEach((g) => g.dispose());
      prawnGeos?.legs.forEach((g) => g.dispose());
      prawnGeos?.antennae.forEach((g) => g.dispose());
      hydraGeos?.columnGeo.dispose();
      hydraGeos?.tentacles.forEach((t) => t.geo.dispose());
      hydraGeos?.budBody.dispose();
      hydraGeos?.budTentacles.forEach((g) => g.dispose());
      ruiGeos?.bodyGeo.dispose();
      ruiGeos?.dorsalGeo.dispose();
      ruiGeos?.caudalGeo.dispose();
      ruiGeos?.pairedFinGeo.dispose();
      ruiGeos?.barbels.forEach((g) => g.dispose());
      sweptFinGeo?.dispose();
      frogGeos?.torsoGeo.dispose();
      frogGeos?.foreGeos.forEach((g) => g.dispose());
      frogGeos?.hindGeos.forEach((g) => g.dispose());
      spongeGeo?.dispose();
      flukeGeo?.dispose();
      ascarisGeo?.dispose();
      earthwormGeos?.bodyGeo.dispose();
    };
  }, [
    textures,
    octopusArmGeos,
    sharkBodyGeo,
    scorpionGeos,
    troutBodyGeo,
    birdGeos,
    bearGeos,
    tigerGeos,
    cobraGeos,
    dolphinGeos,
    prawnGeos,
    hydraGeos,
    ruiGeos,
    sweptFinGeo,
    frogGeos,
    spongeGeo,
    flukeGeo,
    ascarisGeo,
    earthwormGeos,
  ]);

  // Populate 180 spiny calcareous ossicle tubercles on the Common Starfish!
  useEffect(() => {
    if (specimenId !== "asterias-rubens" || !starfishOssiclesRef.current) {
      return;
    }
    const mesh = starfishOssiclesRef.current;
    const dummy = new THREE.Object3D();
    let idx = 0;
    for (let arm = 0; arm < 5; arm++) {
      const a = (arm * Math.PI * 2) / 5;
      for (let r = 0.25; r < 1.9; r += 0.14) {
        const taper = 1 - r / 2.2;
        for (const side of [-1, 0, 1]) {
          if (idx >= 180) break;
          const lateral = side * 0.22 * taper;
          const px = Math.sin(a) * r + Math.cos(a) * lateral;
          const pz = Math.cos(a) * r - Math.sin(a) * lateral;
          const py = 0.24 * taper + (side === 0 ? 0.06 : 0.01);
          dummy.position.set(px, py, pz);
          const s = 0.025 + taper * 0.025;
          dummy.scale.set(s, s * 1.35, s);
          dummy.rotation.set(0, a, 0);
          dummy.updateMatrix();
          mesh.setMatrixAt(idx++, dummy.matrix);
        }
      }
    }
    while (idx < 180) {
      dummy.scale.set(0, 0, 0);
      dummy.updateMatrix();
      mesh.setMatrixAt(idx++, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, [specimenId]);

  // Sleek, dense combed grizzled pelage coat across Torso, Hump, Cranium & all 4 Limbs
  const bearFurRegions = useMemo<{
    torso: FurRegion[];
    hump: FurRegion[];
    head: FurRegion[];
    limbs: FurRegion[];
  } | null>(() => {
    if (specimenId !== "ursus-arctos" || !bearGeos) return null;
    const legSpecs: [number, number, boolean, number][] = [
      [-0.46, 0.66, true, 9871],
      [0.46, 0.66, true, 9887],
      [-0.44, -0.78, false, 9901],
      [0.44, -0.78, false, 9923],
    ];
    return {
      torso: [
        {
          geometry: bearGeos.bodyGeo,
          position: [0, 0.36, 0],
          count: 3400,
          length: [0.068, 0.128],
          width: 0.0095,
          colors: ["#634125", "#7a5333", "#52341c", "#8c6442", "#482d18"],
          colorMap: textures.bearFur,
          colorMapMix: 0.68,
          comb: [0, -0.35, -0.92],
          combStrength: 0.8,
          jitter: 0.2,
          curl: 0.22,
          seed: 9811,
        },
      ],
      hump: [
        {
          geometry: bearGeos.humpGeo,
          position: [0, 0.84, 0.52],
          scale: [0.62, 0.44, 0.56],
          count: 1150,
          length: [0.075, 0.145],
          width: 0.01,
          colors: ["#7c5636", "#966f4b", "#644327", "#a67f58"],
          comb: [0, -0.22, -0.96],
          combStrength: 0.78,
          jitter: 0.22,
          curl: 0.24,
          filter: (p) => p.y > -0.15,
          seed: 9833,
        },
      ],
      head: [
        {
          geometry: bearGeos.craniumGeo,
          position: [0, 0.58, 1.38],
          scale: [0.46, 0.42, 0.48],
          count: 720,
          length: [0.04, 0.078],
          width: 0.008,
          colors: ["#6b4628", "#805836", "#56371e"],
          comb: [0, 0.05, -1],
          combStrength: 0.82,
          jitter: 0.18,
          curl: 0.18,
          filter: (p) => p.z < 0.62,
          seed: 9857,
        },
      ],
      limbs: legSpecs.map(([x, z, isFore, seed]) => ({
        geometry: isFore ? bearGeos.foreLegGeo : bearGeos.hindLegGeo,
        position: [x, 0.04, z] as [number, number, number],
        count: 420,
        length: [0.05, 0.095] as [number, number],
        width: 0.0085,
        colors: ["#634125", "#765031", "#51331c", "#422915"],
        comb: [0, -0.94, -0.32] as [number, number, number],
        combStrength: 0.82,
        jitter: 0.18,
        curl: 0.18,
        filter: (p: THREE.Vector3) => p.y > -0.92,
        seed,
      })),
    };
  }, [specimenId, bearGeos, textures.bearFur]);

  // Organic live motion per phylum (respects slow-motion / speed scrubber!)
  useFrame((state) => {
    if (!liveMotion) return;
    const t = state.clock.elapsedTime * motionSpeed;

    if (specimenId === "aurelia-aurita" && animGroupRef.current) {
      // Rhythmic jellyfish bell pulse + vertical drift
      const pulse = Math.sin(t * 2.1);
      animGroupRef.current.scale.set(
        1 + pulse * 0.08,
        1 - pulse * 0.06,
        1 + pulse * 0.08
      );
      animGroupRef.current.position.y = Math.sin(t * 2.1 - 0.8) * 0.12;
    } else if (
      (specimenId === "carcharodon-carcharias" ||
        specimenId === "salvelinus-malma" ||
        specimenId === "labeo-rohita") &&
      secondaryAnimRef.current
    ) {
      // Swimming sinusoidal tail sculling
      secondaryAnimRef.current.rotation.y = Math.sin(t * 3.6) * 0.2;
    } else if (specimenId === "hydra-vulgaris" && animGroupRef.current) {
      // Gentle underwater hydrostatic sway & tentacle wave
      animGroupRef.current.rotation.z = Math.sin(t * 1.4) * 0.06;
      if (secondaryAnimRef.current) {
        secondaryAnimRef.current.rotation.y = Math.sin(t * 1.1) * 0.14;
      }
    } else if (specimenId === "ursus-arctos" && animGroupRef.current) {
      // Calm mammalian chest breathing
      const br = 1 + Math.sin(t * 1.4) * 0.018;
      animGroupRef.current.scale.set(br, br, 1);
    } else if (specimenId === "panthera-tigris" && animGroupRef.current) {
      // Athletic feline breathing + subtle tail counterbalance sway
      const br = 1 + Math.sin(t * 1.9) * 0.016;
      animGroupRef.current.scale.set(br, br, 1);
      if (secondaryAnimRef.current) {
        secondaryAnimRef.current.rotation.y = Math.sin(t * 1.5) * 0.14;
      }
    } else if (specimenId === "ophiophagus-hannah" && animGroupRef.current) {
      // Subtle serpentine threat sway + rapid flicking forked tongue
      animGroupRef.current.rotation.z = Math.sin(t * 1.4) * 0.035;
      if (secondaryAnimRef.current) {
        const flick = Math.sin(t * 5.2) > 0.45 ? 1 : 0.01;
        secondaryAnimRef.current.scale.set(1, 1, flick);
        secondaryAnimRef.current.rotation.x = Math.sin(t * 28) * 0.18;
      }
    } else if (specimenId === "tursiops-truncatus" && secondaryAnimRef.current) {
      // Iconic cetacean VERTICAL up-and-down tail fluke stroke (opposite of Shark horizontal sculling!)
      secondaryAnimRef.current.rotation.x = Math.sin(t * 3.2) * 0.22;
    } else if (specimenId === "macrobrachium-rosenbergii" && secondaryAnimRef.current) {
      // Gentle crustacean antennae & swimmeret undulation
      secondaryAnimRef.current.rotation.x = Math.sin(t * 2.8) * 0.06;
    } else if (specimenId === "octopus-vulgaris" && animGroupRef.current) {
      // Gentle benthic mantle breathing
      const b = 1 + Math.sin(t * 1.8) * 0.04;
      animGroupRef.current.scale.set(b, b, b);
    } else if (specimenId === "chelonia-mydas" && secondaryAnimRef.current) {
      // Underwater wing-flight flipper glide
      secondaryAnimRef.current.rotation.z = Math.sin(t * 1.7) * 0.12;
    } else if (specimenId === "eukaryotic-cell" && animGroupRef.current) {
      // Gentle cytoplasmic streaming drift
      animGroupRef.current.rotation.y = t * 0.14;
    }
  });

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

  const pbr = (
    meshId: string,
    color: string,
    opts?: {
      roughness?: number;
      metalness?: number;
      clearcoat?: number;
      iridescence?: number;
      opacityScale?: number;
      forceOpaque?: boolean;
      bump?: "chitin" | "spiny" | "fuzzy" | "none";
      emissiveBase?: string;
      emissiveBaseIntensity?: number;
    }
  ) => {
    const isSelected = selectedMeshId === meshId;
    const isHovered = hoveredMeshId === meshId;
    const opacity = opts?.forceOpaque
      ? opts.opacityScale ?? 1
      : Math.max(0.08, xrayOpacity * (opts?.opacityScale ?? 1));
    const transparent = opacity < 0.99;

    // Emperor Scorpion famous real-world UV Cyan-Green Fluorescence!
    const scorpionUv =
      uvMode && specimenId === "pandinus-imperator" && !isSelected && !isHovered;

    return {
      color: scorpionUv ? "#2dd4bf" : color,
      roughness: opts?.roughness ?? 0.44,
      metalness: 0.02, // Real organic tissue — zero metallic robot sheen
      clearcoat: opts?.clearcoat ?? 0.45,
      clearcoatRoughness: opts?.clearcoat && opts.clearcoat > 0.8 ? 0.1 : 0.24,
      sheen: opts?.bump === "fuzzy" ? 0.65 : 0.12,
      sheenRoughness: 0.72,
      sheenColor: "#e8d5b8",
      iridescence: opts?.iridescence ?? 0.08,
      bumpMap:
        opts?.bump === "spiny"
          ? textures.spinyBump
          : opts?.bump === "fuzzy"
            ? textures.fuzzyBump
            : opts?.bump === "chitin"
              ? textures.chitinBump
              : undefined,
      bumpScale:
        opts?.bump === "spiny"
          ? 0.04
          : opts?.bump === "fuzzy"
            ? 0.025
            : 0.016,
      emissive: isSelected
        ? "#c26d1f"
        : isHovered
          ? "#d97706"
          : scorpionUv
            ? "#14b8a6"
            : opts?.emissiveBase ?? "#000000",
      emissiveIntensity: isSelected
        ? 0.42
        : isHovered
          ? 0.24
          : scorpionUv
            ? 0.85
            : opts?.emissiveBaseIntensity ?? 0,
      transparent,
      opacity,
      depthWrite: opacity > 0.62,
    };
  };

  const outerRaycast = xrayOpacity < 0.42 ? NO_RAYCAST : undefined;
  const explodeOffset = explodedView ? 0.45 : 0;

  /* =====================================================================
     1. EMPEROR SCORPION (Pandinus imperator — Class Arachnida)
     ===================================================================== */
  if (specimenId === "pandinus-imperator") {
    return (
      <group ref={rootRef}>
        {/* Prosoma / Carapace */}
        <group position={[0, 0, explodeOffset * 0.6]} {...makeHandlers("prosoma")}>
          <mesh position={[0, 0.16, 0.85]} scale={[0.56, 0.26, 0.62]} castShadow raycast={outerRaycast}>
            <sphereGeometry args={[1, 26, 22]} />
            <meshPhysicalMaterial
              {...pbr("prosoma", "#0f2224", {
                roughness: 0.16,
                metalness: 0.35,
                clearcoat: 1,
                iridescence: 0.55,
                bump: "chitin",
              })}
            />
          </mesh>
        </group>

        {/* Chelicerae (tiny anterior jaws) */}
        <group position={[0, 0, explodeOffset * 0.9]} {...makeHandlers("chelicerae")}>
          {[-1, 1].map((side) => (
            <mesh key={side} position={[side * 0.14, 0.1, 1.48]} rotation={[0.4, side * 0.25, 0]}>
              <capsuleGeometry args={[0.06, 0.14, 8, 10]} />
              <meshPhysicalMaterial {...pbr("chelicerae", "#1e3a3a", { bump: "chitin" })} />
            </mesh>
          ))}
        </group>

        {/* Massive Chelate Pedipalps (Pincers) */}
        <group position={[0, 0, explodeOffset * 0.8]} {...makeHandlers("pedipalps")}>
          {[-1, 1].map((side) => (
            <group key={side}>
              {/* Pedipalp Femur & Patella */}
              <mesh
                position={[side * 0.68, 0.16, 1.05]}
                rotation={[0, -side * 0.52, Math.PI / 2]}
                castShadow
              >
                <capsuleGeometry args={[0.095, 0.68, 10, 14]} />
                <meshPhysicalMaterial
                  {...pbr("pedipalps", "#132a2c", {
                    roughness: 0.2,
                    clearcoat: 1,
                    bump: "spiny",
                  })}
                />
              </mesh>
              {/* Bulbous Chela Hand */}
              <mesh
                position={[side * 1.02, 0.14, 1.62]}
                rotation={[0, side * 0.42, 0]}
                scale={[0.28, 0.22, 0.44]}
                castShadow
              >
                <sphereGeometry args={[1, 22, 20]} />
                <meshPhysicalMaterial
                  {...pbr("pedipalps", "#0f282a", {
                    roughness: 0.18,
                    clearcoat: 1,
                    bump: "spiny",
                  })}
                />
              </mesh>
              {/* Fixed & Movable Pincer Fingers */}
              <mesh
                position={[side * 0.86, 0.15, 2.08]}
                rotation={[Math.PI / 2, 0, side * 0.25]}
              >
                <coneGeometry args={[0.075, 0.56, 12]} />
                <meshPhysicalMaterial {...pbr("pedipalps", "#1a3c3f", { clearcoat: 1 })} />
              </mesh>
              <mesh
                position={[side * 1.06, 0.13, 2.04]}
                rotation={[Math.PI / 2, 0, side * 0.48]}
              >
                <coneGeometry args={[0.065, 0.5, 12]} />
                <meshPhysicalMaterial {...pbr("pedipalps", "#1a3c3f", { clearcoat: 1 })} />
              </mesh>
            </group>
          ))}
        </group>

        {/* 4 Pairs of Curved Organic Walking Legs (8 Legs) */}
        <group position={[0, -explodeOffset * 0.5, 0]} {...makeHandlers("legs")}>
          {scorpionGeos?.legGeos.map((geo, idx) => (
            <mesh key={idx} geometry={geo} castShadow>
              <meshPhysicalMaterial
                {...pbr("legs", "#1b2824", { roughness: 0.34, bump: "chitin" })}
              />
            </mesh>
          ))}
        </group>

        {/* 7-Segmented Armored Mesosoma */}
        <group {...makeHandlers("mesosoma")}>
          {Array.from({ length: 7 }, (_, i) => {
            const z = 0.22 - i * 0.21;
            const r = 0.58 * (1 - Math.abs(i - 2.5) * 0.09);
            return (
              <mesh
                key={i}
                position={[0, 0.16, z]}
                scale={[r, 0.25, 0.17]}
                castShadow
                raycast={outerRaycast}
              >
                <sphereGeometry args={[1, 22, 18]} />
                <meshPhysicalMaterial
                  {...pbr("mesosoma", i % 2 === 0 ? "#162421" : "#1e302c", {
                    roughness: 0.28,
                    clearcoat: 0.8,
                    bump: "chitin",
                  })}
                />
              </mesh>
            );
          })}
        </group>

        {/* Smooth Arched Metasoma (Tail) */}
        <group position={[0, explodeOffset * 0.45, -explodeOffset * 0.6]} {...makeHandlers("metasoma")}>
          {scorpionGeos && (
            <mesh geometry={scorpionGeos.tailGeo} castShadow>
              <meshPhysicalMaterial
                {...pbr("metasoma", "#162421", {
                  roughness: 0.25,
                  clearcoat: 0.85,
                  bump: "spiny",
                })}
              />
            </mesh>
          )}
        </group>

        {/* Venomous Telson & Curved Aculeus Stinger */}
        <group position={[0, explodeOffset * 0.8, -explodeOffset * 0.5]} {...makeHandlers("telson")}>
          <mesh position={[0, 1.54, -0.78]} scale={[0.17, 0.16, 0.24]} castShadow>
            <sphereGeometry args={[1, 18, 18]} />
            <meshPhysicalMaterial
              {...pbr("telson", "#991b1b", {
                roughness: 0.14,
                clearcoat: 1,
                iridescence: 0.4,
              })}
            />
          </mesh>
          <mesh position={[0, 1.44, -0.45]} rotation={[1.85, 0, 0]}>
            <coneGeometry args={[0.048, 0.42, 12]} />
            <meshPhysicalMaterial {...pbr("telson", "#0c0a09", { clearcoat: 1 })} />
          </mesh>
        </group>

        {/* Hyper-Realistic Internal Hemocyanin Dorsal Heart, Book Lungs, Hepatopancreas & Venom Glands */}
        <AnimalInternalOrgans
          specimenId={specimenId}
          selectedMeshId={selectedMeshId}
          hoveredMeshId={hoveredMeshId}
          xrayOpacity={xrayOpacity}
          forceVisible={forceOrgansVisible}
          liveMotion={liveMotion}
          motionSpeed={motionSpeed}
          organLayers={organLayers}
          onSelectMesh={onSelectMesh}
          onHoverMesh={onHoverMesh}
        />
      </group>
    );
  }

  /* =====================================================================
     2. COMMON OCTOPUS (Octopus vulgaris — Phylum Mollusca)
     ===================================================================== */
  if (specimenId === "octopus-vulgaris" && octopusArmGeos) {
    return (
      <group ref={rootRef}>
        <group ref={animGroupRef}>
          {/* Bulbous Muscular Mantle */}
          <group position={[0, explodeOffset * 0.6, -explodeOffset * 0.4]} {...makeHandlers("mantle")}>
            <mesh
              position={[0, 1.06, -0.42]}
              rotation={[-0.45, 0, 0]}
              scale={[0.72, 0.92, 0.72]}
              castShadow
              raycast={outerRaycast}
            >
              <sphereGeometry args={[1, 32, 32]} />
              <meshPhysicalMaterial
                map={textures.octopusSkin}
                {...pbr("mantle", "#ffffff", {
                  roughness: 0.24,
                  clearcoat: 0.92,
                  bump: "spiny",
                })}
              />
            </mesh>
          </group>

          {/* Camera-Type Eyes with Horizontal Slit Pupils */}
          <group {...makeHandlers("eyes")}>
            {[-1, 1].map((side) => (
              <group key={side} position={[side * 0.42, 0.56, 0.34]}>
                <mesh scale={[0.19, 0.17, 0.19]}>
                  <sphereGeometry args={[1, 20, 20]} />
                  <meshPhysicalMaterial
                    {...pbr("eyes", "#f59e0b", {
                      roughness: 0.08,
                      clearcoat: 1,
                    })}
                  />
                </mesh>
                {/* Iconic horizontal cephalopod slit pupil */}
                <mesh
                  position={[side * 0.12, 0, 0.11]}
                  rotation={[0, side * 0.6, 0]}
                  scale={[0.12, 0.036, 0.04]}
                >
                  <boxGeometry args={[1, 1, 1]} />
                  <meshBasicMaterial color="#050505" />
                </mesh>
              </group>
            ))}
          </group>

          {/* Jet-Propulsion Siphon */}
          <group {...makeHandlers("siphon")}>
            <mesh
              position={[0.48, 0.32, -0.24]}
              rotation={[0.3, 0.4, -0.9]}
              castShadow
            >
              <cylinderGeometry args={[0.12, 0.18, 0.52, 16]} />
              <meshPhysicalMaterial
                {...pbr("siphon", "#be185d", { clearcoat: 0.85 })}
              />
            </mesh>
          </group>

          {/* Ventral Chitinous Parrot Beak */}
          <group {...makeHandlers("beak")}>
            <mesh position={[0, -0.18, 0.18]} rotation={[Math.PI, 0, 0]}>
              <coneGeometry args={[0.14, 0.26, 12]} />
              <meshPhysicalMaterial
                {...pbr("beak", "#1c1917", { roughness: 0.18, clearcoat: 1 })}
              />
            </mesh>
          </group>

          {/* Eight Sinuous Sculpted Arms + Chemosensory Suction Cups */}
          <group position={[0, -explodeOffset * 0.5, 0]}>
            <group {...makeHandlers("arms")}>
              {octopusArmGeos.map((arm, idx) => (
                <mesh key={idx} geometry={arm.geo} castShadow>
                  <meshPhysicalMaterial
                    map={textures.octopusSkin}
                    {...pbr("arms", "#ffffff", {
                      roughness: 0.25,
                      clearcoat: 0.85,
                      bump: "spiny",
                    })}
                  />
                </mesh>
              ))}
            </group>
            <group {...makeHandlers("suckers")}>
              {octopusArmGeos.map((arm, idx) =>
                [0.24, 0.42, 0.6, 0.78].map((t, j) => {
                  const pt = arm.curve.getPointAt(t);
                  return (
                    <mesh
                      key={`suck_${idx}_${j}`}
                      position={[pt.x, pt.y - 0.08 * (1 - t * 0.5), pt.z]}
                    >
                      <cylinderGeometry
                        args={[
                          0.055 * (1 - t * 0.55),
                          0.068 * (1 - t * 0.55),
                          0.04,
                          10,
                        ]}
                      />
                      <meshPhysicalMaterial
                        {...pbr("suckers", "#fde68a", { roughness: 0.35 })}
                      />
                    </mesh>
                  );
                })
              )}
            </group>
          </group>

          {/* Hyper-Realistic 3 Hemocyanin Hearts, Ctenidia Gills, Ink Sac & Donut Brain */}
          <AnimalInternalOrgans
            specimenId={specimenId}
            selectedMeshId={selectedMeshId}
            hoveredMeshId={hoveredMeshId}
            xrayOpacity={xrayOpacity}
            forceVisible={forceOrgansVisible}
          liveMotion={liveMotion}
            motionSpeed={motionSpeed}
            organLayers={organLayers}
            onSelectMesh={onSelectMesh}
            onHoverMesh={onHoverMesh}
          />
        </group>
      </group>
    );
  }

  /* =====================================================================
     3. MOON JELLYFISH (Aurelia aurita — Phylum Cnidaria)
     ===================================================================== */
  if (specimenId === "aurelia-aurita") {
    return (
      <group ref={rootRef}>
        <group ref={animGroupRef}>
          {/* Translucent Opalescent Umbrella Bell */}
          <group position={[0, explodeOffset * 0.5, 0]} {...makeHandlers("bell")}>
            <mesh position={[0, 0.65, 0]} scale={[1.45, 0.92, 1.45]}>
              <sphereGeometry args={[1, 40, 28, 0, Math.PI * 2, 0, Math.PI * 0.54]} />
              <meshPhysicalMaterial
                side={THREE.DoubleSide}
                {...pbr("bell", "#c7d2fe", {
                  roughness: 0.06,
                  metalness: 0.05,
                  clearcoat: 1,
                  iridescence: 1,
                  opacityScale: 0.42,
                  emissiveBase: "#6366f1",
                  emissiveBaseIntensity: 0.22,
                })}
              />
            </mesh>
          </group>

          {/* 4 Luminous Pink-Violet Horseshoe Gonads */}
          <group {...makeHandlers("gonads")}>
            {[0, 1, 2, 3].map((i) => {
              const a = (i * Math.PI) / 2 + Math.PI / 4;
              return (
                <mesh
                  key={i}
                  position={[Math.cos(a) * 0.44, 0.92, Math.sin(a) * 0.44]}
                  rotation={[Math.PI / 2, 0, -a]}
                >
                  <torusGeometry args={[0.2, 0.055, 12, 24, Math.PI * 1.35]} />
                  <meshPhysicalMaterial
                    {...pbr("gonads", "#f472b6", {
                      forceOpaque: true,
                      opacityScale: 0.92,
                      emissiveBase: "#ec4899",
                      emissiveBaseIntensity: 0.65,
                    })}
                  />
                </mesh>
              );
            })}
          </group>

          {/* Gastrovascular Central Cavity */}
          <group {...makeHandlers("digestive_tract")}>
            <mesh position={[0, 0.78, 0]} scale={[0.38, 0.24, 0.38]}>
              <sphereGeometry args={[1, 20, 16]} />
              <meshPhysicalMaterial
                {...pbr("digestive_tract", "#a78bfa", {
                  forceOpaque: true,
                  opacityScale: 0.7,
                  emissiveBase: "#8b5cf6",
                  emissiveBaseIntensity: 0.4,
                })}
              />
            </mesh>
          </group>

          {/* 8 Marginal Rhopalia Sense Clubs */}
          <group {...makeHandlers("rhopalia")}>
            {Array.from({ length: 8 }, (_, i) => {
              const a = (i * Math.PI) / 4;
              return (
                <mesh
                  key={i}
                  position={[Math.cos(a) * 1.4, 0.56, Math.sin(a) * 1.4]}
                >
                  <sphereGeometry args={[0.06, 12, 12]} />
                  <meshPhysicalMaterial
                    {...pbr("rhopalia", "#38bdf8", {
                      forceOpaque: true,
                      emissiveBase: "#0ea5e9",
                      emissiveBaseIntensity: 0.75,
                    })}
                  />
                </mesh>
              );
            })}
          </group>

          {/* 4 Frilled Oral Arms */}
          <group position={[0, -explodeOffset * 0.4, 0]} {...makeHandlers("oral_arms")}>
            {[0, 1, 2, 3].map((i) => {
              const a = (i * Math.PI) / 2;
              return (
                <mesh
                  key={i}
                  position={[Math.cos(a) * 0.24, -0.25, Math.sin(a) * 0.24]}
                  rotation={[0.08 * Math.sin(a), a, 0.08 * Math.cos(a)]}
                >
                  <coneGeometry args={[0.24, 1.85, 8, 6, true]} />
                  <meshPhysicalMaterial
                    side={THREE.DoubleSide}
                    {...pbr("oral_arms", "#e0e7ff", {
                      opacityScale: 0.55,
                      emissiveBase: "#818cf8",
                      emissiveBaseIntensity: 0.25,
                    })}
                  />
                </mesh>
              );
            })}
          </group>

          {/* 28 Trailing Marginal Nematocyst Tentacles */}
          <group position={[0, -explodeOffset * 0.6, 0]} {...makeHandlers("tentacles")}>
            {Array.from({ length: 28 }, (_, i) => {
              const a = (i / 28) * Math.PI * 2;
              const len = 1.05 + (i % 3) * 0.25;
              return (
                <mesh
                  key={i}
                  position={[
                    Math.cos(a) * 1.36,
                    0.52 - len / 2,
                    Math.sin(a) * 1.36,
                  ]}
                >
                  <cylinderGeometry args={[0.008, 0.003, len, 6]} />
                  <meshPhysicalMaterial
                    {...pbr("tentacles", "#e0f2fe", {
                      opacityScale: 0.62,
                      emissiveBase: "#38bdf8",
                      emissiveBaseIntensity: 0.3,
                    })}
                  />
                </mesh>
              );
            })}
          </group>
        </group>
      </group>
    );
  }

  /* =====================================================================
     4. COMMON STARFISH (Asterias rubens — Phylum Echinodermata)
     ===================================================================== */
  if (specimenId === "asterias-rubens") {
    return (
      <group ref={rootRef}>
        {/* Central Aboral Disc */}
        <group position={[0, explodeOffset * 0.35, 0]} {...makeHandlers("central_disc")}>
          <mesh position={[0, 0.14, 0]} scale={[0.72, 0.34, 0.72]} castShadow raycast={outerRaycast}>
            <sphereGeometry args={[1, 28, 22]} />
            <meshPhysicalMaterial
              {...pbr("central_disc", "#e11d48", {
                roughness: 0.45,
                clearcoat: 0.35,
                bump: "spiny",
              })}
            />
          </mesh>
        </group>

        {/* Off-center Calcareous Madreporite Sieve Plate */}
        <group position={[0, explodeOffset * 0.55, 0]} {...makeHandlers("madreporite")}>
          <mesh position={[0.24, 0.42, 0.16]}>
            <cylinderGeometry args={[0.11, 0.12, 0.06, 18]} />
            <meshPhysicalMaterial
              {...pbr("madreporite", "#fef3c7", { roughness: 0.65, bump: "spiny" })}
            />
          </mesh>
        </group>

        {/* Five Pentaradial Arms (Rays) + 180 Calcareous Ossicle Spines */}
        <group {...makeHandlers("rays")}>
          {[0, 1, 2, 3, 4].map((i) => {
            const a = (i * Math.PI * 2) / 5;
            return (
              <group key={i} rotation={[0, a, 0]}>
                <mesh
                  position={[0, 0.1, 1.15]}
                  rotation={[Math.PI / 2, 0, 0]}
                  scale={[0.85, 1, 0.46]}
                  castShadow
                  raycast={outerRaycast}
                >
                  <coneGeometry args={[0.44, 2.05, 18]} />
                  <meshPhysicalMaterial
                    {...pbr("rays", "#df4a59", {
                      roughness: 0.52,
                      clearcoat: 0.22,
                      bump: "spiny",
                    })}
                  />
                </mesh>
              </group>
            );
          })}
          {xrayOpacity > 0.6 && (
            <instancedMesh
              ref={starfishOssiclesRef}
              args={[undefined, undefined, 180]}
              castShadow
              raycast={NO_RAYCAST}
            >
              <coneGeometry args={[1, 1, 6]} />
              <meshStandardMaterial color="#f5e1c0" roughness={0.78} />
            </instancedMesh>
          )}
        </group>

        {/* Five Terminal Arm Eyespots */}
        <group {...makeHandlers("eyespot")}>
          {[0, 1, 2, 3, 4].map((i) => {
            const a = (i * Math.PI * 2) / 5;
            return (
              <mesh
                key={i}
                position={[Math.sin(a) * 2.12, 0.14, Math.cos(a) * 2.12]}
              >
                <sphereGeometry args={[0.055, 12, 12]} />
                <meshPhysicalMaterial
                  {...pbr("eyespot", "#fbbf24", {
                    emissiveBase: "#ef4444",
                    emissiveBaseIntensity: 0.6,
                  })}
                />
              </mesh>
            );
          })}
        </group>

        {/* Ventral Hydraulic Tube Feet in Ambulacral Grooves */}
        <group position={[0, -explodeOffset * 0.55, 0]} {...makeHandlers("tube_feet")}>
          {[0, 1, 2, 3, 4].map((i) => {
            const a = (i * Math.PI * 2) / 5;
            return (
              <group key={i} rotation={[0, a, 0]}>
                {[0.5, 0.78, 1.06, 1.34, 1.62].map((z, j) =>
                  [-0.08, 0.08].map((x) => (
                    <mesh key={`${j}_${x}`} position={[x, -0.14, z]}>
                      <cylinderGeometry args={[0.025, 0.032, 0.16, 8]} />
                      <meshPhysicalMaterial {...pbr("tube_feet", "#fde68a")} />
                    </mesh>
                  ))
                )}
              </group>
            );
          })}
        </group>

        {/* Hyper-Realistic 5-Rayed Water Vascular System, Ampullae, Cardiac Stomach & 10 Pyloric Caeca */}
        <AnimalInternalOrgans
          specimenId={specimenId}
          selectedMeshId={selectedMeshId}
          hoveredMeshId={hoveredMeshId}
          xrayOpacity={xrayOpacity}
          forceVisible={forceOrgansVisible}
          liveMotion={liveMotion}
          motionSpeed={motionSpeed}
          organLayers={organLayers}
          onSelectMesh={onSelectMesh}
          onHoverMesh={onHoverMesh}
        />
      </group>
    );
  }

  /* =====================================================================
     5. GREAT WHITE SHARK (Carcharodon carcharias — Class Chondrichthyes)
     ===================================================================== */
  if (specimenId === "carcharodon-carcharias" && sharkBodyGeo) {
    return (
      <group ref={rootRef}>
        {/* Main Natural Countershaded Fusiform Shark Body */}
        <group {...makeHandlers("snout")}>
          <mesh geometry={sharkBodyGeo} castShadow receiveShadow raycast={outerRaycast}>
            <meshPhysicalMaterial
              map={textures.sharkSkin}
              {...pbr("snout", "#ffffff", {
                roughness: 0.28,
                clearcoat: 0.72,
                bump: "none",
              })}
            />
          </mesh>
          {/* Dark Pelagic Eyes */}
          {[-1, 1].map((side) => (
            <mesh key={side} position={[side * 0.27, 0.16, 1.85]}>
              <sphereGeometry args={[0.065, 14, 14]} />
              <meshPhysicalMaterial {...pbr("snout", "#0f1419", { clearcoat: 1 })} />
            </mesh>
          ))}
        </group>

        {/* Serrated Protrusible Jaws */}
        <group position={[0, -explodeOffset * 0.3, explodeOffset * 0.4]} {...makeHandlers("jaws")}>
          <mesh position={[0, -0.18, 1.72]} rotation={[0.25, 0, 0]} scale={[0.28, 0.12, 0.22]}>
            <sphereGeometry args={[1, 16, 12]} />
            <meshPhysicalMaterial {...pbr("jaws", "#9f1239", { roughness: 0.4 })} />
          </mesh>
          {/* Triangular White Serrated Teeth */}
          {[-0.18, -0.1, -0.03, 0.03, 0.1, 0.18].map((x, idx) => (
            <mesh key={idx} position={[x, -0.12, 1.88]} rotation={[Math.PI, 0, 0]}>
              <coneGeometry args={[0.032, 0.09, 4]} />
              <meshPhysicalMaterial {...pbr("jaws", "#f8fafc", { clearcoat: 1 })} />
            </mesh>
          ))}
        </group>

        {/* Five Pharyngeal Gill Slits (Each Side) */}
        <group {...makeHandlers("gills")}>
          {[-1, 1].map((side) =>
            [0, 1, 2, 3, 4].map((g) => (
              <mesh
                key={`${side}_${g}`}
                position={[side * 0.49, 0.04, 1.18 - g * 0.12]}
                rotation={[0, side * 0.15, 0]}
              >
                <boxGeometry args={[0.04, 0.34, 0.028]} />
                <meshPhysicalMaterial {...pbr("gills", "#0f172a")} />
              </mesh>
            ))
          )}
        </group>

        {/* Tall Sculpted Curved First Dorsal Fin */}
        <group position={[0, explodeOffset * 0.55, 0]} {...makeHandlers("dorsal_fin")}>
          {sweptFinGeo && (
            <mesh
              geometry={sweptFinGeo}
              position={[0, 0.42, 0.48]}
              scale={[1.1, 0.95, 1.15]}
              castShadow
            >
              <meshPhysicalMaterial
                {...pbr("dorsal_fin", "#425263", {
                  roughness: 0.34,
                  clearcoat: 0.7,
                })}
              />
            </mesh>
          )}
        </group>

        {/* Swept Curved Hydrofoil Pectoral Fins */}
        <group position={[0, -explodeOffset * 0.35, 0]} {...makeHandlers("pectoral_fins")}>
          {sweptFinGeo &&
            [-1, 1].map((side) => (
              <mesh
                key={side}
                geometry={sweptFinGeo}
                position={[side * 0.38, -0.18, 0.85]}
                rotation={[0.15, 0, -side * 1.32]}
                scale={[0.9, 1.35, 1.1]}
                castShadow
              >
                <meshPhysicalMaterial
                  {...pbr("pectoral_fins", "#425263", {
                    roughness: 0.34,
                    clearcoat: 0.7,
                  })}
                />
              </mesh>
            ))}
        </group>

        {/* Lateral Line Sensory Canal */}
        <group {...makeHandlers("lateral_line")}>
          {[-1, 1].map((side) => (
            <mesh
              key={side}
              position={[side * 0.46, 0.14, -0.35]}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <cylinderGeometry args={[0.014, 0.014, 2.6, 8]} />
              <meshPhysicalMaterial
                {...pbr("lateral_line", "#94a3b8", {
                  emissiveBase: "#38bdf8",
                  emissiveBaseIntensity: 0.3,
                })}
              />
            </mesh>
          ))}
        </group>

        {/* Sculpted Crescentic Heterocercal Caudal Fin (animated swimming!) */}
        <group
          ref={secondaryAnimRef}
          position={[0, 0, -2.18 - explodeOffset * 0.5]}
          {...makeHandlers("caudal_fin")}
        >
          {sweptFinGeo && (
            <>
              <mesh
                geometry={sweptFinGeo}
                position={[0, 0.0, 0.12]}
                rotation={[-0.25, 0, 0]}
                scale={[0.85, 1.25, 1.15]}
                castShadow
              >
                <meshPhysicalMaterial
                  {...pbr("caudal_fin", "#425263", { clearcoat: 0.72 })}
                />
              </mesh>
              <mesh
                geometry={sweptFinGeo}
                position={[0, 0.0, 0.12]}
                rotation={[Math.PI + 0.25, Math.PI, 0]}
                scale={[0.8, 0.98, 1.0]}
                castShadow
              >
                <meshPhysicalMaterial
                  {...pbr("caudal_fin", "#546577", { clearcoat: 0.72 })}
                />
              </mesh>
            </>
          )}
        </group>

        {/* Hyper-Realistic 2-Chambered Heart, 5 Gill Arches, Giant Squalene Liver, Spiral Valve & Cartilage Spine */}
        <AnimalInternalOrgans
          specimenId={specimenId}
          selectedMeshId={selectedMeshId}
          hoveredMeshId={hoveredMeshId}
          xrayOpacity={xrayOpacity}
          forceVisible={forceOrgansVisible}
          liveMotion={liveMotion}
          motionSpeed={motionSpeed}
          organLayers={organLayers}
          onSelectMesh={onSelectMesh}
          onHoverMesh={onHoverMesh}
        />
      </group>
    );
  }

  /* =====================================================================
     6. RED-EYED TREE FROG (Agalychnis callidryas — Class Amphibia)
     ===================================================================== */
  if (specimenId === "agalychnis-callidryas" && frogGeos) {
    return (
      <group ref={rootRef}>
        {/* Sculpted Moist Emerald Torso with Painted Blue & Gold Flash Flank Stripes */}
        <group {...makeHandlers("torso")}>
          <mesh
            geometry={frogGeos.torsoGeo}
            position={[0, 0.14, 0.06]}
            rotation={[0.28, 0, 0]}
            castShadow
            receiveShadow
            raycast={outerRaycast}
          >
            <meshPhysicalMaterial
              map={textures.frogSkin}
              {...pbr("torso", "#ffffff", {
                roughness: 0.16,
                clearcoat: 1.0,
                bump: "none",
              })}
            />
          </mesh>
        </group>

        {/* Bulging Crimson Eyes with Vertical Slit Pupils */}
        <group position={[0, explodeOffset * 0.3, explodeOffset * 0.3]} {...makeHandlers("eyes")}>
          {[-1, 1].map((side) => (
            <group key={side} position={[side * 0.32, 0.52, 0.84]}>
              <mesh>
                <sphereGeometry args={[0.2, 24, 24]} />
                <meshPhysicalMaterial
                  {...pbr("eyes", "#c82820", {
                    roughness: 0.06,
                    clearcoat: 1,
                    emissiveBase: "#7f1d1d",
                    emissiveBaseIntensity: 0.22,
                  })}
                />
              </mesh>
              <mesh position={[side * 0.08, 0.02, 0.17]} scale={[0.032, 0.14, 0.04]}>
                <boxGeometry args={[1, 1, 1]} />
                <meshBasicMaterial color="#0b0b0b" />
              </mesh>
            </group>
          ))}
        </group>

        {/* External Circular Tympanum Eardrums */}
        <group {...makeHandlers("tympanum")}>
          {[-1, 1].map((side) => (
            <mesh
              key={side}
              position={[side * 0.44, 0.32, 0.56]}
              rotation={[0, 0, Math.PI / 2]}
            >
              <cylinderGeometry args={[0.1, 0.1, 0.04, 18]} />
              <meshPhysicalMaterial
                {...pbr("tympanum", "#705324", { roughness: 0.32, clearcoat: 0.7 })}
              />
            </mesh>
          ))}
        </group>

        {/* Curved Adhesive Forelimbs & Splayed Bright Orange Toe Pads */}
        <group position={[0, -explodeOffset * 0.35, explodeOffset * 0.3]} {...makeHandlers("forelimbs")}>
          {frogGeos.foreGeos.map((geo, idx) => {
            const side = idx === 0 ? -1 : 1;
            return (
              <group key={idx}>
                <mesh geometry={geo} castShadow>
                  <meshPhysicalMaterial
                    {...pbr("forelimbs", "#3ea840", { roughness: 0.2, clearcoat: 0.95 })}
                  />
                </mesh>
                {[-0.12, 0, 0.12].map((tOff, ti) => (
                  <mesh
                    key={ti}
                    position={[side * (0.72 + ti * 0.06), -0.54, 0.94 + tOff]}
                  >
                    <sphereGeometry args={[0.066, 14, 14]} />
                    <meshPhysicalMaterial
                      {...pbr("forelimbs", "#eb6f1e", { roughness: 0.18, clearcoat: 1 })}
                    />
                  </mesh>
                ))}
              </group>
            );
          })}
        </group>

        {/* Curved Z-Folded Saltatorial Hind Legs & Orange Webbed Feet */}
        <group position={[0, -explodeOffset * 0.3, -explodeOffset * 0.4]} {...makeHandlers("hindlimbs")}>
          {frogGeos.hindGeos.map((geo, idx) => {
            const side = idx === 0 ? -1 : 1;
            return (
              <group key={idx}>
                <mesh geometry={geo} castShadow>
                  <meshPhysicalMaterial
                    {...pbr("hindlimbs", "#389c3b", { roughness: 0.2, clearcoat: 0.95 })}
                  />
                </mesh>
                {[-0.14, 0, 0.14].map((tOff, ti) => (
                  <mesh
                    key={ti}
                    position={[side * (1.06 + ti * 0.06), -0.56, 0.06 + tOff]}
                  >
                    <sphereGeometry args={[0.074, 14, 14]} />
                    <meshPhysicalMaterial
                      {...pbr("hindlimbs", "#e56418", { roughness: 0.18, clearcoat: 1 })}
                    />
                  </mesh>
                ))}
              </group>
            );
          })}
        </group>

        {/* Hyper-Realistic 3-Chambered Heart, Honeycombed Lungs, Liver, Gallbladder, Gut & Spine */}
        <AnimalInternalOrgans
          specimenId={specimenId}
          selectedMeshId={selectedMeshId}
          hoveredMeshId={hoveredMeshId}
          xrayOpacity={xrayOpacity}
          forceVisible={forceOrgansVisible}
          liveMotion={liveMotion}
          motionSpeed={motionSpeed}
          organLayers={organLayers}
          onSelectMesh={onSelectMesh}
          onHoverMesh={onHoverMesh}
        />
      </group>
    );
  }

  /* =====================================================================
     7. GREEN SEA TURTLE (Chelonia mydas — Class Reptilia)
     ===================================================================== */
  if (specimenId === "chelonia-mydas") {
    return (
      <group ref={rootRef}>
        {/* Scuted Domed Bony Carapace */}
        <group position={[0, explodeOffset * 0.55, 0]} {...makeHandlers("carapace")}>
          <mesh
            position={[0, 0.08, -0.05]}
            scale={[1.05, 0.52, 1.32]}
            castShadow
            receiveShadow
            raycast={outerRaycast}
          >
            <sphereGeometry args={[1, 36, 26, 0, Math.PI * 2, 0, Math.PI * 0.54]} />
            <meshPhysicalMaterial
              map={textures.turtleShell}
              {...pbr("carapace", "#ffffff", {
                roughness: 0.28,
                clearcoat: 0.88,
                bump: "chitin",
              })}
            />
          </mesh>
        </group>

        {/* Ventral Cream-Yellow Plastron */}
        <group position={[0, -explodeOffset * 0.45, 0]} {...makeHandlers("plastron")}>
          <mesh position={[0, -0.02, -0.05]} scale={[0.92, 0.16, 1.18]}>
            <cylinderGeometry args={[1, 0.85, 1, 28]} />
            <meshPhysicalMaterial
              {...pbr("plastron", "#fef08a", { roughness: 0.42, clearcoat: 0.45 })}
            />
          </mesh>
        </group>

        {/* Scaly Head & Serrated Beak */}
        <group position={[0, 0, explodeOffset * 0.55]} {...makeHandlers("head")}>
          <mesh position={[0, 0.12, 1.48]} scale={[0.26, 0.22, 0.38]} castShadow>
            <sphereGeometry args={[1, 22, 20]} />
            <meshPhysicalMaterial
              {...pbr("head", "#4d7c0f", { roughness: 0.36, bump: "spiny" })}
            />
          </mesh>
          {[-1, 1].map((side) => (
            <mesh key={side} position={[side * 0.19, 0.18, 1.62]}>
              <sphereGeometry args={[0.052, 12, 12]} />
              <meshPhysicalMaterial {...pbr("head", "#09090b", { clearcoat: 1 })} />
            </mesh>
          ))}
        </group>

        {/* Wing-Like Hydrofoil Foreflippers */}
        <group ref={secondaryAnimRef} {...makeHandlers("foreflippers")}>
          {[-1, 1].map((side) => (
            <mesh
              key={side}
              position={[side * 1.42, 0.0, 0.52]}
              rotation={[0.08, -side * 0.35, -side * 0.12]}
              scale={[1.05, 0.1, 0.36]}
              castShadow
            >
              <sphereGeometry args={[1, 22, 16]} />
              <meshPhysicalMaterial
                {...pbr("foreflippers", "#3f6212", {
                  roughness: 0.34,
                  bump: "spiny",
                })}
              />
            </mesh>
          ))}
        </group>

        {/* Rudder Hind Flippers */}
        <group position={[0, 0, -explodeOffset * 0.4]} {...makeHandlers("hindflippers")}>
          {[-1, 1].map((side) => (
            <mesh
              key={side}
              position={[side * 0.72, -0.06, -1.28]}
              rotation={[0, side * 0.45, 0]}
              scale={[0.38, 0.08, 0.54]}
              castShadow
            >
              <sphereGeometry args={[1, 18, 14]} />
              <meshPhysicalMaterial
                {...pbr("hindflippers", "#3f6212", { bump: "spiny" })}
              />
            </mesh>
          ))}
        </group>

        {/* Hyper-Realistic Vaulted Alveolar Lungs, Diving Heart, Liver, Coiled Seagrass Gut & Carapace Spine */}
        <AnimalInternalOrgans
          specimenId={specimenId}
          selectedMeshId={selectedMeshId}
          hoveredMeshId={hoveredMeshId}
          xrayOpacity={xrayOpacity}
          forceVisible={forceOrgansVisible}
          liveMotion={liveMotion}
          motionSpeed={motionSpeed}
          organLayers={organLayers}
          onSelectMesh={onSelectMesh}
          onHoverMesh={onHoverMesh}
        />
      </group>
    );
  }

  /* =====================================================================
     8. SCANDINAVIAN BROWN BEAR (Ursus arctos — Class Mammalia)
     ===================================================================== */
  if (specimenId === "ursus-arctos" && bearGeos) {
    return (
      <group ref={rootRef}>
        <group ref={animGroupRef}>
          {/* Sculpted Continuous Grizzled Bear Torso */}
          <group {...makeHandlers("torso")}>
            <mesh
              geometry={bearGeos.bodyGeo}
              position={[0, 0.36, 0]}
              castShadow
              receiveShadow
              raycast={outerRaycast}
            >
              <meshPhysicalMaterial
                map={textures.bearFur}
                {...pbr("torso", "#ffffff", {
                  roughness: 0.92,
                  clearcoat: 0.03,
                  bump: "fuzzy",
                })}
              />
            </mesh>
            <mesh position={[0, 0.46, -1.48]} scale={[0.13, 0.13, 0.16]}>
              <sphereGeometry args={[1, 14, 14]} />
              <meshPhysicalMaterial
                map={textures.bearFur}
                {...pbr("torso", "#ffffff", { roughness: 0.92, clearcoat: 0 })}
              />
            </mesh>
            {/* Combed 3D Grizzly Pelage Coat across Torso */}
            {bearFurRegions && (
              <SetaeFur
                regions={bearFurRegions.torso}
                visible={xrayOpacity > 0.62}
                highlight={
                  selectedMeshId === "torso"
                    ? "selected"
                    : hoveredMeshId === "torso"
                      ? "hovered"
                      : null
                }
                roughness={0.86}
              />
            )}
          </group>

          {/* Iconic Muscular Interscapular Shoulder Hump */}
          <group
            position={[0, explodeOffset * 0.35, 0]}
            {...makeHandlers("shoulder_hump")}
          >
            <mesh
              geometry={bearGeos.humpGeo}
              position={[0, 0.84, 0.52]}
              scale={[0.62, 0.44, 0.56]}
              castShadow
              raycast={outerRaycast}
            >
              <meshPhysicalMaterial
                map={textures.bearFur}
                {...pbr("shoulder_hump", "#f5eadb", {
                  roughness: 0.92,
                  clearcoat: 0.04,
                  bump: "fuzzy",
                })}
              />
            </mesh>
            {bearFurRegions && (
              <SetaeFur
                regions={bearFurRegions.hump}
                visible={xrayOpacity > 0.62}
                highlight={
                  selectedMeshId === "shoulder_hump"
                    ? "selected"
                    : hoveredMeshId === "shoulder_hump"
                      ? "hovered"
                      : null
                }
                roughness={0.84}
              />
            )}
          </group>

          {/* Broad Mammalian Cranium, Rounded Ears & Dish-Face Profile */}
          <group
            position={[0, 0, explodeOffset * 0.55]}
            {...makeHandlers("skull_head")}
          >
            <mesh
              geometry={bearGeos.craniumGeo}
              position={[0, 0.58, 1.38]}
              scale={[0.46, 0.42, 0.48]}
              castShadow
            >
              <meshPhysicalMaterial
                map={textures.bearFur}
                {...pbr("skull_head", "#ffffff", {
                  roughness: 0.88,
                  clearcoat: 0.05,
                })}
              />
            </mesh>
            {bearFurRegions && (
              <SetaeFur
                regions={bearFurRegions.head}
                visible={xrayOpacity > 0.62}
                highlight={
                  selectedMeshId === "skull_head"
                    ? "selected"
                    : hoveredMeshId === "skull_head"
                      ? "hovered"
                      : null
                }
                roughness={0.85}
              />
            )}
            {/* Rounded Mammalian Pinnae (Ears) */}
            {[-1, 1].map((side) => (
              <mesh
                key={side}
                position={[side * 0.34, 0.94, 1.24]}
                scale={[0.14, 0.15, 0.08]}
              >
                <sphereGeometry args={[1, 16, 14]} />
                <meshPhysicalMaterial
                  map={textures.bearFur}
                  {...pbr("skull_head", "#ffffff", { roughness: 0.9 })}
                />
              </mesh>
            ))}
            {/* Dark Eyes */}
            {[-1, 1].map((side) => (
              <mesh key={side} position={[side * 0.22, 0.66, 1.72]}>
                <sphereGeometry args={[0.048, 14, 14]} />
                <meshPhysicalMaterial
                  {...pbr("skull_head", "#171310", {
                    roughness: 0.1,
                    clearcoat: 1,
                  })}
                />
              </mesh>
            ))}
          </group>

          {/* Muzzle, Olfactory Rhinarium & Omnivorous Jaws */}
          <group
            position={[0, 0, explodeOffset * 0.7]}
            {...makeHandlers("jaws")}
          >
            <mesh
              position={[0, 0.44, 1.82]}
              rotation={[Math.PI / 2, 0, 0]}
              scale={[0.92, 1, 0.82]}
              castShadow
            >
              <cylinderGeometry args={[0.19, 0.3, 0.5, 20]} />
              <meshPhysicalMaterial
                {...pbr("jaws", "#8f6a47", { roughness: 0.82, clearcoat: 0.08 })}
              />
            </mesh>
            {/* Wet Black Nose (Rhinarium) */}
            <mesh position={[0, 0.5, 2.08]} scale={[0.13, 0.1, 0.09]}>
              <sphereGeometry args={[1, 16, 14]} />
              <meshPhysicalMaterial
                {...pbr("jaws", "#181513", { roughness: 0.22, clearcoat: 0.9 })}
              />
            </mesh>
          </group>

          {/* Four Curved Anatomical Plantigrade Limbs & Digging Claws */}
          <group
            position={[0, -explodeOffset * 0.35, 0]}
            {...makeHandlers("limbs")}
          >
            {[
              [-0.46, 0.66, true],
              [0.46, 0.66, true],
              [-0.44, -0.78, false],
              [0.44, -0.78, false],
            ].map(([x, z, isFore], idx) => (
              <group key={idx} position={[x as number, 0.04, z as number]}>
                <mesh
                  geometry={isFore ? bearGeos.foreLegGeo : bearGeos.hindLegGeo}
                  castShadow
                >
                  <meshPhysicalMaterial
                    map={textures.bearFur}
                    {...pbr("limbs", "#e5d5c3", {
                      roughness: 0.92,
                      clearcoat: 0.03,
                      bump: "fuzzy",
                    })}
                  />
                </mesh>
                <mesh
                  position={[0, -1.04, 0.18]}
                  scale={[0.23, 0.11, 0.32]}
                  castShadow
                >
                  <sphereGeometry args={[1, 16, 14]} />
                  <meshPhysicalMaterial
                    {...pbr("limbs", "#3b2414", { roughness: 0.85 })}
                  />
                </mesh>
                {[-0.12, -0.06, 0, 0.06, 0.12].map((cx, ci) => (
                  <mesh
                    key={ci}
                    position={[cx, -1.07, 0.48]}
                    rotation={[1.2, 0, 0]}
                  >
                    <coneGeometry args={[0.02, 0.15, 8]} />
                    <meshPhysicalMaterial
                      {...pbr("limbs", "#d6cbb8", { roughness: 0.42 })}
                    />
                  </mesh>
                ))}
              </group>
            ))}
            {bearFurRegions && (
              <SetaeFur
                regions={bearFurRegions.limbs}
                visible={xrayOpacity > 0.62}
                highlight={
                  selectedMeshId === "limbs"
                    ? "selected"
                    : hoveredMeshId === "limbs"
                      ? "hovered"
                      : null
                }
                roughness={0.86}
              />
            )}
          </group>

          {/* Hyper-Realistic 4-Chambered Heart, Lungs, Ribcage, Spine, Brain, Liver, Stomach, Intestines & Kidneys */}
          <AnimalInternalOrgans
            specimenId={specimenId}
            selectedMeshId={selectedMeshId}
            hoveredMeshId={hoveredMeshId}
            xrayOpacity={xrayOpacity}
            forceVisible={forceOrgansVisible}
          liveMotion={liveMotion}
            motionSpeed={motionSpeed}
            hibernationMode={hibernationMode}
            organLayers={organLayers}
            onSelectMesh={onSelectMesh}
            onHoverMesh={onHoverMesh}
          />
        </group>
      </group>
    );
  }

  /* =====================================================================
     9. SECRETARY BIRD (Sagittarius serpentarius — Class Aves)
     ===================================================================== */
  if (specimenId === "sagittarius-serpentarius" && birdGeos) {
    return (
      <group ref={rootRef}>
        {/* Sleek Feathered Avian Torso & Curved Neck */}
        <group {...makeHandlers("wings")}>
          <mesh
            position={[0, 0.74, -0.04]}
            rotation={[-0.38, 0, 0]}
            scale={[0.42, 0.44, 0.76]}
            castShadow
            raycast={outerRaycast}
          >
            <sphereGeometry args={[1, 28, 24]} />
            <meshPhysicalMaterial
              {...pbr("wings", "#d9dde2", { roughness: 0.8, clearcoat: 0.05 })}
            />
          </mesh>
          <mesh geometry={birdGeos.neckGeo} castShadow>
            <meshPhysicalMaterial
              {...pbr("wings", "#e5e8ec", { roughness: 0.82, clearcoat: 0.04 })}
            />
          </mesh>
          {/* Broad Sweeping Feathered Wings (Gray Coverts + Black Primaries) */}
          {[-1, 1].map((side) => (
            <group
              key={side}
              position={[side * 0.34, 0.88, 0.08]}
              rotation={[0.25, -side * 0.18, -side * 0.32]}
            >
              <mesh
                geometry={birdGeos.wingGeo}
                scale={[side, 1, 1]}
                rotation={[-Math.PI / 2, 0, 0]}
                castShadow
              >
                <meshPhysicalMaterial
                  side={THREE.DoubleSide}
                  {...pbr("wings", "#c5cbd3", { roughness: 0.82, clearcoat: 0.05 })}
                />
              </mesh>
              {/* Sculpted Black Primary Flight Feather Tips (organic airfoil, zero boxy slabs!) */}
              <mesh
                geometry={birdGeos.primaryTipGeo}
                position={[side * 1.15, -0.01, -0.06]}
                scale={[side, 1, 1]}
                rotation={[-Math.PI / 2, 0, 0]}
                castShadow
              >
                <meshPhysicalMaterial
                  side={THREE.DoubleSide}
                  {...pbr("wings", "#1c1e22", { roughness: 0.78 })}
                />
              </mesh>
            </group>
          ))}
        </group>

        {/* Head, Bare Orange-Red Facial Skin & Occipital Quill Crest */}
        <group
          position={[0, explodeOffset * 0.3, explodeOffset * 0.3]}
          {...makeHandlers("head_crest")}
        >
          <mesh position={[0, 1.68, 0.68]} scale={[0.17, 0.16, 0.24]} castShadow>
            <sphereGeometry args={[1, 20, 18]} />
            <meshPhysicalMaterial
              {...pbr("head_crest", "#e8eaed", { roughness: 0.8 })}
            />
          </mesh>
          {/* Iconic Orange-Red Bare Facial Patch */}
          {[-1, 1].map((side) => (
            <mesh
              key={side}
              position={[side * 0.12, 1.68, 0.8]}
              scale={[0.06, 0.06, 0.1]}
            >
              <sphereGeometry args={[1, 12, 12]} />
              <meshPhysicalMaterial
                {...pbr("head_crest", "#e05a28", { roughness: 0.5 })}
              />
            </mesh>
          ))}
          {/* Fanning Crown of Black Quill-Like Occipital Crest Plumes */}
          {[-0.3, -0.15, 0, 0.15, 0.3].map((ang, idx) => (
            <mesh
              key={idx}
              position={[ang * 0.22, 1.82 + (2 - Math.abs(idx - 2)) * 0.04, 0.32]}
              rotation={[-1.08 + Math.abs(ang) * 0.2, ang * 0.8, 0]}
            >
              <coneGeometry args={[0.026, 0.58, 8]} />
              <meshPhysicalMaterial
                {...pbr("head_crest", "#18191c", { roughness: 0.72 })}
              />
            </mesh>
          ))}
        </group>

        {/* Hooked Raptorial Beak */}
        <group
          position={[0, explodeOffset * 0.3, explodeOffset * 0.45]}
          {...makeHandlers("beak")}
        >
          <mesh
            position={[0, 1.62, 0.98]}
            rotation={[Math.PI / 2 + 0.32, 0, 0]}
          >
            <coneGeometry args={[0.072, 0.32, 12]} />
            <meshPhysicalMaterial
              {...pbr("beak", "#42403c", { roughness: 0.32, clearcoat: 0.65 })}
            />
          </mesh>
        </group>

        {/* Elongated Central Tail Rectrices */}
        <group
          position={[0, 0, -explodeOffset * 0.5]}
          {...makeHandlers("tail_feathers")}
        >
          {[-0.08, 0.08].map((x, idx) => (
            <mesh
              key={idx}
              position={[x, 0.32, -1.25]}
              rotation={[-Math.PI / 2 + 0.34, 0, 0]}
              scale={[1, 1, 0.18]}
            >
              <coneGeometry args={[0.12, 1.45, 8]} />
              <meshPhysicalMaterial
                {...pbr("tail_feathers", "#222428", { roughness: 0.75 })}
              />
            </mesh>
          ))}
        </group>

        {/* Elongated Crane-Like Scaly Stomping Legs + Black Feathered Breeches */}
        <group
          position={[0, -explodeOffset * 0.35, 0]}
          {...makeHandlers("legs")}
        >
          {[-1, 1].map((side) => (
            <group key={side} position={[side * 0.22, 0.28, 0.02]}>
              {/* Black feathered upper leg breeches */}
              <mesh position={[0, 0.02, 0]}>
                <capsuleGeometry args={[0.11, 0.38, 10, 14]} />
                <meshPhysicalMaterial
                  {...pbr("legs", "#1b1c1f", { roughness: 0.85 })}
                />
              </mesh>
              {/* Curved bare pinkish-tan scaly tarsometatarsus */}
              <mesh geometry={birdGeos.legGeo} position={[0, -0.1, 0]} castShadow>
                <meshPhysicalMaterial
                  {...pbr("legs", "#d49b82", { roughness: 0.62 })}
                />
              </mesh>
              {/* Anisodactyl Raptor Toes (3 forward + 1 hallux) */}
              {[-0.25, 0, 0.25].map((a, ti) => (
                <mesh
                  key={ti}
                  position={[Math.sin(a) * 0.12, -1.42, 0.18]}
                  rotation={[Math.PI / 2, a, 0]}
                >
                  <cylinderGeometry args={[0.014, 0.01, 0.26, 8]} />
                  <meshPhysicalMaterial {...pbr("legs", "#c48b72")} />
                </mesh>
              ))}
            </group>
          ))}
        </group>

        {/* Hyper-Realistic 4-Chambered Avian Heart, Keeled Sternum, Parabronchial Lungs, 7 Air Sacs & Gizzard */}
        <AnimalInternalOrgans
          specimenId={specimenId}
          selectedMeshId={selectedMeshId}
          hoveredMeshId={hoveredMeshId}
          xrayOpacity={xrayOpacity}
          forceVisible={forceOrgansVisible}
          liveMotion={liveMotion}
          motionSpeed={motionSpeed}
          organLayers={organLayers}
          onSelectMesh={onSelectMesh}
          onHoverMesh={onHoverMesh}
        />
      </group>
    );
  }

  /* =====================================================================
     10. DOLLY VARDEN TROUT (Salvelinus malma — Class Actinopterygii)
     ===================================================================== */
  if (specimenId === "salvelinus-malma" && troutBodyGeo) {
    return (
      <group ref={rootRef}>
        {/* Spotted Streamlined Salmonid Body */}
        <group {...makeHandlers("head")}>
          <mesh
            geometry={troutBodyGeo}
            castShadow
            receiveShadow
            raycast={outerRaycast}
          >
            <meshPhysicalMaterial
              map={textures.troutSkin}
              {...pbr("head", "#ffffff", {
                roughness: 0.24,
                clearcoat: 0.85,
                bump: "none",
              })}
            />
          </mesh>
          {/* Bright Trout Eyes */}
          {[-1, 1].map((side) => (
            <group key={side} position={[side * 0.17, 0.18, 1.48]}>
              <mesh>
                <sphereGeometry args={[0.068, 16, 16]} />
                <meshPhysicalMaterial
                  {...pbr("head", "#e5c158", { roughness: 0.1, clearcoat: 1 })}
                />
              </mesh>
              <mesh position={[side * 0.04, 0, 0.02]}>
                <sphereGeometry args={[0.042, 12, 12]} />
                <meshBasicMaterial color="#0f1215" />
              </mesh>
            </group>
          ))}
        </group>

        {/* Single Hinged Bony Operculum (Gill Cover) */}
        <group {...makeHandlers("operculum")}>
          {[-1, 1].map((side) => (
            <mesh
              key={side}
              position={[side * 0.24, 0.08, 1.06]}
              rotation={[0, side * 0.22, 0]}
              scale={[0.06, 0.34, 0.26]}
            >
              <sphereGeometry args={[1, 18, 16]} />
              <meshPhysicalMaterial
                {...pbr("operculum", "#8aa395", {
                  roughness: 0.22,
                  clearcoat: 0.9,
                })}
              />
            </mesh>
          ))}
        </group>

        {/* Rayed Dorsal Fin */}
        <group
          position={[0, explodeOffset * 0.4, 0]}
          {...makeHandlers("dorsal_fin")}
        >
          <mesh
            position={[0, 0.56, 0.12]}
            rotation={[-0.35, 0, 0]}
            scale={[0.07, 0.72, 0.52]}
            castShadow
          >
            <coneGeometry args={[0.55, 0.85, 4]} />
            <meshPhysicalMaterial
              {...pbr("dorsal_fin", "#4c614e", {
                roughness: 0.4,
                opacityScale: 0.88,
              })}
            />
          </mesh>
        </group>

        {/* Diagnostic Fleshy Salmonid Adipose Fin */}
        <group
          position={[0, explodeOffset * 0.4, 0]}
          {...makeHandlers("adipose_fin")}
        >
          <mesh
            position={[0, 0.34, -1.04]}
            rotation={[-0.55, 0, 0]}
            scale={[0.06, 0.28, 0.24]}
          >
            <coneGeometry args={[0.42, 0.6, 8]} />
            <meshPhysicalMaterial
              {...pbr("adipose_fin", "#5e6e58", { roughness: 0.45 })}
            />
          </mesh>
        </group>

        {/* White-Edged Pectoral & Pelvic Fins */}
        <group
          position={[0, -explodeOffset * 0.3, 0]}
          {...makeHandlers("pectoral_fins")}
        >
          {[-1, 1].map((side) => (
            <group key={side}>
              <mesh
                position={[side * 0.42, -0.22, 0.62]}
                rotation={[0.25, -side * 0.4, -side * 1.15]}
                scale={[0.06, 0.68, 0.32]}
              >
                <coneGeometry args={[0.42, 0.82, 4]} />
                <meshPhysicalMaterial
                  {...pbr("pectoral_fins", "#c86d51", {
                    roughness: 0.38,
                    opacityScale: 0.9,
                  })}
                />
              </mesh>
              <mesh
                position={[side * 0.28, -0.34, -0.22]}
                rotation={[0.3, -side * 0.3, -side * 0.95]}
                scale={[0.05, 0.46, 0.22]}
              >
                <coneGeometry args={[0.38, 0.68, 4]} />
                <meshPhysicalMaterial
                  {...pbr("pectoral_fins", "#d4795d", { opacityScale: 0.9 })}
                />
              </mesh>
            </group>
          ))}
        </group>

        {/* Lateral Line */}
        <group {...makeHandlers("lateral_line")}>
          {[-1, 1].map((side) => (
            <mesh
              key={side}
              position={[side * 0.28, 0.12, -0.15]}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <cylinderGeometry args={[0.012, 0.012, 2.25, 8]} />
              <meshPhysicalMaterial {...pbr("lateral_line", "#dbe4de")} />
            </mesh>
          ))}
        </group>

        {/* Symmetrical Forked Homocercal Caudal Fin */}
        <group
          ref={secondaryAnimRef}
          position={[0, 0, -1.78 - explodeOffset * 0.45]}
          {...makeHandlers("caudal_fin")}
        >
          <mesh
            position={[0, 0.26, -0.26]}
            rotation={[-0.78, 0, 0]}
            scale={[0.06, 0.85, 0.36]}
          >
            <coneGeometry args={[0.36, 0.82, 4]} />
            <meshPhysicalMaterial
              {...pbr("caudal_fin", "#4c5c4e", { opacityScale: 0.9 })}
            />
          </mesh>
          <mesh
            position={[0, -0.26, -0.26]}
            rotation={[Math.PI + 0.78, 0, 0]}
            scale={[0.06, 0.85, 0.36]}
          >
            <coneGeometry args={[0.36, 0.82, 4]} />
            <meshPhysicalMaterial
              {...pbr("caudal_fin", "#4c5c4e", { opacityScale: 0.9 })}
            />
          </mesh>
        </group>

        {/* Hyper-Realistic Swim Bladder, 2-Chambered Heart, 4 Fringed Gill Arches, Liver, Gut & Bony Spine */}
        <AnimalInternalOrgans
          specimenId={specimenId}
          selectedMeshId={selectedMeshId}
          hoveredMeshId={hoveredMeshId}
          xrayOpacity={xrayOpacity}
          forceVisible={forceOrgansVisible}
          liveMotion={liveMotion}
          motionSpeed={motionSpeed}
          organLayers={organLayers}
          onSelectMesh={onSelectMesh}
          onHoverMesh={onHoverMesh}
        />
      </group>
    );
  }

  /* =====================================================================
     11. CALCAREOUS SPONGE — SCYPHA (Phylum 1: Porifera)
     ===================================================================== */
  if (specimenId === "scypha-sponge" && spongeGeo) {
    return (
      <group ref={rootRef}>
        {/* Main Cylindrical Vase Sponge Body */}
        <group {...makeHandlers("spicules")}>
          <mesh geometry={spongeGeo} castShadow receiveShadow raycast={outerRaycast}>
            <meshPhysicalMaterial
              {...pbr("spicules", "#d6be92", {
                roughness: 0.88,
                clearcoat: 0.04,
                bump: "spiny",
              })}
            />
          </mesh>
          {/* Side budding daughter cylinder */}
          <mesh
            geometry={spongeGeo}
            position={[0.62, -0.35, 0.25]}
            rotation={[0.15, 0, -0.38]}
            scale={[0.52, 0.52, 0.52]}
            castShadow
          >
            <meshPhysicalMaterial
              {...pbr("spicules", "#cdb384", { roughness: 0.9, bump: "spiny" })}
            />
          </mesh>
        </group>

        {/* Apical Osculum & Crown of Fine Calcareous Spicule Fringe */}
        <group position={[0, explodeOffset * 0.4, 0]} {...makeHandlers("osculum")}>
          <mesh position={[0, 1.24, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.31, 0.05, 12, 28]} />
            <meshPhysicalMaterial {...pbr("osculum", "#e6d4b1", { roughness: 0.8 })} />
          </mesh>
          {Array.from({ length: 18 }, (_, i) => {
            const a = (i / 18) * Math.PI * 2;
            return (
              <mesh
                key={i}
                position={[Math.cos(a) * 0.31, 1.38, Math.sin(a) * 0.31]}
                rotation={[Math.sin(a) * 0.22, 0, -Math.cos(a) * 0.22]}
              >
                <coneGeometry args={[0.012, 0.28, 6]} />
                <meshStandardMaterial color="#f5ebd6" roughness={0.65} />
              </mesh>
            );
          })}
        </group>

        {/* Numerous Lateral Dermal Body Pores (Ostia) */}
        <group {...makeHandlers("ostia")}>
          {[-0.25, 0.05, 0.35, 0.65, 0.92].map((y, row) =>
            Array.from({ length: 10 }, (_, col) => {
              const a = (col / 10) * Math.PI * 2 + row * 0.3;
              const rad = 0.53 - Math.abs(y - 0.45) * 0.12;
              return (
                <mesh
                  key={`${row}_${col}`}
                  position={[Math.cos(a) * rad, y, Math.sin(a) * rad]}
                  rotation={[0, -a, Math.PI / 2]}
                >
                  <cylinderGeometry args={[0.038, 0.032, 0.05, 10]} />
                  <meshStandardMaterial color="#6e5a3d" roughness={0.95} />
                </mesh>
              );
            })
          )}
        </group>

        {/* Basal Attachment Holdfast */}
        <group position={[0, -explodeOffset * 0.3, 0]} {...makeHandlers("holdfast")}>
          <mesh position={[0, -0.82, 0]} scale={[0.52, 0.14, 0.52]} castShadow>
            <cylinderGeometry args={[0.85, 1.15, 1, 24]} />
            <meshPhysicalMaterial {...pbr("holdfast", "#a68c60", { roughness: 0.92 })} />
          </mesh>
        </group>

        {/* Hyper-Realistic Spongocoel Atrium & Stacked Golden Flagellated Choanocyte Radial Chambers */}
        <AnimalInternalOrgans
          specimenId={specimenId}
          selectedMeshId={selectedMeshId}
          hoveredMeshId={hoveredMeshId}
          xrayOpacity={xrayOpacity}
          forceVisible={forceOrgansVisible}
          liveMotion={liveMotion}
          motionSpeed={motionSpeed}
          organLayers={organLayers}
          onSelectMesh={onSelectMesh}
          onHoverMesh={onHoverMesh}
        />
      </group>
    );
  }

  /* =====================================================================
     12. SHEEP LIVER FLUKE — FASCIOLA HEPATICA (Phylum 3: Platyhelminthes)
     ===================================================================== */
  if (specimenId === "fasciola-hepatica" && flukeGeo) {
    return (
      <group ref={rootRef}>
        {/* Dorsoventrally Flattened Leaf-Like Body */}
        <group {...makeHandlers("flat_body")}>
          <mesh
            geometry={flukeGeo}
            position={[0, 0.04, 0]}
            castShadow
            receiveShadow
            raycast={outerRaycast}
          >
            <meshPhysicalMaterial
              {...pbr("flat_body", "#c27363", {
                roughness: 0.42,
                clearcoat: 0.65,
                bump: "chitin",
              })}
            />
          </mesh>
        </group>

        {/* Anterior Oral Sucker at Cephalic Cone Tip */}
        <group position={[0, 0, explodeOffset * 0.4]} {...makeHandlers("oral_sucker")}>
          <mesh position={[0, 0.08, 1.48]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.1, 0.045, 12, 22]} />
            <meshPhysicalMaterial {...pbr("oral_sucker", "#a84e3e", { clearcoat: 0.7 })} />
          </mesh>
        </group>

        {/* Muscular Ventral Sucker (Acetabulum) */}
        <group position={[0, -explodeOffset * 0.3, 0]} {...makeHandlers("ventral_sucker")}>
          <mesh position={[0, -0.02, 0.88]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.15, 0.055, 12, 24]} />
            <meshPhysicalMaterial {...pbr("ventral_sucker", "#943f32", { clearcoat: 0.75 })} />
          </mesh>
        </group>

        {/* Hyper-Realistic Dendritic Bifurcated Blind Gut, Lateral Diverticula & Flame-Cell Protonephridia */}
        <AnimalInternalOrgans
          specimenId={specimenId}
          selectedMeshId={selectedMeshId}
          hoveredMeshId={hoveredMeshId}
          xrayOpacity={xrayOpacity}
          forceVisible={forceOrgansVisible}
          liveMotion={liveMotion}
          motionSpeed={motionSpeed}
          organLayers={organLayers}
          onSelectMesh={onSelectMesh}
          onHoverMesh={onHoverMesh}
        />
      </group>
    );
  }

  /* =====================================================================
     13. GIANT ROUNDWORM — ASCARIS LUMBRICOIDES (Phylum 4: Nematoda)
     ===================================================================== */
  if (specimenId === "ascaris-lumbricoides" && ascarisGeo) {
    return (
      <group ref={rootRef}>
        {/* Smooth Unsegmented Elastin Cuticle Cylindrical Body */}
        <group {...makeHandlers("cuticle_body")}>
          <mesh
            geometry={ascarisGeo}
            castShadow
            receiveShadow
            raycast={outerRaycast}
          >
            <meshPhysicalMaterial
              {...pbr("cuticle_body", "#e8c4b4", {
                roughness: 0.24,
                clearcoat: 0.85,
                bump: "none",
              })}
            />
          </mesh>
        </group>

        {/* Anterior Tri-Radiate Mouth Lips */}
        <group {...makeHandlers("mouth_lips")}>
          <mesh position={[1.2, 0.12, 0.98]}>
            <sphereGeometry args={[0.068, 14, 14]} />
            <meshPhysicalMaterial {...pbr("mouth_lips", "#c78572", { clearcoat: 0.7 })} />
          </mesh>
        </group>

        {/* Posterior Tapered Hooked Tail */}
        <group {...makeHandlers("tail_hook")}>
          <mesh position={[-1.18, 0.06, -0.68]}>
            <sphereGeometry args={[0.056, 12, 12]} />
            <meshPhysicalMaterial {...pbr("tail_hook", "#c98b78")} />
          </mesh>
        </group>

        {/* Hyper-Realistic Fluid Pseudocoelom, Coiled Ovaries/Uterus & Complete Mouth-to-Anus Intestine */}
        <AnimalInternalOrgans
          specimenId={specimenId}
          selectedMeshId={selectedMeshId}
          hoveredMeshId={hoveredMeshId}
          xrayOpacity={xrayOpacity}
          forceVisible={forceOrgansVisible}
          liveMotion={liveMotion}
          motionSpeed={motionSpeed}
          organLayers={organLayers}
          ascarisGeo={ascarisGeo}
          onSelectMesh={onSelectMesh}
          onHoverMesh={onHoverMesh}
        />
      </group>
    );
  }

  /* =====================================================================
     14. INDIAN EARTHWORM — METAPHIRE POSTHUMA (Phylum 6: Annelida)
     ===================================================================== */
  if (specimenId === "metaphire-posthuma" && earthwormGeos) {
    return (
      <group ref={rootRef}>
        {/* Metameric Ring-Segmented Moist Body */}
        <group {...makeHandlers("segmented_body")}>
          <mesh
            geometry={earthwormGeos.bodyGeo}
            castShadow
            receiveShadow
            raycast={outerRaycast}
          >
            <meshPhysicalMaterial
              {...pbr("segmented_body", "#944937", {
                roughness: 0.2,
                clearcoat: 0.92,
                bump: "chitin",
              })}
            />
          </mesh>
        </group>

        {/* Swollen Paler Glandular Clitellum Collar (Segments 14-16) */}
        <group position={[0, explodeOffset * 0.25, 0]} {...makeHandlers("clitellum")}>
          <mesh position={[0.06, 0.12, 0.65]} rotation={[Math.PI / 2, 0, -0.08]}>
            <cylinderGeometry args={[0.215, 0.215, 0.36, 22]} />
            <meshPhysicalMaterial
              {...pbr("clitellum", "#cfa078", {
                roughness: 0.26,
                clearcoat: 0.85,
                bump: "none",
              })}
            />
          </mesh>
        </group>

        {/* Anterior Prostomium Sensory Lip */}
        <group position={[0, 0, explodeOffset * 0.35]} {...makeHandlers("prostomium")}>
          <mesh position={[0, 0.1, 1.66]} scale={[0.1, 0.08, 0.14]}>
            <sphereGeometry args={[1, 14, 14]} />
            <meshPhysicalMaterial
              {...pbr("prostomium", "#b5614d", { clearcoat: 0.85 })}
            />
          </mesh>
        </group>

        {/* Hyper-Realistic Pulsating Dorsal Vessel, 5 Arched Aortic Hearts, Crop, Gizzard, Gut & 20 Metanephridia */}
        <AnimalInternalOrgans
          specimenId={specimenId}
          selectedMeshId={selectedMeshId}
          hoveredMeshId={hoveredMeshId}
          xrayOpacity={xrayOpacity}
          forceVisible={forceOrgansVisible}
          liveMotion={liveMotion}
          motionSpeed={motionSpeed}
          organLayers={organLayers}
          onSelectMesh={onSelectMesh}
          onHoverMesh={onHoverMesh}
        />
      </group>
    );
  }

  /* =====================================================================
     15. ROYAL BENGAL TIGER (Panthera tigris — Class Mammalia, Order Carnivora)
     ===================================================================== */
  if (specimenId === "panthera-tigris" && tigerGeos) {
    return (
      <group ref={rootRef}>
        <group ref={animGroupRef}>
          {/* Athletic Striped Feline Torso + Combed Striped Pelage */}
          <group {...makeHandlers("torso")}>
            <mesh
              geometry={tigerGeos.bodyGeo}
              position={[0, 0.42, 0]}
              castShadow
              receiveShadow
              raycast={outerRaycast}
            >
              <meshPhysicalMaterial
                map={textures.tigerFur}
                {...pbr("torso", "#ffffff", {
                  roughness: 0.88,
                  clearcoat: 0.04,
                  bump: "fuzzy",
                })}
              />
            </mesh>
            {tigerFurRegions && (
              <SetaeFur
                regions={tigerFurRegions.torso}
                visible={xrayOpacity > 0.62}
                highlight={
                  selectedMeshId === "torso"
                    ? "selected"
                    : hoveredMeshId === "torso"
                      ? "hovered"
                      : null
                }
                roughness={0.84}
              />
            )}
          </group>

          {/* Sculpted Felid Skull, White Cheek Ruffs, Rounded Ears & Binocular Amber Eyes */}
          <group
            position={[0, 0, explodeOffset * 0.55]}
            {...makeHandlers("skull_head")}
          >
            <mesh
              geometry={tigerGeos.craniumGeo}
              position={[0, 0.64, 1.38]}
              scale={[0.39, 0.36, 0.41]}
              castShadow
            >
              <meshPhysicalMaterial
                map={textures.tigerFur}
                {...pbr("skull_head", "#ffffff", {
                  roughness: 0.86,
                  clearcoat: 0.05,
                })}
              />
            </mesh>
            {tigerFurRegions && (
              <SetaeFur
                regions={tigerFurRegions.head}
                visible={xrayOpacity > 0.62}
                highlight={
                  selectedMeshId === "skull_head"
                    ? "selected"
                    : hoveredMeshId === "skull_head"
                      ? "hovered"
                      : null
                }
                roughness={0.84}
              />
            )}
            {/* Characteristic White Felid Cheek Ruffs */}
            {[-1, 1].map((side) => (
              <mesh
                key={`ruff-${side}`}
                position={[side * 0.34, 0.54, 1.44]}
                scale={[0.16, 0.14, 0.14]}
              >
                <sphereGeometry args={[1, 14, 12]} />
                <meshPhysicalMaterial
                  {...pbr("skull_head", "#f7efe0", { roughness: 0.9, clearcoat: 0 })}
                />
              </mesh>
            ))}
            {/* Rounded Black Ears with Iconic White Eye-Spot Ocelli on the Back */}
            {[-1, 1].map((side) => (
              <group key={`ear-${side}`} position={[side * 0.28, 0.96, 1.25]}>
                <mesh scale={[0.11, 0.13, 0.07]}>
                  <sphereGeometry args={[1, 14, 12]} />
                  <meshPhysicalMaterial
                    {...pbr("skull_head", "#1c1815", { roughness: 0.9 })}
                  />
                </mesh>
                <mesh position={[0, 0.01, -0.055]} scale={[0.055, 0.055, 0.02]}>
                  <sphereGeometry args={[1, 10, 10]} />
                  <meshPhysicalMaterial
                    {...pbr("skull_head", "#f9f6ee", { roughness: 0.88 })}
                  />
                </mesh>
              </group>
            ))}
            {/* Forward-Facing Binocular Amber Eyes */}
            {[-1, 1].map((side) => (
              <group key={`eye-${side}`} position={[side * 0.17, 0.7, 1.72]}>
                <mesh>
                  <sphereGeometry args={[0.048, 16, 14]} />
                  <meshPhysicalMaterial
                    {...pbr("skull_head", "#d9911a", {
                      roughness: 0.06,
                      clearcoat: 1,
                    })}
                  />
                </mesh>
                <mesh position={[0, 0, 0.038]}>
                  <sphereGeometry args={[0.022, 10, 10]} />
                  <meshBasicMaterial color="#0b0907" />
                </mesh>
              </group>
            ))}
          </group>

          {/* Shortened High-Torque Muzzle, Pink-Black Nose & Carnivore Canines */}
          <group position={[0, 0, explodeOffset * 0.7]} {...makeHandlers("jaws")}>
            <mesh
              position={[0, 0.52, 1.78]}
              scale={[0.21, 0.16, 0.24]}
              castShadow
            >
              <sphereGeometry args={[1, 18, 16]} />
              <meshPhysicalMaterial
                {...pbr("jaws", "#f4e6d0", { roughness: 0.85, clearcoat: 0.06 })}
              />
            </mesh>
            {/* Rose-Terracotta Felid Rhinarium (Nose) */}
            <mesh position={[0, 0.57, 1.98]} scale={[0.09, 0.065, 0.06]}>
              <sphereGeometry args={[1, 14, 12]} />
              <meshPhysicalMaterial
                {...pbr("jaws", "#b55852", { roughness: 0.22, clearcoat: 0.88 })}
              />
            </mesh>
            {/* Upper 7.5 cm Carnivore Canine Tips */}
            {[-0.08, 0.08].map((x) => (
              <mesh
                key={x}
                position={[x, 0.4, 1.9]}
                rotation={[Math.PI, 0, 0]}
              >
                <coneGeometry args={[0.02, 0.11, 8]} />
                <meshPhysicalMaterial
                  {...pbr("jaws", "#f6f0df", { roughness: 0.22, clearcoat: 0.8 })}
                />
              </mesh>
            ))}
          </group>

          {/* Muscular Digitigrade Limbs & Padded Paws */}
          <group position={[0, -explodeOffset * 0.35, 0]} {...makeHandlers("limbs")}>
            {[
              [-0.4, 0.68, true],
              [0.4, 0.68, true],
              [-0.38, -0.78, false],
              [0.38, -0.78, false],
            ].map(([x, z, isFore], idx) => (
              <group key={idx} position={[x as number, 0.06, z as number]}>
                <mesh
                  geometry={isFore ? tigerGeos.foreLegGeo : tigerGeos.hindLegGeo}
                  castShadow
                >
                  <meshPhysicalMaterial
                    map={textures.tigerFur}
                    {...pbr("limbs", "#ffffff", {
                      roughness: 0.88,
                      clearcoat: 0.04,
                      bump: "fuzzy",
                    })}
                  />
                </mesh>
                <mesh
                  position={[0, -1.04, 0.14]}
                  scale={[0.17, 0.09, 0.22]}
                  castShadow
                >
                  <sphereGeometry args={[1, 16, 14]} />
                  <meshPhysicalMaterial
                    {...pbr("limbs", "#efe0c6", { roughness: 0.88 })}
                  />
                </mesh>
              </group>
            ))}
          </group>

          {/* Long Muscular Ringed Counterbalance Tail */}
          <group
            ref={secondaryAnimRef}
            position={[0, 0, -explodeOffset * 0.45]}
            {...makeHandlers("tail")}
          >
            <mesh geometry={tigerGeos.tailGeo} castShadow>
              <meshPhysicalMaterial
                map={textures.tigerFur}
                {...pbr("tail", "#ffffff", {
                  roughness: 0.86,
                  clearcoat: 0.04,
                  bump: "fuzzy",
                })}
              />
            </mesh>
          </group>

          <AnimalInternalOrgans
            specimenId={specimenId}
            selectedMeshId={selectedMeshId}
            hoveredMeshId={hoveredMeshId}
            xrayOpacity={xrayOpacity}
            forceVisible={forceOrgansVisible}
            liveMotion={liveMotion}
            motionSpeed={motionSpeed}
            organLayers={organLayers}
            onSelectMesh={onSelectMesh}
            onHoverMesh={onHoverMesh}
          />
        </group>
      </group>
    );
  }

  /* =====================================================================
     16. KING COBRA (Ophiophagus hannah — Class Reptilia, Order Squamata)
     ===================================================================== */
  if (specimenId === "ophiophagus-hannah" && cobraGeos) {
    return (
      <group ref={rootRef}>
        <group ref={animGroupRef}>
          {/* Sinuous Coiled Serpentine Body with Imbricate Scales */}
          <group {...makeHandlers("torso")}>
            <mesh
              geometry={cobraGeos.bodyGeo}
              castShadow
              receiveShadow
              raycast={outerRaycast}
            >
              <meshPhysicalMaterial
                map={textures.cobraScale}
                {...pbr("torso", "#ffffff", {
                  roughness: 0.34,
                  clearcoat: 0.62,
                  bump: "chitin",
                })}
              />
            </mesh>
          </group>

          {/* Flared Cervical Threat Hood with Pale Ventral Chevrons */}
          <group
            position={[0, 0.78, 0.52]}
            rotation={[-0.24, 0, 0]}
            {...makeHandlers("hood")}
          >
            <mesh
              geometry={cobraGeos.hoodGeo}
              castShadow
              receiveShadow
              raycast={outerRaycast}
            >
              <meshPhysicalMaterial
                map={textures.cobraScale}
                {...pbr("hood", "#ffffff", {
                  roughness: 0.34,
                  clearcoat: 0.6,
                  bump: "chitin",
                })}
              />
            </mesh>
            {/* Pale Cream-Gold Ventral Threat Throat Shield */}
            <mesh position={[0, -0.02, 0.052]} scale={[0.32, 0.38, 0.04]}>
              <sphereGeometry args={[1, 18, 16]} />
              <meshPhysicalMaterial
                {...pbr("hood", "#e6d298", { roughness: 0.42, clearcoat: 0.35 })}
              />
            </mesh>
          </group>

          {/* Angular Elapid Head, Golden Spectacle Eyes & Proteroglyphous Fangs */}
          <group
            position={[0, 1.18 + explodeOffset * 0.28, 0.74 + explodeOffset * 0.25]}
            {...makeHandlers("skull_head")}
          >
            <mesh scale={[0.17, 0.11, 0.29]} castShadow>
              <sphereGeometry args={[1, 20, 16]} />
              <meshPhysicalMaterial
                map={textures.cobraScale}
                {...pbr("skull_head", "#ffffff", {
                  roughness: 0.3,
                  clearcoat: 0.68,
                })}
              />
            </mesh>
            {[-1, 1].map((side) => (
              <group key={side} position={[side * 0.12, 0.03, 0.12]}>
                <mesh>
                  <sphereGeometry args={[0.038, 14, 12]} />
                  <meshPhysicalMaterial
                    {...pbr("skull_head", "#d49b24", {
                      roughness: 0.05,
                      clearcoat: 1,
                    })}
                  />
                </mesh>
                <mesh position={[side * 0.015, 0, 0.03]}>
                  <sphereGeometry args={[0.018, 10, 10]} />
                  <meshBasicMaterial color="#0c0b09" />
                </mesh>
              </group>
            ))}
            {/* Fixed Anterior Hollow Venom Fangs */}
            {[-0.045, 0.045].map((x) => (
              <mesh
                key={x}
                position={[x, -0.08, 0.22]}
                rotation={[Math.PI, 0, 0]}
              >
                <coneGeometry args={[0.012, 0.09, 8]} />
                <meshPhysicalMaterial
                  {...pbr("skull_head", "#f7f3e8", { roughness: 0.18, clearcoat: 0.9 })}
                />
              </mesh>
            ))}
          </group>

          {/* Animated Flicking Forked Crimson Tongue */}
          <group
            ref={secondaryAnimRef}
            position={[0, 1.12, 1.0]}
            {...makeHandlers("jaws")}
          >
            <mesh position={[0, 0, 0.11]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.009, 0.012, 0.22, 8]} />
              <meshPhysicalMaterial
                {...pbr("jaws", "#be1e38", { roughness: 0.2, clearcoat: 0.9 })}
              />
            </mesh>
            {[-1, 1].map((side) => (
              <mesh
                key={side}
                position={[side * 0.03, 0, 0.25]}
                rotation={[Math.PI / 2, 0, side * 0.42]}
              >
                <cylinderGeometry args={[0.005, 0.008, 0.1, 6]} />
                <meshPhysicalMaterial
                  {...pbr("jaws", "#be1e38", { roughness: 0.2, clearcoat: 0.9 })}
                />
              </mesh>
            ))}
          </group>

          <AnimalInternalOrgans
            specimenId={specimenId}
            selectedMeshId={selectedMeshId}
            hoveredMeshId={hoveredMeshId}
            xrayOpacity={xrayOpacity}
            forceVisible={forceOrgansVisible}
            liveMotion={liveMotion}
            motionSpeed={motionSpeed}
            organLayers={organLayers}
            onSelectMesh={onSelectMesh}
            onHoverMesh={onHoverMesh}
          />
        </group>
      </group>
    );
  }

  /* =====================================================================
     17. BOTTLENOSE DOLPHIN (Tursiops truncatus — Class Mammalia, Order Cetacea)
     ===================================================================== */
  if (specimenId === "tursiops-truncatus" && dolphinGeos) {
    return (
      <group ref={rootRef} position={[0, 0.2, 0]}>
        {/* Fusiform Hydrodynamic Cetacean Body & Acoustic Melon */}
        <group {...makeHandlers("melon_head")}>
          <mesh
            geometry={dolphinGeos.bodyGeo}
            castShadow
            receiveShadow
            raycast={outerRaycast}
          >
            <meshPhysicalMaterial
              map={textures.dolphinSkin}
              {...pbr("melon_head", "#ffffff", {
                roughness: 0.16,
                clearcoat: 0.96,
                bump: "none",
              })}
            />
          </mesh>
          {/* Dark Cetacean Eyes */}
          {[-1, 1].map((side) => (
            <mesh key={side} position={[side * 0.28, 0.08, 1.38]}>
              <sphereGeometry args={[0.042, 14, 12]} />
              <meshPhysicalMaterial
                {...pbr("melon_head", "#14181e", { roughness: 0.06, clearcoat: 1 })}
              />
            </mesh>
          ))}
        </group>

        {/* Dorsal Muscular Blowhole */}
        <group {...makeHandlers("blowhole")}>
          <mesh position={[0, 0.46, 1.05]} rotation={[0.15, 0, 0]} scale={[0.09, 0.025, 0.055]}>
            <sphereGeometry args={[1, 14, 12]} />
            <meshPhysicalMaterial
              {...pbr("blowhole", "#1f2937", { roughness: 0.25, clearcoat: 0.85 })}
            />
          </mesh>
        </group>

        {/* Falcate Dorsal Fin */}
        <group
          position={[0, 0.44 + explodeOffset * 0.35, -0.05]}
          {...makeHandlers("dorsal_fin")}
        >
          <mesh geometry={dolphinGeos.dorsalGeo} castShadow>
            <meshPhysicalMaterial
              {...pbr("dorsal_fin", "#556a7e", {
                roughness: 0.16,
                clearcoat: 0.95,
                bump: "none",
              })}
            />
          </mesh>
        </group>

        {/* Pentadactyl Curved Pectoral Flippers */}
        <group
          position={[0, -0.18 - explodeOffset * 0.25, 0.62]}
          {...makeHandlers("pectoral_fins")}
        >
          {[-1, 1].map((side) => (
            <mesh
              key={side}
              geometry={dolphinGeos.flipperGeo}
              position={[side * 0.36, 0, 0]}
              scale={[side, 1, 1]}
              rotation={[0.2, -side * 0.35, -side * 0.22]}
              castShadow
            >
              <meshPhysicalMaterial
                {...pbr("pectoral_fins", "#566b7f", {
                  roughness: 0.16,
                  clearcoat: 0.95,
                  bump: "none",
                })}
              />
            </mesh>
          ))}
        </group>

        {/* Horizontal Tail Flukes (Animated Vertical Up-and-Down Stroke!) */}
        <group
          ref={secondaryAnimRef}
          position={[0, 0.02, -2.08 - explodeOffset * 0.45]}
          {...makeHandlers("caudal_fin")}
        >
          <mesh geometry={dolphinGeos.flukeGeo} castShadow>
            <meshPhysicalMaterial
              {...pbr("caudal_fin", "#506478", {
                roughness: 0.16,
                clearcoat: 0.95,
                bump: "none",
              })}
            />
          </mesh>
        </group>

        <AnimalInternalOrgans
          specimenId={specimenId}
          selectedMeshId={selectedMeshId}
          hoveredMeshId={hoveredMeshId}
          xrayOpacity={xrayOpacity}
          forceVisible={forceOrgansVisible}
          liveMotion={liveMotion}
          motionSpeed={motionSpeed}
          organLayers={organLayers}
          onSelectMesh={onSelectMesh}
          onHoverMesh={onHoverMesh}
        />
      </group>
    );
  }

  /* =====================================================================
     18. GIANT FRESHWATER PRAWN (Macrobrachium rosenbergii — Subphylum Crustacea)
     ===================================================================== */
  if (specimenId === "macrobrachium-rosenbergii" && prawnGeos) {
    return (
      <group ref={rootRef} position={[0, 0.08, 0]}>
        {/* Calcified Cephalothorax Carapace */}
        <group {...makeHandlers("carapace")}>
          <mesh
            geometry={prawnGeos.carapaceGeo}
            position={[0, 0.22, 0]}
            castShadow
            receiveShadow
            raycast={outerRaycast}
          >
            <meshPhysicalMaterial
              map={textures.prawnShell}
              {...pbr("carapace", "#ffffff", {
                roughness: 0.22,
                clearcoat: 0.92,
                iridescence: 0.55,
                bump: "chitin",
              })}
            />
          </mesh>
        </group>

        {/* Serrated Rostrum Ridge & Movable Stalked Compound Eyes */}
        <group
          position={[0, 0, explodeOffset * 0.35]}
          {...makeHandlers("rostrum_eyes")}
        >
          {[1.02, 1.15, 1.28, 1.4].map((z, idx) => (
            <mesh key={idx} position={[0, 0.32 - idx * 0.015, z]} rotation={[0.4, 0, 0]}>
              <coneGeometry args={[0.022, 0.075, 6]} />
              <meshPhysicalMaterial
                {...pbr("rostrum_eyes", "#2d6f82", { roughness: 0.26, clearcoat: 0.85 })}
              />
            </mesh>
          ))}
          {[-1, 1].map((side) => (
            <group key={side} position={[side * 0.16, 0.32, 1.08]}>
              <mesh rotation={[0.25, 0, -side * 0.5]}>
                <cylinderGeometry args={[0.022, 0.016, 0.14, 10]} />
                <meshPhysicalMaterial
                  {...pbr("rostrum_eyes", "#3b7f8c", { roughness: 0.3 })}
                />
              </mesh>
              <mesh position={[side * 0.055, 0.055, 0.035]}>
                <sphereGeometry args={[0.068, 16, 14]} />
                <meshPhysicalMaterial
                  {...pbr("rostrum_eyes", "#12161c", { roughness: 0.06, clearcoat: 1 })}
                />
              </mesh>
            </group>
          ))}
        </group>

        {/* Two Pairs of Sweeping Biramous Antennae */}
        <group ref={secondaryAnimRef} {...makeHandlers("antennae")}>
          {prawnGeos.antennae.map((geo, idx) => (
            <mesh key={idx} geometry={geo} castShadow>
              <meshPhysicalMaterial
                {...pbr("antennae", idx % 2 === 0 ? "#4795ad" : "#98b8c0", {
                  roughness: 0.35,
                  clearcoat: 0.6,
                })}
              />
            </mesh>
          ))}
        </group>

        {/* Iconic Elongated Cobalt-Blue Chelipeds (2nd Pereiopods) + 4 Walking Leg Pairs */}
        <group position={[0, -explodeOffset * 0.3, 0]} {...makeHandlers("chelipeds")}>
          {prawnGeos.chelipeds.map((geo, idx) => (
            <mesh key={`ch-${idx}`} geometry={geo} castShadow>
              <meshPhysicalMaterial
                {...pbr("chelipeds", "#1b5ea8", {
                  roughness: 0.24,
                  clearcoat: 0.9,
                  iridescence: 0.65,
                  bump: "chitin",
                })}
              />
            </mesh>
          ))}
          {/* Twin Grasping Chela Pincer Fingers at tips */}
          {[-1, 1].map((side) => (
            <group key={`claw-${side}`} position={[side * 0.64, 0.04, 2.1]}>
              <mesh position={[side * 0.036, 0, 0.12]} rotation={[Math.PI / 2, 0, -side * 0.2]}>
                <coneGeometry args={[0.046, 0.3, 10]} />
                <meshPhysicalMaterial
                  {...pbr("chelipeds", "#14498a", { roughness: 0.2, clearcoat: 0.92 })}
                />
              </mesh>
              <mesh position={[-side * 0.036, 0, 0.12]} rotation={[Math.PI / 2, 0, side * 0.2]}>
                <coneGeometry args={[0.038, 0.28, 10]} />
                <meshPhysicalMaterial
                  {...pbr("chelipeds", "#226ec2", { roughness: 0.2, clearcoat: 0.92 })}
                />
              </mesh>
            </group>
          ))}
          {prawnGeos.legs.map((geo, idx) => (
            <mesh key={`leg-${idx}`} geometry={geo} castShadow>
              <meshPhysicalMaterial
                {...pbr("chelipeds", "#397a88", { roughness: 0.32, clearcoat: 0.7 })}
              />
            </mesh>
          ))}
        </group>

        {/* Segmented Muscular Pleon & Broad Uropod-Telson Tail Fan */}
        <group position={[0, 0, -explodeOffset * 0.4]} {...makeHandlers("abdomen")}>
          <mesh
            geometry={prawnGeos.pleonGeo}
            castShadow
            receiveShadow
            raycast={outerRaycast}
          >
            <meshPhysicalMaterial
              map={textures.prawnShell}
              {...pbr("abdomen", "#ffffff", {
                roughness: 0.22,
                clearcoat: 0.9,
                iridescence: 0.5,
                bump: "chitin",
              })}
            />
          </mesh>
          {/* Tail Fan (Central Telson + Paired Lateral Uropods) */}
          <group position={[0, -0.02, -1.94]} rotation={[-0.25, 0, 0]}>
            {[-0.36, -0.18, 0, 0.18, 0.36].map((rot, idx) => (
              <mesh
                key={idx}
                position={[Math.sin(rot) * 0.2, 0, -0.22]}
                rotation={[0, rot, 0]}
                scale={[0.13, 0.025, 0.32]}
                castShadow
              >
                <sphereGeometry args={[1, 14, 10]} />
                <meshPhysicalMaterial
                  {...pbr("abdomen", idx === 2 ? "#215a70" : "#2f7c91", {
                    roughness: 0.24,
                    clearcoat: 0.88,
                  })}
                />
              </mesh>
            ))}
          </group>
        </group>

        <AnimalInternalOrgans
          specimenId={specimenId}
          selectedMeshId={selectedMeshId}
          hoveredMeshId={hoveredMeshId}
          xrayOpacity={xrayOpacity}
          forceVisible={forceOrgansVisible}
          liveMotion={liveMotion}
          motionSpeed={motionSpeed}
          organLayers={organLayers}
          onSelectMesh={onSelectMesh}
          onHoverMesh={onHoverMesh}
        />
      </group>
    );
  }

  /* =====================================================================
     19. FRESHWATER HYDRA (Hydra vulgaris — Phylum Cnidaria, Class Hydrozoa)
     ===================================================================== */
  if (specimenId === "hydra-vulgaris" && hydraGeos) {
    return (
      <group ref={rootRef} position={[0, 0.1, 0]}>
        <group ref={animGroupRef}>
          {/* Diploblastic Translucent Polyp Body Column */}
          <group {...makeHandlers("torso")}>
            <mesh
              geometry={hydraGeos.columnGeo}
              castShadow
              receiveShadow
              raycast={outerRaycast}
            >
              <meshPhysicalMaterial
                map={textures.hydraTissue}
                {...pbr("torso", "#ffffff", {
                  roughness: 0.18,
                  clearcoat: 0.94,
                  opacityScale: 0.86,
                  bump: "none",
                })}
              />
            </mesh>
            {/* Temporary Sexual Gonads (Upper Conical Testis + Lower Spherical Ovary) */}
            <mesh position={[-0.24, 0.72, 0.08]} rotation={[0, 0, Math.PI / 2]}>
              <coneGeometry args={[0.07, 0.12, 10]} />
              <meshPhysicalMaterial
                {...pbr("torso", "#d9c27e", { roughness: 0.28, clearcoat: 0.8 })}
              />
            </mesh>
            <mesh position={[-0.25, 0.08, -0.06]}>
              <sphereGeometry args={[0.085, 14, 12]} />
              <meshPhysicalMaterial
                {...pbr("torso", "#e8d69a", { roughness: 0.24, clearcoat: 0.85 })}
              />
            </mesh>
          </group>

          {/* Conical Apical Hypostome & Mouth Ring */}
          <group
            position={[0, explodeOffset * 0.25, 0]}
            {...makeHandlers("hypostome")}
          >
            <mesh position={[0, 1.38, 0]} scale={[0.14, 0.12, 0.14]}>
              <coneGeometry args={[1, 1.2, 18]} />
              <meshPhysicalMaterial
                {...pbr("hypostome", "#a5c882", { roughness: 0.2, clearcoat: 0.92 })}
              />
            </mesh>
            <mesh position={[0, 1.44, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.042, 0.015, 8, 16]} />
              <meshPhysicalMaterial
                {...pbr("hypostome", "#537a46", { roughness: 0.3 })}
              />
            </mesh>
          </group>

          {/* 7 Hollow Undulating Tentacles with Raised Nematocyst Cnidocyte Batteries */}
          <group
            ref={secondaryAnimRef}
            position={[0, explodeOffset * 0.32, 0]}
            {...makeHandlers("tentacles")}
          >
            {hydraGeos.tentacles.map((tObj, idx) => (
              <group key={idx}>
                <mesh geometry={tObj.geo} castShadow>
                  <meshPhysicalMaterial
                    map={textures.hydraTissue}
                    {...pbr("tentacles", "#e6f5d4", {
                      roughness: 0.2,
                      clearcoat: 0.9,
                      opacityScale: 0.9,
                    })}
                  />
                </mesh>
                {/* Raised Cnidocyte Battery Beads along each tentacle */}
                {[0.58, 0.96, 1.28].map((r, bi) => (
                  <mesh
                    key={bi}
                    position={[
                      Math.cos(tObj.a) * r,
                      1.4 + (bi === 1 ? 0.14 : 0),
                      Math.sin(tObj.a) * r,
                    ]}
                  >
                    <sphereGeometry args={[0.026, 8, 8]} />
                    <meshPhysicalMaterial
                      {...pbr("tentacles", "#d4f0a8", {
                        roughness: 0.15,
                        clearcoat: 1,
                      })}
                    />
                  </mesh>
                ))}
              </group>
            ))}
          </group>

          {/* Asexual Daughter Bud with Miniature Tentacle Crown */}
          <group
            position={[explodeOffset * 0.32, 0, 0]}
            {...makeHandlers("bud")}
          >
            <mesh geometry={hydraGeos.budBody} castShadow>
              <meshPhysicalMaterial
                map={textures.hydraTissue}
                {...pbr("bud", "#ffffff", { roughness: 0.2, clearcoat: 0.9 })}
              />
            </mesh>
            {hydraGeos.budTentacles.map((g, bi) => (
              <mesh key={bi} geometry={g}>
                <meshPhysicalMaterial
                  {...pbr("bud", "#a8cf86", { roughness: 0.22, clearcoat: 0.88 })}
                />
              </mesh>
            ))}
          </group>

          {/* Flared Glandular Pedal (Basal) Disc */}
          <group
            position={[0, -explodeOffset * 0.22, 0]}
            {...makeHandlers("basal_disc")}
          >
            <mesh position={[0, -0.82, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.32, 0.4, 0.08, 28]} />
              <meshPhysicalMaterial
                {...pbr("basal_disc", "#b4c48a", { roughness: 0.32, clearcoat: 0.72 })}
              />
            </mesh>
          </group>

          <AnimalInternalOrgans
            specimenId={specimenId}
            selectedMeshId={selectedMeshId}
            hoveredMeshId={hoveredMeshId}
            xrayOpacity={xrayOpacity}
            forceVisible={forceOrgansVisible}
            liveMotion={liveMotion}
            motionSpeed={motionSpeed}
            organLayers={organLayers}
            onSelectMesh={onSelectMesh}
            onHoverMesh={onHoverMesh}
          />
        </group>
      </group>
    );
  }

  /* =====================================================================
     20. RUI FISH — ROHU CARP (Labeo rohita — Class Actinopterygii, Cyprinidae)
     ===================================================================== */
  if (specimenId === "labeo-rohita" && ruiGeos) {
    return (
      <group ref={rootRef} position={[0, 0.14, 0]}>
        {/* Fusiform Iridescent Cycloid-Scaled Carp Body */}
        <group {...makeHandlers("torso")}>
          <mesh
            geometry={ruiGeos.bodyGeo}
            castShadow
            receiveShadow
            raycast={outerRaycast}
          >
            <meshPhysicalMaterial
              map={textures.ruiScale}
              {...pbr("torso", "#ffffff", {
                roughness: 0.2,
                clearcoat: 0.96,
                iridescence: 0.62,
                bump: "chitin",
              })}
            />
          </mesh>
        </group>

        {/* Articulated Bony Operculum (Gill Covers), Golden Carp Eyes & Maxillary Barbels */}
        <group
          position={[0, 0, explodeOffset * 0.3]}
          {...makeHandlers("operculum")}
        >
          {[-1, 1].map((side) => (
            <group key={side}>
              {/* Curved Bony Operculum Plate */}
              <mesh
                position={[side * 0.22, 0.04, 1.06]}
                rotation={[0, side * 0.28, 0]}
                scale={[0.075, 0.34, 0.24]}
                castShadow
              >
                <sphereGeometry args={[1, 18, 16]} />
                <meshPhysicalMaterial
                  {...pbr("operculum", "#a9bdb6", {
                    roughness: 0.2,
                    clearcoat: 0.95,
                    iridescence: 0.55,
                  })}
                />
              </mesh>
              {/* Golden-Rimmed Carp Eye */}
              <group position={[side * 0.16, 0.14, 1.44]}>
                <mesh>
                  <sphereGeometry args={[0.076, 16, 14]} />
                  <meshPhysicalMaterial
                    {...pbr("operculum", "#e0c268", {
                      roughness: 0.08,
                      clearcoat: 1,
                    })}
                  />
                </mesh>
                <mesh position={[side * 0.045, 0, 0.032]}>
                  <sphereGeometry args={[0.042, 12, 12]} />
                  <meshBasicMaterial color="#0b0d0e" />
                </mesh>
              </group>
            </group>
          ))}
          {/* Twin Short Maxillary Barbels */}
          {ruiGeos.barbels.map((g, bi) => (
            <mesh key={bi} geometry={g}>
              <meshPhysicalMaterial
                {...pbr("operculum", "#8f7e6e", { roughness: 0.45 })}
              />
            </mesh>
          ))}
        </group>

        {/* Soft-Rayed Dorsal Fin, Paired Pectorals, Pelvics & Anal Fin */}
        <group
          position={[0, explodeOffset * 0.28, 0]}
          {...makeHandlers("dorsal_fin")}
        >
          {/* Tall Carp Dorsal Fin */}
          <mesh
            geometry={ruiGeos.dorsalGeo}
            position={[0, 0.5, 0.02]}
            castShadow
          >
            <meshPhysicalMaterial
              {...pbr("dorsal_fin", "#6e7a78", {
                roughness: 0.26,
                clearcoat: 0.85,
                opacityScale: 0.9,
              })}
            />
          </mesh>
          {/* Paired Pectoral & Pelvic Rosy-Slate Fins */}
          {[-1, 1].map((side) => (
            <group key={`fins-${side}`}>
              <mesh
                geometry={ruiGeos.pairedFinGeo}
                position={[side * 0.24, -0.22, 0.82]}
                scale={[side * 0.9, 0.9, 1]}
                rotation={[0.25, -side * 0.45, -side * 0.28]}
                castShadow
              >
                <meshPhysicalMaterial
                  {...pbr("dorsal_fin", "#a87e7e", {
                    roughness: 0.28,
                    clearcoat: 0.82,
                    opacityScale: 0.88,
                  })}
                />
              </mesh>
              <mesh
                geometry={ruiGeos.pairedFinGeo}
                position={[side * 0.16, -0.4, -0.08]}
                scale={[side * 0.65, 0.65, 0.8]}
                rotation={[0.35, -side * 0.3, -side * 0.4]}
                castShadow
              >
                <meshPhysicalMaterial
                  {...pbr("dorsal_fin", "#b38383", {
                    roughness: 0.28,
                    clearcoat: 0.82,
                    opacityScale: 0.88,
                  })}
                />
              </mesh>
            </group>
          ))}
          {/* Ventral Anal Fin */}
          <mesh
            geometry={ruiGeos.dorsalGeo}
            position={[0, -0.34, -0.96]}
            rotation={[Math.PI, 0, 0]}
            scale={[0.55, 0.55, 0.55]}
          >
            <meshPhysicalMaterial
              {...pbr("dorsal_fin", "#967474", {
                roughness: 0.28,
                clearcoat: 0.82,
                opacityScale: 0.88,
              })}
            />
          </mesh>
        </group>

        {/* Deeply Forked Symmetrical Homocercal Caudal Fin (Animated Sculling!) */}
        <group
          ref={secondaryAnimRef}
          position={[0, 0.02, -1.74 - explodeOffset * 0.4]}
          {...makeHandlers("caudal_fin")}
        >
          <mesh geometry={ruiGeos.caudalGeo} castShadow>
            <meshPhysicalMaterial
              {...pbr("caudal_fin", "#6e7a78", {
                roughness: 0.26,
                clearcoat: 0.88,
                opacityScale: 0.9,
              })}
            />
          </mesh>
        </group>

        <AnimalInternalOrgans
          specimenId={specimenId}
          selectedMeshId={selectedMeshId}
          hoveredMeshId={hoveredMeshId}
          xrayOpacity={xrayOpacity}
          forceVisible={forceOrgansVisible}
          liveMotion={liveMotion}
          motionSpeed={motionSpeed}
          organLayers={organLayers}
          onSelectMesh={onSelectMesh}
          onHoverMesh={onHoverMesh}
        />
      </group>
    );
  }

  /* =====================================================================
     21. EUKARYOTIC ANIMAL CELL (Cellula animalis — Level 6 of Life)
     ===================================================================== */
  return (
    <group ref={rootRef}>
      <group ref={animGroupRef} position={[0, 0.15, 0]}>
        {/* Semi-Transparent Phospholipid Plasma Membrane Cutaway */}
        <group {...makeHandlers("plasma_membrane")}>
          <mesh raycast={xrayOpacity < 0.45 ? NO_RAYCAST : undefined}>
            <sphereGeometry args={[1.65, 42, 42]} />
            <meshPhysicalMaterial
              {...pbr("plasma_membrane", "#38bdf8", {
                roughness: 0.08,
                metalness: 0.05,
                clearcoat: 1,
                iridescence: 0.95,
                opacityScale: 0.72,
              })}
            />
          </mesh>
        </group>

        {/* Nucleus & Luminous Nucleolus */}
        <group {...makeHandlers("nucleus")}>
          <mesh position={[0, 0.1, 0]}>
            <sphereGeometry args={[0.56, 32, 32]} />
            <meshPhysicalMaterial
              {...pbr("nucleus", "#7c3aed", {
                forceOpaque: true,
                opacityScale: 0.78,
                clearcoat: 0.8,
                emissiveBase: "#6d28d9",
                emissiveBaseIntensity: 0.4,
              })}
            />
          </mesh>
          <mesh position={[0.08, 0.14, 0.08]}>
            <sphereGeometry args={[0.2, 20, 20]} />
            <meshStandardMaterial
              color="#f0abfc"
              emissive="#d946ef"
              emissiveIntensity={0.95}
            />
          </mesh>
        </group>

        {/* Rough Endoplasmic Reticulum (Concentric Folded Cisternae) */}
        <group
          position={[-explodeOffset * 0.4, 0, 0]}
          {...makeHandlers("rough_er")}
        >
          {[0.72, 0.86, 1.0].map((rad, i) => (
            <mesh
              key={i}
              position={[-0.12, 0.1, 0]}
              rotation={[0.3 * i, 0.5, 0.2 * i]}
            >
              <torusGeometry args={[rad, 0.048, 12, 32, Math.PI * 1.15]} />
              <meshPhysicalMaterial
                {...pbr("rough_er", "#06b6d4", {
                  forceOpaque: true,
                  emissiveBase: "#0891b2",
                  emissiveBaseIntensity: 0.45,
                })}
              />
            </mesh>
          ))}
        </group>

        {/* 5 Bean-Shaped Mitochondria (ATP Powerhouses) */}
        <group
          position={[explodeOffset * 0.45, 0, 0]}
          {...makeHandlers("mitochondria")}
        >
          {[
            [0.95, 0.12, 0.62, 0.4, 0.8],
            [0.82, -0.58, -0.55, -0.5, 0.3],
            [-0.95, 0.65, -0.32, 0.7, -0.4],
            [0.25, 0.92, 0.62, 0.2, 1.1],
            [-0.65, -0.82, 0.58, -0.3, 0.6],
          ].map(([x, y, z, rx, rz], idx) => (
            <mesh
              key={idx}
              position={[x, y, z]}
              rotation={[rx, 0.5, rz]}
              scale={[1, 1, 0.75]}
            >
              <capsuleGeometry args={[0.14, 0.28, 10, 16]} />
              <meshPhysicalMaterial
                {...pbr("mitochondria", "#f97316", {
                  forceOpaque: true,
                  clearcoat: 0.9,
                  emissiveBase: "#ea580c",
                  emissiveBaseIntensity: 0.55,
                })}
              />
            </mesh>
          ))}
        </group>

        {/* Golgi Apparatus (Stacked Emerald Cisternae + Budding Vesicles) */}
        <group
          position={[0, -explodeOffset * 0.45, explodeOffset * 0.45]}
          {...makeHandlers("golgi")}
        >
          {[0, 1, 2, 3].map((s) => (
            <mesh
              key={s}
              position={[0.15, -0.52 - s * 0.1, 0.86 + s * 0.04]}
              rotation={[Math.PI / 2 - 0.3, 0, 0.2]}
              scale={[1 - s * 0.12, 1, 0.45]}
            >
              <torusGeometry args={[0.26, 0.04, 10, 22, Math.PI * 1.15]} />
              <meshPhysicalMaterial
                {...pbr("golgi", "#10b981", {
                  forceOpaque: true,
                  emissiveBase: "#059669",
                  emissiveBaseIntensity: 0.5,
                })}
              />
            </mesh>
          ))}
        </group>

        {/* Acidic Lysosomes */}
        <group
          position={[-explodeOffset * 0.4, -explodeOffset * 0.3, -explodeOffset * 0.4]}
          {...makeHandlers("lysosomes")}
        >
          {[
            [-0.88, -0.35, -0.58],
            [-0.55, -0.78, -0.78],
            [-1.08, 0.08, -0.42],
          ].map((pos, idx) => (
            <mesh key={idx} position={pos as [number, number, number]}>
              <sphereGeometry args={[0.14, 18, 18]} />
              <meshPhysicalMaterial
                {...pbr("lysosomes", "#ec4899", {
                  forceOpaque: true,
                  clearcoat: 1,
                  emissiveBase: "#db2777",
                  emissiveBaseIntensity: 0.55,
                })}
              />
            </mesh>
          ))}
        </group>

        {/* Centrosome (Perpendicular Paired Golden Barrel Centrioles) */}
        <group
          position={[0.62 + explodeOffset * 0.3, 0.72 + explodeOffset * 0.3, -0.45]}
          {...makeHandlers("centrosome")}
        >
          <mesh rotation={[0.3, 0.4, 0]}>
            <cylinderGeometry args={[0.09, 0.09, 0.32, 9]} />
            <meshPhysicalMaterial
              {...pbr("centrosome", "#facc15", {
                forceOpaque: true,
                emissiveBase: "#eab308",
                emissiveBaseIntensity: 0.65,
              })}
            />
          </mesh>
          <mesh position={[0.18, -0.05, 0.1]} rotation={[0.3, 0.4, Math.PI / 2]}>
            <cylinderGeometry args={[0.09, 0.09, 0.32, 9]} />
            <meshPhysicalMaterial
              {...pbr("centrosome", "#facc15", {
                forceOpaque: true,
                emissiveBase: "#eab308",
                emissiveBaseIntensity: 0.65,
              })}
            />
          </mesh>
        </group>
      </group>
    </group>
  );
}

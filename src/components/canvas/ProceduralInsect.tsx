"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import {
  createAirfoilWingGeometry,
  createChitinBumpTexture,
  createCurvedLimbGeometry,
  createMonarchWingTexture,
  createNaturalBodyTexture,
  createOmmatidiaBumpTexture,
  createOrganicAbdomenGeometry,
  createVeinedWingTexture,
} from "./insectTextures";
import { InternalAnatomy } from "./InternalAnatomy";
import { FurRegion, SetaeFur } from "./SetaeFur";

import { OrganLayers } from "@/store/useEntomologyStore";

interface ProceduralInsectProps {
  insectId: string;
  selectedMeshId: string | null;
  hoveredMeshId: string | null;
  explodedView: boolean;
  xrayOpacity: number;
  forceOrgansVisible?: boolean;
  liveMotion: boolean;
  motionSpeed?: number;
  organLayers?: OrganLayers;
  uvMode?: boolean;
  onSelectMesh: (meshId: string) => void;
  onHoverMesh: (meshId: string | null) => void;
}

interface SpeciesProfile {
  bodyColor: string;
  thoraxColor: string;
  secondaryColor: string;
  accentColor: string;
  eyeColor: string;
  legColor: string;
  roughness: number;
  clearcoat: number;
  bumpKind: "chitin" | "fuzzy" | "spiny";
  headPos: [number, number, number];
  headScale: [number, number, number];
  eyePos: [number, number, number];
  eyeScale: [number, number, number];
  thoraxScale: [number, number, number];
  abdomenStartZ: number;
  abdomenLength: number;
  abdomenRadius: number;
  abdomenSegments: number;
  abdomenShape: "teardrop" | "slender" | "cylindrical" | "broad" | "gaster";
}

const SPECIES_PROFILES: Record<string, SpeciesProfile> = {
  "apis-mellifera": {
    bodyColor: "#241911",
    thoraxColor: "#b87a24",
    secondaryColor: "#d99220",
    accentColor: "#c87d1a",
    eyeColor: "#1d1612",
    legColor: "#2c2017",
    roughness: 0.86,
    clearcoat: 0.08,
    bumpKind: "fuzzy",
    headPos: [0, 0.14, 1.24],
    headScale: [0.32, 0.34, 0.25],
    eyePos: [0.29, 0.2, 1.26],
    eyeScale: [0.13, 0.23, 0.15],
    thoraxScale: [0.46, 0.44, 0.56],
    abdomenStartZ: -0.34,
    abdomenLength: 1.65,
    abdomenRadius: 0.48,
    abdomenSegments: 6,
    abdomenShape: "teardrop",
  },
  "locusta-migratoria": {
    bodyColor: "#5c7a29",
    thoraxColor: "#63822c",
    secondaryColor: "#7e9b3a",
    accentColor: "#8ca446",
    eyeColor: "#6b4226",
    legColor: "#668230",
    roughness: 0.62,
    clearcoat: 0.22,
    bumpKind: "chitin",
    headPos: [0, 0.22, 1.46],
    headScale: [0.29, 0.4, 0.29],
    eyePos: [0.27, 0.35, 1.49],
    eyeScale: [0.11, 0.2, 0.14],
    thoraxScale: [0.37, 0.41, 0.66],
    abdomenStartZ: -0.35,
    abdomenLength: 2.05,
    abdomenRadius: 0.32,
    abdomenSegments: 8,
    abdomenShape: "cylindrical",
  },
  "danaus-plexippus": {
    bodyColor: "#1d1a18",
    thoraxColor: "#1a1715",
    secondaryColor: "#e66e1a",
    accentColor: "#f08532",
    eyeColor: "#29221d",
    legColor: "#1f1b18",
    roughness: 0.82,
    clearcoat: 0.06,
    bumpKind: "fuzzy",
    headPos: [0, 0.17, 1.12],
    headScale: [0.23, 0.22, 0.22],
    eyePos: [0.22, 0.2, 1.15],
    eyeScale: [0.11, 0.13, 0.13],
    thoraxScale: [0.29, 0.29, 0.52],
    abdomenStartZ: -0.3,
    abdomenLength: 1.68,
    abdomenRadius: 0.22,
    abdomenSegments: 7,
    abdomenShape: "slender",
  },
  "oryctes-nasicornis": {
    bodyColor: "#4f220e",
    thoraxColor: "#572610",
    secondaryColor: "#6e3115",
    accentColor: "#7a3617",
    eyeColor: "#120c08",
    legColor: "#3f1b0b",
    roughness: 0.26,
    clearcoat: 0.85,
    bumpKind: "chitin",
    headPos: [0, 0.12, 1.24],
    headScale: [0.34, 0.27, 0.31],
    eyePos: [0.31, 0.16, 1.28],
    eyeScale: [0.11, 0.12, 0.12],
    thoraxScale: [0.62, 0.5, 0.62],
    abdomenStartZ: -0.2,
    abdomenLength: 1.62,
    abdomenRadius: 0.59,
    abdomenSegments: 5,
    abdomenShape: "broad",
  },
  "musca-domestica": {
    bodyColor: "#5c6066",
    thoraxColor: "#666b72",
    secondaryColor: "#4a4e54",
    accentColor: "#9c9482",
    eyeColor: "#7f231d",
    legColor: "#2c2e32",
    roughness: 0.64,
    clearcoat: 0.25,
    bumpKind: "chitin",
    headPos: [0, 0.16, 1.06],
    headScale: [0.32, 0.3, 0.24],
    eyePos: [0.26, 0.2, 1.11],
    eyeScale: [0.19, 0.25, 0.21],
    thoraxScale: [0.44, 0.44, 0.54],
    abdomenStartZ: -0.32,
    abdomenLength: 1.32,
    abdomenRadius: 0.45,
    abdomenSegments: 5,
    abdomenShape: "teardrop",
  },
  "pachydiplax-longipennis": {
    bodyColor: "#27475e",
    thoraxColor: "#2d4c59",
    secondaryColor: "#649ec2",
    accentColor: "#7fb6d6",
    eyeColor: "#2a6f68",
    legColor: "#1f2429",
    roughness: 0.44,
    clearcoat: 0.45,
    bumpKind: "chitin",
    headPos: [0, 0.22, 1.26],
    headScale: [0.32, 0.28, 0.26],
    eyePos: [0.24, 0.27, 1.28],
    eyeScale: [0.23, 0.26, 0.25],
    thoraxScale: [0.39, 0.43, 0.56],
    abdomenStartZ: -0.28,
    abdomenLength: 2.65,
    abdomenRadius: 0.18,
    abdomenSegments: 10,
    abdomenShape: "slender",
  },
  "mantis-religiosa": {
    bodyColor: "#4c8f32",
    thoraxColor: "#529836",
    secondaryColor: "#63ab42",
    accentColor: "#8cc968",
    eyeColor: "#6e8c3a",
    legColor: "#4a8a31",
    roughness: 0.54,
    clearcoat: 0.25,
    bumpKind: "chitin",
    headPos: [0, 0.74, 1.48],
    headScale: [0.25, 0.24, 0.19],
    eyePos: [0.24, 0.82, 1.5],
    eyeScale: [0.12, 0.14, 0.13],
    thoraxScale: [0.24, 0.26, 0.54],
    abdomenStartZ: -0.28,
    abdomenLength: 1.95,
    abdomenRadius: 0.36,
    abdomenSegments: 7,
    abdomenShape: "cylindrical",
  },
  "rhombodera-basalis": {
    bodyColor: "#46862e",
    thoraxColor: "#4e9234",
    secondaryColor: "#63ab42",
    accentColor: "#89c462",
    eyeColor: "#688235",
    legColor: "#427d2b",
    roughness: 0.52,
    clearcoat: 0.26,
    bumpKind: "chitin",
    headPos: [0, 0.74, 1.48],
    headScale: [0.26, 0.25, 0.2],
    eyePos: [0.25, 0.82, 1.5],
    eyeScale: [0.12, 0.14, 0.13],
    thoraxScale: [0.26, 0.26, 0.54],
    abdomenStartZ: -0.28,
    abdomenLength: 1.92,
    abdomenRadius: 0.4,
    abdomenSegments: 7,
    abdomenShape: "cylindrical",
  },
  "magicicada-septendecim": {
    bodyColor: "#1f1c1a",
    thoraxColor: "#1c1917",
    secondaryColor: "#d96622",
    accentColor: "#e67b35",
    eyeColor: "#a8241b",
    legColor: "#9c4418",
    roughness: 0.4,
    clearcoat: 0.55,
    bumpKind: "chitin",
    headPos: [0, 0.18, 1.2],
    headScale: [0.43, 0.27, 0.25],
    eyePos: [0.4, 0.23, 1.22],
    eyeScale: [0.14, 0.15, 0.14],
    thoraxScale: [0.54, 0.48, 0.6],
    abdomenStartZ: -0.32,
    abdomenLength: 1.45,
    abdomenRadius: 0.44,
    abdomenSegments: 6,
    abdomenShape: "broad",
  },
  "aedes-aegypti": {
    bodyColor: "#222124",
    thoraxColor: "#222124",
    secondaryColor: "#eceef2",
    accentColor: "#d8dce3",
    eyeColor: "#17171c",
    legColor: "#222124",
    roughness: 0.62,
    clearcoat: 0.18,
    bumpKind: "chitin",
    headPos: [0, 0.18, 1.18],
    headScale: [0.21, 0.21, 0.2],
    eyePos: [0.19, 0.22, 1.2],
    eyeScale: [0.1, 0.14, 0.12],
    thoraxScale: [0.29, 0.35, 0.46],
    abdomenStartZ: -0.28,
    abdomenLength: 1.72,
    abdomenRadius: 0.18,
    abdomenSegments: 7,
    abdomenShape: "slender",
  },
  "lasius-niger": {
    bodyColor: "#261e19",
    thoraxColor: "#2c221c",
    secondaryColor: "#382c24",
    accentColor: "#57463a",
    eyeColor: "#14100d",
    legColor: "#33261e",
    roughness: 0.34,
    clearcoat: 0.68,
    bumpKind: "chitin",
    headPos: [0, 0.16, 1.26],
    headScale: [0.33, 0.29, 0.33],
    eyePos: [0.28, 0.23, 1.28],
    eyeScale: [0.09, 0.11, 0.1],
    thoraxScale: [0.28, 0.3, 0.54],
    abdomenStartZ: -0.62,
    abdomenLength: 1.25,
    abdomenRadius: 0.42,
    abdomenSegments: 5,
    abdomenShape: "gaster",
  },
};

const NO_RAYCAST = () => null;

export function ProceduralInsect({
  insectId,
  selectedMeshId,
  hoveredMeshId,
  explodedView,
  xrayOpacity,
  forceOrgansVisible = false,
  liveMotion,
  motionSpeed = 1,
  organLayers,
  uvMode = false,
  onSelectMesh,
  onHoverMesh,
}: ProceduralInsectProps) {
  const rootRef = useRef<THREE.Group>(null);
  const headGroupRef = useRef<THREE.Group>(null);
  const wingsGroupRef = useRef<THREE.Group>(null);
  const legsGroupRef = useRef<THREE.Group>(null);
  const abdomenGroupRef = useRef<THREE.Group>(null);
  const leftWingRef = useRef<THREE.Group>(null);
  const rightWingRef = useRef<THREE.Group>(null);

  const profile = SPECIES_PROFILES[insectId] ?? SPECIES_PROFILES["apis-mellifera"];

  // Organic continuous geometries, curved biological spline limbs & natural textures
  const assets = useMemo(() => {
    const ommatidiaBump = createOmmatidiaBumpTexture();
    const bodyBump = createChitinBumpTexture(profile.bumpKind);
    const bodyTex = createNaturalBodyTexture(insectId);

    // Single continuous organically sculpted segmented abdomen!
    const abdomenGeo = createOrganicAbdomenGeometry(
      profile.abdomenLength,
      profile.abdomenRadius,
      profile.abdomenSegments,
      profile.abdomenShape
    );

    // Curved organic spline legs (left & right for all 3 leg pairs — zero straight robot pipes!)
    const isGrasshopper = insectId === "locusta-migratoria";
    const isDragonfly = insectId === "pachydiplax-longipennis";
    const isBeetle = insectId === "oryctes-nasicornis";
    const isMonarch = insectId === "danaus-plexippus";
    const isMantis =
      insectId === "mantis-religiosa" || insectId === "rhombodera-basalis";
    const isMosquito = insectId === "aedes-aegypti";

    const legGeometries: { geo: THREE.BufferGeometry; color: string }[] = [];
    const baseThick = isBeetle ? 0.088 : isMosquito ? 0.022 : 0.048;

    const legSpecs = [
      {
        label: "fore",
        z: isDragonfly ? 0.68 : isMantis ? 1.12 : 0.42,
        dz: isDragonfly ? 0.62 : 0.56,
        reachX: isMonarch ? 0.34 : isMosquito ? 1.05 : 0.78,
        kneeY: isMosquito ? 0.25 : 0.08,
        footY: isMonarch ? -0.45 : -1.08,
      },
      {
        label: "mid",
        z: isDragonfly ? 0.4 : 0.08,
        dz: isDragonfly ? 0.34 : -0.04,
        reachX: isMosquito ? 1.15 : 0.88,
        kneeY: isMosquito ? 0.28 : 0.06,
        footY: -1.1,
      },
      {
        label: "hind",
        z: isDragonfly ? 0.14 : -0.24,
        dz: isGrasshopper ? -1.25 : isDragonfly ? 0.06 : -0.78,
        reachX: isGrasshopper ? 0.96 : isMosquito ? 1.25 : 0.96,
        kneeY: isGrasshopper ? 0.86 : isMosquito ? 0.34 : 0.12,
        footY: -1.12,
      },
    ];

    for (const spec of legSpecs) {
      for (const side of [-1, 1]) {
        const coxaX = side * (profile.thoraxScale[0] * 0.68);
        const coxaY = isMantis && spec.label === "fore" ? 0.55 : -0.14;

        if (isMantis && spec.label === "fore") {
          // Iconic curved Praying Mantis raptorial foreleg
          const geo = createCurvedLimbGeometry(
            [
              [side * 0.12, 0.56, 1.12],
              [side * 0.2, 0.24, 1.26],
              [side * 0.3, 0.38, 1.66],
              [side * 0.26, 0.08, 1.72],
            ],
            0.056,
            0.02,
            10,
            24,
            0.018
          );
          legGeometries.push({ geo, color: "#4f9434" });
        } else if (isGrasshopper && spec.label === "hind") {
          // Muscular arched saltatorial jumping femur + slender tibia
          const femurGeo = createCurvedLimbGeometry(
            [
              [coxaX, coxaY, spec.z],
              [coxaX + side * 0.28, 0.38, spec.z - 0.38],
              [coxaX + side * 0.46, 0.82, spec.z - 0.78],
            ],
            0.09,
            0.055,
            12,
            18,
            0.075
          );
          const tibiaGeo = createCurvedLimbGeometry(
            [
              [coxaX + side * 0.46, 0.82, spec.z - 0.78],
              [coxaX + side * 0.58, 0.04, spec.z - 1.18],
              [coxaX + side * 0.68, -0.96, spec.z - 1.46],
              [coxaX + side * 0.82, -1.1, spec.z - 1.6],
            ],
            0.046,
            0.016,
            10,
            20,
            0
          );
          legGeometries.push({ geo: femurGeo, color: "#5e7d2a" });
          legGeometries.push({ geo: tibiaGeo, color: "#789638" });
        } else {
          // Natural arched insect walking leg (Coxa → Femur arch → Knee → Tibia → Tarsus resting on ground)
          const geo = createCurvedLimbGeometry(
            [
              [coxaX, coxaY, spec.z],
              [coxaX + side * spec.reachX * 0.48, spec.kneeY, spec.z + spec.dz * 0.38],
              [coxaX + side * spec.reachX * 0.84, spec.footY * 0.55, spec.z + spec.dz * 0.78],
              [coxaX + side * spec.reachX, spec.footY, spec.z + spec.dz],
              [coxaX + side * (spec.reachX + 0.14), spec.footY - 0.02, spec.z + spec.dz * 1.1],
            ],
            baseThick,
            baseThick * 0.32,
            10,
            22,
            insectId === "apis-mellifera" && spec.label === "hind" ? 0.026 : 0.008
          );
          const legCol =
            insectId === "apis-mellifera" && spec.label === "hind"
              ? "#8c5918"
              : profile.legColor;
          legGeometries.push({ geo, color: legCol });
        }
      }
    }

    // Curved organic spline antennae (left & right)
    const antennaGeos: THREE.BufferGeometry[] = [];
    const baseZ = profile.headPos[2] + profile.headScale[2] * 0.78;
    const baseY = profile.headPos[1] + 0.08;

    for (const side of [-1, 1]) {
      if (insectId === "apis-mellifera" || insectId === "lasius-niger") {
        // Organic geniculate (elbowed) antenna
        antennaGeos.push(
          createCurvedLimbGeometry(
            [
              [side * 0.07, baseY, baseZ],
              [side * 0.22, baseY + 0.16, baseZ + 0.2],
              [side * 0.32, baseY + 0.12, baseZ + 0.44],
              [side * 0.38, baseY - 0.02, baseZ + 0.62],
            ],
            0.022,
            0.011,
            8,
            18
          )
        );
      } else if (insectId === "danaus-plexippus") {
        // Gracefully swept clavate butterfly antenna
        antennaGeos.push(
          createCurvedLimbGeometry(
            [
              [side * 0.06, baseY + 0.02, baseZ],
              [side * 0.22, baseY + 0.26, baseZ + 0.28],
              [side * 0.42, baseY + 0.44, baseZ + 0.56],
            ],
            0.015,
            0.028,
            8,
            18
          )
        );
      } else if (
        insectId === "locusta-migratoria" ||
        insectId === "mantis-religiosa" ||
        insectId === "rhombodera-basalis"
      ) {
        // Sweeping curved filiform feelers
        antennaGeos.push(
          createCurvedLimbGeometry(
            [
              [side * 0.07, baseY + 0.04, baseZ],
              [side * 0.22, baseY + 0.28, baseZ + 0.28],
              [side * 0.44, baseY + 0.38, baseZ + 0.66],
              [side * 0.64, baseY + 0.3, baseZ + 0.96],
            ],
            0.02,
            0.005,
            8,
            20
          )
        );
      } else if (insectId === "oryctes-nasicornis") {
        antennaGeos.push(
          createCurvedLimbGeometry(
            [
              [side * 0.16, baseY - 0.08, baseZ],
              [side * 0.34, baseY - 0.06, baseZ + 0.14],
              [side * 0.46, baseY - 0.02, baseZ + 0.22],
            ],
            0.024,
            0.018,
            8,
            12
          )
        );
      } else {
        // Short curved antennae (Fly, Dragonfly, Cicada, Mosquito)
        const scaleLen = insectId === "aedes-aegypti" ? 2.2 : 1;
        antennaGeos.push(
          createCurvedLimbGeometry(
            [
              [side * 0.06, baseY, baseZ],
              [side * 0.14 * scaleLen, baseY + 0.08 * scaleLen, baseZ + 0.14 * scaleLen],
              [side * 0.2 * scaleLen, baseY + 0.12 * scaleLen, baseZ + 0.24 * scaleLen],
            ],
            0.016,
            0.005,
            8,
            12
          )
        );
      }
    }

    // Rhinoceros Beetle gracefully swept curved horn
    const rhinoHornGeo =
      insectId === "oryctes-nasicornis"
        ? createCurvedLimbGeometry(
            [
              [0, 0.16, 1.48],
              [0, 0.44, 1.66],
              [0, 0.72, 1.56],
              [0, 0.92, 1.32],
            ],
            0.12,
            0.012,
            14,
            24
          )
        : null;

    // Monarch Butterfly authentic 3D Archimedes coiled spiral proboscis (not a flat torus!)
    const monarchProboscisGeo =
      insectId === "danaus-plexippus"
        ? (() => {
            const spiralPts: [number, number, number][] = [];
            for (let i = 0; i <= 24; i++) {
              const t = i / 24;
              const angle = t * Math.PI * 3.8;
              const rad = 0.19 * (1 - t * 0.72);
              spiralPts.push([
                0,
                -0.14 - Math.sin(angle) * rad,
                1.38 + Math.cos(angle) * rad,
              ]);
            }
            return createCurvedLimbGeometry(spiralPts, 0.022, 0.008, 8, 36);
          })()
        : null;

    // Continuous organic LatheGeometry head capsule (tapering naturally toward the ventral mouthparts)
    const sculptedHeadGeo = (() => {
      const pts: THREE.Vector2[] = [
        new THREE.Vector2(0.02, -0.96),
        new THREE.Vector2(0.45, -0.78),
        new THREE.Vector2(0.84, -0.32),
        new THREE.Vector2(1.0, 0.16),
        new THREE.Vector2(0.92, 0.62),
        new THREE.Vector2(0.58, 0.9),
        new THREE.Vector2(0.02, 0.98),
      ];
      const geo = new THREE.LatheGeometry(pts, 26);
      geo.computeVertexNormals();
      return geo;
    })();

    // Continuous organic LatheGeometry thorax (prothorax neck -> rounded mesothorax -> tapered metathorax)
    const sculptedThoraxGeo = (() => {
      const pts: THREE.Vector2[] = [
        new THREE.Vector2(0.02, -0.58),
        new THREE.Vector2(0.32, -0.46),
        new THREE.Vector2(0.45, -0.18),
        new THREE.Vector2(0.48, 0.12),
        new THREE.Vector2(0.42, 0.42),
        new THREE.Vector2(0.26, 0.56),
        new THREE.Vector2(0.02, 0.6),
      ];
      const geo = new THREE.LatheGeometry(pts, 28);
      geo.rotateX(Math.PI / 2);
      geo.scale(
        profile.thoraxScale[0] / 0.46,
        profile.thoraxScale[1] / 0.46,
        profile.thoraxScale[2] / 0.56
      );
      geo.computeVertexNormals();
      return geo;
    })();

    // Wing textures & sculpted airfoil wing geometries
    const monarchTex =
      insectId === "danaus-plexippus" ? createMonarchWingTexture() : null;
    const beeWingTex =
      insectId === "apis-mellifera"
        ? createVeinedWingTexture(
            "rgba(255, 248, 224, 0.52)",
            "rgba(110, 62, 18, 0.85)",
            { pterostigma: true, pterostigmaColor: "#6e3e12" }
          )
        : null;
    const flyWingTex =
      insectId === "musca-domestica" || insectId === "aedes-aegypti"
        ? createVeinedWingTexture(
            "rgba(244, 248, 252, 0.42)",
            "rgba(60, 68, 78, 0.78)"
          )
        : null;
    const cicadaWingTex =
      insectId === "magicicada-septendecim"
        ? createVeinedWingTexture(
            "rgba(255, 250, 242, 0.38)",
            "rgba(217, 102, 34, 0.92)"
          )
        : null;
    const dragonflyWingTex =
      insectId === "pachydiplax-longipennis"
        ? createVeinedWingTexture(
            "rgba(235, 248, 252, 0.36)",
            "rgba(32, 42, 54, 0.78)",
            { denseReticulation: true, pterostigma: true }
          )
        : null;
    const grasshopperWingTex =
      insectId === "locusta-migratoria" ||
      insectId === "mantis-religiosa" ||
      insectId === "rhombodera-basalis"
        ? createVeinedWingTexture(
            insectId === "mantis-religiosa" ||
              insectId === "rhombodera-basalis"
              ? "rgba(86, 158, 56, 0.9)"
              : "rgba(132, 158, 62, 0.88)",
            "rgba(45, 76, 22, 0.85)"
          )
        : null;

    const foreAirfoil = createAirfoilWingGeometry(
      insectId === "pachydiplax-longipennis"
        ? 2.65
        : insectId === "magicicada-septendecim"
          ? 2.15
          : insectId === "aedes-aegypti"
            ? 1.65
            : 1.75,
      insectId === "pachydiplax-longipennis"
        ? 0.56
        : insectId === "aedes-aegypti"
          ? 0.38
          : 0.68,
      0.08
    );
    const hindAirfoil = createAirfoilWingGeometry(
      insectId === "pachydiplax-longipennis" ? 2.55 : 1.25,
      insectId === "pachydiplax-longipennis" ? 0.68 : 0.46,
      0.05
    );

    return {
      ommatidiaBump,
      bodyBump,
      bodyTex,
      abdomenGeo,
      legGeometries,
      antennaGeos,
      rhinoHornGeo,
      monarchProboscisGeo,
      sculptedHeadGeo,
      sculptedThoraxGeo,
      monarchTex,
      beeWingTex,
      flyWingTex,
      cicadaWingTex,
      dragonflyWingTex,
      grasshopperWingTex,
      foreAirfoil,
      hindAirfoil,
    };
  }, [insectId, profile]);

  const monarchGeos = useMemo(() => {
    if (insectId !== "danaus-plexippus") return null;

    const fShape = new THREE.Shape();
    fShape.moveTo(0, 0);
    fShape.bezierCurveTo(0.68, 0.62, 1.95, 1.15, 2.52, 0.92);
    fShape.bezierCurveTo(2.74, 0.68, 2.5, -0.08, 1.96, -0.38);
    fShape.bezierCurveTo(1.24, -0.54, 0.45, -0.28, 0, -0.14);
    fShape.closePath();
    const fGeo = new THREE.ShapeGeometry(fShape, 32);
    const fPos = fGeo.attributes.position;
    const fUv = fGeo.attributes.uv;
    for (let i = 0; i < fPos.count; i++) {
      const x = fPos.getX(i);
      const y = fPos.getY(i);
      const u = x / 2.7;
      fUv.setXY(i, u, (y + 0.55) / 1.72);
      fPos.setZ(i, Math.sin(u * Math.PI) * 0.14);
    }
    fGeo.computeVertexNormals();

    const hShape = new THREE.Shape();
    hShape.moveTo(0, -0.05);
    hShape.bezierCurveTo(0.88, -0.04, 1.7, -0.28, 1.8, -0.88);
    hShape.bezierCurveTo(1.68, -1.48, 0.85, -1.72, 0.22, -1.28);
    hShape.bezierCurveTo(0.05, -0.96, 0, -0.45, 0, -0.05);
    hShape.closePath();
    const hGeo = new THREE.ShapeGeometry(hShape, 32);
    const hPos = hGeo.attributes.position;
    const hUv = hGeo.attributes.uv;
    for (let i = 0; i < hPos.count; i++) {
      const x = hPos.getX(i);
      const y = hPos.getY(i);
      const u = x / 1.82;
      hUv.setXY(i, u, (y + 1.72) / 1.75);
      hPos.setZ(i, Math.sin(u * Math.PI) * 0.08);
    }
    hGeo.computeVertexNormals();

    return { fGeo, hGeo };
  }, [insectId]);

  useEffect(() => {
    return () => {
      document.body.style.cursor = "auto";
      assets.ommatidiaBump.dispose();
      assets.bodyBump.dispose();
      assets.bodyTex.dispose();
      assets.abdomenGeo.dispose();
      assets.legGeometries.forEach((l) => l.geo.dispose());
      assets.antennaGeos.forEach((a) => a.dispose());
      assets.rhinoHornGeo?.dispose();
      assets.monarchProboscisGeo?.dispose();
      assets.sculptedHeadGeo.dispose();
      assets.sculptedThoraxGeo.dispose();
      assets.monarchTex?.dispose();
      assets.beeWingTex?.dispose();
      assets.flyWingTex?.dispose();
      assets.cicadaWingTex?.dispose();
      assets.dragonflyWingTex?.dispose();
      assets.grasshopperWingTex?.dispose();
      assets.foreAirfoil.dispose();
      assets.hindAirfoil.dispose();
      monarchGeos?.fGeo.dispose();
      monarchGeos?.hGeo.dispose();
    };
  }, [assets, monarchGeos]);

  // Multi-region 3D combed setae (real hair/bristle strands via MeshSurfaceSampler)
  const furRegions = useMemo<{
    head: FurRegion[];
    thorax: FurRegion[];
    abdomen: FurRegion[];
  }>(() => {
    if (insectId === "apis-mellifera") {
      return {
        head: [
          {
            geometry: assets.sculptedHeadGeo,
            position: profile.headPos,
            scale: profile.headScale,
            count: 520,
            length: [0.028, 0.056],
            width: 0.0044,
            colors: ["#e5b34b", "#d1962c", "#efc96e", "#a97222"],
            comb: [0, 0.25, -0.95],
            combStrength: 0.62,
            jitter: 0.24,
            curl: 0.22,
            filter: (p) => p.y > -0.35 && Math.abs(p.x) < 0.85,
            seed: 4201,
          },
        ],
        thorax: [
          {
            geometry: assets.sculptedThoraxGeo,
            position: [0, 0.18, 0.18],
            count: 2600,
            length: [0.042, 0.078],
            width: 0.0048,
            colors: ["#e6b44c", "#ce9128", "#f0cb72", "#bc7e1e", "#8f5c18"],
            comb: [0, 0.12, -1],
            combStrength: 0.66,
            jitter: 0.28,
            curl: 0.24,
            seed: 4219,
          },
        ],
        abdomen: [
          {
            geometry: assets.abdomenGeo,
            position: [0, 0.04, profile.abdomenStartZ],
            scale: [1, 0.9, 1],
            count: 1500,
            length: [0.026, 0.052],
            width: 0.0042,
            colors: ["#e0a738", "#2d1e14", "#cb8a22"],
            colorMap: assets.bodyTex,
            colorMapMix: 0.88,
            comb: [0, -0.08, -1],
            combStrength: 0.74,
            jitter: 0.2,
            curl: 0.2,
            seed: 4241,
          },
        ],
      };
    }

    if (insectId === "danaus-plexippus") {
      return {
        head: [
          {
            geometry: assets.sculptedHeadGeo,
            position: profile.headPos,
            scale: profile.headScale,
            count: 140,
            length: [0.032, 0.06],
            width: 0.007,
            colors: ["#262220", "#3a332e", "#e8e2d5"],
            comb: [0, 0.2, -1],
            combStrength: 0.55,
            jitter: 0.3,
            curl: 0.25,
            seed: 5101,
          },
        ],
        thorax: [
          {
            geometry: assets.sculptedThoraxGeo,
            position: [0, 0.18, 0.18],
            count: 520,
            length: [0.042, 0.085],
            width: 0.0085,
            colors: ["#221e1c", "#342d28", "#181513"],
            comb: [0, 0.12, -1],
            combStrength: 0.58,
            jitter: 0.32,
            curl: 0.28,
            seed: 5119,
          },
        ],
        abdomen: [
          {
            geometry: assets.abdomenGeo,
            position: [0, 0.04, profile.abdomenStartZ],
            scale: [1, 0.9, 1],
            count: 260,
            length: [0.025, 0.05],
            width: 0.0065,
            colors: ["#221e1b", "#38302a", "#171412"],
            comb: [0, -0.1, -1],
            combStrength: 0.72,
            jitter: 0.2,
            curl: 0.2,
            seed: 5147,
          },
        ],
      };
    }

    if (insectId === "musca-domestica") {
      return {
        head: [],
        thorax: [
          {
            geometry: assets.sculptedThoraxGeo,
            position: [0, 0.18, 0.18],
            count: 260,
            length: [0.055, 0.11],
            width: 0.0065,
            colors: ["#1c1e22", "#2b2f35", "#121316"],
            comb: [0, 0.2, -1],
            combStrength: 0.55,
            jitter: 0.26,
            curl: 0.38,
            filter: (_p, n) => n.y > 0.15,
            seed: 6103,
          },
        ],
        abdomen: [
          {
            geometry: assets.abdomenGeo,
            position: [0, 0.04, profile.abdomenStartZ],
            scale: [1, 0.9, 1],
            count: 190,
            length: [0.04, 0.085],
            width: 0.0055,
            colors: ["#1c1e22", "#31353c"],
            comb: [0, 0.05, -1],
            combStrength: 0.65,
            jitter: 0.22,
            curl: 0.32,
            filter: (_p, n) => n.y > 0.05,
            seed: 6131,
          },
        ],
      };
    }

    if (insectId === "oryctes-nasicornis") {
      // Authentic rusty-orange ventral & thoracic setae fringe on Rhinoceros Beetle
      return {
        head: [],
        thorax: [
          {
            geometry: assets.sculptedThoraxGeo,
            position: [0, 0.18, 0.18],
            count: 320,
            length: [0.045, 0.09],
            width: 0.0075,
            colors: ["#a8531b", "#c96d28", "#7d3a12"],
            comb: [0, -0.4, -0.85],
            combStrength: 0.6,
            jitter: 0.32,
            curl: 0.35,
            filter: (_p, n) => n.y < -0.15,
            seed: 7211,
          },
        ],
        abdomen: [],
      };
    }

    return { head: [], thorax: [], abdomen: [] };
  }, [
    insectId,
    assets.sculptedHeadGeo,
    assets.sculptedThoraxGeo,
    assets.abdomenGeo,
    assets.bodyTex,
    profile.headPos,
    profile.headScale,
    profile.abdomenStartZ,
  ]);

  const furVisible = xrayOpacity > 0.62;
  const furHighlight = (meshId: string): "selected" | "hovered" | null =>
    selectedMeshId === meshId
      ? "selected"
      : hoveredMeshId === meshId
        ? "hovered"
        : null;

  useFrame((state, delta) => {
    const step = Math.min(1, delta * 6.5);
    const t = state.clock.elapsedTime * motionSpeed;
    const targetHeadZ = explodedView ? 0.56 : 0;
    const targetWingsY = explodedView ? 0.5 : 0;
    const targetLegsY = explodedView ? -0.4 : 0;
    const targetAbdomenZ = explodedView ? -0.64 : 0;

    if (headGroupRef.current) {
      headGroupRef.current.position.z = THREE.MathUtils.lerp(
        headGroupRef.current.position.z,
        targetHeadZ,
        step
      );
      if (
        liveMotion &&
        (insectId === "mantis-religiosa" || insectId === "rhombodera-basalis")
      ) {
        headGroupRef.current.rotation.y = Math.sin(t * 0.85) * 0.22;
      } else {
        headGroupRef.current.rotation.y = THREE.MathUtils.lerp(
          headGroupRef.current.rotation.y,
          0,
          step
        );
      }
    }

    if (wingsGroupRef.current) {
      wingsGroupRef.current.position.y = THREE.MathUtils.lerp(
        wingsGroupRef.current.position.y,
        targetWingsY,
        step
      );
    }

    if (liveMotion && leftWingRef.current && rightWingRef.current) {
      const wingAngle =
        insectId === "danaus-plexippus"
          ? Math.sin(t * 2.2) * 0.24 + 0.16
          : insectId === "pachydiplax-longipennis"
            ? Math.sin(t * 7.2) * 0.032
            : Math.sin(t * 4.5) * 0.025;
      leftWingRef.current.rotation.z = wingAngle;
      rightWingRef.current.rotation.z = -wingAngle;
    }

    if (legsGroupRef.current) {
      legsGroupRef.current.position.y = THREE.MathUtils.lerp(
        legsGroupRef.current.position.y,
        targetLegsY,
        step
      );
    }

    if (abdomenGroupRef.current) {
      abdomenGroupRef.current.position.z = THREE.MathUtils.lerp(
        abdomenGroupRef.current.position.z,
        targetAbdomenZ,
        step
      );
      if (liveMotion) {
        const breathe = 1 + Math.sin(t * 2.5) * 0.02;
        abdomenGroupRef.current.scale.set(breathe, breathe, 1);
      }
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

  // Organic biological PBR properties — ZERO metallic robotic chrome!
  const organicMat = (
    meshId: string,
    color: string,
    opts?: {
      roughness?: number;
      clearcoat?: number;
      opacityScale?: number;
      useBump?: "body" | "eye" | "none";
      bumpScale?: number;
      sheen?: number;
      sheenColor?: string;
    }
  ) => {
    const isSelected = selectedMeshId === meshId;
    const isHovered = hoveredMeshId === meshId;
    const opacity = Math.max(0.08, xrayOpacity * (opts?.opacityScale ?? 1));
    const transparent = opacity < 0.99;

    return {
      color,
      roughness: opts?.roughness ?? profile.roughness,
      metalness: 0.02, // Real biological tissue is dielectric, never robotic chrome!
      clearcoat: opts?.clearcoat ?? profile.clearcoat,
      clearcoatRoughness: opts?.clearcoat && opts.clearcoat > 0.7 ? 0.16 : 0.28,
      sheen: opts?.sheen ?? (profile.bumpKind === "fuzzy" ? 0.72 : 0.18),
      sheenRoughness: profile.bumpKind === "fuzzy" ? 0.68 : 0.45,
      sheenColor: opts?.sheenColor ?? "#f5e6c8",
      bumpMap:
        opts?.useBump === "eye"
          ? assets.ommatidiaBump
          : opts?.useBump === "none"
            ? undefined
            : assets.bodyBump,
      bumpScale: opts?.bumpScale ?? (opts?.useBump === "eye" ? 0.02 : 0.016),
      emissive: isSelected
        ? "#c26d1f"
        : isHovered
          ? "#d97706"
          : uvMode
            ? "#0d9488"
            : "#000000",
      emissiveIntensity: isSelected ? 0.42 : isHovered ? 0.24 : uvMode ? 0.14 : 0,
      transparent,
      opacity,
      depthWrite: opacity > 0.65,
    };
  };

  const outerShellRaycast = xrayOpacity < 0.42 ? NO_RAYCAST : undefined;

  return (
    <group ref={rootRef} name={`specimen_${insectId}`}>
      {/* ===================== HEAD GROUP ===================== */}
      <group ref={headGroupRef} name="group_head">
        {/* Head Capsule */}
        <group {...makeHandlers("head_capsule")}>
          {insectId === "mantis-religiosa" ||
          insectId === "rhombodera-basalis" ? (
            <mesh
              position={profile.headPos}
              rotation={[Math.PI, 0, 0]}
              scale={[1.08, 1.0, 0.7]}
              castShadow
            >
              <coneGeometry args={[0.29, 0.44, 3]} />
              <meshPhysicalMaterial
                {...organicMat("head_capsule", profile.bodyColor)}
              />
            </mesh>
          ) : (
            <mesh
              geometry={assets.sculptedHeadGeo}
              position={profile.headPos}
              scale={profile.headScale}
              castShadow
              receiveShadow
            >
              <meshPhysicalMaterial
                {...organicMat("head_capsule", profile.bodyColor)}
              />
            </mesh>
          )}

          {insectId === "pachydiplax-longipennis" && (
            <mesh position={[0, 0.17, 1.49]} scale={[0.18, 0.14, 0.1]}>
              <sphereGeometry args={[1, 16, 16]} />
              <meshPhysicalMaterial
                {...organicMat("head_capsule", "#ece9e1", { roughness: 0.45 })}
              />
            </mesh>
          )}
          {insectId === "magicicada-septendecim" && (
            <mesh position={[0, 0.12, 1.42]} scale={[0.24, 0.2, 0.16]}>
              <sphereGeometry args={[1, 18, 18]} />
              <meshPhysicalMaterial
                {...organicMat("head_capsule", "#292524", { clearcoat: 0.5 })}
              />
            </mesh>
          )}
          {furRegions.head.length > 0 && (
            <SetaeFur
              regions={furRegions.head}
              visible={furVisible}
              highlight={furHighlight("head_capsule")}
            />
          )}
        </group>

        {/* Compound Eyes with Natural Hexagonal Ommatidia */}
        <group {...makeHandlers("compound_eyes")}>
          {[-1, 1].map((side) => (
            <group key={side}>
              <mesh
                position={[
                  side * profile.eyePos[0],
                  profile.eyePos[1],
                  profile.eyePos[2],
                ]}
                scale={profile.eyeScale}
                castShadow
              >
                <sphereGeometry args={[1, 28, 28]} />
                <meshPhysicalMaterial
                  {...organicMat("compound_eyes", profile.eyeColor, {
                    roughness: 0.18,
                    clearcoat: 0.9,
                    useBump: "eye",
                    bumpScale: 0.022,
                  })}
                />
              </mesh>
              {(insectId === "mantis-religiosa" ||
                insectId === "rhombodera-basalis") && (
                <mesh
                  position={[
                    side * (profile.eyePos[0] + 0.05),
                    profile.eyePos[1] + 0.02,
                    profile.eyePos[2] + 0.1,
                  ]}
                >
                  <sphereGeometry args={[0.032, 12, 12]} />
                  <meshBasicMaterial color="#141410" />
                </mesh>
              )}
            </group>
          ))}
        </group>

        {/* Dorsal Ocelli */}
        <group {...makeHandlers("ocelli")}>
          {[
            [
              0,
              profile.headPos[1] + profile.headScale[1] * 0.92,
              profile.headPos[2] + 0.08,
            ],
            [
              -0.08,
              profile.headPos[1] + profile.headScale[1] * 0.94,
              profile.headPos[2] - 0.02,
            ],
            [
              0.08,
              profile.headPos[1] + profile.headScale[1] * 0.94,
              profile.headPos[2] - 0.02,
            ],
          ].map((pos, idx) => (
            <mesh key={idx} position={pos as [number, number, number]}>
              <sphereGeometry args={[0.03, 12, 12]} />
              <meshPhysicalMaterial
                {...organicMat(
                  "ocelli",
                  insectId === "magicicada-septendecim" ? "#b91c1c" : "#3f3222",
                  { roughness: 0.12, clearcoat: 1, useBump: "none" }
                )}
              />
            </mesh>
          ))}
        </group>

        {/* Rhinoceros Beetle Gracefully Curved Organic Horn */}
        {assets.rhinoHornGeo && (
          <group {...makeHandlers("head_horn")}>
            <mesh geometry={assets.rhinoHornGeo} castShadow>
              <meshPhysicalMaterial
                {...organicMat("head_horn", "#381608", {
                  roughness: 0.2,
                  clearcoat: 0.9,
                })}
              />
            </mesh>
          </group>
        )}

        {/* Curved Organic Spline Antennae */}
        <group {...makeHandlers("antennae")}>
          {assets.antennaGeos.map((geo, idx) => (
            <mesh key={idx} geometry={geo} castShadow>
              <meshPhysicalMaterial
                {...organicMat("antennae", profile.legColor, {
                  roughness: 0.55,
                })}
              />
            </mesh>
          ))}
          {insectId === "oryctes-nasicornis" &&
            [-1, 1].map((side) => (
              <group
                key={side}
                position={[
                  side * 0.48,
                  profile.headPos[1] + 0.04,
                  profile.headPos[2] + 0.44,
                ]}
              >
                {[0, 1, 2].map((leaf) => (
                  <mesh
                    key={leaf}
                    position={[0, -0.02 + leaf * 0.028, 0.02]}
                    rotation={[0.2 * leaf, side * 0.4, 0]}
                  >
                    <boxGeometry args={[0.12, 0.014, 0.045]} />
                    <meshPhysicalMaterial
                      {...organicMat("antennae", "#8a4618")}
                    />
                  </mesh>
                ))}
              </group>
            ))}
        </group>

        {/* Order-Specific Mouthparts */}
        <group {...makeHandlers("mouthparts")}>
          {insectId === "danaus-plexippus" && assets.monarchProboscisGeo ? (
            <mesh geometry={assets.monarchProboscisGeo} castShadow>
              <meshPhysicalMaterial
                {...organicMat("mouthparts", "#3a2515", {
                  roughness: 0.35,
                  clearcoat: 0.45,
                })}
              />
            </mesh>
          ) : insectId === "aedes-aegypti" ? (
            <mesh position={[0, 0.02, 1.66]} rotation={[Math.PI / 2 + 0.18, 0, 0]}>
              <cylinderGeometry args={[0.01, 0.018, 0.88, 10]} />
              <meshPhysicalMaterial
                {...organicMat("mouthparts", "#272529", { roughness: 0.35 })}
              />
            </mesh>
          ) : insectId === "magicicada-septendecim" ? (
            <mesh position={[0, -0.22, 1.14]} rotation={[2.35, 0, 0]}>
              <coneGeometry args={[0.04, 0.62, 10]} />
              <meshPhysicalMaterial {...organicMat("mouthparts", "#b8561e")} />
            </mesh>
          ) : insectId === "musca-domestica" ? (
            <group position={[0, -0.18, 1.16]}>
              <mesh rotation={[0.32, 0, 0]}>
                <cylinderGeometry args={[0.048, 0.038, 0.28, 12]} />
                <meshPhysicalMaterial {...organicMat("mouthparts", "#4a4640")} />
              </mesh>
              <mesh position={[0, -0.14, 0.05]} scale={[1.3, 0.65, 1.15]}>
                <sphereGeometry args={[0.082, 16, 16]} />
                <meshPhysicalMaterial {...organicMat("mouthparts", "#8c7f70")} />
              </mesh>
            </group>
          ) : insectId === "apis-mellifera" ? (
            <group position={[0, -0.16, 1.4]}>
              {[-1, 1].map((side) => (
                <mesh
                  key={side}
                  position={[side * 0.09, 0.04, 0.04]}
                  rotation={[0.3, 0, side * 0.35]}
                >
                  <coneGeometry args={[0.042, 0.18, 10]} />
                  <meshPhysicalMaterial {...organicMat("mouthparts", "#3a2c22")} />
                </mesh>
              ))}
              <mesh position={[0, -0.1, 0.1]} rotation={[0.62, 0, 0]}>
                <cylinderGeometry args={[0.024, 0.014, 0.36, 12]} />
                <meshPhysicalMaterial {...organicMat("mouthparts", "#a8621c")} />
              </mesh>
            </group>
          ) : (
            <group
              position={[
                0,
                profile.headPos[1] - profile.headScale[1] * 0.82,
                profile.headPos[2] + (insectId === "lasius-niger" ? 0.26 : 0.12),
              ]}
            >
              {[-1, 1].map((side) => (
                <mesh
                  key={side}
                  position={[side * 0.1, -0.02, 0.05]}
                  rotation={[
                    insectId === "lasius-niger" ? 1.1 : 0.25,
                    0,
                    -side * 0.42,
                  ]}
                >
                  <coneGeometry
                    args={[
                      0.06,
                      insectId === "lasius-niger" ? 0.3 : 0.22,
                      10,
                    ]}
                  />
                  <meshPhysicalMaterial
                    {...organicMat("mouthparts", profile.accentColor)}
                  />
                </mesh>
              ))}
            </group>
          )}
        </group>
      </group>

      {/* ===================== THORAX GROUP ===================== */}
      <group name="group_thorax" {...makeHandlers("thorax")}>
        <mesh
          geometry={assets.sculptedThoraxGeo}
          position={[0, 0.18, 0.18]}
          rotation={[insectId === "pachydiplax-longipennis" ? -0.36 : 0, 0, 0]}
          castShadow
          receiveShadow
          raycast={outerShellRaycast}
        >
          <meshPhysicalMaterial
            {...organicMat("thorax", profile.thoraxColor)}
          />
        </mesh>

        {furRegions.thorax.length > 0 && (
          <SetaeFur
            regions={furRegions.thorax}
            visible={furVisible}
            highlight={furHighlight("thorax")}
          />
        )}

        {(insectId === "mantis-religiosa" ||
          insectId === "rhombodera-basalis") && (
          <group>
            <mesh
              position={[0, 0.48, 0.84]}
              rotation={[1.15, 0, 0]}
              castShadow
              raycast={outerShellRaycast}
            >
              <capsuleGeometry args={[0.125, 1.0, 12, 18]} />
              <meshPhysicalMaterial {...organicMat("thorax", "#4e9234")} />
            </mesh>
            {/* Iconic Diamond-Shaped Thoracic Shield Flange of Rhombodera basalis! */}
            {insectId === "rhombodera-basalis" && (
              <mesh
                position={[0, 0.54, 0.92]}
                rotation={[-0.42, 0, 0]}
                scale={[0.58, 0.06, 0.54]}
                castShadow
                raycast={outerShellRaycast}
              >
                <octahedronGeometry args={[1, 0]} />
                <meshPhysicalMaterial
                  {...organicMat("thorax", "#5ca83c", { roughness: 0.48 })}
                />
              </mesh>
            )}
          </group>
        )}

        {insectId === "lasius-niger" && (
          <group position={[0, 0.08, -0.44]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.072, 0.082, 0.36, 12]} />
              <meshPhysicalMaterial {...organicMat("thorax", "#261e19")} />
            </mesh>
            <mesh position={[0, 0.1, 0]} scale={[0.095, 0.14, 0.075]}>
              <sphereGeometry args={[1, 14, 14]} />
              <meshPhysicalMaterial {...organicMat("thorax", "#332820")} />
            </mesh>
          </group>
        )}

        {insectId === "aedes-aegypti" && (
          <group position={[0, 0.51, 0.2]}>
            {[-0.12, 0.12].map((x, idx) => (
              <mesh key={idx} position={[x, 0, 0]} scale={[0.03, 0.022, 0.5]}>
                <boxGeometry args={[1, 1, 1]} />
                <meshPhysicalMaterial
                  {...organicMat("thorax", "#f2f4f7", { useBump: "none" })}
                />
              </mesh>
            ))}
          </group>
        )}

        {insectId === "locusta-migratoria" && (
          <mesh
            position={[0, 0.34, 0.68]}
            scale={[0.4, 0.36, 0.48]}
            castShadow
            raycast={outerShellRaycast}
          >
            <cylinderGeometry args={[0.85, 1.05, 1.15, 22]} />
            <meshPhysicalMaterial {...organicMat("thorax", "#6d8c32")} />
          </mesh>
        )}

        {insectId === "oryctes-nasicornis" && (
          <group>
            <mesh
              position={[0, 0.34, 0.54]}
              scale={[0.64, 0.48, 0.52]}
              castShadow
              raycast={outerShellRaycast}
            >
              <sphereGeometry args={[1, 28, 26]} />
              <meshPhysicalMaterial {...organicMat("thorax", "#54220d")} />
            </mesh>
            <mesh
              position={[0, 0.65, 0.4]}
              rotation={[0.25, 0, 0]}
              scale={[0.42, 0.13, 0.15]}
            >
              <boxGeometry args={[1, 1, 1]} />
              <meshPhysicalMaterial {...organicMat("thorax", "#3f1808")} />
            </mesh>
          </group>
        )}

        {insectId === "musca-domestica" && (
          <group position={[0, 0.58, 0.18]}>
            {[-0.22, -0.08, 0.08, 0.22].map((x, idx) => (
              <mesh key={idx} position={[x, 0, 0]} scale={[0.044, 0.035, 0.76]}>
                <boxGeometry args={[1, 1, 1]} />
                <meshPhysicalMaterial {...organicMat("thorax", "#24262a")} />
              </mesh>
            ))}
          </group>
        )}
      </group>

      {/* ===================== SCULPTED WINGS & HALTERES ===================== */}
      <group ref={wingsGroupRef} name="group_wings">
        {insectId !== "lasius-niger" && (
          <group {...makeHandlers("wings")}>
            {insectId === "danaus-plexippus" && monarchGeos ? (
              [-1, 1].map((side) => (
                <group
                  key={side}
                  ref={side === -1 ? leftWingRef : rightWingRef}
                  position={[side * 0.18, 0.32, 0.28]}
                >
                  <group
                    scale={[side, 1, 1]}
                    rotation={[-Math.PI / 2, 0.14, 0]}
                  >
                    <mesh geometry={monarchGeos.fGeo} castShadow>
                      <meshPhysicalMaterial
                        map={assets.monarchTex}
                        side={THREE.DoubleSide}
                        {...organicMat("wings", "#ffffff", {
                          roughness: 0.72,
                          clearcoat: 0.04,
                          sheen: 0.85,
                          sheenColor: "#ffe4bc",
                          useBump: "none",
                        })}
                      />
                    </mesh>
                    <mesh
                      geometry={monarchGeos.hGeo}
                      position={[0, 0, -0.02]}
                      castShadow
                    >
                      <meshPhysicalMaterial
                        map={assets.monarchTex}
                        side={THREE.DoubleSide}
                        {...organicMat("wings", "#ffffff", {
                          roughness: 0.72,
                          clearcoat: 0.04,
                          sheen: 0.85,
                          sheenColor: "#ffe4bc",
                          useBump: "none",
                        })}
                      />
                    </mesh>
                  </group>
                </group>
              ))
            ) : insectId === "oryctes-nasicornis" ? (
              [-1, 1].map((side) => (
                <mesh
                  key={side}
                  position={[side * 0.32, 0.28, -0.68]}
                  rotation={[0.08, 0, -side * 0.12]}
                  scale={[0.38, 0.36, 1.18]}
                  castShadow
                  receiveShadow
                  raycast={outerShellRaycast}
                >
                  <sphereGeometry
                    args={[1, 28, 28, 0, Math.PI * 2, 0, Math.PI * 0.62]}
                  />
                  <meshPhysicalMaterial
                    iridescence={0.32}
                    iridescenceIOR={1.42}
                    iridescenceThicknessMinimum={200}
                    iridescenceThicknessMaximum={380}
                    {...organicMat("wings", "#5e250e", {
                      roughness: 0.16,
                      clearcoat: 0.95,
                    })}
                  />
                </mesh>
              ))
            ) : insectId === "locusta-migratoria" ||
              insectId === "mantis-religiosa" ||
              insectId === "rhombodera-basalis" ? (
              [-1, 1].map((side) => (
                <group
                  key={side}
                  position={[side * 0.24, 0.42, 0.28]}
                  rotation={[0.14, side * 0.1, -side * 0.42]}
                >
                  <mesh
                    geometry={assets.foreAirfoil}
                    rotation={[0, -Math.PI / 2, 0]}
                    scale={[1.3, 0.9, 1]}
                    castShadow
                  >
                    <meshPhysicalMaterial
                      map={assets.grasshopperWingTex}
                      side={THREE.DoubleSide}
                      {...organicMat(
                        "wings",
                        insectId === "mantis-religiosa" ||
                          insectId === "rhombodera-basalis"
                          ? "#569e38"
                          : "#849e3e",
                        {
                          roughness: 0.55,
                          clearcoat: 0.2,
                          opacityScale: 0.94,
                          useBump: "none",
                        }
                      )}
                    />
                  </mesh>
                </group>
              ))
            ) : insectId === "magicicada-septendecim" ? (
              [-1, 1].map((side) => (
                <group
                  key={side}
                  ref={side === -1 ? leftWingRef : rightWingRef}
                  position={[side * 0.35, 0.46, 0.22]}
                >
                  <mesh
                    geometry={assets.foreAirfoil}
                    scale={[side, 1, 1]}
                    rotation={[-Math.PI / 2 + 0.48, side * 0.1, side * 0.95]}
                  >
                    <meshPhysicalMaterial
                      map={assets.cicadaWingTex}
                      side={THREE.DoubleSide}
                      iridescence={0.72}
                      iridescenceIOR={1.36}
                      iridescenceThicknessMinimum={180}
                      iridescenceThicknessMaximum={480}
                      {...organicMat("wings", "#fffaf2", {
                        roughness: 0.12,
                        clearcoat: 0.9,
                        opacityScale: 0.6,
                        useBump: "none",
                      })}
                    />
                  </mesh>
                </group>
              ))
            ) : insectId === "pachydiplax-longipennis" ? (
              [-1, 1].map((side) => (
                <group
                  key={side}
                  ref={side === -1 ? leftWingRef : rightWingRef}
                  position={[side * 0.24, 0.42, 0.32]}
                >
                  <mesh
                    geometry={assets.foreAirfoil}
                    scale={[side, 1, 1]}
                    rotation={[-Math.PI / 2, side * 0.04, -side * 0.04]}
                  >
                    <meshPhysicalMaterial
                      map={assets.dragonflyWingTex}
                      side={THREE.DoubleSide}
                      iridescence={0.92}
                      iridescenceIOR={1.34}
                      iridescenceThicknessMinimum={190}
                      iridescenceThicknessMaximum={520}
                      {...organicMat("wings", "#eef8fc", {
                        roughness: 0.1,
                        clearcoat: 0.94,
                        opacityScale: 0.58,
                        useBump: "none",
                      })}
                    />
                  </mesh>
                  <mesh
                    geometry={assets.hindAirfoil}
                    position={[0, -0.05, -0.52]}
                    scale={[side, 1, 1]}
                    rotation={[-Math.PI / 2, side * 0.04, side * 0.08]}
                  >
                    <meshPhysicalMaterial
                      map={assets.dragonflyWingTex}
                      side={THREE.DoubleSide}
                      iridescence={0.92}
                      iridescenceIOR={1.34}
                      iridescenceThicknessMinimum={190}
                      iridescenceThicknessMaximum={520}
                      {...organicMat("wings", "#eef8fc", {
                        roughness: 0.1,
                        clearcoat: 0.94,
                        opacityScale: 0.58,
                        useBump: "none",
                      })}
                    />
                  </mesh>
                </group>
              ))
            ) : insectId === "musca-domestica" ||
              insectId === "aedes-aegypti" ? (
              [-1, 1].map((side) => (
                <group
                  key={side}
                  ref={side === -1 ? leftWingRef : rightWingRef}
                  position={[side * 0.24, 0.42, 0.18]}
                >
                  <mesh
                    geometry={assets.foreAirfoil}
                    scale={[side, 1, 1]}
                    rotation={[-Math.PI / 2 + 0.14, side * 0.12, side * 0.56]}
                  >
                    <meshPhysicalMaterial
                      map={assets.flyWingTex}
                      side={THREE.DoubleSide}
                      iridescence={0.78}
                      iridescenceIOR={1.35}
                      iridescenceThicknessMinimum={180}
                      iridescenceThicknessMaximum={480}
                      {...organicMat("wings", "#f5f7fa", {
                        roughness: 0.12,
                        clearcoat: 0.9,
                        opacityScale: 0.54,
                        useBump: "none",
                      })}
                    />
                  </mesh>
                </group>
              ))
            ) : (
              [-1, 1].map((side) => (
                <group
                  key={side}
                  ref={side === -1 ? leftWingRef : rightWingRef}
                  position={[side * 0.24, 0.48, 0.24]}
                >
                  <mesh
                    geometry={assets.foreAirfoil}
                    scale={[side, 1, 1]}
                    rotation={[-Math.PI / 2 + 0.15, side * 0.16, side * 0.48]}
                  >
                    <meshPhysicalMaterial
                      map={assets.beeWingTex}
                      side={THREE.DoubleSide}
                      iridescence={0.68}
                      iridescenceIOR={1.36}
                      iridescenceThicknessMinimum={160}
                      iridescenceThicknessMaximum={440}
                      {...organicMat("wings", "#fffaf0", {
                        roughness: 0.12,
                        clearcoat: 0.9,
                        opacityScale: 0.62,
                        useBump: "none",
                      })}
                    />
                  </mesh>
                  <mesh
                    geometry={assets.hindAirfoil}
                    position={[0, -0.06, -0.26]}
                    scale={[side, 1, 1]}
                    rotation={[-Math.PI / 2 + 0.14, side * 0.14, side * 0.62]}
                  >
                    <meshPhysicalMaterial
                      map={assets.beeWingTex}
                      side={THREE.DoubleSide}
                      iridescence={0.68}
                      iridescenceIOR={1.36}
                      iridescenceThicknessMinimum={160}
                      iridescenceThicknessMaximum={440}
                      {...organicMat("wings", "#fffaf0", {
                        roughness: 0.12,
                        clearcoat: 0.9,
                        opacityScale: 0.56,
                        useBump: "none",
                      })}
                    />
                  </mesh>
                </group>
              ))
            )}
          </group>
        )}

        {(insectId === "musca-domestica" || insectId === "aedes-aegypti") && (
          <group {...makeHandlers("halteres")}>
            {[-1, 1].map((side) => (
              <group
                key={side}
                position={[side * 0.34, 0.15, -0.32]}
                rotation={[0, 0, -side * 1.1]}
              >
                <mesh position={[0, 0.1, 0]}>
                  <cylinderGeometry args={[0.013, 0.017, 0.2, 8]} />
                  <meshPhysicalMaterial {...organicMat("halteres", "#d4b44a")} />
                </mesh>
                <mesh position={[0, 0.22, 0]}>
                  <sphereGeometry args={[0.05, 14, 14]} />
                  <meshPhysicalMaterial
                    {...organicMat("halteres", "#cca635", { clearcoat: 0.5 })}
                  />
                </mesh>
              </group>
            ))}
          </group>
        )}
      </group>

      {/* ===================== ORGANIC CURVED SPLINE LEGS ===================== */}
      <group ref={legsGroupRef} name="group_legs" {...makeHandlers("legs")}>
        {assets.legGeometries.map((leg, idx) => (
          <mesh key={idx} geometry={leg.geo} castShadow receiveShadow>
            <meshPhysicalMaterial
              {...organicMat("legs", leg.color, {
                roughness: 0.58,
                clearcoat: 0.15,
              })}
            />
          </mesh>
        ))}
        {/* Honey Bee Packed Golden Pollen Pellets on Hind Corbiculae (Pollen Baskets) */}
        {insectId === "apis-mellifera" &&
          [-1, 1].map((side) => (
            <mesh
              key={`pollen_${side}`}
              position={[side * 1.12, -0.58, -0.82]}
              scale={[0.095, 0.13, 0.075]}
              castShadow
            >
              <sphereGeometry args={[1, 14, 12]} />
              <meshStandardMaterial color="#e5a617" roughness={0.94} />
            </mesh>
          ))}
      </group>

      {/* ===================== CONTINUOUS SCULPTED ABDOMEN ===================== */}
      <group ref={abdomenGroupRef} name="group_abdomen">
        <group {...makeHandlers("abdomen")}>
          <mesh
            geometry={assets.abdomenGeo}
            position={[0, 0.04, profile.abdomenStartZ]}
            scale={[1, insectId === "mantis-religiosa" ? 0.68 : 0.9, 1]}
            castShadow
            receiveShadow
            raycast={outerShellRaycast}
          >
            <meshPhysicalMaterial
              map={assets.bodyTex}
              {...organicMat("abdomen", "#ffffff")}
            />
          </mesh>
          {furRegions.abdomen.length > 0 && (
            <SetaeFur
              regions={furRegions.abdomen}
              visible={furVisible}
              highlight={furHighlight("abdomen")}
            />
          )}
        </group>

        {/* Paired Lateral Spiracles */}
        <group {...makeHandlers("spiracles")}>
          {[0.25, 0.42, 0.58, 0.74].map((frac, idx) => {
            const z = profile.abdomenStartZ - frac * profile.abdomenLength;
            const x = profile.abdomenRadius * Math.sin(frac * Math.PI) * 0.94;
            return [-1, 1].map((side) => (
              <mesh
                key={`sp_${idx}_${side}`}
                position={[side * x, 0.0, z]}
                rotation={[0, 0, Math.PI / 2]}
              >
                <cylinderGeometry args={[0.025, 0.025, 0.035, 10]} />
                <meshPhysicalMaterial
                  {...organicMat("spiracles", "#8f6a3c", { useBump: "none" })}
                />
              </mesh>
            ));
          })}
        </group>

        {/* Terminal Structures */}
        {insectId !== "oryctes-nasicornis" &&
          insectId !== "musca-domestica" &&
          insectId !== "magicicada-septendecim" &&
          insectId !== "aedes-aegypti" && (
            <group {...makeHandlers("terminal_structure")}>
              {insectId === "apis-mellifera" || insectId === "lasius-niger" ? (
                <mesh
                  position={[
                    0,
                    0.0,
                    profile.abdomenStartZ - profile.abdomenLength - 0.1,
                  ]}
                  rotation={[-Math.PI / 2, 0, 0]}
                >
                  <coneGeometry args={[0.032, 0.3, 12]} />
                  <meshPhysicalMaterial
                    {...organicMat("terminal_structure", "#382414", {
                      roughness: 0.25,
                      clearcoat: 0.7,
                    })}
                  />
                </mesh>
              ) : (
                [-1, 1].map((side) => (
                  <mesh
                    key={side}
                    position={[
                      side * 0.06,
                      0.02,
                      profile.abdomenStartZ - profile.abdomenLength - 0.06,
                    ]}
                    rotation={[-Math.PI / 2, 0, side * 0.22]}
                  >
                    <coneGeometry args={[0.032, 0.26, 10]} />
                    <meshPhysicalMaterial
                      {...organicMat("terminal_structure", profile.accentColor)}
                    />
                  </mesh>
                ))
              )}
            </group>
          )}
      </group>

      {/* ===================== INTERNAL ANATOMY ===================== */}
      <InternalAnatomy
        insectId={insectId}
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

"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { ZoologySpecimen } from "@/data/insects";
import { SliceAxis } from "@/store/useEntomologyStore";

interface CirculatoryFlowProps {
  specimen: ZoologySpecimen;
  visible: boolean;
  liveMotion?: boolean;
  motionSpeed: number;
  hibernationMode: boolean;
}

interface VascularCircuit {
  curve: THREE.CatmullRomCurve3;
  /** Fraction of cells allocated to this circuit */
  weight: number;
  /** Relative flow speed multiplier */
  speed: number;
  /** Lumen radius spread so cells pack naturally across vessel cross-section */
  lumenRadius: number;
  /** Fraction of circuit [0..1] where blood is oxygenated [oxyStart, oxyEnd] (wraps if start > end) */
  oxyRange: [number, number];
  /** Arterial pulsatility strength (higher in arterial trunks, gentler in veins/hemocoel) */
  pulsatility: number;
}

/**
 * Sculpted biconcave erythrocyte (red blood cell) geometry via LatheGeometry —
 * authentic dimpled disc instead of generic spheres!
 */
function createErythrocyteGeometry(kind: "rbc" | "hemocyte" | "vesicle"): THREE.BufferGeometry {
  if (kind === "vesicle") {
    return new THREE.SphereGeometry(1, 10, 8);
  }
  if (kind === "hemocyte") {
    // Organic slightly flattened amoeboid hemocyte / oval nucleated cell
    const geo = new THREE.SphereGeometry(1, 12, 10);
    geo.scale(0.65, 0.42, 1.25);
    return geo;
  }
  // True biconcave disc profile (thin dimpled center, plump rim)
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(0.01, 0.16),
    new THREE.Vector2(0.28, 0.18),
    new THREE.Vector2(0.55, 0.34),
    new THREE.Vector2(0.82, 0.42),
    new THREE.Vector2(0.98, 0.24),
    new THREE.Vector2(1.0, 0.0),
    new THREE.Vector2(0.98, -0.24),
    new THREE.Vector2(0.82, -0.42),
    new THREE.Vector2(0.55, -0.34),
    new THREE.Vector2(0.28, -0.18),
    new THREE.Vector2(0.01, -0.16),
  ];
  const geo = new THREE.LatheGeometry(pts, 14);
  geo.computeVertexNormals();
  return geo;
}

function makeCurve(pts: [number, number, number][], closed = true) {
  return new THREE.CatmullRomCurve3(
    pts.map((p) => new THREE.Vector3(p[0], p[1], p[2])),
    closed,
    "centripetal"
  );
}

/**
 * Computes smooth oxygenation level [0..1] along a circuit phase u in [0..1],
 * creating a vivid physiological color shift across lungs, gills, and capillary beds.
 */
function computeOxygenation(u: number, oxyStart: number, oxyEnd: number): number {
  const smooth = (edge0: number, edge1: number, x: number) => {
    const t = THREE.MathUtils.clamp((x - edge0) / Math.max(0.0001, edge1 - edge0), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const ramp = 0.08;
  if (oxyStart < oxyEnd) {
    return smooth(oxyStart - ramp, oxyStart + ramp, u) * (1 - smooth(oxyEnd - ramp, oxyEnd + ramp, u));
  }
  // Wraps around 1 -> 0
  if (u >= oxyStart - ramp) return smooth(oxyStart - ramp, oxyStart + ramp, u);
  if (u <= oxyEnd + ramp) return 1 - smooth(oxyEnd - ramp, oxyEnd + ramp, u);
  return 0;
}

/**
 * Anatomically exact, pulsatile 3D hemodynamic blood circulation simulation:
 *  - Sculpted biconcave erythrocytes / hemocytes oriented tangentially to real 3D vessels
 *  - Windkessel systolic pulse surge synced with cardiac lub-dub rate & Bear hibernation torpor
 *  - Live per-cell oxygenation color transition across lungs, gills, and systemic capillary beds
 */
export function CirculatoryFlowParticles({
  specimen,
  visible,
  liveMotion = true,
  motionSpeed,
  hibernationMode,
}: CirculatoryFlowProps) {
  const instRef = useRef<THREE.InstancedMesh>(null);
  const progressRef = useRef<Float32Array | null>(null);
  const clockRef = useRef(0);

  const cellKind: "rbc" | "hemocyte" | "vesicle" = useMemo(() => {
    if (
      specimen.taxonomy.phylum === "Chordata" ||
      specimen.taxonomy.phylum === "Annelida"
    ) {
      return "rbc";
    }
    if (
      specimen.taxonomy.phylum === "Porifera" ||
      specimen.taxonomy.phylum === "Echinodermata" ||
      specimen.taxonomy.phylum === "Cnidaria" ||
      specimen.category === "Cellular"
    ) {
      return "vesicle";
    }
    return "hemocyte";
  }, [specimen.category, specimen.taxonomy.phylum]);

  const cellGeo = useMemo(() => createErythrocyteGeometry(cellKind), [cellKind]);
  useEffect(() => () => cellGeo.dispose(), [cellGeo]);

  // Oxygenated & Deoxygenated pigment colors per respiratory biochemistry
  const palette = useMemo(() => {
    if (
      specimen.id === "octopus-vulgaris" ||
      specimen.id === "pandinus-imperator" ||
      specimen.id === "macrobrachium-rosenbergii"
    ) {
      // Copper-based hemocyanin: pale translucent grey-indigo (deoxygenated) -> vivid sapphire blue (oxygenated)
      return {
        oxy: new THREE.Color("#38bdf8"),
        deoxy: new THREE.Color("#475569"),
        cellScale: 0.022,
      };
    }
    if (
      specimen.taxonomy.phylum === "Chordata" ||
      specimen.taxonomy.phylum === "Annelida"
    ) {
      // Iron-based hemoglobin: venous deep plum-blue -> bright arterial crimson-scarlet
      return {
        oxy: new THREE.Color("#f42842"),
        deoxy: new THREE.Color("#3b4d8a"),
        cellScale: specimen.id === "ursus-arctos" ? 0.024 : 0.019,
      };
    }
    if (
      specimen.taxonomy.phylum === "Porifera" ||
      specimen.taxonomy.phylum === "Echinodermata" ||
      specimen.taxonomy.phylum === "Cnidaria" ||
      specimen.category === "Cellular"
    ) {
      return {
        oxy: new THREE.Color("#38bdf8"),
        deoxy: new THREE.Color("#0284c7"),
        cellScale: 0.021,
      };
    }
    // Insect open hemolymph (trehalose-rich amber-gold with pale hemocytes)
    return {
      oxy: new THREE.Color("#fbbf24"),
      deoxy: new THREE.Color("#b45309"),
      cellScale: 0.019,
    };
  }, [specimen.id, specimen.category, specimen.taxonomy.phylum]);

  // Build exact species-specific 3D anatomical vascular circuits
  const circuits = useMemo<VascularCircuit[]>(() => {
    const id = specimen.id;

    if (id === "ursus-arctos" || id === "panthera-tigris") {
      return [
        // 1. Systemic Body & Renal Loop: Left Ventricle -> Aortic Arch -> Dorsal Aorta -> Viscera/Kidneys -> Inferior Vena Cava -> Right Atrium
        {
          curve: makeCurve([
            [0.05, 0.36, 0.46],
            [0.03, 0.56, 0.44],
            [0.01, 0.6, 0.16],
            [0.01, 0.56, -0.34],
            [0.0, 0.5, -0.92],
            [-0.08, 0.42, -0.88],
            [-0.08, 0.44, -0.25],
            [-0.08, 0.42, 0.28],
            [-0.06, 0.46, 0.47],
          ]),
          weight: 0.42,
          speed: 0.26,
          lumenRadius: 0.018,
          oxyRange: [0.0, 0.52],
          pulsatility: 1.4,
        },
        // 2. Systemic Cranial Carotid Loop: Aortic Arch -> Brain -> Superior Vena Cava -> Right Atrium
        {
          curve: makeCurve([
            [0.03, 0.56, 0.44],
            [0.04, 0.58, 0.86],
            [0.03, 0.65, 1.26],
            [-0.06, 0.61, 1.2],
            [-0.07, 0.54, 0.82],
            [-0.06, 0.46, 0.49],
          ]),
          weight: 0.2,
          speed: 0.34,
          lumenRadius: 0.012,
          oxyRange: [0.0, 0.48],
          pulsatility: 1.3,
        },
        // 3. Pulmonary Left Loop: Right Ventricle -> Left Pulmonary Artery -> Left Lung (Oxygenates!) -> Left Pulmonary Vein -> Left Atrium
        {
          curve: makeCurve([
            [-0.05, 0.46, 0.46],
            [-0.15, 0.49, 0.42],
            [-0.25, 0.45, 0.34],
            [-0.25, 0.4, 0.18],
            [-0.24, 0.39, 0.3],
            [-0.12, 0.4, 0.36],
            [0.07, 0.44, 0.42],
          ]),
          weight: 0.19,
          speed: 0.38,
          lumenRadius: 0.013,
          oxyRange: [0.46, 0.98],
          pulsatility: 1.1,
        },
        // 4. Pulmonary Right Loop: Right Ventricle -> Right Pulmonary Artery -> Right Lung (Oxygenates!) -> Right Pulmonary Vein -> Left Atrium
        {
          curve: makeCurve([
            [-0.05, 0.46, 0.46],
            [0.1, 0.49, 0.4],
            [0.25, 0.45, 0.34],
            [0.25, 0.4, 0.18],
            [0.24, 0.39, 0.3],
            [0.16, 0.41, 0.36],
            [0.08, 0.44, 0.42],
          ]),
          weight: 0.19,
          speed: 0.38,
          lumenRadius: 0.013,
          oxyRange: [0.46, 0.98],
          pulsatility: 1.1,
        },
      ];
    }

    if (id === "sagittarius-serpentarius") {
      return [
        // Systemic body loop
        {
          curve: makeCurve([
            [0.02, 0.72, 0.24],
            [0.04, 0.84, 0.18],
            [0.02, 0.78, -0.35],
            [-0.04, 0.66, -0.32],
            [-0.05, 0.7, 0.04],
            [-0.04, 0.73, 0.24],
          ]),
          weight: 0.45,
          speed: 0.38,
          lumenRadius: 0.012,
          oxyRange: [0.0, 0.52],
          pulsatility: 1.5,
        },
        // Long neck carotid loop to avian head
        {
          curve: makeCurve([
            [0.03, 0.84, 0.22],
            [0.03, 1.15, 0.48],
            [0.02, 1.5, 0.61],
            [-0.03, 1.48, 0.58],
            [-0.03, 1.14, 0.45],
            [-0.04, 0.76, 0.24],
          ]),
          weight: 0.3,
          speed: 0.36,
          lumenRadius: 0.009,
          oxyRange: [0.0, 0.48],
          pulsatility: 1.4,
        },
        // Parabronchial pulmonary oxygenation loop
        {
          curve: makeCurve([
            [-0.04, 0.73, 0.22],
            [-0.12, 0.84, 0.14],
            [0.0, 0.86, 0.14],
            [0.12, 0.84, 0.14],
            [0.04, 0.72, 0.22],
          ]),
          weight: 0.25,
          speed: 0.48,
          lumenRadius: 0.01,
          oxyRange: [0.35, 0.96],
          pulsatility: 1.1,
        },
      ];
    }

    if (
      id === "carcharodon-carcharias" ||
      id === "salvelinus-malma" ||
      id === "labeo-rohita"
    ) {
      const isShark = id === "carcharodon-carcharias";
      const isRui = id === "labeo-rohita";
      const heartZ = isShark ? 0.72 : isRui ? 0.88 : 0.84;
      const gillZ = isShark ? 1.12 : isRui ? 1.15 : 1.06;
      const gillX = isShark ? 0.28 : isRui ? 0.16 : 0.14;
      const tailZ = isShark ? -1.42 : isRui ? -1.32 : -1.12;
      const dorsalY = isShark ? 0.18 : isRui ? 0.2 : 0.16;
      const ventralY = isShark ? -0.12 : -0.06;

      return [-1, 1].map((side) => ({
        curve: makeCurve([
          [0, ventralY, heartZ],
          [0, ventralY + 0.04, (heartZ + gillZ) * 0.5],
          [side * gillX, 0.04, gillZ], // Gill arch oxygenation!
          [side * (gillX * 0.55), dorsalY, gillZ - 0.14],
          [0, dorsalY, 0.42],
          [0, dorsalY - 0.03, -0.45],
          [0, 0.06, tailZ], // Systemic capillary exchange in tail/body
          [side * 0.05, ventralY, -0.35],
          [side * 0.04, ventralY, 0.28],
        ]),
        weight: 0.5,
        speed: 0.25,
        lumenRadius: isShark ? 0.014 : 0.011,
        oxyRange: [0.22, 0.68],
        pulsatility: 1.35,
      }));
    }

    if (id === "agalychnis-callidryas" || id === "chelonia-mydas") {
      const isTurtle = id === "chelonia-mydas";
      const hY = isTurtle ? 0.1 : 0.2;
      const hZ = isTurtle ? 0.42 : 0.24;
      const lungX = isTurtle ? 0.35 : 0.19;
      const lungY = isTurtle ? 0.22 : 0.18;
      const tailZ = isTurtle ? -0.78 : -0.44;

      return [
        // Systemic aortic arch -> dorsal viscera -> vena cava
        {
          curve: makeCurve([
            [0.02, hY + 0.04, hZ],
            [0.03, hY + 0.14, hZ - 0.18],
            [0.01, hY + 0.16, tailZ * 0.45],
            [0, hY + 0.08, tailZ],
            [-0.06, hY, tailZ * 0.5],
            [-0.05, hY + 0.02, hZ - 0.04],
          ]),
          weight: 0.5,
          speed: 0.28,
          lumenRadius: isTurtle ? 0.014 : 0.01,
          oxyRange: [0.0, 0.55],
          pulsatility: 1.3,
        },
        // Left & right pulmonary/pulmocutaneous lung loops
        ...([-1, 1] as const).map((side) => ({
          curve: makeCurve([
            [0, hY + 0.04, hZ],
            [side * lungX * 0.6, lungY + 0.04, hZ * 0.5],
            [side * lungX, lungY, -0.04],
            [side * lungX * 0.5, lungY - 0.04, hZ * 0.55],
          ]),
          weight: 0.25,
          speed: 0.36,
          lumenRadius: 0.01,
          oxyRange: [0.42, 0.96] as [number, number],
          pulsatility: 1.05,
        })),
      ];
    }

    if (id === "octopus-vulgaris") {
      return [
        // Left & right branchial heart -> feathery ctenidia gills (oxygenates blue!) -> systemic heart
        ...([-1, 1] as const).map((side) => ({
          curve: makeCurve([
            [side * 0.26, 0.86, -0.42],
            [side * 0.36, 1.04, -0.32],
            [side * 0.16, 1.06, -0.4],
            [0, 0.98, -0.45],
            [side * 0.12, 0.82, -0.38],
          ]),
          weight: 0.3,
          speed: 0.36,
          lumenRadius: 0.013,
          oxyRange: [0.24, 0.84] as [number, number],
          pulsatility: 1.35,
        })),
        // Systemic heart -> cephalic aorta -> donut brain & arms -> venous return
        {
          curve: makeCurve([
            [0, 0.98, -0.45],
            [0, 0.76, -0.16],
            [0.05, 0.54, 0.08],
            [0.14, 0.24, 0.22],
            [-0.14, 0.24, 0.18],
            [-0.12, 0.58, -0.06],
            [-0.22, 0.84, -0.38],
          ]),
          weight: 0.4,
          speed: 0.28,
          lumenRadius: 0.014,
          oxyRange: [0.0, 0.56],
          pulsatility: 1.4,
        },
      ];
    }

    if (id === "metaphire-posthuma") {
      return [
        // Main closed dorsal forward -> 5 aortic arches down -> ventral backward loop
        {
          curve: makeCurve([
            [-0.02, 0.18, -1.44],
            [-0.08, 0.18, -0.78],
            [0.02, 0.18, 0.0],
            [0.08, 0.18, 0.72],
            [0.04, 0.18, 1.22],
            [0.14, 0.12, 1.08], // Cascades through aortic arches!
            [0.08, 0.04, 0.72],
            [0.02, 0.04, 0.0],
            [-0.08, 0.04, -0.78],
            [-0.02, 0.04, -1.44],
          ]),
          weight: 0.65,
          speed: 0.24,
          lumenRadius: 0.01,
          oxyRange: [0.05, 0.62],
          pulsatility: 1.25,
        },
        // Secondary anterior pseudoheart arch cascades
        {
          curve: makeCurve([
            [0.08, 0.18, 0.88],
            [-0.04, 0.12, 0.94],
            [0.06, 0.04, 0.88],
            [0.06, 0.04, 0.66],
            [0.16, 0.12, 0.74],
          ]),
          weight: 0.35,
          speed: 0.45,
          lumenRadius: 0.009,
          oxyRange: [0.0, 0.9],
          pulsatility: 1.5,
        },
      ];
    }

    if (id === "pandinus-imperator") {
      return [
        // 7-chambered dorsal heart forward -> prosoma -> ventral hemocoel over 4 book lung pairs
        {
          curve: makeCurve([
            [0, 0.2, -0.78],
            [0, 0.2, -0.18],
            [0, 0.2, 0.42],
            [0, 0.18, 0.82],
            [0.24, 0.05, 0.24], // Book lungs oxygenation
            [0.24, 0.05, -0.58],
            [0, 0.14, -0.82],
          ]),
          weight: 0.5,
          speed: 0.26,
          lumenRadius: 0.014,
          oxyRange: [0.55, 0.35],
          pulsatility: 1.2,
        },
        {
          curve: makeCurve([
            [0, 0.2, -0.78],
            [0, 0.2, -0.18],
            [0, 0.2, 0.42],
            [0, 0.18, 0.82],
            [-0.24, 0.05, 0.24],
            [-0.24, 0.05, -0.58],
            [0, 0.14, -0.82],
          ]),
          weight: 0.5,
          speed: 0.26,
          lumenRadius: 0.014,
          oxyRange: [0.55, 0.35],
          pulsatility: 1.2,
        },
      ];
    }

    if (id === "ophiophagus-hannah") {
      return [
        // Elongated serpentine systemic loop following the raised hood & S-coils
        {
          curve: makeCurve([
            [0, 0.48, 0.36],
            [0, 0.85, 0.56],
            [0, 1.12, 0.72],
            [-0.03, 0.78, 0.5],
            [0.16, -0.12, 0.18],
            [0.68, -0.34, -0.14],
            [0.36, -0.38, -0.82],
            [-0.45, -0.38, -0.84],
            [-0.42, -0.4, -0.78],
            [0.32, -0.4, -0.76],
            [0.64, -0.36, -0.12],
            [0.14, -0.14, 0.16],
          ]),
          weight: 0.65,
          speed: 0.22,
          lumenRadius: 0.011,
          oxyRange: [0.0, 0.54],
          pulsatility: 1.25,
        },
        // Asymmetric single elongated right lung oxygenation circuit
        {
          curve: makeCurve([
            [0, 0.48, 0.36],
            [0.08, 0.16, 0.28],
            [0.45, -0.26, 0.04],
            [0.64, -0.35, -0.35],
            [0.36, -0.32, -0.18],
            [0.05, 0.22, 0.26],
          ]),
          weight: 0.35,
          speed: 0.3,
          lumenRadius: 0.012,
          oxyRange: [0.42, 0.96],
          pulsatility: 1.05,
        },
      ];
    }

    if (id === "tursiops-truncatus") {
      return [
        // Cetacean systemic body loop (Aortic arch -> dorsal aorta -> flukes/viscera -> vena cava)
        {
          curve: makeCurve([
            [0.03, 0.18, 0.56],
            [0.02, 0.32, 0.42],
            [0.01, 0.3, -0.35],
            [0, 0.16, -1.45],
            [-0.05, 0.08, -1.35],
            [-0.06, 0.12, -0.3],
            [-0.05, 0.18, 0.54],
          ]),
          weight: 0.48,
          speed: 0.28,
          lumenRadius: 0.015,
          oxyRange: [0.0, 0.52],
          pulsatility: 1.4,
        },
        // Cranial carotid perfusion to enlarged dolphin neocortex
        {
          curve: makeCurve([
            [0.02, 0.32, 0.48],
            [0.02, 0.36, 0.85],
            [0.02, 0.4, 1.12],
            [-0.04, 0.36, 1.06],
            [-0.05, 0.26, 0.72],
            [-0.05, 0.18, 0.54],
          ]),
          weight: 0.2,
          speed: 0.36,
          lumenRadius: 0.01,
          oxyRange: [0.0, 0.48],
          pulsatility: 1.35,
        },
        // Bilateral pulmonary lung oxygenation loops
        ...([-1, 1] as const).map((side) => ({
          curve: makeCurve([
            [-0.03, 0.18, 0.54],
            [side * 0.16, 0.24, 0.42],
            [side * 0.2, 0.22, 0.2],
            [side * 0.12, 0.18, 0.38],
            [0.04, 0.16, 0.54],
          ]),
          weight: 0.16,
          speed: 0.4,
          lumenRadius: 0.012,
          oxyRange: [0.44, 0.96] as [number, number],
          pulsatility: 1.1,
        })),
      ];
    }

    if (id === "macrobrachium-rosenbergii") {
      return ([-1, 1] as const).map((side) => ({
        // Dorsal pericardial heart -> anterior/posterior aortas -> ventral sinus -> feathery gills (oxygenates blue!) -> heart ostia
        curve: makeCurve([
          [0, 0.32, 0.28],
          [0, 0.3, 0.88],
          [side * 0.14, 0.12, 0.65],
          [side * 0.1, 0.14, -0.55],
          [0, 0.08, -1.55],
          [side * 0.14, 0.1, -0.35],
          [side * 0.24, 0.16, 0.26], // Branchiostegite gills oxygenation!
          [side * 0.2, 0.24, 0.46],
        ]),
        weight: 0.5,
        speed: 0.3,
        lumenRadius: 0.013,
        oxyRange: [0.72, 0.42] as [number, number],
        pulsatility: 1.25,
      }));
    }

    if (id === "asterias-rubens") {
      // Pentaradial Water Vascular Ring Canal + 5 Radial Arm Canals
      return [0, 1, 2, 3, 4].map((arm) => {
        const a = (arm * Math.PI * 2) / 5;
        const nextA = ((arm + 1) * Math.PI * 2) / 5;
        const s = Math.sin(a);
        const c = Math.cos(a);
        return {
          curve: makeCurve([
            [Math.sin(nextA) * 0.32, 0.14, Math.cos(nextA) * 0.32],
            [s * 0.32, 0.14, c * 0.32],
            [s * 1.15, 0.09, c * 1.15],
            [s * 1.65, 0.08, c * 1.65],
            [s * 1.15 + c * 0.08, 0.1, c * 1.15 - s * 0.08],
            [s * 0.34, 0.14, c * 0.34],
          ]),
          weight: 0.2,
          speed: 0.3,
          lumenRadius: 0.012,
          oxyRange: [0.0, 1.0] as [number, number],
          pulsatility: 0.45,
        };
      });
    }

    if (id === "scypha-sponge") {
      // Ostia radial inflow -> spongocoel -> osculum vertical jet
      return [0, 1, 2, 3].map((k) => {
        const a = (k * Math.PI) / 2;
        const c = Math.cos(a);
        const s = Math.sin(a);
        return {
          curve: makeCurve(
            [
              [c * 0.52, -0.35, s * 0.52],
              [c * 0.24, -0.22, s * 0.24],
              [c * 0.08, 0.25, s * 0.08],
              [c * 0.05, 0.95, s * 0.05],
              [c * 0.09, 1.38, s * 0.09],
            ],
            false
          ),
          weight: 0.25,
          speed: 0.42,
          lumenRadius: 0.03,
          oxyRange: [0.0, 1.0] as [number, number],
          pulsatility: 0.3,
        };
      });
    }

    if (id === "hydra-vulgaris") {
      // Gastrovascular Coelenteron circulation rising through trunk into hollow tentacles & daughter bud
      return [0, 1, 2, 3].map((k) => {
        const a = (k * Math.PI) / 2;
        const c = Math.cos(a);
        const s = Math.sin(a);
        return {
          curve: makeCurve([
            [c * 0.05, -0.58, s * 0.05],
            [c * 0.08, 0.15, s * 0.08],
            [c * 0.1, 0.95, s * 0.1],
            [c * 0.52, 1.42, s * 0.52],
            [c * 0.14, 1.15, s * 0.14],
            [-c * 0.07, 0.35, -s * 0.07],
          ]),
          weight: 0.25,
          speed: 0.26,
          lumenRadius: 0.022,
          oxyRange: [0.0, 1.0] as [number, number],
          pulsatility: 0.45,
        };
      });
    }

    if (id === "aurelia-aurita") {
      // Gastrovascular central cavity -> 4 radial canals -> bell margin
      return [0, 1, 2, 3].map((k) => {
        const a = (k * Math.PI) / 2;
        const c = Math.cos(a);
        const s = Math.sin(a);
        return {
          curve: makeCurve([
            [0, 0.82, 0],
            [c * 0.55, 0.92, s * 0.55],
            [c * 1.28, 0.62, s * 1.28],
            [Math.cos(a + 0.65) * 1.25, 0.62, Math.sin(a + 0.65) * 1.25],
            [Math.cos(a + 0.65) * 0.55, 0.88, Math.sin(a + 0.65) * 0.55],
          ]),
          weight: 0.25,
          speed: 0.28,
          lumenRadius: 0.025,
          oxyRange: [0.0, 1.0] as [number, number],
          pulsatility: 0.8,
        };
      });
    }

    if (specimen.category === "Cellular") {
      // Cytoplasmic cyclosis streaming around nucleus & organelles
      return [0, 1].map((ring) => ({
        curve: makeCurve([
          [0.95, 0.12 + ring * 0.28, 0],
          [0, 0.36 - ring * 0.22, 0.95],
          [-0.95, 0.1 + ring * 0.25, 0],
          [0, -0.18 + ring * 0.3, -0.95],
        ]),
        weight: 0.5,
        speed: 0.22,
        lumenRadius: 0.06,
        oxyRange: [0.0, 1.0] as [number, number],
        pulsatility: 0.2,
      }));
    }

    // All 11 Insects + Flatworm/Roundworm: Exact Dorsal Heart -> Curved Thoracic Aorta -> Head Sinus -> Open Ventral Hemocoel Return!
    const zStart =
      id === "locusta-migratoria"
        ? 1.22
        : id === "pachydiplax-longipennis"
          ? 1.06
          : 1.02;
    const zEnd =
      id === "pachydiplax-longipennis"
        ? -2.35
        : id === "locusta-migratoria"
          ? -1.96
          : id === "oryctes-nasicornis"
            ? -1.32
            : -1.62;
    const yScale =
      id === "pachydiplax-longipennis" || id === "aedes-aegypti" ? 0.72 : 0.92;

    return ([-1, 1] as const).map((side) => ({
      curve: makeCurve([
        [0, 0.21 * yScale, zEnd + 0.14], // Enters posterior heart ostia
        [0, 0.23 * yScale, (zEnd - 0.32) * 0.5],
        [0, 0.25 * yScale, -0.28], // Pulsing abdominal heart
        [0, 0.28 * yScale, 0.25], // Curved thoracic aorta
        [0, 0.18 * yScale, zStart - 0.12], // Releases into head sinus!
        [side * 0.16, -0.02 * yScale, 0.55], // Open ventral hemocoel return around flight muscles & midgut
        [side * 0.18, -0.08 * yScale, -0.25],
        [side * 0.14, -0.04 * yScale, zEnd + 0.45],
      ]),
      weight: 0.5,
      speed: 0.28,
      lumenRadius: 0.016,
      oxyRange: [0.0, 0.52] as [number, number],
      pulsatility: 1.45,
    }));
  }, [specimen.id, specimen.category]);

  // Pre-assign 180 blood cells across the species' vascular circuits
  const cellPlan = useMemo(() => {
    const total = 180;
    const list: {
      circuitIdx: number;
      initPhase: number;
      radialAngle: number;
      radialFrac: number;
      rollOffset: number;
      sizeJitter: number;
    }[] = [];

    let seed = specimen.id.length * 733 + 109;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const totalWeight = circuits.reduce((s, c) => s + c.weight, 0);
    let assigned = 0;

    circuits.forEach((c, cIdx) => {
      const share =
        cIdx === circuits.length - 1
          ? total - assigned
          : Math.max(8, Math.round((c.weight / totalWeight) * total));
      for (let j = 0; j < share && assigned < total; j++) {
        list.push({
          circuitIdx: cIdx,
          initPhase: (j / share + rand() * 0.04) % 1,
          radialAngle: rand() * Math.PI * 2,
          radialFrac: Math.sqrt(rand()),
          rollOffset: rand() * Math.PI * 2,
          sizeJitter: 0.78 + rand() * 0.44,
        });
        assigned++;
      }
    });

    return list;
  }, [circuits, specimen.id]);

  // Reset per-cell progress array when species changes
  useEffect(() => {
    const arr = new Float32Array(cellPlan.length);
    for (let i = 0; i < cellPlan.length; i++) {
      arr[i] = cellPlan[i].initPhase;
    }
    progressRef.current = arr;
  }, [cellPlan]);

  // Reusable scratch math objects (zero GC allocations in useFrame)
  const scratch = useMemo(
    () => ({
      pos: new THREE.Vector3(),
      tan: new THREE.Vector3(),
      up: new THREE.Vector3(0, 1, 0),
      side: new THREE.Vector3(),
      norm: new THREE.Vector3(),
      quat: new THREE.Quaternion(),
      rollQuat: new THREE.Quaternion(),
      mat: new THREE.Matrix4(),
      scale: new THREE.Vector3(),
      color: new THREE.Color(),
      forward: new THREE.Vector3(0, 0, 1),
    }),
    []
  );

  useFrame((_, delta) => {
    const mesh = instRef.current;
    const progress = progressRef.current;
    if (!visible || !mesh || !progress) return;

    const dt = Math.min(0.05, delta);
    const isHibernatingBear = specimen.id === "ursus-arctos" && hibernationMode;
    const rateMul = isHibernatingBear ? 0.2 * motionSpeed : motionSpeed;
    const heartHz = isHibernatingBear ? 1.05 * motionSpeed : 5.4 * motionSpeed;

    if (liveMotion) {
      clockRef.current += dt;
    }
    const cardiacPhase = clockRef.current * heartHz;

    const { pos, tan, up, side, norm, quat, rollQuat, mat, scale, color, forward } =
      scratch;

    for (let i = 0; i < cellPlan.length; i++) {
      const cell = cellPlan[i];
      const circuit = circuits[cell.circuitIdx];
      let u = progress[i];

      // Windkessel arterial pulse surge: stronger pulsatile surge in arterial half, steady laminar flow in veins
      const oxy = computeOxygenation(u, circuit.oxyRange[0], circuit.oxyRange[1]);
      const arterialWeight = 0.25 + oxy * 0.75;
      const pulseWave = Math.pow(
        Math.max(0, Math.sin(cardiacPhase - u * 4.2)),
        3.2
      );
      const velocity =
        circuit.speed *
        rateMul *
        (1 + circuit.pulsatility * arterialWeight * pulseWave);

      if (liveMotion) {
        u = (u + velocity * dt) % 1;
        progress[i] = u;
      }

      circuit.curve.getPointAt(u, pos);
      circuit.curve.getTangentAt(u, tan).normalize();

      // Radial lumen offset so erythrocytes flow throughout the 3D cross-section of the blood vessel
      side.crossVectors(tan, up);
      if (side.lengthSq() < 1e-4) side.set(1, 0, 0);
      side.normalize();
      norm.crossVectors(side, tan).normalize();

      const rOff = circuit.lumenRadius * cell.radialFrac;
      const theta = cell.radialAngle + clockRef.current * 0.7;
      pos.addScaledVector(side, Math.cos(theta) * rOff);
      pos.addScaledVector(norm, Math.sin(theta) * rOff);

      // Align erythrocyte tangentially along flow + subtle organic hydrodynamic tumbling
      quat.setFromUnitVectors(forward, tan);
      rollQuat.setFromAxisAngle(
        tan,
        cell.rollOffset + clockRef.current * (1.2 + oxy * 1.4)
      );
      quat.premultiply(rollQuat);

      const s = palette.cellScale * cell.sizeJitter;
      scale.set(s, s, s);
      mat.compose(pos, quat, scale);
      mesh.setMatrixAt(i, mat);

      // Live oxygenation color shift per cell (venous deep blue-violet -> bright oxygenated crimson/sapphire!)
      color.copy(palette.deoxy).lerp(palette.oxy, oxy);
      mesh.setColorAt(i, color);
    }

    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  });

  if (!visible) return null;

  return (
    <instancedMesh
      key={`${specimen.id}-${cellPlan.length}`}
      ref={instRef}
      args={[cellGeo, undefined, cellPlan.length]}
      frustumCulled={false}
    >
      <meshPhysicalMaterial
        color="#ffffff"
        roughness={0.22}
        metalness={0.0}
        clearcoat={0.95}
        clearcoatRoughness={0.12}
        emissive={palette.oxy}
        emissiveIntensity={0.28}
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

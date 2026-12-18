"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import { OrganLayers } from "@/store/useEntomologyStore";
import {
  createOrganAlbedoTexture,
  createOrganTissueTexture,
} from "./insectTextures";

interface AnimalInternalOrgansProps {
  specimenId: string;
  selectedMeshId: string | null;
  hoveredMeshId: string | null;
  xrayOpacity: number;
  forceVisible?: boolean;
  liveMotion?: boolean;
  motionSpeed?: number;
  hibernationMode?: boolean;
  organLayers?: OrganLayers;
  ascarisGeo?: THREE.BufferGeometry | null;
  onSelectMesh: (meshId: string) => void;
  onHoverMesh: (meshId: string | null) => void;
}

const DEFAULT_LAYERS: OrganLayers = {
  circulatory: true,
  digestive: true,
  nervous: true,
};

/**
 * Museum-grade, anatomically accurate wet-tissue 3D Internal Organs for all 14 multicellular
 * non-insect animals in Zoology Bench 3D. Every organ uses realistic wet visceral PBR shading
 * (capillary, alveolar, mucosal, and neural bump maps + clearcoat wet sheen), pulsing cardiac
 * & respiratory animation, and respects X-Ray opacity, organ layer toggles, and click/hover selection.
 */
export function AnimalInternalOrgans({
  specimenId,
  selectedMeshId,
  hoveredMeshId,
  xrayOpacity,
  forceVisible = false,
  liveMotion = true,
  motionSpeed = 1,
  hibernationMode = false,
  organLayers = DEFAULT_LAYERS,
  ascarisGeo = null,
  onSelectMesh,
  onHoverMesh,
}: AnimalInternalOrgansProps) {
  const heartRef = useRef<THREE.Group>(null);
  const atriaRef = useRef<THREE.Group>(null);
  const lungsRef = useRef<THREE.Group>(null);
  const diaphragmRef = useRef<THREE.Mesh>(null);
  const peristalticHeartRef = useRef<THREE.Group>(null);

  const textures = useMemo(() => {
    return {
      vascular: createOrganTissueTexture("vascular"),
      alveolar: createOrganTissueTexture("alveolar"),
      mucosa: createOrganTissueTexture("mucosa"),
      neural: createOrganTissueTexture("neural"),
      heartAlbedo: createOrganAlbedoTexture("heart"),
      lungAlbedo: createOrganAlbedoTexture("lung"),
      liverAlbedo: createOrganAlbedoTexture("liver"),
      gutAlbedo: createOrganAlbedoTexture("gut"),
      brainAlbedo: createOrganAlbedoTexture("brain"),
      hemocyaninAlbedo: createOrganAlbedoTexture("hemocyanin"),
    };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(textures).forEach((t) => t.dispose());
      document.body.style.cursor = "auto";
    };
  }, [textures]);

  // Pre-build curved organic TubeGeometries (aortas, coiled intestines, spiral valve, etc.)
  const curvedGeos = useMemo(() => {
    const makeTube = (pts: [number, number, number][], r: number, seg = 24) =>
      new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))),
        seg,
        r,
        10,
        false
      );

    // Bear dual-circuit vascular tree (aortic arch, carotids, vena cava, pulmonary arteries/veins, renal branches)
    const bearAorta = makeTube(
      [
        [0.05, 0.38, 0.46],
        [0.03, 0.56, 0.44],
        [0.01, 0.6, 0.16],
        [0.01, 0.56, -0.34],
        [0.0, 0.5, -0.92],
      ],
      0.038,
      30
    );
    const bearCarotid = makeTube(
      [
        [0.03, 0.56, 0.44],
        [0.04, 0.58, 0.86],
        [0.03, 0.64, 1.24],
      ],
      0.022,
      18
    );
    const bearVenaCava = makeTube(
      [
        [-0.08, 0.42, -0.88],
        [-0.08, 0.44, -0.25],
        [-0.08, 0.42, 0.28],
        [-0.06, 0.46, 0.47],
      ],
      0.036,
      26
    );
    const bearSuperiorVena = makeTube(
      [
        [-0.06, 0.6, 1.18],
        [-0.07, 0.54, 0.82],
        [-0.06, 0.46, 0.49],
      ],
      0.024,
      16
    );
    const bearPulmArtL = makeTube(
      [
        [-0.05, 0.46, 0.46],
        [-0.14, 0.49, 0.42],
        [-0.24, 0.45, 0.34],
      ],
      0.024,
      14
    );
    const bearPulmArtR = makeTube(
      [
        [-0.05, 0.46, 0.46],
        [0.1, 0.49, 0.4],
        [0.24, 0.45, 0.34],
      ],
      0.024,
      14
    );
    const bearPulmVeinL = makeTube(
      [
        [-0.24, 0.39, 0.3],
        [-0.12, 0.4, 0.36],
        [0.07, 0.44, 0.42],
      ],
      0.021,
      14
    );
    const bearPulmVeinR = makeTube(
      [
        [0.24, 0.39, 0.3],
        [0.16, 0.41, 0.36],
        [0.08, 0.44, 0.42],
      ],
      0.021,
      14
    );
    const bearRenalL = makeTube(
      [
        [0.0, 0.53, -0.56],
        [-0.12, 0.49, -0.57],
        [-0.23, 0.46, -0.58],
      ],
      0.017,
      10
    );
    const bearRenalR = makeTube(
      [
        [0.0, 0.53, -0.56],
        [0.12, 0.49, -0.57],
        [0.23, 0.46, -0.58],
      ],
      0.017,
      10
    );
    const bearIntestine = makeTube(
      [
        [0.14, 0.24, -0.05],
        [-0.22, 0.2, -0.18],
        [0.24, 0.16, -0.32],
        [-0.24, 0.24, -0.44],
        [0.22, 0.18, -0.56],
        [-0.18, 0.22, -0.68],
        [0.16, 0.16, -0.78],
        [0, 0.22, -0.94],
      ],
      0.068,
      56
    );
    const bearStomach = makeTube(
      [
        [0, 0.36, 0.12],
        [0.2, 0.28, -0.02],
        [0.14, 0.18, -0.18],
        [-0.08, 0.22, -0.16],
      ],
      0.115,
      22
    );

    // Shark helical spiral-valve intestine (corkscrew folds!)
    const spiralPts: [number, number, number][] = [];
    for (let i = 0; i <= 40; i++) {
      const t = i / 40;
      const angle = t * Math.PI * 10;
      const z = 0.05 - t * 1.15;
      const rad = 0.085 * (1 - t * 0.28);
      spiralPts.push([Math.cos(angle) * rad, -0.08 + Math.sin(angle) * rad, z]);
    }
    const sharkSpiral = makeTube(spiralPts, 0.032, 64);
    const sharkAorta = makeTube(
      [
        [0, -0.12, 0.72],
        [0, -0.07, 0.98],
        [0, -0.02, 1.2],
      ],
      0.028,
      16
    );
    const sharkDorsalAorta = makeTube(
      [
        [0, 0.14, 1.15],
        [0, 0.18, 0.45],
        [0, 0.14, -0.45],
        [0, 0.06, -1.45],
      ],
      0.026,
      26
    );
    const sharkCardinalVein = makeTube(
      [
        [-0.06, -0.04, -1.35],
        [-0.08, -0.1, -0.35],
        [-0.06, -0.14, 0.35],
        [0, -0.04, 0.68],
      ],
      0.024,
      24
    );

    // Frog coiled intestine + pulmocutaneous & systemic arches
    const frogPulmL = makeTube(
      [
        [0, 0.24, 0.26],
        [-0.12, 0.24, 0.14],
        [-0.19, 0.19, -0.02],
      ],
      0.016,
      12
    );
    const frogPulmR = makeTube(
      [
        [0, 0.24, 0.26],
        [0.12, 0.24, 0.14],
        [0.19, 0.19, -0.02],
      ],
      0.016,
      12
    );
    const frogAorta = makeTube(
      [
        [0, 0.24, 0.26],
        [0, 0.28, 0.06],
        [0, 0.22, -0.44],
      ],
      0.018,
      16
    );
    const frogVena = makeTube(
      [
        [-0.05, 0.12, -0.42],
        [-0.05, 0.15, 0.02],
        [-0.04, 0.22, 0.24],
      ],
      0.017,
      16
    );

    // Turtle systemic & pulmonary vessels
    const turtleAorta = makeTube(
      [
        [0.02, 0.13, 0.44],
        [0.04, 0.24, 0.28],
        [0.02, 0.3, -0.22],
        [0, 0.24, -0.8],
      ],
      0.026,
      22
    );
    const turtleVena = makeTube(
      [
        [-0.06, 0.12, -0.76],
        [-0.07, 0.16, -0.18],
        [-0.06, 0.14, 0.4],
      ],
      0.024,
      20
    );
    const turtlePulmL = makeTube(
      [
        [-0.04, 0.14, 0.44],
        [-0.22, 0.22, 0.24],
        [-0.35, 0.22, -0.02],
      ],
      0.02,
      14
    );
    const turtlePulmR = makeTube(
      [
        [0.04, 0.14, 0.44],
        [0.22, 0.22, 0.24],
        [0.35, 0.22, -0.02],
      ],
      0.02,
      14
    );

    // Bird aortic arch, carotid & vena cava
    const birdAorta = makeTube(
      [
        [0.02, 0.74, 0.24],
        [0.04, 0.84, 0.18],
        [0.02, 0.78, -0.35],
      ],
      0.02,
      18
    );
    const birdCarotid = makeTube(
      [
        [0.03, 0.84, 0.22],
        [0.03, 1.15, 0.48],
        [0.02, 1.48, 0.6],
      ],
      0.014,
      16
    );
    const birdVena = makeTube(
      [
        [-0.04, 0.66, -0.32],
        [-0.05, 0.7, 0.04],
        [-0.04, 0.73, 0.24],
      ],
      0.019,
      16
    );

    // Trout dorsal aorta & cardinal vein
    const troutDorsalAorta = makeTube(
      [
        [0, 0.14, 1.04],
        [0, 0.18, 0.38],
        [0, 0.12, -0.45],
        [0, 0.06, -1.15],
      ],
      0.018,
      22
    );
    const troutVena = makeTube(
      [
        [-0.04, -0.02, -1.08],
        [-0.05, -0.06, -0.2],
        [-0.03, -0.05, 0.82],
      ],
      0.017,
      20
    );

    // Octopus branchial-to-systemic vessels & cephalic aorta
    const octoBranchL = makeTube(
      [
        [-0.26, 0.86, -0.42],
        [-0.36, 1.04, -0.32],
        [-0.14, 1.06, -0.4],
        [0, 0.98, -0.45],
      ],
      0.022,
      18
    );
    const octoBranchR = makeTube(
      [
        [0.26, 0.86, -0.42],
        [0.36, 1.04, -0.32],
        [0.14, 1.06, -0.4],
        [0, 0.98, -0.45],
      ],
      0.022,
      18
    );
    const octoAorta = makeTube(
      [
        [0, 0.98, -0.45],
        [0, 0.74, -0.16],
        [0, 0.54, 0.06],
      ],
      0.024,
      16
    );

    // Earthworm ventral return blood vessel
    const wormVentralVessel = makeTube(
      [
        [0, 0.04, 1.44],
        [0.08, 0.04, 0.72],
        [0.02, 0.04, 0.0],
        [-0.08, 0.04, -0.78],
        [-0.02, 0.04, -1.44],
      ],
      0.02,
      28
    );

    // Frog coiled intestine
    const frogGut = makeTube(
      [
        [0.06, 0.08, 0.04],
        [-0.14, 0.04, -0.08],
        [0.14, 0.02, -0.2],
        [-0.12, 0.06, -0.32],
        [0.08, 0.02, -0.44],
        [0, 0.02, -0.56],
      ],
      0.044,
      36
    );

    // Turtle densely coiled herbivorous seagrass intestine
    const turtleGut = makeTube(
      [
        [0.15, 0.06, 0.14],
        [-0.32, 0.04, 0.02],
        [0.34, 0.05, -0.14],
        [-0.36, 0.03, -0.3],
        [0.32, 0.05, -0.48],
        [-0.24, 0.04, -0.64],
        [0.14, 0.03, -0.78],
        [0, 0.02, -0.92],
      ],
      0.062,
      54
    );

    // Bird curved trachea & coiled gut
    const birdTrachea = makeTube(
      [
        [0, 1.24, 0.56],
        [0, 1.02, 0.42],
        [0, 0.86, 0.24],
      ],
      0.028,
      16
    );
    const birdGut = makeTube(
      [
        [0, 0.64, 0.02],
        [0.14, 0.58, -0.1],
        [-0.14, 0.56, -0.22],
        [0.1, 0.58, -0.34],
        [0, 0.6, -0.44],
      ],
      0.038,
      28
    );

    // Trout curved intestine
    const troutGut = makeTube(
      [
        [0, 0.04, 0.65],
        [0.06, -0.08, 0.22],
        [-0.06, -0.1, -0.25],
        [0.04, -0.08, -0.68],
        [0, -0.06, -0.95],
      ],
      0.042,
      28
    );

    // Scorpion metasoma tail gut + nerve cord
    const scorpTailGut = makeTube(
      [
        [0, 0.14, 0.45],
        [0, 0.12, -0.82],
        [0, 0.26, -1.25],
        [0, 0.62, -1.42],
        [0, 1.02, -1.16],
      ],
      0.036,
      28
    );

    // Earthworm S-curved dorsal blood vessel + ventral gut
    const wormDorsalVessel = makeTube(
      [
        [0, 0.18, 1.48],
        [0.08, 0.18, 0.72],
        [0.02, 0.18, 0.0],
        [-0.08, 0.18, -0.78],
        [-0.02, 0.18, -1.48],
      ],
      0.024,
      28
    );
    const wormGut = makeTube(
      [
        [0, 0.1, 1.48],
        [0.08, 0.1, 0.72],
        [0.02, 0.1, 0.0],
        [-0.08, 0.1, -0.78],
        [-0.02, 0.1, -1.48],
      ],
      0.056,
      28
    );

    // Fluke bifurcated dendritic blind gut (left + right main caeca)
    const flukeGutL = makeTube(
      [
        [0, 0.06, 1.38],
        [-0.04, 0.06, 1.08],
        [-0.24, 0.06, 0.65],
        [-0.28, 0.06, 0.0],
        [-0.22, 0.06, -0.68],
        [-0.1, 0.06, -1.15],
      ],
      0.032,
      24
    );
    const flukeGutR = makeTube(
      [
        [0, 0.06, 1.38],
        [0.04, 0.06, 1.08],
        [0.24, 0.06, 0.65],
        [0.28, 0.06, 0.0],
        [0.22, 0.06, -0.68],
        [0.1, 0.06, -1.15],
      ],
      0.032,
      24
    );

    // Cobra elongated serpentine lung, aorta & liver following the coil
    const cobraRightLung = makeTube(
      [
        [0, 0.56, 0.42],
        [0.08, 0.16, 0.28],
        [0.45, -0.26, 0.04],
        [0.64, -0.35, -0.35],
        [0.32, -0.37, -0.78],
      ],
      0.044,
      28
    );
    const cobraAorta = makeTube(
      [
        [0, 1.12, 0.7],
        [0, 0.72, 0.48],
        [0, 0.48, 0.36],
        [0.16, -0.12, 0.18],
        [0.68, -0.34, -0.14],
        [0.36, -0.38, -0.82],
        [-0.45, -0.38, -0.84],
      ],
      0.02,
      36
    );
    const cobraVena = makeTube(
      [
        [-0.42, -0.4, -0.82],
        [0.32, -0.4, -0.78],
        [0.64, -0.36, -0.14],
        [0.14, -0.14, 0.16],
        [-0.03, 0.46, 0.34],
      ],
      0.018,
      32
    );

    // Dolphin dorsal aorta, vena cava & carotid
    const dolphinAorta = makeTube(
      [
        [0.03, 0.18, 0.56],
        [0.02, 0.32, 0.42],
        [0.01, 0.3, -0.35],
        [0, 0.16, -1.45],
      ],
      0.03,
      26
    );
    const dolphinVena = makeTube(
      [
        [-0.05, 0.08, -1.35],
        [-0.06, 0.12, -0.3],
        [-0.05, 0.18, 0.54],
      ],
      0.028,
      24
    );
    const dolphinCarotid = makeTube(
      [
        [0.02, 0.32, 0.48],
        [0.02, 0.36, 0.85],
        [0.02, 0.4, 1.1],
      ],
      0.018,
      14
    );

    // Prawn long dorsal aorta + straight abdominal gut
    const prawnGut = makeTube(
      [
        [0, 0.22, 0.85],
        [0, 0.24, 0.25],
        [0, 0.28, -0.68],
        [0, 0.18, -1.35],
        [0, 0.0, -1.82],
      ],
      0.036,
      26
    );
    const prawnAorta = makeTube(
      [
        [0, 0.32, 0.34],
        [0, 0.3, 0.88],
      ],
      0.018,
      12
    );
    const prawnPosteriorAorta = makeTube(
      [
        [0, 0.32, 0.24],
        [0, 0.34, -0.75],
        [0, 0.23, -1.35],
        [0, 0.05, -1.75],
      ],
      0.018,
      22
    );

    // === SHARED SCULPTED ANATOMICAL 3D ORGAN GEOMETRIES (Replacing primitive spheres!) ===
    // 1. Asymmetric pointed-apex myocardial ventricle with subtle interventricular sulcus
    const sculptedHeartGeo = (() => {
      const pts: THREE.Vector2[] = [
        new THREE.Vector2(0.01, -1.08), // pointed cardiac apex
        new THREE.Vector2(0.32, -0.82),
        new THREE.Vector2(0.68, -0.35),
        new THREE.Vector2(0.88, 0.18),
        new THREE.Vector2(0.84, 0.62),
        new THREE.Vector2(0.54, 0.92),
        new THREE.Vector2(0.01, 1.0),
      ];
      const geo = new THREE.LatheGeometry(pts, 28);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const z = pos.getZ(i);
        // Subtle interventricular diagonal groove & asymmetric left-ventricular fullness
        const groove = Math.exp(-Math.pow((x - y * 0.22) * 3.8, 2)) * 0.09;
        const lvBulge = x > 0 ? 1.08 : 0.94;
        pos.setXYZ(i, x * lvBulge, y, z * (1 - groove));
      }
      geo.computeVertexNormals();
      return geo;
    })();

    // 2. Curved, hilum-indented anatomical Lung Lobe with organic costal curvature
    const sculptedLungLobeGeo = (() => {
      const pts: THREE.Vector2[] = [
        new THREE.Vector2(0.02, -1.0),
        new THREE.Vector2(0.62, -0.88), // broad diaphragmatic base
        new THREE.Vector2(0.88, -0.45),
        new THREE.Vector2(0.92, 0.08),
        new THREE.Vector2(0.76, 0.58),
        new THREE.Vector2(0.42, 0.92), // tapered pulmonary apex
        new THREE.Vector2(0.02, 1.02),
      ];
      const geo = new THREE.LatheGeometry(pts, 24);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const z = pos.getZ(i);
        // Medial cardiac notch concavity + subtle oblique lobar fissure
        const fissure = Math.exp(-Math.pow((y + z * 0.45) * 4.5, 2)) * 0.08;
        const notch = x < 0 ? 0.78 : 1.04;
        pos.setXYZ(i, x * notch * (1 - fissure), y, z * (1 - fissure * 0.6));
      }
      geo.rotateX(Math.PI / 2);
      geo.computeVertexNormals();
      return geo;
    })();

    // 3. Wedge-shaped curved Hepatic Liver Dome
    const sculptedLiverGeo = (() => {
      const geo = new THREE.SphereGeometry(1, 24, 20);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const z = pos.getZ(i);
        // Asymmetric wedge tapering toward left lobe with concave visceral underside
        const taper = x > 0 ? 0.72 + (1 - x) * 0.28 : 1.05;
        const visceral = y < 0 ? y * 0.62 + 0.14 * (1 - x * x) : y * 1.08;
        const falciform = Math.exp(-Math.pow((x - 0.15) * 5.2, 2)) * 0.12;
        pos.setXYZ(i, x * 1.18, visceral * taper * (1 - falciform), z * (0.85 - falciform));
      }
      geo.computeVertexNormals();
      return geo;
    })();

    // 4. Bean-shaped indented Retroperitoneal Kidney
    const sculptedKidneyGeo = (() => {
      const geo = new THREE.SphereGeometry(1, 20, 16);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const z = pos.getZ(i);
        // Medial hilum indentation creating iconic kidney bean contour
        const hilum = x < 0 ? Math.exp(-(y * y + z * z) * 3.5) * 0.48 : 0;
        pos.setXYZ(i, (x + hilum) * 0.72, y * 0.62, z * 1.15);
      }
      geo.computeVertexNormals();
      return geo;
    })();

    // 5. Curved crescent Branchial Gill Arch (for Shark, Trout & Rui Fish)
    const sculptedGillArchGeo = makeTube(
      [
        [0, 0.2, 0.04],
        [0.04, 0.09, 0.08],
        [0.05, -0.02, 0.06],
        [0.02, -0.14, 0.0],
        [-0.02, -0.2, -0.04],
      ],
      0.018,
      16
    );

    // 6. Rui Fish (Labeo rohita) internal tubes: Ventral Aorta, Dorsal Aorta, Cardinal Vein, Pneumatic Duct & Coiled Carp Gut
    const ruiVentralAorta = makeTube(
      [
        [0, -0.06, 0.9],
        [0, -0.02, 1.06],
        [0, 0.02, 1.2],
      ],
      0.02,
      14
    );
    const ruiDorsalAorta = makeTube(
      [
        [0, 0.16, 1.18],
        [0, 0.22, 0.45],
        [0, 0.18, -0.45],
        [0, 0.08, -1.35],
      ],
      0.022,
      24
    );
    const ruiCardinalVein = makeTube(
      [
        [-0.04, 0.0, -1.28],
        [-0.05, -0.08, -0.25],
        [-0.03, -0.07, 0.84],
      ],
      0.02,
      22
    );
    const ruiPneumaticDuct = makeTube(
      [
        [0, 0.14, 0.05],
        [0.02, 0.06, 0.28],
        [0, 0.04, 0.56],
      ],
      0.012,
      12
    );
    const ruiCoiledGut = makeTube(
      [
        [0, 0.04, 0.72],
        [0.07, -0.09, 0.35],
        [-0.08, -0.14, 0.05],
        [0.09, -0.12, -0.24],
        [-0.08, -0.14, -0.52],
        [0.06, -0.1, -0.78],
        [0, -0.08, -1.04],
      ],
      0.042,
      44
    );

    // 7. Hydra inner Gastrovascular Cavity + Diffuse Nerve Net strands
    const hydraCoelenteron = (() => {
      const pts: THREE.Vector2[] = [
        new THREE.Vector2(0.01, -0.68),
        new THREE.Vector2(0.08, -0.45),
        new THREE.Vector2(0.14, 0.12),
        new THREE.Vector2(0.16, 0.68),
        new THREE.Vector2(0.13, 1.12),
        new THREE.Vector2(0.04, 1.38),
      ];
      const geo = new THREE.LatheGeometry(pts, 24);
      geo.computeVertexNormals();
      return geo;
    })();
    const hydraNerveStrands = Array.from({ length: 6 }, (_, i) => {
      const a0 = (i / 6) * Math.PI * 2;
      const a1 = a0 + 0.75;
      const a2 = a0 + 1.5;
      return makeTube(
        [
          [Math.cos(a0) * 0.16, -0.55, Math.sin(a0) * 0.16],
          [Math.cos(a1) * 0.2, 0.15, Math.sin(a1) * 0.2],
          [Math.cos(a2) * 0.21, 0.78, Math.sin(a2) * 0.21],
          [Math.cos(a0 + 2.1) * 0.15, 1.24, Math.sin(a0 + 2.1) * 0.15],
        ],
        0.008,
        20
      );
    });

    return {
      bearAorta,
      bearCarotid,
      bearVenaCava,
      bearSuperiorVena,
      bearPulmArtL,
      bearPulmArtR,
      bearPulmVeinL,
      bearPulmVeinR,
      bearRenalL,
      bearRenalR,
      bearIntestine,
      bearStomach,
      sharkSpiral,
      sharkAorta,
      sharkDorsalAorta,
      sharkCardinalVein,
      frogPulmL,
      frogPulmR,
      frogAorta,
      frogVena,
      frogGut,
      turtleAorta,
      turtleVena,
      turtlePulmL,
      turtlePulmR,
      turtleGut,
      birdAorta,
      birdCarotid,
      birdVena,
      birdTrachea,
      birdGut,
      troutDorsalAorta,
      troutVena,
      troutGut,
      octoBranchL,
      octoBranchR,
      octoAorta,
      scorpTailGut,
      wormDorsalVessel,
      wormVentralVessel,
      wormGut,
      flukeGutL,
      flukeGutR,
      cobraRightLung,
      cobraAorta,
      cobraVena,
      dolphinAorta,
      dolphinVena,
      dolphinCarotid,
      prawnGut,
      prawnAorta,
      prawnPosteriorAorta,
      sculptedHeartGeo,
      sculptedLungLobeGeo,
      sculptedLiverGeo,
      sculptedKidneyGeo,
      sculptedGillArchGeo,
      ruiVentralAorta,
      ruiDorsalAorta,
      ruiCardinalVein,
      ruiPneumaticDuct,
      ruiCoiledGut,
      hydraCoelenteron,
      hydraNerveStrands,
    };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(curvedGeos).forEach((item) => {
        if (Array.isArray(item)) item.forEach((g) => g.dispose());
        else item.dispose();
      });
    };
  }, [curvedGeos]);

  // Realistic physiological two-phase cardiac cycle (atrial kick -> ventricular systole "lub" -> "dub"),
  // peristaltic wave in multi-chambered hearts (scorpion/earthworm/octopus), and diaphragm-synced lung expansion
  useFrame((state) => {
    if (!liveMotion) return;
    const t = state.clock.elapsedTime;
    const isHibernatingBear = specimenId === "ursus-arctos" && hibernationMode;
    const heartHz = isHibernatingBear ? 1.05 * motionSpeed : 5.4 * motionSpeed;
    const phase = t * heartHz;

    // Sharp physiological ventricular systole followed by secondary dicrotic "dub" rebound
    const lub = Math.pow(Math.max(0, Math.sin(phase)), 3.2);
    const dub = Math.pow(Math.max(0, Math.sin(phase - 1.05)), 4.0);
    const atrialKick = Math.pow(Math.max(0, Math.sin(phase + 0.72)), 3.0);

    if (heartRef.current) {
      const s = 1 + lub * 0.12 + dub * 0.045;
      heartRef.current.scale.set(s, 1 + lub * 0.08 + dub * 0.03, s);
    }
    if (atriaRef.current) {
      const a = 1 + atrialKick * 0.13;
      atriaRef.current.scale.setScalar(a);
    }

    // Multi-chamber peristaltic hearts (Scorpion 7-chamber, Earthworm 5 aortic arches, Octopus 3 hearts)
    if (peristalticHeartRef.current) {
      const count = peristalticHeartRef.current.children.length;
      peristalticHeartRef.current.children.forEach((child, idx) => {
        const rev = specimenId === "pandinus-imperator" ? count - 1 - idx : idx;
        const p = phase - rev * 0.72;
        const beat = Math.pow(Math.max(0, Math.sin(p)), 2.6);
        const s = 1 + beat * 0.16;
        child.scale.setScalar(s);
      });
    }

    const respHz = isHibernatingBear ? 0.55 * motionSpeed : 1.85 * motionSpeed;
    const respWave = Math.sin(t * respHz);
    if (lungsRef.current) {
      const b = 1 + respWave * 0.068;
      lungsRef.current.scale.set(b, b, 1 + (b - 1) * 0.5);
    }
    if (diaphragmRef.current) {
      // Diaphragm contracts downward/posteriorly on inspiration
      diaphragmRef.current.position.z = 0.05 - respWave * 0.035;
      diaphragmRef.current.scale.y = 0.06 - respWave * 0.015;
    }
  });

  if (!forceVisible && xrayOpacity >= 0.92) return null;

  const alpha = forceVisible
    ? 1
    : Math.min(1, 0.48 + (1 - xrayOpacity) * 0.85);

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

  const organMat = (
    meshId: string,
    color: string,
    kind: "vascular" | "alveolar" | "mucosa" | "neural" = "vascular",
    opts?: {
      roughness?: number;
      clearcoat?: number;
      opacityScale?: number;
      bumpScale?: number;
      albedo?: "heart" | "lung" | "liver" | "gut" | "brain" | "hemocyanin" | "none";
    }
  ) => {
    const isSel = selectedMeshId === meshId;
    const isHov = hoveredMeshId === meshId;
    const map =
      opts?.albedo === "heart"
        ? textures.heartAlbedo
        : opts?.albedo === "lung"
          ? textures.lungAlbedo
          : opts?.albedo === "liver"
            ? textures.liverAlbedo
            : opts?.albedo === "gut"
              ? textures.gutAlbedo
              : opts?.albedo === "brain"
                ? textures.brainAlbedo
                : opts?.albedo === "hemocyanin"
                  ? textures.hemocyaninAlbedo
                  : undefined;

    return {
      color: map ? "#ffffff" : color,
      map,
      bumpMap: textures[kind],
      bumpScale: opts?.bumpScale ?? 0.022,
      roughness: opts?.roughness ?? 0.3,
      clearcoat: opts?.clearcoat ?? 0.85,
      clearcoatRoughness: 0.16,
      sheen: 0.24,
      sheenColor: "#ffe4e6",
      emissive: isSel ? "#38bdf8" : isHov ? "#f59e0b" : color,
      emissiveIntensity: isSel ? 0.65 : isHov ? 0.35 : 0.06,
      transparent: true,
      opacity: Math.min(1, alpha * (opts?.opacityScale ?? 1)),
    };
  };

  /* =========================================================================
     1. SCANDINAVIAN BROWN BEAR & ROYAL BENGAL TIGER (Class Mammalia — Carnivora)
     ========================================================================= */
  if (specimenId === "ursus-arctos" || specimenId === "panthera-tigris") {
    return (
      <group name="bear_internal_organs">
        {/* 4-Chambered Mammalian Heart + Complete Arterial/Venous Dual-Circuit Vascular Tree */}
        {organLayers.circulatory && (
          <group {...makeHandlers("dorsal_vessel")}>
            <group position={[0.04, 0.32, 0.44]}>
              {/* Left & Right Ventricular Myocardium (Sculpted Conical Apex with Interventricular Sulcus!) */}
              <group ref={heartRef}>
                <mesh
                  geometry={curvedGeos.sculptedHeartGeo}
                  rotation={[0.28, 0.15, 0.18]}
                  scale={[0.175, 0.23, 0.175]}
                >
                  <meshPhysicalMaterial
                    {...organMat("dorsal_vessel", "#961e2c", "vascular", {
                      albedo: "heart",
                      clearcoat: 0.94,
                      bumpScale: 0.028,
                    })}
                  />
                </mesh>
              </group>
              {/* Superior Right & Left Atria (Independent Pre-Systolic Atrial Kick) */}
              <group ref={atriaRef}>
                <mesh position={[-0.085, 0.145, 0.03]} scale={[0.095, 0.085, 0.095]}>
                  <sphereGeometry args={[1, 16, 14]} />
                  <meshPhysicalMaterial
                    {...organMat("dorsal_vessel", "#5e1c36", "vascular", {
                      clearcoat: 0.9,
                    })}
                  />
                </mesh>
                <mesh position={[0.085, 0.145, -0.02]} scale={[0.095, 0.085, 0.095]}>
                  <sphereGeometry args={[1, 16, 14]} />
                  <meshPhysicalMaterial
                    {...organMat("dorsal_vessel", "#a82434", "vascular", {
                      albedo: "heart",
                      clearcoat: 0.9,
                    })}
                  />
                </mesh>
              </group>
              {/* Pulmonary Trunk Origin */}
              <mesh
                position={[-0.06, 0.17, 0.05]}
                rotation={[0.32, 0, -0.22]}
              >
                <cylinderGeometry args={[0.03, 0.036, 0.22, 12]} />
                <meshPhysicalMaterial
                  {...organMat("dorsal_vessel", "#3a568a", "vascular", {
                    opacityScale: 0.65,
                  })}
                />
              </mesh>
            </group>

            {/* Translucent Oxygenated Arterial Tree (Aortic Arch, Carotids, Renal Arteries, Pulmonary Veins) */}
            {[
              curvedGeos.bearAorta,
              curvedGeos.bearCarotid,
              curvedGeos.bearPulmVeinL,
              curvedGeos.bearPulmVeinR,
              curvedGeos.bearRenalL,
              curvedGeos.bearRenalR,
            ].map((geo, idx) => (
              <mesh key={`art-${idx}`} geometry={geo}>
                <meshPhysicalMaterial
                  {...organMat("dorsal_vessel", "#be2538", "vascular", {
                    roughness: 0.22,
                    clearcoat: 0.95,
                    opacityScale: 0.56,
                  })}
                />
              </mesh>
            ))}

            {/* Translucent Deoxygenated Venous Tree (Inferior/Superior Vena Cava & Pulmonary Arteries) */}
            {[
              curvedGeos.bearVenaCava,
              curvedGeos.bearSuperiorVena,
              curvedGeos.bearPulmArtL,
              curvedGeos.bearPulmArtR,
            ].map((geo, idx) => (
              <mesh key={`ven-${idx}`} geometry={geo}>
                <meshPhysicalMaterial
                  {...organMat("dorsal_vessel", "#385282", "vascular", {
                    roughness: 0.24,
                    clearcoat: 0.92,
                    opacityScale: 0.54,
                  })}
                />
              </mesh>
            ))}
          </group>
        )}

        {/* Alveolar Lungs, Trachea, Liver, Stomach, Coiled Intestines & Kidneys */}
        {organLayers.digestive && (
          <group {...makeHandlers("digestive_tract")}>
            {/* Ringed Cartilaginous Trachea */}
            <mesh position={[0, 0.48, 0.72]} rotation={[1.25, 0, 0]}>
              <cylinderGeometry args={[0.044, 0.048, 0.56, 12]} />
              <meshPhysicalMaterial
                {...organMat("digestive_tract", "#e0d0c2", "mucosa")}
              />
            </mesh>
            {/* Multi-Lobed Sculpted Alveolar Lungs (Hilum-Indented Costal Lobes + Bronchi) */}
            <group ref={lungsRef} position={[0, 0.42, 0.34]}>
              {[-1, 1].map((side) => (
                <group key={side}>
                  {/* Superior & Inferior Sculpted Pulmonary Lobes */}
                  <mesh
                    geometry={curvedGeos.sculptedLungLobeGeo}
                    position={[side * 0.24, 0.04, 0.12]}
                    scale={[side * 0.185, 0.225, 0.285]}
                  >
                    <meshPhysicalMaterial
                      {...organMat("digestive_tract", "#c8737e", "alveolar", {
                        albedo: "lung",
                        roughness: 0.4,
                        clearcoat: 0.65,
                        opacityScale: 0.9,
                      })}
                    />
                  </mesh>
                  <mesh
                    geometry={curvedGeos.sculptedLungLobeGeo}
                    position={[side * 0.25, -0.02, -0.14]}
                    scale={[side * 0.2, 0.235, 0.305]}
                  >
                    <meshPhysicalMaterial
                      {...organMat("digestive_tract", "#bf6974", "alveolar", {
                        albedo: "lung",
                        roughness: 0.4,
                        clearcoat: 0.65,
                        opacityScale: 0.9,
                      })}
                    />
                  </mesh>
                </group>
              ))}
            </group>

            {/* Muscular Diaphragm Dome (synced with pulmonary inhalation) */}
            <mesh
              ref={diaphragmRef}
              position={[0, 0.34, 0.05]}
              rotation={[Math.PI * 0.48, 0, 0]}
              scale={[0.42, 0.06, 0.34]}
            >
              <sphereGeometry args={[1, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
              <meshPhysicalMaterial
                {...organMat("digestive_tract", "#9b4a4c", "vascular", {
                  opacityScale: 0.68,
                })}
              />
            </mesh>

            {/* Sculpted Wedge-Shaped Mahogany Liver + Emerald Teardrop Gallbladder */}
            <group position={[-0.06, 0.28, -0.06]}>
              <mesh
                geometry={curvedGeos.sculptedLiverGeo}
                scale={[0.29, 0.18, 0.21]}
              >
                <meshPhysicalMaterial
                  {...organMat("digestive_tract", "#682c24", "vascular", {
                    albedo: "liver",
                    clearcoat: 0.92,
                  })}
                />
              </mesh>
              {/* Emerald-Green Gallbladder tucked under right hepatic lobe */}
              <mesh position={[0.12, -0.08, -0.03]} scale={[0.048, 0.055, 0.072]}>
                <sphereGeometry args={[1, 12, 10]} />
                <meshPhysicalMaterial
                  {...organMat("digestive_tract", "#2f7d46", "vascular", {
                    clearcoat: 0.95,
                  })}
                />
              </mesh>
            </group>

            {/* J-Shaped Muscular Stomach */}
            <mesh geometry={curvedGeos.bearStomach}>
              <meshPhysicalMaterial
                {...organMat("digestive_tract", "#b67c72", "mucosa", {
                  albedo: "gut",
                  roughness: 0.38,
                })}
              />
            </mesh>

            {/* Densely Coiled Small & Large Intestines */}
            <mesh geometry={curvedGeos.bearIntestine}>
              <meshPhysicalMaterial
                {...organMat("digestive_tract", "#b88a78", "mucosa", {
                  albedo: "gut",
                  roughness: 0.4,
                  bumpScale: 0.028,
                })}
              />
            </mesh>

            {/* Paired Bean-Shaped Retroperitoneal Kidneys with Hilum & Ivory Ureters */}
            {[-1, 1].map((side) => (
              <group key={side} position={[side * 0.24, 0.46, -0.58]}>
                <mesh
                  geometry={curvedGeos.sculptedKidneyGeo}
                  scale={[side * 0.115, 0.11, 0.13]}
                >
                  <meshPhysicalMaterial
                    {...organMat("digestive_tract", "#783135", "vascular", {
                      albedo: "liver",
                      clearcoat: 0.9,
                    })}
                  />
                </mesh>
                <mesh
                  position={[-side * 0.05, -0.06, -0.14]}
                  rotation={[1.35, 0, side * 0.25]}
                >
                  <cylinderGeometry args={[0.01, 0.01, 0.32, 8]} />
                  <meshPhysicalMaterial
                    {...organMat("digestive_tract", "#e8dcc4", "mucosa")}
                  />
                </mesh>
              </group>
            ))}
          </group>
        )}

        {/* Articulated Vertebral Column, Ribcage & Mammalian Brain */}
        {organLayers.nervous && (
          <group {...makeHandlers("ventral_nerve_cord")}>
            {/* Sculpted Bilobed Cerebrum & Cerebellum */}
            <group position={[0, 0.68, 1.32]}>
              {[-0.08, 0.08].map((x) => (
                <mesh key={x} position={[x, 0.04, 0.04]} scale={[0.09, 0.1, 0.16]}>
                  <sphereGeometry args={[1, 16, 14]} />
                  <meshPhysicalMaterial
                    {...organMat("ventral_nerve_cord", "#dfb9b2", "neural", {
                      albedo: "brain",
                      roughness: 0.36,
                      bumpScale: 0.032,
                    })}
                  />
                </mesh>
              ))}
              <mesh position={[0, -0.02, -0.1]} scale={[0.11, 0.075, 0.085]}>
                <sphereGeometry args={[1, 14, 12]} />
                <meshPhysicalMaterial
                  {...organMat("ventral_nerve_cord", "#cca49c", "neural")}
                />
              </mesh>
            </group>

            {/* 15 Articulated Ivory Vertebrae + Dorsal Neural Spines */}
            {Array.from({ length: 15 }, (_, i) => {
              const z = 1.05 - i * 0.148;
              const y = 0.66 + Math.sin((i / 14) * Math.PI) * 0.1;
              return (
                <group key={i} position={[0, y, z]}>
                  <mesh rotation={[Math.PI / 2, 0, 0]}>
                    <cylinderGeometry args={[0.058, 0.056, 0.1, 12]} />
                    <meshPhysicalMaterial
                      {...organMat("ventral_nerve_cord", "#e8dfc8", "neural", {
                        roughness: 0.55,
                        clearcoat: 0.25,
                      })}
                    />
                  </mesh>
                  {/* Neural spine crest */}
                  <mesh position={[0, 0.08, -0.02]} rotation={[-0.35, 0, 0]}>
                    <boxGeometry args={[0.024, 0.12, 0.045]} />
                    <meshPhysicalMaterial
                      {...organMat("ventral_nerve_cord", "#e2d8be", "neural", {
                        roughness: 0.58,
                        clearcoat: 0.2,
                      })}
                    />
                  </mesh>
                </group>
              );
            })}

            {/* 8 Paired Curved Thoracic Ribs enclosing Heart & Lungs */}
            {Array.from({ length: 8 }, (_, i) => {
              const z = 0.68 - i * 0.12;
              const ribRadius = 0.34 + Math.sin((i / 7) * Math.PI) * 0.1;
              return (
                <mesh
                  key={`rib-${i}`}
                  position={[0, 0.42, z]}
                  rotation={[0, 0, Math.PI * 0.12]}
                >
                  <torusGeometry
                    args={[ribRadius, 0.017, 8, 22, Math.PI * 1.38]}
                  />
                  <meshPhysicalMaterial
                    {...organMat("ventral_nerve_cord", "#ebe3ce", "neural", {
                      roughness: 0.52,
                      clearcoat: 0.22,
                      opacityScale: 0.78,
                    })}
                  />
                </mesh>
              );
            })}
          </group>
        )}
      </group>
    );
  }

  /* =========================================================================
     2. SECRETARY BIRD (Sagittarius serpentarius — Class Aves)
     ========================================================================= */
  if (specimenId === "sagittarius-serpentarius") {
    return (
      <group name="bird_internal_organs">
        {/* 4-Chambered High-Output Avian Heart + Aortic Arch, Carotid & Vena Cava */}
        {organLayers.circulatory && (
          <group {...makeHandlers("dorsal_vessel")}>
            <group ref={heartRef} position={[0, 0.68, 0.22]}>
              <mesh rotation={[0.35, 0, 0]} scale={[0.115, 0.165, 0.125]}>
                <sphereGeometry args={[1, 20, 18]} />
                <meshPhysicalMaterial
                  {...organMat("dorsal_vessel", "#8e1c28", "vascular", {
                    albedo: "heart",
                    clearcoat: 0.92,
                  })}
                />
              </mesh>
              <mesh position={[0, 0.11, 0.05]} rotation={[0.5, 0, 0]}>
                <cylinderGeometry args={[0.025, 0.032, 0.18, 10]} />
                <meshPhysicalMaterial
                  {...organMat("dorsal_vessel", "#b52536", "vascular", {
                    opacityScale: 0.62,
                  })}
                />
              </mesh>
            </group>
            <mesh geometry={curvedGeos.birdAorta}>
              <meshPhysicalMaterial
                {...organMat("dorsal_vessel", "#be2538", "vascular", {
                  opacityScale: 0.58,
                })}
              />
            </mesh>
            <mesh geometry={curvedGeos.birdCarotid}>
              <meshPhysicalMaterial
                {...organMat("dorsal_vessel", "#c62a3d", "vascular", {
                  opacityScale: 0.56,
                })}
              />
            </mesh>
            <mesh geometry={curvedGeos.birdVena}>
              <meshPhysicalMaterial
                {...organMat("dorsal_vessel", "#3a5585", "vascular", {
                  opacityScale: 0.55,
                })}
              />
            </mesh>
            {/* Keeled Sternum (Carina) anchoring flight muscles */}
            <mesh position={[0, 0.52, 0.14]} rotation={[0.18, 0, 0]} scale={[0.04, 0.18, 0.42]}>
              <boxGeometry args={[1, 1, 1]} />
              <meshPhysicalMaterial
                {...organMat("dorsal_vessel", "#ece4cf", "neural", {
                  roughness: 0.5,
                  clearcoat: 0.25,
                  opacityScale: 0.8,
                })}
              />
            </mesh>
          </group>
        )}

        {/* Unidirectional Parabronchial Lungs, 7 Air Sacs, Liver, Gizzard & Gut */}
        {organLayers.digestive && (
          <group {...makeHandlers("digestive_tract")}>
            <mesh geometry={curvedGeos.birdTrachea}>
              <meshPhysicalMaterial
                {...organMat("digestive_tract", "#dfd0c2", "mucosa")}
              />
            </mesh>
            {/* Compact Vascularized Pink Parabronchial Lungs */}
            {[-0.12, 0.12].map((x) => (
              <mesh
                key={x}
                position={[x, 0.84, 0.14]}
                scale={[0.11, 0.09, 0.18]}
              >
                <sphereGeometry args={[1, 16, 14]} />
                <meshPhysicalMaterial
                  {...organMat("digestive_tract", "#c65d6c", "alveolar")}
                />
              </mesh>
            ))}
            {/* 7 Translucent Pearlescent Avian Air Sacs */}
            <group ref={lungsRef}>
              {[
                [0, 0.94, 0.26, 0.09],
                [-0.17, 0.78, 0.08, 0.1],
                [0.17, 0.78, 0.08, 0.1],
                [-0.18, 0.72, -0.14, 0.12],
                [0.18, 0.72, -0.14, 0.12],
                [-0.12, 0.64, -0.32, 0.11],
                [0.12, 0.64, -0.32, 0.11],
              ].map(([x, y, z, r], idx) => (
                <mesh key={idx} position={[x, y, z]}>
                  <sphereGeometry args={[r, 14, 12]} />
                  <meshPhysicalMaterial
                    {...organMat("digestive_tract", "#cde7f5", "alveolar", {
                      roughness: 0.18,
                      clearcoat: 0.92,
                      opacityScale: 0.58,
                    })}
                  />
                </mesh>
              ))}
            </group>
            {/* Bilobed Liver & Muscular Gizzard (Ventriculus) */}
            <mesh position={[0, 0.64, 0.04]} scale={[0.18, 0.11, 0.14]}>
              <sphereGeometry args={[1, 14, 12]} />
              <meshPhysicalMaterial
                {...organMat("digestive_tract", "#6d2c24", "vascular")}
              />
            </mesh>
            <mesh position={[0, 0.58, -0.14]} scale={[0.11, 0.11, 0.13]}>
              <sphereGeometry args={[1, 14, 12]} />
              <meshPhysicalMaterial
                {...organMat("digestive_tract", "#9b5046", "mucosa")}
              />
            </mesh>
            <mesh geometry={curvedGeos.birdGut}>
              <meshPhysicalMaterial
                {...organMat("digestive_tract", "#b68e74", "mucosa")}
              />
            </mesh>
          </group>
        )}
      </group>
    );
  }

  /* =========================================================================
     3. GREAT WHITE SHARK (Carcharodon carcharias — Class Chondrichthyes)
     ========================================================================= */
  if (specimenId === "carcharodon-carcharias") {
    return (
      <group name="shark_internal_organs">
        {/* 2-Chambered S-Shaped Heart + Ventral Aorta + 5 Pairs of Crimson Gill Arches */}
        {organLayers.circulatory && (
          <group {...makeHandlers("dorsal_vessel")}>
            <group ref={heartRef} position={[0, -0.12, 0.72]}>
              {/* Muscular Ventricle */}
              <mesh scale={[0.145, 0.125, 0.165]}>
                <sphereGeometry args={[1, 18, 16]} />
                <meshPhysicalMaterial
                  {...organMat("dorsal_vessel", "#8e1c28", "vascular", {
                    albedo: "heart",
                    clearcoat: 0.92,
                  })}
                />
              </mesh>
              {/* Thin-Walled Atrium */}
              <mesh position={[0, 0.1, -0.06]} scale={[0.11, 0.09, 0.11]}>
                <sphereGeometry args={[1, 14, 12]} />
                <meshPhysicalMaterial
                  {...organMat("dorsal_vessel", "#5e1c34", "vascular")}
                />
              </mesh>
            </group>
            <mesh geometry={curvedGeos.sharkAorta}>
              <meshPhysicalMaterial
                {...organMat("dorsal_vessel", "#8c2238", "vascular", {
                  opacityScale: 0.62,
                })}
              />
            </mesh>
            <mesh geometry={curvedGeos.sharkDorsalAorta}>
              <meshPhysicalMaterial
                {...organMat("dorsal_vessel", "#c6283c", "vascular", {
                  opacityScale: 0.6,
                })}
              />
            </mesh>
            <mesh geometry={curvedGeos.sharkCardinalVein}>
              <meshPhysicalMaterial
                {...organMat("dorsal_vessel", "#3a5482", "vascular", {
                  opacityScale: 0.56,
                })}
              />
            </mesh>
            {/* 5 Pairs of Curved Crescent Crimson Gill Arches with Feathery Filaments */}
            {[-1, 1].map((side) =>
              [0, 1, 2, 3, 4].map((g) => (
                <group
                  key={`${side}-${g}`}
                  position={[side * 0.26, -0.02, 1.18 - g * 0.11]}
                  rotation={[0, side * 0.28, 0]}
                  scale={[side * 1.15, 1.15, 1.15]}
                >
                  <mesh geometry={curvedGeos.sculptedGillArchGeo}>
                    <meshPhysicalMaterial
                      {...organMat("dorsal_vessel", "#d8c4ae", "neural", {
                        roughness: 0.42,
                      })}
                    />
                  </mesh>
                  {[-0.14, -0.07, 0, 0.07, 0.14].map((fy, fi) => (
                    <mesh
                      key={fi}
                      position={[0.04, fy, -0.03]}
                      rotation={[Math.PI / 2, 0, 0]}
                    >
                      <cylinderGeometry args={[0.008, 0.015, 0.11, 6]} />
                      <meshPhysicalMaterial
                        {...organMat("dorsal_vessel", "#c62238", "alveolar", {
                          clearcoat: 0.9,
                        })}
                      />
                    </mesh>
                  ))}
                </group>
              ))
            )}
          </group>
        )}

        {/* Giant Twin-Lobed Squalene Liver, J-Stomach & Helical Spiral Valve Intestine */}
        {organLayers.digestive && (
          <group {...makeHandlers("dorsal_vessel")}>
            {/* Massive Buoyant Bilobed Squalene Liver (25% of Shark Body Mass!) */}
            {[-0.17, 0.17].map((x) => (
              <mesh
                key={x}
                position={[x, -0.02, 0.08]}
                scale={[0.14, 0.15, 0.68]}
              >
                <sphereGeometry args={[1, 18, 16]} />
                <meshPhysicalMaterial
                  {...organMat("dorsal_vessel", "#9c6d48", "vascular", {
                    roughness: 0.3,
                    clearcoat: 0.85,
                  })}
                />
              </mesh>
            ))}
            {/* Outer Semi-Translucent Gut Wall + Inner Helical Corkscrew Spiral Valve */}
            <mesh position={[0, -0.08, -0.52]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.13, 0.095, 1.18, 16]} />
              <meshPhysicalMaterial
                {...organMat("dorsal_vessel", "#9e8664", "mucosa", {
                  opacityScale: 0.45,
                })}
              />
            </mesh>
            <mesh geometry={curvedGeos.sharkSpiral}>
              <meshPhysicalMaterial
                {...organMat("dorsal_vessel", "#8b5c42", "mucosa", {
                  bumpScale: 0.03,
                })}
              />
            </mesh>
          </group>
        )}

        {/* Cartilaginous Vertebral Column, Shark Brain & Dorsal Hollow Nerve Cord */}
        {organLayers.nervous && (
          <group {...makeHandlers("ventral_nerve_cord")}>
            {/* Olfactory Bulbs + Telencephalon + Cerebellum */}
            <group position={[0, 0.16, 1.56]}>
              <mesh scale={[0.11, 0.075, 0.22]}>
                <sphereGeometry args={[1, 14, 12]} />
                <meshPhysicalMaterial
                  {...organMat("ventral_nerve_cord", "#e5c8b4", "neural")}
                />
              </mesh>
              {[-0.12, 0.12].map((x) => (
                <mesh key={x} position={[x, 0, 0.22]} scale={[0.055, 0.045, 0.11]}>
                  <sphereGeometry args={[1, 12, 10]} />
                  <meshPhysicalMaterial
                    {...organMat("ventral_nerve_cord", "#edd4be", "neural")}
                  />
                </mesh>
              ))}
            </group>
            {/* 20 Articulated Cartilaginous Vertebrae */}
            {Array.from({ length: 20 }, (_, i) => {
              const z = 1.25 - i * 0.165;
              const s = 1 - i * 0.032;
              return (
                <mesh
                  key={i}
                  position={[0, 0.28 - i * 0.008, z]}
                  rotation={[Math.PI / 2, 0, 0]}
                >
                  <cylinderGeometry args={[0.052 * s, 0.05 * s, 0.12, 10]} />
                  <meshPhysicalMaterial
                    {...organMat("ventral_nerve_cord", "#ded6c0", "neural", {
                      roughness: 0.45,
                      clearcoat: 0.45,
                    })}
                  />
                </mesh>
              );
            })}
          </group>
        )}
      </group>
    );
  }

  /* =========================================================================
     4. DOLLY VARDEN TROUT (Salvelinus malma — Class Actinopterygii)
     ========================================================================= */
  if (specimenId === "salvelinus-malma") {
    return (
      <group name="trout_internal_organs">
        {/* 2-Chambered Heart + 4 Pairs of Fringed Gills + Bony Spine */}
        {organLayers.circulatory && (
          <group {...makeHandlers("dorsal_vessel")}>
            <group ref={heartRef} position={[0, -0.06, 0.84]}>
              <mesh scale={[0.095, 0.085, 0.11]}>
                <sphereGeometry args={[1, 16, 14]} />
                <meshPhysicalMaterial
                  {...organMat("dorsal_vessel", "#941d29", "vascular", {
                    albedo: "heart",
                    clearcoat: 0.92,
                  })}
                />
              </mesh>
            </group>
            <mesh geometry={curvedGeos.troutDorsalAorta}>
              <meshPhysicalMaterial
                {...organMat("dorsal_vessel", "#c2273a", "vascular", {
                  opacityScale: 0.58,
                })}
              />
            </mesh>
            <mesh geometry={curvedGeos.troutVena}>
              <meshPhysicalMaterial
                {...organMat("dorsal_vessel", "#3a5585", "vascular", {
                  opacityScale: 0.55,
                })}
              />
            </mesh>
            {/* 4 Pairs of Fringed Crimson Gill Arches beneath Operculum */}
            {[-1, 1].map((side) =>
              [0, 1, 2, 3].map((g) => (
                <mesh
                  key={`${side}-${g}`}
                  position={[side * 0.14, 0.06, 1.1 - g * 0.06]}
                  rotation={[0, side * 0.22, 0]}
                  scale={[0.032, 0.18, 0.04]}
                >
                  <capsuleGeometry args={[0.75, 0.9, 6, 8]} />
                  <meshPhysicalMaterial
                    {...organMat("dorsal_vessel", "#be2c3b", "alveolar")}
                  />
                </mesh>
              ))
            )}
            {/* Bony Vertebral Column + Dorsal Spines & Pleural Ribs */}
            {Array.from({ length: 16 }, (_, i) => {
              const z = 0.95 - i * 0.16;
              return (
                <group key={i} position={[0, 0.24 - i * 0.008, z]}>
                  <mesh rotation={[Math.PI / 2, 0, 0]}>
                    <cylinderGeometry args={[0.028, 0.026, 0.12, 8]} />
                    <meshPhysicalMaterial
                      {...organMat("dorsal_vessel", "#ece5d4", "neural", {
                        roughness: 0.48,
                        clearcoat: 0.3,
                      })}
                    />
                  </mesh>
                  {i > 1 && i < 11 && (
                    <mesh position={[0, -0.12, 0]}>
                      <torusGeometry args={[0.14, 0.009, 6, 16, Math.PI]} />
                      <meshPhysicalMaterial
                        {...organMat("dorsal_vessel", "#e8e0cc", "neural", {
                          opacityScale: 0.72,
                        })}
                      />
                    </mesh>
                  )}
                </group>
              );
            })}
          </group>
        )}

        {/* Silvery Hydrostatic Swim Bladder, Liver, Pyloric Caeca & Intestine */}
        {organLayers.digestive && (
          <group {...makeHandlers("digestive_tract")}>
            <group ref={lungsRef}>
              <mesh position={[0, 0.16, -0.08]} scale={[0.12, 0.11, 0.76]}>
                <sphereGeometry args={[1, 22, 18]} />
                <meshPhysicalMaterial
                  {...organMat("digestive_tract", "#e5edf2", "alveolar", {
                    roughness: 0.16,
                    clearcoat: 0.95,
                    opacityScale: 0.88,
                  })}
                />
              </mesh>
            </group>
            {/* Dark Reddish-Brown Liver */}
            <mesh position={[0, -0.06, 0.45]} scale={[0.13, 0.1, 0.22]}>
              <sphereGeometry args={[1, 14, 12]} />
              <meshPhysicalMaterial
                {...organMat("digestive_tract", "#723026", "vascular")}
              />
            </mesh>
            {/* Curved Stomach & Intestine */}
            <mesh geometry={curvedGeos.troutGut}>
              <meshPhysicalMaterial
                {...organMat("digestive_tract", "#b68c6e", "mucosa")}
              />
            </mesh>
          </group>
        )}
      </group>
    );
  }

  /* =========================================================================
     5. RED-EYED TREE FROG (Agalychnis callidryas — Class Amphibia)
     ========================================================================= */
  if (specimenId === "agalychnis-callidryas") {
    return (
      <group name="frog_internal_organs">
        {/* 3-Chambered Amphibian Heart (2 Atria + 1 Conical Ventricle + Truncus) */}
        {organLayers.circulatory && (
          <group {...makeHandlers("dorsal_vessel")}>
            <group ref={heartRef} position={[0, 0.18, 0.24]}>
              <mesh rotation={[0.3, 0, 0]} scale={[0.11, 0.13, 0.12]}>
                <sphereGeometry args={[1, 18, 16]} />
                <meshPhysicalMaterial
                  {...organMat("dorsal_vessel", "#8e1c28", "vascular", {
                    albedo: "heart",
                    clearcoat: 0.92,
                  })}
                />
              </mesh>
              {[-0.07, 0.07].map((x) => (
                <mesh key={x} position={[x, 0.08, 0.04]} scale={[0.065, 0.06, 0.065]}>
                  <sphereGeometry args={[1, 12, 10]} />
                  <meshPhysicalMaterial
                    {...organMat("dorsal_vessel", x < 0 ? "#5a1e38" : "#a82436", "vascular")}
                  />
                </mesh>
              ))}
            </group>
            {[curvedGeos.frogPulmL, curvedGeos.frogPulmR, curvedGeos.frogAorta].map(
              (geo, idx) => (
                <mesh key={`fa-${idx}`} geometry={geo}>
                  <meshPhysicalMaterial
                    {...organMat("dorsal_vessel", "#be2538", "vascular", {
                      opacityScale: 0.58,
                    })}
                  />
                </mesh>
              )
            )}
            <mesh geometry={curvedGeos.frogVena}>
              <meshPhysicalMaterial
                {...organMat("dorsal_vessel", "#3a5585", "vascular", {
                  opacityScale: 0.56,
                })}
              />
            </mesh>
          </group>
        )}

        {/* Honeycombed Amphibian Lungs, 3-Lobed Liver, Gallbladder, Gut & Fat Bodies */}
        {organLayers.digestive && (
          <group {...makeHandlers("digestive_tract")}>
            <group ref={lungsRef}>
              {[-0.19, 0.19].map((x) => (
                <mesh
                  key={x}
                  position={[x, 0.18, -0.05]}
                  scale={[0.14, 0.14, 0.28]}
                >
                  <sphereGeometry args={[1, 18, 16]} />
                  <meshPhysicalMaterial
                    {...organMat("digestive_tract", "#cf7482", "alveolar", {
                      roughness: 0.42,
                      clearcoat: 0.6,
                    })}
                  />
                </mesh>
              ))}
            </group>
            {/* 3-Lobed Mahogany Liver + Emerald Gallbladder */}
            <mesh position={[0, 0.09, 0.1]} scale={[0.2, 0.1, 0.14]}>
              <sphereGeometry args={[1, 14, 12]} />
              <meshPhysicalMaterial
                {...organMat("digestive_tract", "#6d2e24", "vascular")}
              />
            </mesh>
            <mesh position={[0.06, 0.06, 0.04]}>
              <sphereGeometry args={[0.042, 10, 10]} />
              <meshPhysicalMaterial
                {...organMat("digestive_tract", "#2f7a44", "vascular")}
              />
            </mesh>
            {/* Coiled Amphibian Intestine */}
            <mesh geometry={curvedGeos.frogGut}>
              <meshPhysicalMaterial
                {...organMat("digestive_tract", "#b68d6c", "mucosa")}
              />
            </mesh>
            {/* Golden Finger-Like Amphibian Fat Bodies */}
            {[-0.15, 0.15].map((x) => (
              <mesh
                key={x}
                position={[x, 0.08, -0.34]}
                scale={[0.055, 0.055, 0.15]}
              >
                <sphereGeometry args={[1, 10, 10]} />
                <meshPhysicalMaterial
                  {...organMat("digestive_tract", "#d9a238", "alveolar")}
                />
              </mesh>
            ))}
          </group>
        )}

        {/* Vertebrae + Urostyle + Brain */}
        {organLayers.nervous && (
          <group {...makeHandlers("dorsal_vessel")}>
            {Array.from({ length: 8 }, (_, i) => (
              <mesh
                key={i}
                position={[0, 0.34 - i * 0.025, 0.36 - i * 0.11]}
                rotation={[Math.PI / 2, 0, 0]}
              >
                <cylinderGeometry args={[0.036, 0.036, 0.075, 10]} />
                <meshPhysicalMaterial
                  {...organMat("dorsal_vessel", "#e7dec8", "neural", {
                    roughness: 0.52,
                    clearcoat: 0.25,
                  })}
                />
              </mesh>
            ))}
          </group>
        )}
      </group>
    );
  }

  /* =========================================================================
     6. GREEN SEA TURTLE (Chelonia mydas — Class Reptilia)
     ========================================================================= */
  if (specimenId === "chelonia-mydas") {
    return (
      <group name="turtle_internal_organs">
        <group {...makeHandlers("digestive_tract")}>
          {/* 3-Chambered Diving Heart + Dual Systemic & Pulmonary Vessels */}
          {organLayers.circulatory && (
            <group>
              <group ref={heartRef} position={[0, 0.08, 0.42]}>
                <mesh scale={[0.145, 0.125, 0.155]}>
                  <sphereGeometry args={[1, 20, 16]} />
                  <meshPhysicalMaterial
                    {...organMat("digestive_tract", "#8c1e28", "vascular", {
                      albedo: "heart",
                      clearcoat: 0.92,
                    })}
                  />
                </mesh>
                {[-0.08, 0.08].map((x) => (
                  <mesh
                    key={x}
                    position={[x, 0.06, 0.08]}
                    rotation={[0.5, 0, -x * 2]}
                  >
                    <cylinderGeometry args={[0.028, 0.032, 0.24, 10]} />
                    <meshPhysicalMaterial
                      {...organMat("digestive_tract", "#b62436", "vascular", {
                        opacityScale: 0.62,
                      })}
                    />
                  </mesh>
                ))}
              </group>
              {[curvedGeos.turtleAorta, curvedGeos.turtlePulmL, curvedGeos.turtlePulmR].map(
                (geo, idx) => (
                  <mesh key={`ta-${idx}`} geometry={geo}>
                    <meshPhysicalMaterial
                      {...organMat("digestive_tract", "#be2538", "vascular", {
                        opacityScale: 0.58,
                      })}
                    />
                  </mesh>
                )
              )}
              <mesh geometry={curvedGeos.turtleVena}>
                <meshPhysicalMaterial
                  {...organMat("digestive_tract", "#3a5585", "vascular", {
                    opacityScale: 0.56,
                  })}
                />
              </mesh>
            </group>
          )}

          {/* Large Vaulted Dorsal Multi-Chambered Alveolar Lungs + Liver + Seagrass Gut */}
          {organLayers.digestive && (
            <>
              <group ref={lungsRef}>
                {[-0.36, 0.36].map((x) => (
                  <mesh
                    key={x}
                    position={[x, 0.22, -0.05]}
                    scale={[0.3, 0.16, 0.66]}
                  >
                    <sphereGeometry args={[1, 20, 16]} />
                    <meshPhysicalMaterial
                      {...organMat("digestive_tract", "#c8717d", "alveolar", {
                        roughness: 0.44,
                        clearcoat: 0.55,
                      })}
                    />
                  </mesh>
                ))}
              </group>
              {/* Bilobed Liver */}
              <mesh position={[0, 0.08, 0.15]} scale={[0.34, 0.1, 0.22]}>
                <sphereGeometry args={[1, 16, 14]} />
                <meshPhysicalMaterial
                  {...organMat("digestive_tract", "#6b2e24", "vascular")}
                />
              </mesh>
              {/* Coiled Herbivorous Seagrass Intestine */}
              <mesh geometry={curvedGeos.turtleGut}>
                <meshPhysicalMaterial
                  {...organMat("digestive_tract", "#928056", "mucosa", {
                    bumpScale: 0.025,
                  })}
                />
              </mesh>
            </>
          )}

          {/* Fused Carapace Spine & Costal Rib Plates */}
          {organLayers.nervous && (
            <group>
              {Array.from({ length: 10 }, (_, i) => (
                <mesh
                  key={i}
                  position={[0, 0.44 - Math.abs(i - 4.5) * 0.025, 0.75 - i * 0.18]}
                  rotation={[Math.PI / 2, 0, 0]}
                >
                  <cylinderGeometry args={[0.048, 0.048, 0.12, 10]} />
                  <meshPhysicalMaterial
                    {...organMat("digestive_tract", "#e7dec6", "neural", {
                      roughness: 0.55,
                      clearcoat: 0.2,
                    })}
                  />
                </mesh>
              ))}
            </group>
          )}
        </group>
      </group>
    );
  }

  /* =========================================================================
     7. EMPEROR SCORPION (Pandinus imperator — Class Arachnida)
     ========================================================================= */
  if (specimenId === "pandinus-imperator") {
    return (
      <group name="scorpion_internal_organs">
        {/* 7-Chambered Dorsal Hemocyanin Heart + 4 Pairs of Pleated Lamellar Book Lungs */}
        {organLayers.circulatory && (
          <group {...makeHandlers("dorsal_vessel")}>
            <group ref={peristalticHeartRef}>
              {Array.from({ length: 7 }, (_, i) => (
                <group key={i} position={[0, 0.2, 0.42 - i * 0.2]}>
                  <mesh scale={[0.078, 0.068, 0.125]}>
                    <sphereGeometry args={[1, 14, 12]} />
                    <meshPhysicalMaterial
                      {...organMat("dorsal_vessel", "#2a7da8", "vascular", {
                        albedo: "hemocyanin",
                        clearcoat: 0.92,
                      })}
                    />
                  </mesh>
                </group>
              ))}
            </group>
            {/* 4 Pairs of Stacked Page-Like Lamellar Book Lungs */}
            {[-0.25, 0.25].map((x) =>
              [0.24, -0.04, -0.32, -0.6].map((z, j) => (
                <group key={`${x}-${j}`} position={[x, 0.04, z]}>
                  {[0, 1, 2, 3].map((leaf) => (
                    <mesh
                      key={leaf}
                      position={[0, -0.024 + leaf * 0.016, 0]}
                      scale={[0.17, 0.01, 0.13]}
                    >
                      <boxGeometry args={[1, 1, 1]} />
                      <meshPhysicalMaterial
                        {...organMat("dorsal_vessel", "#d8cfb8", "alveolar", {
                          roughness: 0.42,
                          clearcoat: 0.4,
                        })}
                      />
                    </mesh>
                  ))}
                </group>
              ))
            )}
          </group>
        )}

        {/* Lobular Hepatopancreas, Curved Tail Midgut & Twin Telson Venom Glands */}
        {organLayers.digestive && (
          <group {...makeHandlers("dorsal_vessel")}>
            {[-0.18, 0.18].map((x) => (
              <mesh
                key={x}
                position={[x, 0.12, -0.18]}
                scale={[0.14, 0.1, 0.46]}
              >
                <sphereGeometry args={[1, 14, 12]} />
                <meshPhysicalMaterial
                  {...organMat("dorsal_vessel", "#8b7245", "alveolar")}
                />
              </mesh>
            ))}
            <mesh geometry={curvedGeos.scorpTailGut}>
              <meshPhysicalMaterial
                {...organMat("dorsal_vessel", "#98825a", "mucosa")}
              />
            </mesh>
            {/* Twin Venom Glands inside Telson Aculeus */}
            {[-0.04, 0.04].map((x) => (
              <mesh key={x} position={[x, 1.12, -0.96]} scale={[0.04, 0.055, 0.075]}>
                <sphereGeometry args={[1, 12, 10]} />
                <meshPhysicalMaterial
                  {...organMat("dorsal_vessel", "#729944", "vascular")}
                />
              </mesh>
            ))}
          </group>
        )}
      </group>
    );
  }

  /* =========================================================================
     8. COMMON OCTOPUS (Octopus vulgaris — Phylum Mollusca)
     ========================================================================= */
  if (specimenId === "octopus-vulgaris") {
    return (
      <group name="octopus_internal_organs">
        {/* 3 Cyan-Blue Hemocyanin Hearts + Feathery Paired Ctenidia (Gills) */}
        {organLayers.circulatory && (
          <group {...makeHandlers("dorsal_vessel")}>
            <group ref={peristalticHeartRef}>
              {/* Central Muscular Systemic Heart */}
              <group position={[0, 0.98, -0.45]}>
                <mesh scale={[0.165, 0.195, 0.155]}>
                  <sphereGeometry args={[1, 20, 16]} />
                  <meshPhysicalMaterial
                    {...organMat("dorsal_vessel", "#1f7ea8", "vascular", {
                      albedo: "hemocyanin",
                      clearcoat: 0.94,
                    })}
                  />
                </mesh>
              </group>
              {/* Paired Lateral Branchial Hearts (beat with slight phase lead ahead of systemic heart!) */}
              {[-0.26, 0.26].map((x) => (
                <group key={x} position={[x, 0.86, -0.42]}>
                  <mesh scale={[0.115, 0.125, 0.115]}>
                    <sphereGeometry args={[1, 16, 14]} />
                    <meshPhysicalMaterial
                      {...organMat("dorsal_vessel", "#2d92bf", "vascular", {
                        albedo: "hemocyanin",
                        clearcoat: 0.92,
                      })}
                    />
                  </mesh>
                </group>
              ))}
            </group>
            {/* Copper-Blue Branchial & Cephalic Vascular Trunks */}
            {[curvedGeos.octoBranchL, curvedGeos.octoBranchR, curvedGeos.octoAorta].map(
              (geo, idx) => (
                <mesh key={`oa-${idx}`} geometry={geo}>
                  <meshPhysicalMaterial
                    {...organMat("dorsal_vessel", "#2296c9", "vascular", {
                      opacityScale: 0.58,
                    })}
                  />
                </mesh>
              )
            )}
            {/* Feathery Paired Ctenidia (Gills) */}
            {[-0.36, 0.36].map((x) => (
              <group
                key={x}
                position={[x, 1.05, -0.32]}
                rotation={[0.3, 0, x > 0 ? -0.3 : 0.3]}
              >
                {Array.from({ length: 6 }, (_, k) => (
                  <mesh
                    key={k}
                    position={[0, -0.15 + k * 0.06, 0]}
                    scale={[0.11, 0.025, 0.08]}
                  >
                    <sphereGeometry args={[1, 10, 8]} />
                    <meshPhysicalMaterial
                      {...organMat("dorsal_vessel", "#c97988", "alveolar")}
                    />
                  </mesh>
                ))}
              </group>
            ))}
          </group>
        )}

        {/* Hepatopancreas Digestive Gland, Spiral Caecum & Dark Ink Sac */}
        {organLayers.digestive && (
          <group {...makeHandlers("dorsal_vessel")}>
            <mesh position={[0, 1.24, -0.58]} scale={[0.24, 0.22, 0.22]}>
              <sphereGeometry args={[1, 16, 14]} />
              <meshPhysicalMaterial
                {...organMat("dorsal_vessel", "#9c6d42", "alveolar")}
              />
            </mesh>
            {/* Metallic-Obsidian Ink Sac */}
            <mesh position={[0, 0.78, -0.22]} scale={[0.09, 0.12, 0.09]}>
              <sphereGeometry args={[1, 14, 12]} />
              <meshPhysicalMaterial
                {...organMat("dorsal_vessel", "#1c2028", "vascular", {
                  clearcoat: 0.95,
                })}
              />
            </mesh>
          </group>
        )}

        {/* Donut-Shaped Circumesophageal Brain + Giant Kidney-Shaped Optic Lobes */}
        {organLayers.nervous && (
          <group {...makeHandlers("ventral_nerve_cord")}>
            <mesh position={[0, 0.54, 0.08]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.17, 0.065, 14, 26]} />
              <meshPhysicalMaterial
                {...organMat("ventral_nerve_cord", "#e8d39a", "neural", {
                  bumpScale: 0.026,
                })}
              />
            </mesh>
            {/* Giant Paired Optic Lobes behind Eyes */}
            {[-0.24, 0.24].map((x) => (
              <mesh
                key={x}
                position={[x, 0.58, 0.16]}
                scale={[0.11, 0.13, 0.12]}
              >
                <sphereGeometry args={[1, 14, 12]} />
                <meshPhysicalMaterial
                  {...organMat("ventral_nerve_cord", "#eddba8", "neural")}
                />
              </mesh>
            ))}
          </group>
        )}
      </group>
    );
  }

  /* =========================================================================
     9. COMMON STARFISH (Asterias rubens — Phylum Echinodermata)
     ========================================================================= */
  if (specimenId === "asterias-rubens") {
    return (
      <group name="starfish_internal_organs">
        {/* Pentaradial Water Vascular Ring Canal + 5 Radial Canals + Paired Ampullae */}
        {organLayers.circulatory && (
          <group {...makeHandlers("dorsal_vessel")}>
            <mesh position={[0, 0.14, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.32, 0.048, 12, 28]} />
              <meshPhysicalMaterial
                {...organMat("dorsal_vessel", "#4ca3cc", "vascular", {
                  clearcoat: 0.9,
                })}
              />
            </mesh>
            {[0, 1, 2, 3, 4].map((arm) => {
              const a = (arm * Math.PI * 2) / 5;
              return (
                <group key={arm} rotation={[0, a, 0]}>
                  <mesh position={[0, 0.08, 1.02]} rotation={[Math.PI / 2, 0, 0]}>
                    <cylinderGeometry args={[0.028, 0.042, 1.48, 10]} />
                    <meshPhysicalMaterial
                      {...organMat("dorsal_vessel", "#5ab1d8", "vascular")}
                    />
                  </mesh>
                  {/* Alternating Paired Hydraulic Ampullae Bulbs */}
                  {[0.48, 0.72, 0.96, 1.2, 1.44].map((z, j) => (
                    <group key={j}>
                      {[-0.085, 0.085].map((x) => (
                        <mesh key={x} position={[x, 0.09, z]}>
                          <sphereGeometry args={[0.036, 10, 8]} />
                          <meshPhysicalMaterial
                            {...organMat("dorsal_vessel", "#7ecae8", "vascular")}
                          />
                        </mesh>
                      ))}
                    </group>
                  ))}
                </group>
              );
            })}
          </group>
        )}

        {/* Eversible Cardiac Stomach + 10 Feathery Olive-Amber Pyloric Caeca */}
        {organLayers.digestive && (
          <group {...makeHandlers("digestive_tract")}>
            <mesh position={[0, 0.15, 0]} scale={[0.26, 0.16, 0.26]}>
              <sphereGeometry args={[1, 18, 16]} />
              <meshPhysicalMaterial
                {...organMat("digestive_tract", "#b68854", "mucosa", {
                  bumpScale: 0.03,
                })}
              />
            </mesh>
            {[0, 1, 2, 3, 4].map((arm) => {
              const a = (arm * Math.PI * 2) / 5;
              return (
                <group key={arm} rotation={[0, a, 0]}>
                  {[-0.1, 0.1].map((x) => (
                    <mesh
                      key={x}
                      position={[x, 0.16, 0.95]}
                      scale={[0.072, 0.055, 0.58]}
                    >
                      <sphereGeometry args={[1, 14, 12]} />
                      <meshPhysicalMaterial
                        {...organMat("digestive_tract", "#7f8c3e", "alveolar")}
                      />
                    </mesh>
                  ))}
                </group>
              );
            })}
          </group>
        )}
      </group>
    );
  }

  /* =========================================================================
     10. CALCAREOUS SPONGE — SCYPHA (Phylum Porifera)
     ========================================================================= */
  if (specimenId === "scypha-sponge") {
    return (
      <group name="sponge_internal_organs" {...makeHandlers("dorsal_vessel")}>
        {/* Central Spongocoel Water Atrium */}
        <mesh position={[0, 0.35, 0]}>
          <cylinderGeometry args={[0.19, 0.17, 1.66, 20]} />
          <meshPhysicalMaterial
            {...organMat("dorsal_vessel", "#5cb2d6", "alveolar", {
              opacityScale: 0.62,
              clearcoat: 0.85,
            })}
          />
        </mesh>
        {/* Stacked Rings of Golden Flagellated Choanocyte Radial Chambers */}
        {Array.from({ length: 6 }, (_, ring) => {
          const y = -0.3 + ring * 0.26;
          return Array.from({ length: 8 }, (_, i) => {
            const a = (i / 8) * Math.PI * 2 + ring * 0.35;
            return (
              <mesh
                key={`${ring}-${i}`}
                position={[Math.cos(a) * 0.32, y, Math.sin(a) * 0.32]}
                rotation={[0, -a, Math.PI / 2]}
                scale={[0.065, 0.16, 0.065]}
              >
                <capsuleGeometry args={[0.8, 0.9, 6, 10]} />
                <meshPhysicalMaterial
                  {...organMat("dorsal_vessel", "#d6a442", "alveolar")}
                />
              </mesh>
            );
          });
        })}
      </group>
    );
  }

  /* =========================================================================
     11. SHEEP LIVER FLUKE — FASCIOLA HEPATICA (Phylum Platyhelminthes)
     ========================================================================= */
  if (specimenId === "fasciola-hepatica") {
    return (
      <group name="fluke_internal_organs">
        {/* Dendritic Bifurcated Blind Gut with Lateral Diverticula */}
        {organLayers.digestive && (
          <group {...makeHandlers("digestive_tract")}>
            <mesh geometry={curvedGeos.flukeGutL}>
              <meshPhysicalMaterial
                {...organMat("digestive_tract", "#5e6e3e", "mucosa")}
              />
            </mesh>
            <mesh geometry={curvedGeos.flukeGutR}>
              <meshPhysicalMaterial
                {...organMat("digestive_tract", "#5e6e3e", "mucosa")}
              />
            </mesh>
            {/* Lateral Branching Intestinal Diverticula */}
            {[-1, 1].map((side) =>
              [0.65, 0.32, 0.0, -0.32, -0.64, -0.94].map((z, idx) => (
                <mesh
                  key={`${side}-${idx}`}
                  position={[side * 0.42, 0.06, z]}
                  rotation={[0, side * 0.35, Math.PI / 2]}
                >
                  <cylinderGeometry args={[0.016, 0.024, 0.28, 8]} />
                  <meshPhysicalMaterial
                    {...organMat("digestive_tract", "#6d7d4a", "mucosa")}
                  />
                </mesh>
              ))
            )}
          </group>
        )}

        {/* Branching Protonephridia & Flickering Flame Cell Bulbs + Coiled Uterus */}
        {organLayers.circulatory && (
          <group {...makeHandlers("dorsal_vessel")}>
            {[
              [-0.48, 0.07, 0.22],
              [0.48, 0.07, 0.22],
              [-0.5, 0.07, -0.22],
              [0.5, 0.07, -0.22],
              [-0.4, 0.07, -0.68],
              [0.4, 0.07, -0.68],
              [0, 0.07, -1.12],
            ].map((pos, idx) => (
              <mesh key={idx} position={pos as [number, number, number]}>
                <sphereGeometry args={[0.052, 12, 10]} />
                <meshPhysicalMaterial
                  {...organMat("dorsal_vessel", "#e2a93b", "alveolar", {
                    clearcoat: 0.9,
                  })}
                />
              </mesh>
            ))}
            {/* Central Coiled Reproductive Uterus */}
            <mesh position={[0, 0.07, 0.32]} scale={[0.14, 0.05, 0.24]}>
              <sphereGeometry args={[1, 14, 12]} />
              <meshPhysicalMaterial
                {...organMat("dorsal_vessel", "#c98f76", "mucosa")}
              />
            </mesh>
          </group>
        )}
      </group>
    );
  }

  /* =========================================================================
     12. GIANT ROUNDWORM — ASCARIS LUMBRICOIDES (Phylum Nematoda)
     ========================================================================= */
  if (specimenId === "ascaris-lumbricoides" && ascarisGeo) {
    return (
      <group name="ascaris_internal_organs">
        {/* Fluid-Filled Pseudocoelom + Coiled Tubular Ovaries/Uterus */}
        {organLayers.circulatory && (
          <group {...makeHandlers("dorsal_vessel")}>
            <mesh geometry={ascarisGeo} scale={[0.98, 0.8, 0.98]}>
              <meshPhysicalMaterial
                {...organMat("dorsal_vessel", "#8ecae6", "vascular", {
                  opacityScale: 0.34,
                })}
              />
            </mesh>
            {/* Coiled Pearlescent Reproductive Tubules */}
            {[-0.45, -0.15, 0.15, 0.45].map((x, idx) => (
              <mesh
                key={idx}
                position={[x, 0.11, Math.sin(x * 2) * 0.28]}
                rotation={[0.4, idx, 0.6]}
              >
                <torusGeometry args={[0.085, 0.02, 8, 18]} />
                <meshPhysicalMaterial
                  {...organMat("dorsal_vessel", "#efe4cc", "mucosa")}
                />
              </mesh>
            ))}
          </group>
        )}

        {/* Complete Mouth-to-Anus Ribbon-Like Intestine + Muscular Pharynx */}
        {organLayers.digestive && (
          <group {...makeHandlers("digestive_tract")}>
            <mesh geometry={ascarisGeo} scale={[0.96, 0.42, 0.96]}>
              <meshPhysicalMaterial
                {...organMat("digestive_tract", "#7f8c54", "mucosa")}
              />
            </mesh>
          </group>
        )}
      </group>
    );
  }

  /* =========================================================================
     13. INDIAN EARTHWORM — METAPHIRE POSTHUMA (Phylum Annelida)
     ========================================================================= */
  if (specimenId === "metaphire-posthuma") {
    return (
      <group name="earthworm_internal_organs">
        {/* Pulsating Dorsal Blood Vessel + 5 Pairs of Peristaltic Crimson Aortic Hearts + Ventral Return Vessel */}
        {organLayers.circulatory && (
          <group {...makeHandlers("dorsal_vessel")}>
            <mesh geometry={curvedGeos.wormDorsalVessel}>
              <meshPhysicalMaterial
                {...organMat("dorsal_vessel", "#b52030", "vascular", {
                  albedo: "heart",
                  clearcoat: 0.92,
                  opacityScale: 0.68,
                })}
              />
            </mesh>
            <mesh geometry={curvedGeos.wormVentralVessel}>
              <meshPhysicalMaterial
                {...organMat("dorsal_vessel", "#6d243c", "vascular", {
                  clearcoat: 0.88,
                  opacityScale: 0.62,
                })}
              />
            </mesh>
            <group ref={peristalticHeartRef}>
              {[1.22, 1.08, 0.94, 0.8, 0.66].map((z, idx) => (
                <group key={idx} position={[0.06, 0.12, z]}>
                  <mesh>
                    <torusGeometry args={[0.115, 0.025, 10, 20]} />
                    <meshPhysicalMaterial
                      {...organMat("dorsal_vessel", "#c22436", "vascular", {
                        albedo: "heart",
                        clearcoat: 0.92,
                      })}
                    />
                  </mesh>
                </group>
              ))}
            </group>
          </group>
        )}

        {/* Muscular Pharynx, Crop, Gizzard, Typhlosole Intestine & Segmental Nephridia */}
        {organLayers.digestive && (
          <group {...makeHandlers("digestive_tract")}>
            {/* Muscular Pharynx & Crop & Thick Gizzard */}
            <mesh position={[0.02, 0.11, 1.38]} scale={[0.08, 0.08, 0.12]}>
              <sphereGeometry args={[1, 12, 10]} />
              <meshPhysicalMaterial
                {...organMat("digestive_tract", "#b67e6a", "mucosa")}
              />
            </mesh>
            <mesh position={[0.07, 0.11, 0.84]} scale={[0.095, 0.09, 0.12]}>
              <sphereGeometry args={[1, 14, 12]} />
              <meshPhysicalMaterial
                {...organMat("digestive_tract", "#9c6248", "mucosa")}
              />
            </mesh>
            <mesh geometry={curvedGeos.wormGut}>
              <meshPhysicalMaterial
                {...organMat("digestive_tract", "#7b6e44", "mucosa", {
                  bumpScale: 0.024,
                })}
              />
            </mesh>
            {/* Paired Coiled Segmental Metanephridia along Body Wall */}
            {Array.from({ length: 10 }, (_, i) => {
              const z = 0.45 - i * 0.18;
              return [-0.11, 0.11].map((x) => (
                <mesh key={`${i}-${x}`} position={[x, 0.09, z]}>
                  <torusGeometry args={[0.028, 0.009, 6, 12]} />
                  <meshPhysicalMaterial
                    {...organMat("digestive_tract", "#dfc992", "neural")}
                  />
                </mesh>
              ));
            })}
          </group>
        )}
      </group>
    );
  }

  /* =========================================================================
     14. KING COBRA (Ophiophagus hannah — Asymmetric Serpentine Reptilian Viscera)
     ========================================================================= */
  if (specimenId === "ophiophagus-hannah") {
    return (
      <group name="cobra_internal_organs">
        {/* Elevated 3-Chambered Serpentine Heart + Linear Aorta & Vena Cava */}
        {organLayers.circulatory && (
          <group {...makeHandlers("dorsal_vessel")}>
            <group ref={heartRef} position={[0, 0.48, 0.36]}>
              <mesh scale={[0.07, 0.1, 0.07]}>
                <sphereGeometry args={[1, 16, 14]} />
                <meshPhysicalMaterial
                  {...organMat("dorsal_vessel", "#961e2c", "vascular", {
                    albedo: "heart",
                    clearcoat: 0.94,
                  })}
                />
              </mesh>
            </group>
            <mesh geometry={curvedGeos.cobraAorta}>
              <meshPhysicalMaterial
                {...organMat("dorsal_vessel", "#be2538", "vascular", {
                  opacityScale: 0.62,
                })}
              />
            </mesh>
            <mesh geometry={curvedGeos.cobraVena}>
              <meshPhysicalMaterial
                {...organMat("dorsal_vessel", "#3a5585", "vascular", {
                  opacityScale: 0.56,
                })}
              />
            </mesh>
          </group>
        )}

        {/* Elongated Single Functional Right Lung, Linear Liver & Stretchable Stomach */}
        {organLayers.digestive && (
          <group {...makeHandlers("digestive_tract")}>
            <group ref={lungsRef}>
              <mesh geometry={curvedGeos.cobraRightLung}>
                <meshPhysicalMaterial
                  {...organMat("digestive_tract", "#cf7380", "alveolar", {
                    albedo: "lung",
                    opacityScale: 0.88,
                  })}
                />
              </mesh>
            </group>
            <mesh position={[0.48, -0.34, -0.18]} scale={[0.1, 0.06, 0.24]}>
              <sphereGeometry args={[1, 14, 12]} />
              <meshPhysicalMaterial
                {...organMat("digestive_tract", "#682c24", "vascular", {
                  albedo: "liver",
                })}
              />
            </mesh>
          </group>
        )}

        {/* Twin Cranial Venom Glands & Articulated Serpentine Vertebrae */}
        {organLayers.nervous && (
          <group {...makeHandlers("ventral_nerve_cord")}>
            {[-0.1, 0.1].map((x) => (
              <mesh key={x} position={[x, 1.18, 0.64]} scale={[0.048, 0.042, 0.088]}>
                <sphereGeometry args={[1, 12, 10]} />
                <meshPhysicalMaterial
                  {...organMat("ventral_nerve_cord", "#c9a632", "alveolar")}
                />
              </mesh>
            ))}
            {[
              [0, 1.0, 0.6],
              [0, 0.72, 0.48],
              [0, 0.36, 0.32],
              [0.2, -0.14, 0.18],
              [0.64, -0.34, -0.12],
              [0.36, -0.38, -0.78],
              [-0.4, -0.38, -0.82],
              [-0.84, -0.38, -0.22],
            ].map((pos, idx) => (
              <mesh key={idx} position={pos as [number, number, number]}>
                <sphereGeometry args={[0.04, 10, 8]} />
                <meshPhysicalMaterial
                  {...organMat("ventral_nerve_cord", "#ece3cc", "neural", {
                    roughness: 0.52,
                    clearcoat: 0.22,
                  })}
                />
              </mesh>
            ))}
          </group>
        )}
      </group>
    );
  }

  /* =========================================================================
     15. BOTTLENOSE DOLPHIN (Tursiops truncatus — Cetacean Diving Mammalia)
     ========================================================================= */
  if (specimenId === "tursiops-truncatus") {
    return (
      <group name="dolphin_internal_organs">
        {/* 4-Chambered Diving Heart + Aortic Arch, Carotids & Vena Cava */}
        {organLayers.circulatory && (
          <group {...makeHandlers("dorsal_vessel")}>
            <group ref={heartRef} position={[0.02, 0.14, 0.56]}>
              <mesh
                geometry={curvedGeos.sculptedHeartGeo}
                rotation={[0.25, 0.1, 0.15]}
                scale={[0.145, 0.185, 0.145]}
              >
                <meshPhysicalMaterial
                  {...organMat("dorsal_vessel", "#961e2c", "vascular", {
                    albedo: "heart",
                    clearcoat: 0.94,
                  })}
                />
              </mesh>
            </group>
            {[curvedGeos.dolphinAorta, curvedGeos.dolphinCarotid].map((g, i) => (
              <mesh key={`da-${i}`} geometry={g}>
                <meshPhysicalMaterial
                  {...organMat("dorsal_vessel", "#be2538", "vascular", {
                    opacityScale: 0.58,
                  })}
                />
              </mesh>
            ))}
            <mesh geometry={curvedGeos.dolphinVena}>
              <meshPhysicalMaterial
                {...organMat("dorsal_vessel", "#3a5585", "vascular", {
                  opacityScale: 0.56,
                })}
              />
            </mesh>
          </group>
        )}

        {/* Collapsible High-Myoglobin Alveolar Lungs, Liver & Multi-Chambered Stomach */}
        {organLayers.digestive && (
          <group {...makeHandlers("digestive_tract")}>
            <group ref={lungsRef}>
              {[-0.19, 0.19].map((x) => (
                <mesh
                  key={x}
                  geometry={curvedGeos.sculptedLungLobeGeo}
                  position={[x, 0.22, 0.26]}
                  scale={[x > 0 ? 0.165 : -0.165, 0.19, 0.36]}
                >
                  <meshPhysicalMaterial
                    {...organMat("digestive_tract", "#c8717e", "alveolar", {
                      albedo: "lung",
                      opacityScale: 0.9,
                    })}
                  />
                </mesh>
              ))}
            </group>
            <mesh
              geometry={curvedGeos.sculptedLiverGeo}
              position={[0, 0.08, -0.18]}
              scale={[0.21, 0.15, 0.18]}
            >
              <meshPhysicalMaterial
                {...organMat("digestive_tract", "#682c24", "vascular", {
                  albedo: "liver",
                })}
              />
            </mesh>
            <mesh position={[0, 0.02, -0.58]} scale={[0.16, 0.12, 0.28]}>
              <sphereGeometry args={[1, 16, 14]} />
              <meshPhysicalMaterial
                {...organMat("digestive_tract", "#b68572", "mucosa", {
                  albedo: "gut",
                })}
              />
            </mesh>
          </group>
        )}

        {/* Encephalized Convoluted Neocortex, Acoustic Melon Lipid Lens & Cetacean Spine */}
        {organLayers.nervous && (
          <group {...makeHandlers("ventral_nerve_cord")}>
            <group position={[0, 0.32, 1.08]}>
              {[-0.08, 0.08].map((x) => (
                <mesh key={x} position={[x, 0, 0]} scale={[0.1, 0.11, 0.14]}>
                  <sphereGeometry args={[1, 18, 16]} />
                  <meshPhysicalMaterial
                    {...organMat("ventral_nerve_cord", "#e2beb6", "neural", {
                      albedo: "brain",
                      bumpScale: 0.035,
                    })}
                  />
                </mesh>
              ))}
            </group>
            {/* Acoustic Melon Lipid Lens in Forehead */}
            <mesh position={[0, 0.26, 1.44]} scale={[0.16, 0.12, 0.18]}>
              <sphereGeometry args={[1, 16, 14]} />
              <meshPhysicalMaterial
                {...organMat("ventral_nerve_cord", "#f2d282", "alveolar", {
                  opacityScale: 0.72,
                })}
              />
            </mesh>
            {Array.from({ length: 18 }, (_, i) => {
              const z = 0.85 - i * 0.16;
              const s = 1 - i * 0.032;
              return (
                <mesh
                  key={i}
                  position={[0, 0.34 - i * 0.015, z]}
                  rotation={[Math.PI / 2, 0, 0]}
                >
                  <cylinderGeometry args={[0.045 * s, 0.042 * s, 0.11, 10]} />
                  <meshPhysicalMaterial
                    {...organMat("ventral_nerve_cord", "#ebe3ce", "neural", {
                      roughness: 0.5,
                      clearcoat: 0.24,
                    })}
                  />
                </mesh>
              );
            })}
          </group>
        )}
      </group>
    );
  }

  /* =========================================================================
     16. GIANT FRESHWATER PRAWN (Macrobrachium rosenbergii — Crustacea)
     ========================================================================= */
  if (specimenId === "macrobrachium-rosenbergii") {
    return (
      <group name="prawn_internal_organs">
        {/* Pericardial Blue-Hemocyanin Dorsal Heart, Aortas & Feathery Branchiostegite Gills */}
        {organLayers.circulatory && (
          <group {...makeHandlers("dorsal_vessel")}>
            <group ref={heartRef} position={[0, 0.32, 0.28]}>
              <mesh scale={[0.1, 0.085, 0.13]}>
                <sphereGeometry args={[1, 16, 14]} />
                <meshPhysicalMaterial
                  {...organMat("dorsal_vessel", "#2282b5", "vascular", {
                    albedo: "hemocyanin",
                    clearcoat: 0.94,
                  })}
                />
              </mesh>
            </group>
            <mesh geometry={curvedGeos.prawnAorta}>
              <meshPhysicalMaterial
                {...organMat("dorsal_vessel", "#2c99cc", "vascular", {
                  opacityScale: 0.65,
                })}
              />
            </mesh>
            <mesh geometry={curvedGeos.prawnPosteriorAorta}>
              <meshPhysicalMaterial
                {...organMat("dorsal_vessel", "#2c99cc", "vascular", {
                  opacityScale: 0.65,
                })}
              />
            </mesh>
            {/* Paired Feathery Phyllobranchiate Gills beneath Carapace */}
            {[-0.24, 0.24].map((x) =>
              [0.58, 0.42, 0.26, 0.1].map((z, gi) => (
                <mesh
                  key={`${x}-${gi}`}
                  position={[x, 0.16, z]}
                  rotation={[0.25, 0, x > 0 ? -0.35 : 0.35]}
                  scale={[0.045, 0.14, 0.055]}
                >
                  <capsuleGeometry args={[0.7, 0.8, 6, 10]} />
                  <meshPhysicalMaterial
                    {...organMat("dorsal_vessel", "#c97988", "alveolar")}
                  />
                </mesh>
              ))
            )}
          </group>
        )}

        {/* Gastric Mill Cardiac Stomach, Golden-Green Hepatopancreas & Pleon Gut */}
        {organLayers.digestive && (
          <group {...makeHandlers("digestive_tract")}>
            <mesh position={[0, 0.26, 0.68]} scale={[0.12, 0.1, 0.14]}>
              <sphereGeometry args={[1, 14, 12]} />
              <meshPhysicalMaterial
                {...organMat("digestive_tract", "#b68b66", "mucosa", {
                  albedo: "gut",
                })}
              />
            </mesh>
            <mesh position={[0, 0.2, 0.34]} scale={[0.17, 0.12, 0.22]}>
              <sphereGeometry args={[1, 16, 14]} />
              <meshPhysicalMaterial
                {...organMat("digestive_tract", "#8b8c3e", "alveolar")}
              />
            </mesh>
            <mesh geometry={curvedGeos.prawnGut}>
              <meshPhysicalMaterial
                {...organMat("digestive_tract", "#9c8762", "mucosa", {
                  albedo: "gut",
                })}
              />
            </mesh>
          </group>
        )}
      </group>
    );
  }

  /* =========================================================================
     17. FRESHWATER HYDRA (Hydra vulgaris — Coelenteron, Gastrodermis & Nerve Net)
     ========================================================================= */
  if (specimenId === "hydra-vulgaris") {
    return (
      <group name="hydra_internal_organs">
        {/* Velvety Inner Gastrodermis Lining the Central Coelenteron (Gastrovascular Cavity) */}
        {organLayers.digestive && (
          <group {...makeHandlers("digestive_tract")}>
            <mesh geometry={curvedGeos.hydraCoelenteron}>
              <meshPhysicalMaterial
                {...organMat("digestive_tract", "#c8a962", "mucosa", {
                  albedo: "gut",
                  roughness: 0.34,
                  clearcoat: 0.82,
                  opacityScale: 0.82,
                })}
              />
            </mesh>
            {/* Translucent Acellular Mesoglea Lamina Sheath */}
            <mesh geometry={curvedGeos.hydraCoelenteron} scale={[1.18, 1.01, 1.18]}>
              <meshPhysicalMaterial
                {...organMat("digestive_tract", "#b8e6d8", "alveolar", {
                  roughness: 0.12,
                  clearcoat: 0.98,
                  opacityScale: 0.32,
                })}
              />
            </mesh>
          </group>
        )}

        {/* Diffuse Multipolar Nerve Net Wrapping Both Faces of the Mesoglea */}
        {organLayers.nervous && (
          <group {...makeHandlers("ventral_nerve_cord")}>
            {curvedGeos.hydraNerveStrands.map((g, i) => (
              <mesh key={`hn-${i}`} geometry={g}>
                <meshPhysicalMaterial
                  {...organMat("ventral_nerve_cord", "#f2dc88", "neural", {
                    roughness: 0.25,
                    clearcoat: 0.78,
                  })}
                />
              </mesh>
            ))}
            {/* Interconnected Ganglion Cell Nodes along the Nerve Net */}
            {[-0.35, 0.05, 0.48, 0.92, 1.18].map((y, ri) =>
              [0, 1, 2, 3, 4].map((k) => {
                const a = (k / 5) * Math.PI * 2 + ri * 0.42;
                const r = y < 0 ? 0.16 : 0.21;
                return (
                  <mesh key={`${ri}-${k}`} position={[Math.cos(a) * r, y, Math.sin(a) * r]}>
                    <sphereGeometry args={[0.018, 8, 8]} />
                    <meshStandardMaterial
                      color="#fef08a"
                      emissive="#eab308"
                      emissiveIntensity={0.85}
                      transparent
                      opacity={alpha * 0.9}
                    />
                  </mesh>
                );
              })
            )}
          </group>
        )}
      </group>
    );
  }

  /* =========================================================================
     18. RUI FISH — ROHU CARP (Labeo rohita — Venous Heart, 4 Gill Arches & Twin Swim Bladder!)
     ========================================================================= */
  if (specimenId === "labeo-rohita") {
    return (
      <group name="rui_internal_organs">
        {/* 2-Chambered Venous Heart (Sinus Venosus -> Atrium -> Ventricle -> Bulbus Arteriosus) + 4 Curved Crimson Holobranch Gills */}
        {organLayers.circulatory && (
          <group {...makeHandlers("dorsal_vessel")}>
            <group position={[0, -0.06, 0.88]}>
              {/* Sculpted Muscular Ventricle */}
              <group ref={heartRef}>
                <mesh
                  geometry={curvedGeos.sculptedHeartGeo}
                  rotation={[0.45, 0, 0]}
                  scale={[0.088, 0.11, 0.095]}
                >
                  <meshPhysicalMaterial
                    {...organMat("dorsal_vessel", "#8f1928", "vascular", {
                      albedo: "heart",
                      clearcoat: 0.95,
                    })}
                  />
                </mesh>
              </group>
              {/* Thin-Walled Venous Atrium & Sinus Venosus */}
              <group ref={atriaRef}>
                <mesh position={[0, 0.09, -0.06]} scale={[0.075, 0.065, 0.078]}>
                  <sphereGeometry args={[1, 14, 12]} />
                  <meshPhysicalMaterial
                    {...organMat("dorsal_vessel", "#4e224c", "vascular", {
                      clearcoat: 0.9,
                    })}
                  />
                </mesh>
              </group>
              {/* Pearlescent Elastic Bulbus Arteriosus */}
              <mesh position={[0, 0.02, 0.11]} rotation={[Math.PI / 2, 0, 0]}>
                <coneGeometry args={[0.038, 0.1, 12]} />
                <meshPhysicalMaterial
                  {...organMat("dorsal_vessel", "#ebd6d2", "vascular", {
                    clearcoat: 0.92,
                  })}
                />
              </mesh>
            </group>

            {/* Ventral Aorta (Venous), Dorsal Aorta (Oxygenated Arterial) & Cardinal Vein */}
            <mesh geometry={curvedGeos.ruiVentralAorta}>
              <meshPhysicalMaterial
                {...organMat("dorsal_vessel", "#4a3f78", "vascular", {
                  opacityScale: 0.65,
                })}
              />
            </mesh>
            <mesh geometry={curvedGeos.ruiDorsalAorta}>
              <meshPhysicalMaterial
                {...organMat("dorsal_vessel", "#c6263c", "vascular", {
                  opacityScale: 0.62,
                })}
              />
            </mesh>
            <mesh geometry={curvedGeos.ruiCardinalVein}>
              <meshPhysicalMaterial
                {...organMat("dorsal_vessel", "#3a5585", "vascular", {
                  opacityScale: 0.56,
                })}
              />
            </mesh>

            {/* 4 Pairs of Curved Crescent Crimson Holobranch Gill Arches beneath Operculum */}
            {[-1, 1].map((side) =>
              [0, 1, 2, 3].map((g) => (
                <group
                  key={`${side}-${g}`}
                  position={[side * 0.145, 0.04, 1.18 - g * 0.055]}
                  rotation={[0, side * 0.26, 0]}
                  scale={[side * 0.92, 0.92, 0.92]}
                >
                  <mesh geometry={curvedGeos.sculptedGillArchGeo}>
                    <meshPhysicalMaterial
                      {...organMat("dorsal_vessel", "#dfd0be", "neural", {
                        roughness: 0.42,
                      })}
                    />
                  </mesh>
                  {[-0.12, -0.06, 0, 0.06, 0.12].map((fy, fi) => (
                    <mesh
                      key={fi}
                      position={[0.035, fy, -0.025]}
                      rotation={[Math.PI / 2, 0, 0]}
                    >
                      <cylinderGeometry args={[0.007, 0.013, 0.095, 6]} />
                      <meshPhysicalMaterial
                        {...organMat("dorsal_vessel", "#ce243a", "alveolar", {
                          clearcoat: 0.92,
                        })}
                      />
                    </mesh>
                  ))}
                </group>
              ))
            )}
          </group>
        )}

        {/* Iconic Twin-Chambered Silvery Swim Bladder (পটকা) + Pneumatic Duct + Liver + Gallbladder + Coiled Carp Gut */}
        {organLayers.digestive && (
          <group {...makeHandlers("digestive_tract")}>
            {/* Twin-Chambered Physostomous Swim Bladder (Anterior + Constriction + Posterior Chamber) */}
            <group ref={lungsRef}>
              {/* Anterior Chamber */}
              <mesh position={[0, 0.17, 0.24]} scale={[0.125, 0.12, 0.26]}>
                <sphereGeometry args={[1, 22, 18]} />
                <meshPhysicalMaterial
                  {...organMat("digestive_tract", "#eef4f7", "alveolar", {
                    roughness: 0.12,
                    clearcoat: 0.98,
                    opacityScale: 0.9,
                  })}
                />
              </mesh>
              {/* Posterior Elongated Chamber */}
              <mesh position={[0, 0.15, -0.34]} scale={[0.115, 0.11, 0.42]}>
                <sphereGeometry args={[1, 22, 18]} />
                <meshPhysicalMaterial
                  {...organMat("digestive_tract", "#e7f0f5", "alveolar", {
                    roughness: 0.12,
                    clearcoat: 0.98,
                    opacityScale: 0.9,
                  })}
                />
              </mesh>
              {/* Crimson Rete Mirabile Capillary Gas Gland on Anterior Chamber */}
              <mesh position={[0, 0.1, 0.26]} scale={[0.08, 0.03, 0.11]}>
                <sphereGeometry args={[1, 12, 10]} />
                <meshPhysicalMaterial
                  {...organMat("digestive_tract", "#c8263c", "vascular")}
                />
              </mesh>
            </group>
            {/* Pneumatic Duct joining Swim Bladder to Esophagus */}
            <mesh geometry={curvedGeos.ruiPneumaticDuct}>
              <meshPhysicalMaterial
                {...organMat("digestive_tract", "#dfe7eb", "mucosa")}
              />
            </mesh>

            {/* Sculpted Bilobed Liver + Emerald Gallbladder */}
            <mesh
              geometry={curvedGeos.sculptedLiverGeo}
              position={[0, -0.05, 0.46]}
              scale={[0.14, 0.11, 0.22]}
            >
              <meshPhysicalMaterial
                {...organMat("digestive_tract", "#6d2c24", "vascular", {
                  albedo: "liver",
                  clearcoat: 0.92,
                })}
              />
            </mesh>
            <mesh position={[0.06, -0.09, 0.44]} scale={[0.036, 0.038, 0.048]}>
              <sphereGeometry args={[1, 10, 10]} />
              <meshPhysicalMaterial
                {...organMat("digestive_tract", "#2b8045", "vascular", {
                  clearcoat: 0.95,
                })}
              />
            </mesh>

            {/* Long Coiled Herbivorous Carp Intestine */}
            <mesh geometry={curvedGeos.ruiCoiledGut}>
              <meshPhysicalMaterial
                {...organMat("digestive_tract", "#b68c6e", "mucosa", {
                  albedo: "gut",
                })}
              />
            </mesh>
          </group>
        )}

        {/* Ossified Vertebral Column, Neural Spines, Pleural Ribs, Dorsal Ribbon Kidneys & Tripartite Fish Brain */}
        {organLayers.nervous && (
          <group {...makeHandlers("ventral_nerve_cord")}>
            {/* Tripartite Teleost Brain (Olfactory Bulbs, Cerebrum, Prominent Optic Lobes & Cerebellum) */}
            <group position={[0, 0.24, 1.38]}>
              <mesh scale={[0.065, 0.055, 0.11]}>
                <sphereGeometry args={[1, 14, 12]} />
                <meshPhysicalMaterial
                  {...organMat("ventral_nerve_cord", "#ead2c4", "neural", {
                    albedo: "brain",
                  })}
                />
              </mesh>
              {[-0.055, 0.055].map((x) => (
                <mesh key={x} position={[x, 0.01, 0.04]} scale={[0.04, 0.04, 0.05]}>
                  <sphereGeometry args={[1, 12, 10]} />
                  <meshPhysicalMaterial
                    {...organMat("ventral_nerve_cord", "#f2dcd0", "neural")}
                  />
                </mesh>
              ))}
            </group>

            {/* Dorsal Dark-Red Ribbon-Like Mesonephric Trunk Kidney beneath Spine */}
            <mesh position={[0, 0.25, -0.15]} scale={[0.048, 0.032, 0.68]}>
              <sphereGeometry args={[1, 14, 12]} />
              <meshPhysicalMaterial
                {...organMat("ventral_nerve_cord", "#742830", "vascular", {
                  albedo: "liver",
                })}
              />
            </mesh>

            {/* 17 Ossified Amphicoelous Vertebrae + Dorsal Neural Spines + Curved Pleural Ribs */}
            {Array.from({ length: 17 }, (_, i) => {
              const z = 1.04 - i * 0.158;
              const y = 0.29 - Math.abs(i - 5) * 0.012;
              return (
                <group key={i} position={[0, y, z]}>
                  <mesh rotation={[Math.PI / 2, 0, 0]}>
                    <cylinderGeometry args={[0.028, 0.026, 0.11, 10]} />
                    <meshPhysicalMaterial
                      {...organMat("ventral_nerve_cord", "#efe7d6", "neural", {
                        roughness: 0.45,
                        clearcoat: 0.3,
                      })}
                    />
                  </mesh>
                  {/* Neural spine */}
                  <mesh position={[0, 0.08, -0.02]} rotation={[-0.4, 0, 0]}>
                    <boxGeometry args={[0.012, 0.13, 0.02]} />
                    <meshPhysicalMaterial
                      {...organMat("ventral_nerve_cord", "#e8dfc9", "neural", {
                        opacityScale: 0.82,
                      })}
                    />
                  </mesh>
                  {/* Curved Pleural Ribs shielding Swim Bladder & Viscera */}
                  {i >= 1 && i <= 10 && (
                    <mesh position={[0, -0.14, 0]}>
                      <torusGeometry args={[0.165, 0.0085, 6, 18, Math.PI]} />
                      <meshPhysicalMaterial
                        {...organMat("ventral_nerve_cord", "#eae2ce", "neural", {
                          opacityScale: 0.72,
                        })}
                      />
                    </mesh>
                  )}
                </group>
              );
            })}
          </group>
        )}
      </group>
    );
  }

  return null;
}

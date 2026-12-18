import * as THREE from "three";

/**
 * Deterministic PRNG for reproducible organic textures.
 */
function makeRand(seedInit: number) {
  let seed = seedInit;
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

/**
 * Creates a smooth, organically tapered curved biological limb / antenna / mandible
 * using CatmullRomCurve3 + radius-tapered TubeGeometry (zero robotic straight pipes!).
 */
export function createCurvedLimbGeometry(
  points: [number, number, number][],
  baseRadius: number,
  tipRadius: number,
  radialSegments = 10,
  tubularSegments = 20,
  midBulge = 0
): THREE.BufferGeometry {
  const vectors = points.map((p) => new THREE.Vector3(p[0], p[1], p[2]));
  const curve = new THREE.CatmullRomCurve3(vectors);
  const geo = new THREE.TubeGeometry(
    curve,
    tubularSegments,
    1,
    radialSegments,
    false
  );

  const pos = geo.attributes.position;
  const v = new THREE.Vector3();
  const center = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    const ringIndex = Math.floor(i / (radialSegments + 1));
    const t = Math.min(1, ringIndex / tubularSegments);
    curve.getPointAt(t, center);
    v.fromBufferAttribute(pos, i).sub(center);
    const bulge = Math.sin(t * Math.PI) * midBulge;
    const radius = THREE.MathUtils.lerp(baseRadius, tipRadius, t) + bulge;
    v.multiplyScalar(Math.max(0.003, radius)).add(center);
    pos.setXYZ(i, v.x, v.y, v.z);
  }

  geo.computeVertexNormals();
  return geo;
}

/**
 * Creates a single continuous, organically tapered, subtly grooved segmented abdomen
 * via LatheGeometry so insects look genuinely biological rather than spheres stacked in a row.
 */
export function createOrganicAbdomenGeometry(
  length: number,
  maxRadius: number,
  segmentCount: number,
  shapeMode: "teardrop" | "slender" | "cylindrical" | "broad" | "gaster"
): THREE.BufferGeometry {
  const steps = 64;
  const pts: THREE.Vector2[] = [];

  for (let i = 0; i <= steps; i++) {
    const t = i / steps; // 0 = anterior base (z=0), 1 = posterior apex (z=-length)
    let profile: number;

    if (shapeMode === "slender") {
      // Dragonfly / Mosquito elongated slender tapered abdomen
      profile =
        Math.sin(Math.pow(t, 0.55) * Math.PI) * 0.35 +
        (1 - t * 0.35) * 0.65 * Math.sin(Math.min(1, t * 8) * (Math.PI / 2)) *
          Math.sin(Math.min(1, (1 - t) * 7) * (Math.PI / 2));
    } else if (shapeMode === "gaster") {
      // Ant / Bee teardrop gaster
      profile = Math.sin(Math.pow(t, 0.72) * Math.PI);
    } else if (shapeMode === "broad") {
      // Beetle / Cicada broad robust abdomen
      profile = Math.pow(Math.sin(t * Math.PI), 0.58);
    } else if (shapeMode === "cylindrical") {
      // Grasshopper / Mantis elongated abdomen
      profile = Math.pow(Math.sin(t * Math.PI), 0.52) * (1 - t * 0.18);
    } else {
      // Honey bee / House fly natural ovoid-teardrop
      profile = Math.sin(Math.pow(t, 0.78) * Math.PI);
    }

    // Subtle organic tergite overlap grooves between abdominal somites
    const groove =
      t > 0.08 && t < 0.92
        ? 1 - 0.055 * Math.pow(Math.abs(Math.sin(t * segmentCount * Math.PI)), 6)
        : 1;

    const r = Math.max(0.008, maxRadius * profile * groove);
    const y = -t * length;
    pts.push(new THREE.Vector2(r, y));
  }

  const geo = new THREE.LatheGeometry(pts, 32);
  // Rotate so Lathe Y axis (-length..0) maps to Z axis (-length..0)
  geo.rotateX(Math.PI / 2);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Generates realistic organically shaded species abdomen/body diffuse textures
 * (feathered bee stripes, mottled grasshopper camouflage, checkered fly, etc.)
 */
export function createNaturalBodyTexture(insectId: string): THREE.CanvasTexture {
  const w = 512;
  const h = 512;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const rand = makeRand(insectId.length * 997 + 41);

    if (insectId === "apis-mellifera") {
      // Realistic Honey Bee golden-amber fuzzy bands with organic dark brown-black borders
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, "#241911");
      grad.addColorStop(0.14, "#d98a1c");
      grad.addColorStop(0.27, "#e8a82e");
      grad.addColorStop(0.34, "#1e140d");
      grad.addColorStop(0.45, "#d88a1e");
      grad.addColorStop(0.56, "#1b120b");
      grad.addColorStop(0.67, "#c97a16");
      grad.addColorStop(0.76, "#1a110a");
      grad.addColorStop(0.86, "#3a2515");
      grad.addColorStop(1, "#140d08");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Fine golden velvety hair (setae) streaks across surface
      for (let i = 0; i < 2400; i++) {
        const x = rand() * w;
        const y = rand() * h;
        ctx.strokeStyle =
          rand() > 0.35
            ? "rgba(255, 224, 150, 0.24)"
            : "rgba(30, 18, 8, 0.25)";
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + (rand() - 0.5) * 4, y + 7 + rand() * 8);
        ctx.stroke();
      }
    } else if (insectId === "locusta-migratoria") {
      // Natural olive-meadow & dry-straw mottled grasshopper cuticle
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, "#5c7a29");
      grad.addColorStop(0.5, "#749236");
      grad.addColorStop(1, "#8c9a45");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      for (let i = 0; i < 650; i++) {
        ctx.fillStyle =
          rand() > 0.5
            ? "rgba(180, 165, 95, 0.22)"
            : "rgba(52, 74, 22, 0.24)";
        ctx.beginPath();
        ctx.ellipse(
          rand() * w,
          rand() * h,
          3 + rand() * 14,
          2 + rand() * 5,
          rand() * Math.PI,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }
    } else if (insectId === "musca-domestica") {
      // Authentic Musca domestica checkered silver-gray & buff-ochre abdomen
      ctx.fillStyle = "#6c7075";
      ctx.fillRect(0, 0, w, h);
      for (let row = 0; row < 6; row++) {
        for (let col = 0; col < 8; col++) {
          ctx.fillStyle =
            (row + col) % 2 === 0
              ? "rgba(182, 168, 134, 0.45)"
              : "rgba(42, 46, 52, 0.55)";
          ctx.fillRect(col * (w / 8), row * (h / 6), w / 8, h / 6);
        }
      }
      // Dark dorsal median stripe
      ctx.fillStyle = "rgba(28, 30, 34, 0.72)";
      ctx.fillRect(w * 0.44, 0, w * 0.12, h);
    } else if (insectId === "pachydiplax-longipennis") {
      // Waxy powdery sky-blue pruinose dragonfly abdomen with dark tip
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, "#3b6c88");
      grad.addColorStop(0.18, "#6fa8cc");
      grad.addColorStop(0.78, "#5d99be");
      grad.addColorStop(0.84, "#1e293b");
      grad.addColorStop(1, "#0f172a");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Fine segmental rings
      ctx.strokeStyle = "rgba(15, 23, 42, 0.42)";
      ctx.lineWidth = 4;
      for (let i = 1; i < 10; i++) {
        ctx.beginPath();
        ctx.moveTo(0, (i / 10) * h);
        ctx.lineTo(w, (i / 10) * h);
        ctx.stroke();
      }
    } else if (insectId === "magicicada-septendecim") {
      // Jet-black dorsum with warm orange-amber ventral/segmental striping
      ctx.fillStyle = "#1b1918";
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = "rgba(217, 102, 34, 0.78)";
        ctx.fillRect(0, i * 82 + 48, w, 18);
      }
    } else if (insectId === "aedes-aegypti") {
      // Stark charcoal-black with crisp silvery-white segmental rings
      ctx.fillStyle = "#1a1a1d";
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 7; i++) {
        ctx.fillStyle = "#eef2f6";
        ctx.fillRect(0, i * 72 + 24, w, 16);
      }
    } else if (insectId === "oryctes-nasicornis") {
      // Rich natural chestnut-mahogany wood-beetle cuticle
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, "#4a1e0b");
      grad.addColorStop(0.5, "#6b2b10");
      grad.addColorStop(1, "#3e1708");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    } else if (
      insectId === "mantis-religiosa" ||
      insectId === "rhombodera-basalis"
    ) {
      // Fresh sunlit foliage-green mantis cuticle with pale lateral leaf-vein tint
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, "#46862e");
      grad.addColorStop(0.5, "#599e3b");
      grad.addColorStop(1, "#6eb54b");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    } else {
      // Natural dark charcoal-brown chitin (Monarch / Garden Ant)
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, "#241e1a");
      grad.addColorStop(0.5, "#1b1714");
      grad.addColorStop(1, "#14110f");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      if (insectId === "danaus-plexippus") {
        // Subtle white lateral dots on Monarch body
        ctx.fillStyle = "#f4f2ec";
        for (let i = 0; i < 18; i++) {
          ctx.beginPath();
          ctx.arc(rand() * w, rand() * h, 4 + rand() * 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}


/**
 * Generates a natural organic habitat ground texture (mossy forest floor, sunlit ocean sand, or microscopy slide).
 */
export function createNaturalHabitatGroundTexture(
  biome: "terrestrial" | "marine" | "cellular"
): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const rand = makeRand(biome === "terrestrial" ? 2026 : biome === "marine" ? 3030 : 4040);

    if (biome === "terrestrial") {
      // Sunlit mossy woodland stone & soil floor
      const grad = ctx.createRadialGradient(256, 256, 30, 256, 256, 260);
      grad.addColorStop(0, "#6f8754");
      grad.addColorStop(0.55, "#586e42");
      grad.addColorStop(0.85, "#6b5a45");
      grad.addColorStop(1, "#5c4d3b");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);

      // Natural moss tufts, soil pebbles & leaf litter flecks
      const palette = [
        "rgba(134, 165, 92, 0.32)",
        "rgba(82, 108, 54, 0.35)",
        "rgba(148, 120, 84, 0.28)",
        "rgba(66, 52, 36, 0.26)",
      ];
      for (let i = 0; i < 1200; i++) {
        ctx.fillStyle = palette[Math.floor(rand() * palette.length)];
        ctx.beginPath();
        ctx.ellipse(
          rand() * size,
          rand() * size,
          2 + rand() * 10,
          2 + rand() * 7,
          rand() * Math.PI,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }
    } else if (biome === "marine") {
      // Sunlit coastal sandy seabed with gentle underwater caustic ripples
      const grad = ctx.createRadialGradient(256, 256, 20, 256, 256, 260);
      grad.addColorStop(0, "#d8ccb2");
      grad.addColorStop(0.65, "#c4b698");
      grad.addColorStop(1, "#9ea9a6");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);

      // Gentle sand ripples & sunlit water caustics
      ctx.strokeStyle = "rgba(255, 255, 240, 0.25)";
      ctx.lineWidth = 6;
      for (let y = 20; y < size; y += 36) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.bezierCurveTo(170, y + 14, 340, y - 14, size, y);
        ctx.stroke();
      }
      for (let i = 0; i < 900; i++) {
        ctx.fillStyle =
          rand() > 0.5
            ? "rgba(245, 238, 220, 0.35)"
            : "rgba(130, 118, 96, 0.22)";
        ctx.beginPath();
        ctx.arc(rand() * size, rand() * size, 1 + rand() * 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      // Clean optical brightfield microscopy glass slide
      const grad = ctx.createRadialGradient(256, 256, 20, 256, 256, 260);
      grad.addColorStop(0, "#ffffff");
      grad.addColorStop(0.7, "#edf4f8");
      grad.addColorStop(1, "#dce8ef");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}


/**
 * Generates a tileable hexagonal ommatidia facet bump map for realistic compound eyes.
 */
export function createOmmatidiaBumpTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#181818";
    ctx.fillRect(0, 0, size, size);

    const r = 7;
    const dx = r * 1.732;
    const dy = r * 1.5;

    for (let row = -1; row < size / dy + 2; row++) {
      for (let col = -1; col < size / dx + 2; col++) {
        const cx = col * dx + (row % 2 === 0 ? 0 : dx / 2);
        const cy = row * dy;
        const grad = ctx.createRadialGradient(cx, cy, 0.5, cx, cy, r * 0.92);
        grad.addColorStop(0, "#ffffff");
        grad.addColorStop(0.65, "#999999");
        grad.addColorStop(1, "#101010");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.9, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a realistic micro-pitted biological chitin / dermal bump map.
 */
export function createChitinBumpTexture(
  mode: "chitin" | "fuzzy" | "spiny" = "chitin"
): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#7f7f7f";
    ctx.fillRect(0, 0, size, size);
    const rand = makeRand(mode === "chitin" ? 1337 : mode === "fuzzy" ? 4242 : 9001);

    if (mode === "fuzzy") {
      for (let i = 0; i < 1800; i++) {
        const x = rand() * size;
        const y = rand() * size;
        const len = 6 + rand() * 14;
        const angle = -0.3 + rand() * 0.6;
        ctx.strokeStyle =
          rand() > 0.45 ? "rgba(245,245,245,0.55)" : "rgba(35,35,35,0.55)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + Math.cos(angle) * len, y + Math.sin(angle) * len);
        ctx.stroke();
      }
    } else if (mode === "spiny") {
      for (let i = 0; i < 420; i++) {
        const x = rand() * size;
        const y = rand() * size;
        const rad = 2.5 + rand() * 5.5;
        const g = ctx.createRadialGradient(x, y, 0.5, x, y, rad);
        g.addColorStop(0, "#ffffff");
        g.addColorStop(0.7, "#888888");
        g.addColorStop(1, "rgba(127,127,127,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, rad, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      for (let i = 0; i < 950; i++) {
        const x = rand() * size;
        const y = rand() * size;
        const rad = 0.8 + rand() * 2.4;
        ctx.fillStyle =
          rand() > 0.5 ? "rgba(215,215,215,0.32)" : "rgba(45,45,45,0.36)";
        ctx.beginPath();
        ctx.arc(x, y, rad, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.needsUpdate = true;
  return tex;
}

/**
 * High-resolution photorealistic Monarch Butterfly scaled wing texture.
 */
export function createMonarchWingTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const grad = ctx.createRadialGradient(160, 520, 40, 480, 520, 760);
    grad.addColorStop(0, "#b8440e");
    grad.addColorStop(0.35, "#de5d12");
    grad.addColorStop(0.7, "#f0791c");
    grad.addColorStop(1, "#f69a38");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 1024);

    ctx.strokeStyle = "#161412";
    ctx.lineWidth = 132;
    ctx.strokeRect(12, 12, 1000, 1000);

    ctx.fillStyle = "#161412";
    ctx.beginPath();
    ctx.moveTo(580, 0);
    ctx.lineTo(1024, 0);
    ctx.lineTo(1024, 460);
    ctx.quadraticCurveTo(800, 290, 580, 0);
    ctx.closePath();
    ctx.fill();

    const apexSpots: [number, number, number, number][] = [
      [750, 130, 32, 18],
      [830, 170, 30, 16],
      [810, 240, 26, 15],
      [895, 225, 24, 14],
    ];
    ctx.fillStyle = "#fae1c3";
    for (const [x, y, rx, ry] of apexSpots) {
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, -0.35, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = "#161412";
    ctx.lineCap = "round";
    const veins: [number, number, number][] = [
      [960, 145, 24],
      [985, 310, 20],
      [995, 485, 20],
      [975, 665, 19],
      [910, 825, 19],
      [735, 965, 18],
      [485, 980, 17],
      [255, 960, 16],
    ];
    for (const [tx, ty, width] of veins) {
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(0, 520);
      ctx.quadraticCurveTo(tx * 0.44, (520 + ty) * 0.47, tx, ty);
      ctx.stroke();
    }

    ctx.lineWidth = 22;
    ctx.beginPath();
    ctx.moveTo(430, 330);
    ctx.quadraticCurveTo(510, 465, 505, 590);
    ctx.stroke();

    ctx.fillStyle = "#fcfbf7";
    for (let i = 0; i < 16; i++) {
      const y = 70 + i * 58;
      ctx.beginPath();
      ctx.arc(968, y, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(918, y + 26, 11, 0, Math.PI * 2);
      ctx.fill();
    }
    for (let i = 0; i < 11; i++) {
      const x = 180 + i * 74;
      ctx.beginPath();
      ctx.arc(x, 962, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x + 32, 916, 10, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}


/**
 * Generates an organic contoured veined wing texture.
 */
export function createVeinedWingTexture(
  tint: string,
  veinColor: string,
  options?: {
    denseReticulation?: boolean;
    pterostigma?: boolean;
    pterostigmaColor?: string;
    iridescentTint?: string;
  }
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 512, 256);
    grad.addColorStop(0, tint);
    grad.addColorStop(0.55, options?.iridescentTint ?? tint);
    grad.addColorStop(1, tint);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);

    ctx.strokeStyle = veinColor;
    ctx.lineCap = "round";

    ctx.lineWidth = 6.5;
    ctx.beginPath();
    ctx.moveTo(0, 32);
    ctx.quadraticCurveTo(256, 14, 512, 48);
    ctx.stroke();

    ctx.lineWidth = 4.2;
    ctx.beginPath();
    ctx.moveTo(0, 62);
    ctx.quadraticCurveTo(240, 42, 504, 88);
    ctx.stroke();

    const yTargets = [118, 158, 198, 228, 244];
    ctx.lineWidth = 2.8;
    for (const y of yTargets) {
      ctx.beginPath();
      ctx.moveTo(0, 96);
      ctx.quadraticCurveTo(210, (96 + y) * 0.45, 502, y);
      ctx.stroke();
    }

    const step = options?.denseReticulation ? 18 : 62;
    ctx.lineWidth = options?.denseReticulation ? 1.3 : 2.1;
    for (let x = 36; x < 486; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 26);
      ctx.lineTo(x + (options?.denseReticulation ? 8 : 16), 232);
      ctx.stroke();
    }

    if (options?.denseReticulation) {
      ctx.lineWidth = 1.1;
      for (let y = 44; y < 234; y += 22) {
        ctx.beginPath();
        ctx.moveTo(16, y);
        ctx.quadraticCurveTo(256, y - 6, 498, y + 6);
        ctx.stroke();
      }
    }

    if (options?.pterostigma) {
      ctx.fillStyle = options.pterostigmaColor ?? "#1e293b";
      ctx.beginPath();
      ctx.roundRect(382, 24, 66, 22, 4);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}


/**
 * Generates an authentic hexagonal keratin-scute carapace texture for the Green Sea Turtle.
 */
export function createTurtleShellTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#263822";
    ctx.fillRect(0, 0, size, size);

    const drawScute = (cx: number, cy: number, rx: number, ry: number) => {
      const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, Math.max(rx, ry));
      grad.addColorStop(0, "#d4882a");
      grad.addColorStop(0.45, "#7d4b18");
      grad.addColorStop(0.85, "#3f5e24");
      grad.addColorStop(1, "#1e2e16");
      ctx.fillStyle = grad;
      ctx.strokeStyle = "#182412";
      ctx.lineWidth = 7;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        const px = cx + Math.cos(a) * rx;
        const py = cy + Math.sin(a) * ry;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = "rgba(244, 198, 96, 0.28)";
      ctx.lineWidth = 2;
      for (let r = 0; r < 12; r++) {
        const a = (r * Math.PI) / 6;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(a) * rx * 0.86, cy + Math.sin(a) * ry * 0.86);
        ctx.stroke();
      }
    };

    for (let i = 0; i < 5; i++) drawScute(256, 76 + i * 90, 58, 48);
    for (let i = 0; i < 4; i++) {
      drawScute(140, 118 + i * 90, 74, 52);
      drawScute(372, 118 + i * 90, 74, 52);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}


/**
 * Generates realistic mottled coral-terracotta chromatophore skin texture for the Common Octopus.
 */
export function createOctopusSkinTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, size);
    grad.addColorStop(0, "#9e3a2d");
    grad.addColorStop(0.5, "#bd4b36");
    grad.addColorStop(1, "#d46a4a");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    const rand = makeRand(777);
    const colors = [
      "rgba(245, 190, 140, 0.4)",
      "rgba(125, 38, 28, 0.42)",
      "rgba(215, 112, 74, 0.36)",
      "rgba(255, 224, 195, 0.28)",
    ];

    for (let i = 0; i < 600; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const r = 3 + rand() * 14;
      ctx.fillStyle = colors[Math.floor(rand() * colors.length)];
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}


/**
 * Creates a sculpted, cambered airfoil insect wing geometry (organic Bezier teardrop profile).
 */
export function createAirfoilWingGeometry(
  length: number,
  width: number,
  camber = 0.06
): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(
    length * 0.32,
    width * 0.52,
    length * 0.78,
    width * 0.46,
    length,
    width * 0.08
  );
  shape.bezierCurveTo(
    length * 1.03,
    -width * 0.14,
    length * 0.88,
    -width * 0.42,
    length * 0.62,
    -width * 0.48
  );
  shape.bezierCurveTo(
    length * 0.34,
    -width * 0.54,
    length * 0.12,
    -width * 0.28,
    0,
    -width * 0.06
  );
  shape.closePath();

  const geo = new THREE.ShapeGeometry(shape, 28);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const u = Math.max(0, Math.min(1, x / length));
    const v = Math.max(0, Math.min(1, (y + width * 0.55) / (width * 1.1)));
    uv.setXY(i, u, v);
    const zArch = Math.sin(u * Math.PI) * Math.sin(v * Math.PI) * camber;
    pos.setZ(i, zArch);
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Generates authentic Dolly Varden Trout (Salvelinus malma) skin texture:
 * olive-green dorsal back fading to silvery flanks and cream belly, speckled with luminous pink/red spots.
 */
export function createTroutSkinTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, size);
    grad.addColorStop(0, "#384d3a");
    grad.addColorStop(0.32, "#5c7563");
    grad.addColorStop(0.58, "#b7c4bd");
    grad.addColorStop(0.82, "#e8dfd2");
    grad.addColorStop(1, "#f4ede2");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    const rand = makeRand(5150);
    // Subtle dark dorsal mottling
    for (let i = 0; i < 180; i++) {
      ctx.fillStyle = "rgba(38, 56, 40, 0.25)";
      ctx.beginPath();
      ctx.ellipse(
        rand() * size,
        rand() * (size * 0.35),
        4 + rand() * 10,
        2 + rand() * 4,
        0,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }

    // Iconic Dolly Varden salmon-pink / crimson lateral spots (diagnostic of Salvelinus!)
    for (let i = 0; i < 130; i++) {
      const x = rand() * size;
      const y = size * 0.22 + rand() * (size * 0.45);
      const r = 3.5 + rand() * 4.5;
      ctx.fillStyle =
        rand() > 0.35 ? "rgba(225, 76, 98, 0.85)" : "rgba(248, 165, 130, 0.82)";
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}


/**
 * Generates warm organic grizzled brown bear pelage (fur) texture for Ursus arctos.
 */
export function createBearFurTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, size);
    grad.addColorStop(0, "#5c3b22");
    grad.addColorStop(0.5, "#6e4729");
    grad.addColorStop(1, "#452a16");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    const rand = makeRand(8842);
    for (let i = 0; i < 4200; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const len = 8 + rand() * 14;
      ctx.strokeStyle =
        rand() > 0.55
          ? "rgba(168, 124, 80, 0.28)"
          : rand() > 0.25
            ? "rgba(62, 38, 20, 0.35)"
            : "rgba(212, 178, 136, 0.18)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + (rand() - 0.5) * 4, y + len);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates warm honey-oak wood grain texture for the sunlit Naturalist Workbench tabletop.
 */
export function createWoodBenchTexture(): THREE.CanvasTexture {
  const w = 1024;
  const h = 512;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Warm honey-birch / light oak base
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#e3cca8");
    grad.addColorStop(0.5, "#d8bc92");
    grad.addColorStop(1, "#cfa97c");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    const rand = makeRand(31415);
    // Subtle organic wood grain fibers
    for (let i = 0; i < 240; i++) {
      const y = rand() * h;
      ctx.strokeStyle =
        rand() > 0.45
          ? "rgba(150, 108, 64, 0.14)"
          : "rgba(255, 244, 224, 0.18)";
      ctx.lineWidth = 1 + rand() * 3.2;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(
        w * 0.33,
        y + (rand() - 0.5) * 18,
        w * 0.66,
        y + (rand() - 0.5) * 18,
        w,
        y + (rand() - 0.5) * 10
      );
      ctx.stroke();
    }

    // Subtle plank join lines
    ctx.strokeStyle = "rgba(130, 92, 54, 0.16)";
    ctx.lineWidth = 2;
    for (const py of [128, 256, 384]) {
      ctx.beginPath();
      ctx.moveTo(0, py);
      ctx.lineTo(w, py);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates warm speckled natural cork mat texture for the central specimen tray.
 */
export function createCorkMatTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#c9a574";
    ctx.fillRect(0, 0, size, size);

    const rand = makeRand(9191);
    const tones = [
      "rgba(164, 122, 74, 0.42)",
      "rgba(226, 196, 152, 0.38)",
      "rgba(134, 96, 56, 0.34)",
      "rgba(240, 218, 182, 0.25)",
    ];
    for (let i = 0; i < 2200; i++) {
      ctx.fillStyle = tones[Math.floor(rand() * tones.length)];
      ctx.beginPath();
      ctx.ellipse(
        rand() * size,
        rand() * size,
        2 + rand() * 7,
        1.5 + rand() * 4,
        rand() * Math.PI,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates warm sunlit Venetian limewash plaster wall texture with organic tonal depth
 * and diagonal morning sunlight wash.
 */
export function createPlasterWallTexture(): THREE.CanvasTexture {
  const w = 1024;
  const h = 512;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Warm sunlit cream-to-soft-oat plaster gradient (brightest top-left near window)
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#f5f0e4");
    grad.addColorStop(0.42, "#ece5d7");
    grad.addColorStop(0.78, "#e3dac9");
    grad.addColorStop(1, "#d9cfbc");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Soft organic limewash brush clouds
    const rand = makeRand(6061);
    for (let i = 0; i < 160; i++) {
      const x = rand() * w;
      const y = rand() * h;
      const rx = 45 + rand() * 140;
      const ry = 25 + rand() * 70;
      ctx.fillStyle =
        rand() > 0.5
          ? "rgba(255, 252, 244, 0.14)"
          : "rgba(182, 168, 144, 0.08)";
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, (rand() - 0.5) * 0.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle warm sunlit diagonal morning rays washing across the plaster wall
    const rayGrad = ctx.createLinearGradient(0, 0, w * 0.72, h * 0.85);
    rayGrad.addColorStop(0, "rgba(255, 248, 232, 0.36)");
    rayGrad.addColorStop(0.45, "rgba(255, 246, 224, 0.14)");
    rayGrad.addColorStop(1, "rgba(255, 246, 224, 0)");
    ctx.fillStyle = rayGrad;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(w * 0.58, 0);
    ctx.lineTo(w * 0.84, h);
    ctx.lineTo(w * 0.12, h);
    ctx.closePath();
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates authentic Red-Eyed Tree Frog (Agalychnis callidryas) skin texture:
 * vibrant tropical leaf-green dorsum with electric-blue & golden-cream vertical flank bars.
 */
export function createFrogSkinTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Rich tropical green dorsal-to-ventral gradient
    const grad = ctx.createLinearGradient(0, 0, 0, size);
    grad.addColorStop(0, "#389e3c");
    grad.addColorStop(0.48, "#47b546");
    grad.addColorStop(0.68, "#2668c9"); // Electric blue flanks
    grad.addColorStop(0.84, "#e8ecc8"); // Soft cream belly
    grad.addColorStop(1, "#f2f0db");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // Authentic cream-yellow vertical flash stripes along the blue flanks
    ctx.fillStyle = "#f2e783";
    for (let x = 28; x < size; x += 52) {
      ctx.beginPath();
      ctx.roundRect(x, size * 0.58, 12, size * 0.22, 6);
      ctx.fill();
    }

    // Subtle moist dermal skin pores
    const rand = makeRand(3921);
    for (let i = 0; i < 420; i++) {
      ctx.fillStyle =
        rand() > 0.5
          ? "rgba(180, 245, 160, 0.16)"
          : "rgba(20, 72, 24, 0.14)";
      ctx.beginPath();
      ctx.arc(rand() * size, rand() * (size * 0.55), 1 + rand() * 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates realistic pelagic Great White Shark (Carcharodon carcharias) countershaded skin texture:
 * slate-blue-gray dorsal back jaggedly transitioning into bright chalky ventral white.
 */
export function createSharkSkinTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Dorsal pelagic slate-blue-gray
    const grad = ctx.createLinearGradient(0, 0, 0, size);
    grad.addColorStop(0, "#3c4b5c");
    grad.addColorStop(0.45, "#546577");
    grad.addColorStop(0.56, "#66788a");
    grad.addColorStop(0.62, "#eef1f4");
    grad.addColorStop(1, "#f7f9fa");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // Organic countershading jagged transition line along flanks
    const rand = makeRand(7123);
    ctx.fillStyle = "#eff2f5";
    ctx.beginPath();
    ctx.moveTo(0, size * 0.58);
    for (let x = 0; x <= size; x += 24) {
      ctx.lineTo(x, size * 0.56 + (rand() - 0.5) * 28);
    }
    ctx.lineTo(size, size);
    ctx.lineTo(0, size);
    ctx.closePath();
    ctx.fill();

    // Subtle dermal denticle micro-grain & healed ocean scars
    for (let i = 0; i < 700; i++) {
      ctx.fillStyle =
        rand() > 0.5
          ? "rgba(255, 255, 255, 0.08)"
          : "rgba(24, 34, 46, 0.1)";
      ctx.beginPath();
      ctx.arc(rand() * size, rand() * size, 0.8 + rand() * 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates an organic wet-visceral tissue bump & micro-vascular texture for
 * hyper-realistic 3D internal organs (myocardium, alveolar lung, hepatic lobes, mucosa).
 */
export function createOrganTissueTexture(
  kind: "vascular" | "alveolar" | "mucosa" | "neural" = "vascular"
): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const rand = makeRand(
      kind === "vascular"
        ? 9101
        : kind === "alveolar"
          ? 9202
          : kind === "mucosa"
            ? 9303
            : 9404
    );

    if (kind === "alveolar") {
      ctx.fillStyle = "#8a8a8a";
      ctx.fillRect(0, 0, size, size);
      // Polygonal secondary pulmonary lobule honeycomb
      for (let i = 0; i < 340; i++) {
        const x = rand() * size;
        const y = rand() * size;
        const r = 10 + rand() * 24;
        const grad = ctx.createRadialGradient(x, y, 2, x, y, r);
        grad.addColorStop(0, "#e6e6e6");
        grad.addColorStop(0.7, "#a4a4a4");
        grad.addColorStop(1, "#3d3d3d");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (kind === "mucosa") {
      ctx.fillStyle = "#7c7c7c";
      ctx.fillRect(0, 0, size, size);
      // Transverse pleated intestinal haustra & rugae folds
      for (let y = 0; y < size; y += 16) {
        const g = ctx.createLinearGradient(0, y, 0, y + 16);
        g.addColorStop(0, "#484848");
        g.addColorStop(0.45, "#d8d8d8");
        g.addColorStop(0.6, "#c8c8c8");
        g.addColorStop(1, "#484848");
        ctx.fillStyle = g;
        ctx.fillRect(0, y, size, 16);
      }
      for (let i = 0; i < 110; i++) {
        ctx.strokeStyle = "rgba(35,35,35,0.28)";
        ctx.lineWidth = 1.2 + rand() * 2.4;
        ctx.beginPath();
        const sx = rand() * size;
        const sy = rand() * size;
        ctx.moveTo(sx, sy);
        ctx.bezierCurveTo(
          sx + (rand() - 0.5) * 70,
          sy + (rand() - 0.5) * 55,
          sx + (rand() - 0.5) * 70,
          sy + (rand() - 0.5) * 55,
          sx + (rand() - 0.5) * 110,
          sy + (rand() - 0.5) * 90
        );
        ctx.stroke();
      }
    } else if (kind === "neural") {
      ctx.fillStyle = "#929292";
      ctx.fillRect(0, 0, size, size);
      // Deep winding cerebral sulci & raised cortical gyri
      for (let i = 0; i < 68; i++) {
        ctx.strokeStyle = i % 2 === 0 ? "#383838" : "#e2e2e2";
        ctx.lineWidth = 4 + rand() * 6;
        ctx.lineCap = "round";
        ctx.beginPath();
        const sx = rand() * size;
        const sy = rand() * size;
        ctx.moveTo(sx, sy);
        ctx.quadraticCurveTo(
          sx + (rand() - 0.5) * 120,
          sy + (rand() - 0.5) * 120,
          sx + (rand() - 0.5) * 170,
          sy + (rand() - 0.5) * 170
        );
        ctx.stroke();
      }
    } else {
      // Striated myocardial / visceral capillary relief
      ctx.fillStyle = "#848484";
      ctx.fillRect(0, 0, size, size);
      // Fine muscle fiber striations
      for (let i = 0; i < 420; i++) {
        ctx.strokeStyle =
          rand() > 0.5 ? "rgba(215,215,215,0.16)" : "rgba(42,42,42,0.16)";
        ctx.lineWidth = 1.2 + rand() * 1.6;
        const y = rand() * size;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.bezierCurveTo(
          size * 0.33,
          y + (rand() - 0.5) * 24,
          size * 0.66,
          y + (rand() - 0.5) * 24,
          size,
          y + (rand() - 0.5) * 18
        );
        ctx.stroke();
      }
      // Raised branching epicardial coronary arteries
      for (let i = 0; i < 42; i++) {
        let x = rand() * size;
        let y = rand() * size;
        let angle = rand() * Math.PI * 2;
        ctx.strokeStyle = "rgba(248,248,248,0.55)";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(x, y);
        for (let step = 0; step < 9; step++) {
          angle += (rand() - 0.5) * 0.85;
          x += Math.cos(angle) * 22;
          y += Math.sin(angle) * 22;
          ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates rich photorealistic wet-visceral color albedo maps with branching surface
 * capillaries, coronary vessels, pulmonary lobules, hepatic mottling, and cortical sulci.
 */
export function createOrganAlbedoTexture(
  kind: "heart" | "lung" | "liver" | "gut" | "brain" | "hemocyanin"
): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const seedMap = {
      heart: 6101,
      lung: 6202,
      liver: 6303,
      gut: 6404,
      brain: 6505,
      hemocyanin: 6606,
    };
    const rand = makeRand(seedMap[kind]);

    const drawCapillaries = (
      branches: number,
      mainColor: string,
      fineColor: string,
      maxWidth: number
    ) => {
      for (let i = 0; i < branches; i++) {
        let x = rand() * size;
        let y = rand() * size;
        let angle = rand() * Math.PI * 2;
        ctx.strokeStyle = mainColor;
        ctx.lineWidth = maxWidth * (0.65 + rand() * 0.55);
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(x, y);
        for (let step = 0; step < 10; step++) {
          angle += (rand() - 0.5) * 0.78;
          const nx = x + Math.cos(angle) * (16 + rand() * 14);
          const ny = y + Math.sin(angle) * (16 + rand() * 14);
          ctx.lineTo(nx, ny);
          if (step % 2 === 1) {
            // Fine bifurcation twig
            const bAngle = angle + (rand() > 0.5 ? 0.65 : -0.65);
            ctx.save();
            ctx.strokeStyle = fineColor;
            ctx.lineWidth = maxWidth * 0.35;
            ctx.beginPath();
            ctx.moveTo(nx, ny);
            ctx.lineTo(
              nx + Math.cos(bAngle) * 20,
              ny + Math.sin(bAngle) * 20
            );
            ctx.stroke();
            ctx.restore();
          }
          x = nx;
          y = ny;
        }
        ctx.stroke();
      }
    };

    if (kind === "heart") {
      const grad = ctx.createLinearGradient(0, 0, size, size);
      grad.addColorStop(0, "#7c1824");
      grad.addColorStop(0.5, "#9c2231");
      grad.addColorStop(1, "#6c131e");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);

      // Striated myocardial muscle fibers
      for (let i = 0; i < 480; i++) {
        ctx.strokeStyle =
          rand() > 0.45
            ? "rgba(185, 58, 72, 0.22)"
            : "rgba(72, 10, 18, 0.26)";
        ctx.lineWidth = 1.4;
        const y = rand() * size;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.quadraticCurveTo(size * 0.5, y + (rand() - 0.5) * 32, size, y);
        ctx.stroke();
      }
      // Subtle pale-yellow epicardial fat marbling along coronary grooves
      for (let i = 0; i < 16; i++) {
        ctx.strokeStyle = "rgba(235, 198, 128, 0.16)";
        ctx.lineWidth = 5 + rand() * 6;
        ctx.beginPath();
        const sx = rand() * size;
        const sy = rand() * size;
        ctx.moveTo(sx, sy);
        ctx.quadraticCurveTo(sx + 40, sy + 60, sx + 95, sy + 110);
        ctx.stroke();
      }
      // Arterial coronary tree + dark venous coronary tributaries
      drawCapillaries(28, "rgba(225, 42, 62, 0.72)", "rgba(245, 76, 92, 0.48)", 2.8);
      drawCapillaries(18, "rgba(56, 36, 92, 0.52)", "rgba(78, 56, 125, 0.35)", 2.2);
    } else if (kind === "lung") {
      ctx.fillStyle = "#ce7985";
      ctx.fillRect(0, 0, size, size);
      // Polygonal secondary pulmonary lobules with dark septal lines
      for (let i = 0; i < 360; i++) {
        const x = rand() * size;
        const y = rand() * size;
        const r = 10 + rand() * 22;
        const g = ctx.createRadialGradient(x, y, 2, x, y, r);
        g.addColorStop(0, "rgba(238, 166, 176, 0.58)");
        g.addColorStop(0.75, "rgba(196, 106, 120, 0.42)");
        g.addColorStop(1, "rgba(120, 52, 68, 0.48)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      drawCapillaries(26, "rgba(168, 42, 64, 0.38)", "rgba(210, 74, 94, 0.25)", 1.8);
    } else if (kind === "liver") {
      const grad = ctx.createLinearGradient(0, 0, size, size);
      grad.addColorStop(0, "#5e221b");
      grad.addColorStop(0.5, "#742e25");
      grad.addColorStop(1, "#4e1b15");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
      // Fine hepatic lobule stippling
      for (let i = 0; i < 950; i++) {
        ctx.fillStyle =
          rand() > 0.5 ? "rgba(148, 66, 52, 0.2)" : "rgba(56, 16, 12, 0.24)";
        ctx.beginPath();
        ctx.arc(rand() * size, rand() * size, 2 + rand() * 5, 0, Math.PI * 2);
        ctx.fill();
      }
      drawCapillaries(22, "rgba(122, 34, 38, 0.42)", "rgba(92, 24, 30, 0.28)", 1.8);
    } else if (kind === "gut") {
      ctx.fillStyle = "#b88773";
      ctx.fillRect(0, 0, size, size);
      // Haustral mucosal bands
      for (let y = 0; y < size; y += 18) {
        const g = ctx.createLinearGradient(0, y, 0, y + 18);
        g.addColorStop(0, "rgba(128, 82, 66, 0.38)");
        g.addColorStop(0.5, "rgba(222, 178, 158, 0.36)");
        g.addColorStop(1, "rgba(128, 82, 66, 0.38)");
        ctx.fillStyle = g;
        ctx.fillRect(0, y, size, 18);
      }
      // Fine mesenteric capillary beds wrapping the gut wall
      drawCapillaries(30, "rgba(182, 46, 56, 0.46)", "rgba(205, 72, 82, 0.3)", 1.6);
    } else if (kind === "brain") {
      ctx.fillStyle = "#e2bfb4";
      ctx.fillRect(0, 0, size, size);
      // Winding pial sulci grooves
      for (let i = 0; i < 72; i++) {
        ctx.strokeStyle =
          i % 2 === 0 ? "rgba(138, 72, 68, 0.48)" : "rgba(248, 222, 212, 0.52)";
        ctx.lineWidth = 4 + rand() * 5;
        ctx.lineCap = "round";
        ctx.beginPath();
        const sx = rand() * size;
        const sy = rand() * size;
        ctx.moveTo(sx, sy);
        ctx.quadraticCurveTo(
          sx + (rand() - 0.5) * 110,
          sy + (rand() - 0.5) * 110,
          sx + (rand() - 0.5) * 160,
          sy + (rand() - 0.5) * 160
        );
        ctx.stroke();
      }
      drawCapillaries(24, "rgba(188, 48, 62, 0.45)", "rgba(212, 84, 96, 0.3)", 1.3);
    } else {
      // Copper-rich hemocyanin myocardium (Octopus / Scorpion)
      const grad = ctx.createLinearGradient(0, 0, size, size);
      grad.addColorStop(0, "#1c638c");
      grad.addColorStop(0.5, "#2682b2");
      grad.addColorStop(1, "#164e70");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
      drawCapillaries(28, "rgba(56, 189, 248, 0.55)", "rgba(125, 211, 252, 0.35)", 2.2);
      drawCapillaries(16, "rgba(18, 48, 76, 0.45)", "rgba(28, 72, 108, 0.3)", 1.8);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Royal Bengal Tiger tawny-ochre pelage with irregular vertical black stripes and creamy belly.
 */
export function createTigerFurTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 512;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const rand = makeRand(7701);
    const base = ctx.createLinearGradient(0, 0, w, 0);
    base.addColorStop(0, "#d46c1c");
    base.addColorStop(0.28, "#e38226");
    base.addColorStop(0.5, "#f4e6d0"); // creamy ventral belly
    base.addColorStop(0.72, "#e38226");
    base.addColorStop(1, "#d46c1c");
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);

    // Organic tapered irregular black vertical tiger stripes wrapping flanks & dorsum
    for (let i = 0; i < 16; i++) {
      const yBase = (i / 16) * h + (rand() - 0.5) * 14;
      const thick = 8 + rand() * 14;
      ctx.fillStyle = "#191512";
      // Left & right dorsal bands stopping before creamy belly
      for (const side of [0, 1]) {
        ctx.beginPath();
        const x0 = side === 0 ? 0 : w;
        const xTip = side === 0 ? w * (0.34 + rand() * 0.1) : w * (0.66 - rand() * 0.1);
        ctx.moveTo(x0, yBase - thick * 0.5);
        ctx.quadraticCurveTo(
          (x0 + xTip) * 0.5,
          yBase + (rand() - 0.5) * 26,
          xTip,
          yBase + (rand() - 0.5) * 14
        );
        ctx.quadraticCurveTo(
          (x0 + xTip) * 0.5,
          yBase + thick + (rand() - 0.5) * 22,
          x0,
          yBase + thick * 0.5
        );
        ctx.closePath();
        ctx.fill();
      }
    }

    // Fine directional fur grain strokes
    for (let i = 0; i < 3200; i++) {
      const x = rand() * w;
      const y = rand() * h;
      ctx.strokeStyle =
        rand() > 0.5 ? "rgba(255,232,190,0.14)" : "rgba(24,14,8,0.14)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + (rand() - 0.5) * 4, y + 7 + rand() * 7);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

/**
 * King Cobra imbricate olive-bronze keratin diamond scales with pale cream chevron bands.
 */
export function createCobraScaleTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 512;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#565a34";
    ctx.fillRect(0, 0, w, h);

    // Subtle pale golden chevron bands along the snake's length
    for (let b = 0; b < 14; b++) {
      const y = (b / 14) * h;
      ctx.fillStyle = "rgba(222, 206, 148, 0.34)";
      ctx.fillRect(0, y, w, 10);
    }

    // Overlapping diamond keratin scales
    const cols = 24;
    const rows = 32;
    const cw = w / cols;
    const ch = h / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = (c + (r % 2 === 0 ? 0 : 0.5)) * cw;
        const cy = r * ch;
        ctx.fillStyle =
          (r + c) % 3 === 0
            ? "rgba(62, 66, 36, 0.65)"
            : "rgba(96, 98, 54, 0.55)";
        ctx.strokeStyle = "rgba(26, 28, 16, 0.55)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(cx, cy - ch * 0.55);
        ctx.lineTo(cx + cw * 0.52, cy);
        ctx.lineTo(cx, cy + ch * 0.55);
        ctx.lineTo(cx - cw * 0.52, cy);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 6);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Bottlenose Dolphin sleek countershaded slate-blue dorsal skin fading to pearl-silver ventrum.
 */
export function createDolphinSkinTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 512;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const rand = makeRand(8802);
    const grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, "#506478");
    grad.addColorStop(0.24, "#6c8194");
    grad.addColorStop(0.45, "#cfd9e2");
    grad.addColorStop(0.55, "#dde5ec");
    grad.addColorStop(0.76, "#6c8194");
    grad.addColorStop(1, "#506478");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle organic marine mottling & delicate hydrodynamic rake marks
    for (let i = 0; i < 380; i++) {
      ctx.fillStyle =
        rand() > 0.5 ? "rgba(255,255,255,0.06)" : "rgba(30,45,62,0.07)";
      ctx.beginPath();
      ctx.ellipse(
        rand() * w,
        rand() * h,
        6 + rand() * 18,
        3 + rand() * 8,
        rand() * Math.PI,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Giant Freshwater Prawn (Macrobrachium rosenbergii) iridescent teal-blue & amber mottled calcified carapace.
 */
export function createPrawnShellTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 512;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const rand = makeRand(8903);
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#245c72");
    grad.addColorStop(0.45, "#3a7f8c");
    grad.addColorStop(0.78, "#588b82");
    grad.addColorStop(1, "#847858");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle dark segmental bands + iridescent mineral speckles
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = "rgba(18, 42, 58, 0.28)";
      ctx.fillRect(0, i * 84 + 34, w, 12);
    }
    for (let i = 0; i < 1200; i++) {
      ctx.fillStyle =
        rand() > 0.6
          ? "rgba(125, 220, 232, 0.22)"
          : rand() > 0.3
            ? "rgba(232, 188, 102, 0.18)"
            : "rgba(18, 36, 48, 0.25)";
      ctx.beginPath();
      ctx.arc(rand() * w, rand() * h, 1 + rand() * 2.8, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Rui Fish (Labeo rohita) authentic shimmering cycloid scales with dark bluish-olive back,
 * silvery-rose flanks, scalloped crescent scale rims, and pearlescent belly.
 */
export function createRuiScaleTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 512;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, "#2f4a44");
    grad.addColorStop(0.2, "#5b7c74");
    grad.addColorStop(0.32, "#aebfb9");
    grad.addColorStop(0.45, "#e2e6e1");
    grad.addColorStop(0.5, "#f0efe8");
    grad.addColorStop(0.55, "#e2e6e1");
    grad.addColorStop(0.68, "#aebfb9");
    grad.addColorStop(0.8, "#5b7c74");
    grad.addColorStop(1, "#2f4a44");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    const rose = ctx.createLinearGradient(0, 0, w, 0);
    rose.addColorStop(0.22, "rgba(185, 118, 116, 0)");
    rose.addColorStop(0.32, "rgba(196, 128, 126, 0.22)");
    rose.addColorStop(0.42, "rgba(185, 118, 116, 0)");
    rose.addColorStop(0.58, "rgba(185, 118, 116, 0)");
    rose.addColorStop(0.68, "rgba(196, 128, 126, 0.22)");
    rose.addColorStop(0.78, "rgba(185, 118, 116, 0)");
    ctx.fillStyle = rose;
    ctx.fillRect(0, 0, w, h);

    // Overlapping scalloped cycloid scales
    const cols = 22;
    const rows = 28;
    const cw = w / cols;
    const ch = h / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = (c + (r % 2 === 0 ? 0 : 0.5)) * cw;
        const cy = r * ch;
        ctx.strokeStyle = "rgba(38, 52, 48, 0.42)";
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.arc(cx, cy, cw * 0.54, 0.15 * Math.PI, 0.85 * Math.PI);
        ctx.stroke();

        ctx.strokeStyle = "rgba(255, 255, 255, 0.34)";
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.arc(cx, cy - 1.5, cw * 0.4, 0.22 * Math.PI, 0.78 * Math.PI);
        ctx.stroke();
      }
    }

    // Complete lateral line pore row along both flanks
    [w * 0.27, w * 0.73].forEach((lx) => {
      ctx.strokeStyle = "rgba(42, 62, 58, 0.55)";
      ctx.lineWidth = 2.2;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(lx, h * 0.12);
      ctx.lineTo(lx, h * 0.88);
      ctx.stroke();
      ctx.setLineDash([]);
    });
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Freshwater Hydra (Hydra vulgaris) translucent greenish-ochre cellular ectoderm texture.
 */
export function createHydraTissueTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const rand = makeRand(5521);
    const grad = ctx.createLinearGradient(0, 0, 0, size);
    grad.addColorStop(0, "#689e64");
    grad.addColorStop(0.55, "#8ab36a");
    grad.addColorStop(1, "#a6b87c");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    for (let i = 0; i < 480; i++) {
      ctx.fillStyle =
        rand() > 0.45
          ? "rgba(210, 240, 175, 0.2)"
          : "rgba(48, 86, 44, 0.18)";
      ctx.beginPath();
      ctx.arc(rand() * size, rand() * size, 2 + rand() * 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

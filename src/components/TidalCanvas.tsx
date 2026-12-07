"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

interface LangTileSpec {
  symbol: string;
  tag: string;
  accent: string;
  ink: string;
  pos: [number, number, number];
  rot: [number, number, number];
  speed: number;
  phase: number;
  scale: number;
}

const LANG_TILES: LangTileSpec[] = [
  {
    symbol: "C++",
    tag: "SYSTEMS",
    accent: "#7DA3BB",
    ink: "#16212A",
    pos: [-6.8, 3.2, -3.4],
    rot: [0.18, 0.34, -0.1],
    speed: 0.45,
    phase: 0.0,
    scale: 0.86,
  },
  {
    symbol: "C#",
    tag: ".NET / OOP",
    accent: "#B0AEC6",
    ink: "#1D1B2A",
    pos: [-6.9, -2.9, -3.8],
    rot: [-0.14, 0.3, 0.12],
    speed: 0.38,
    phase: 1.1,
    scale: 0.84,
  },
  {
    symbol: "C",
    tag: "CORE",
    accent: "#DDAD95",
    ink: "#2A1B14",
    pos: [-0.4, 3.85, -4.4],
    rot: [0.22, -0.18, 0.06],
    speed: 0.5,
    phase: 2.2,
    scale: 0.78,
  },
  {
    symbol: "TS",
    tag: "TYPESCRIPT",
    accent: "#7DA3BB",
    ink: "#16212A",
    pos: [6.8, 3.3, -3.6],
    rot: [0.16, -0.35, 0.1],
    speed: 0.42,
    phase: 3.1,
    scale: 0.84,
  },
  {
    symbol: "JS",
    tag: "WEB",
    accent: "#D8B68A",
    ink: "#291F12",
    pos: [6.9, -2.85, -3.8],
    rot: [-0.18, -0.3, -0.08],
    speed: 0.4,
    phase: 4.0,
    scale: 0.82,
  },
  {
    symbol: "Py",
    tag: "PYTHON",
    accent: "#9EB7A8",
    ink: "#17241D",
    pos: [0.6, -3.65, -4.2],
    rot: [-0.2, 0.14, -0.1],
    speed: 0.46,
    phase: 5.0,
    scale: 0.78,
  },
  {
    symbol: "{ }",
    tag: "NEXT / 3D",
    accent: "#E7DFDA",
    ink: "#1F2430",
    pos: [-4.6, 0.4, -5.6],
    rot: [0.1, 0.25, 0.05],
    speed: 0.34,
    phase: 1.7,
    scale: 0.72,
  },
  {
    symbol: "</>",
    tag: "GSAP",
    accent: "#DDAD95",
    ink: "#2A1B14",
    pos: [4.8, 0.2, -5.6],
    rot: [-0.12, -0.22, -0.06],
    speed: 0.36,
    phase: 3.8,
    scale: 0.72,
  },
];

function createTileTexture(spec: LangTileSpec): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  // Soft studio ceramic card base
  ctx.fillStyle = "#F8F5F3";
  ctx.fillRect(0, 0, size, size);

  // Subtle top pastel accent wash
  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, spec.accent);
  grad.addColorStop(0.55, "#F8F5F3");
  grad.addColorStop(1, "#EDE5E0");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Crisp inner editorial frame
  ctx.strokeStyle = "rgba(31, 36, 48, 0.14)";
  ctx.lineWidth = 6;
  ctx.strokeRect(24, 24, size - 48, size - 48);

  // Top-left accent dot
  ctx.fillStyle = spec.accent;
  ctx.beginPath();
  ctx.arc(64, 68, 12, 0, Math.PI * 2);
  ctx.fill();

  // Top-right micro tag
  ctx.fillStyle = "rgba(31, 36, 48, 0.52)";
  ctx.font = "500 26px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  ctx.fillText(spec.tag, size - 52, 68);

  // Main bold programming language symbol
  ctx.fillStyle = spec.ink;
  ctx.font = "700 176px Inter, system-ui, -apple-system, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(spec.symbol, size / 2, size / 2 + 16);

  // Subtle bottom hairline
  ctx.fillStyle = "rgba(31, 36, 48, 0.14)";
  ctx.fillRect(54, size - 68, size - 108, 3);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export default function TidalCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const aura1Ref = useRef<HTMLDivElement>(null);
  const aura2Ref = useRef<HTMLDivElement>(null);
  const aura3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 820 ? 1.5 : 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      38,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 11);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;

    const ambientLight = new THREE.AmbientLight(0xfffaf6, 0.9);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfff1e6, 1.35);
    keyLight.position.set(6, 7, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x7da3bb, 0.85);
    rimLight.position.set(-7, -3, 5);
    scene.add(rimLight);

    // Constellation root group
    const constellation = new THREE.Group();
    scene.add(constellation);

    // Build 8 sculpted 3D programming language tiles
    const tileGeometry = new THREE.BoxGeometry(1.48, 1.48, 0.16);
    const createdTextures: THREE.Texture[] = [];
    const createdMaterials: THREE.Material[] = [];

    const tileMeshes = LANG_TILES.map((spec) => {
      const faceTex = createTileTexture(spec);
      createdTextures.push(faceTex);

      const sideMat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(spec.accent),
        roughness: 0.32,
        metalness: 0.12,
        clearcoat: 0.65,
        transparent: true,
        opacity: 0.86,
      });

      const faceMat = new THREE.MeshPhysicalMaterial({
        map: faceTex,
        roughness: 0.26,
        metalness: 0.04,
        clearcoat: 0.72,
        clearcoatRoughness: 0.2,
        transparent: true,
        opacity: 0.88,
      });

      createdMaterials.push(sideMat, faceMat);

      const mesh = new THREE.Mesh(tileGeometry, [
        sideMat,
        sideMat,
        sideMat,
        sideMat,
        faceMat,
        faceMat,
      ]);

      mesh.position.set(...spec.pos);
      mesh.rotation.set(...spec.rot);
      mesh.scale.setScalar(spec.scale);
      constellation.add(mesh);

      return { mesh, spec, sideMat, faceMat };
    });

    // Subtle architectural 3D orbital rings behind the constellation
    const ring1Geo = new THREE.TorusGeometry(4.4, 0.01, 12, 140);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#7DA3BB"),
      transparent: true,
      opacity: 0.26,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.position.set(0, 0, -3.2);
    ring1.rotation.set(Math.PI * 0.42, 0.18, 0);
    constellation.add(ring1);

    // Delicate constellation connector lines between language nodes
    const linePairs: [number, number][] = [
      [0, 2],
      [0, 6],
      [1, 6],
      [2, 3],
      [3, 7],
      [4, 7],
      [5, 6],
      [5, 7],
    ];
    const linePositions = new Float32Array(linePairs.length * 6);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute("position", new THREE.BufferAttribute(linePositions, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: new THREE.Color("#7DA3BB"),
      transparent: true,
      opacity: 0.22,
    });
    const connectors = new THREE.LineSegments(lineGeo, lineMat);
    constellation.add(connectors);

    // Floating coastal pastel depth particles
    const particleCount = 88;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const palette = [
      new THREE.Color("#DDAD95"),
      new THREE.Color("#B0AEC6"),
      new THREE.Color("#7DA3BB"),
      new THREE.Color("#9EB7A8"),
    ];
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 19;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 3;
      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.08,
      vertexColors: true,
      transparent: true,
      opacity: 0.5,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let scrollProgress = 0;
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;

    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastScrollY;
      lastScrollY = y;
      scrollVelocity = Math.max(-40, Math.min(40, scrollVelocity + delta * 0.14));

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollProgress = Math.min(1, Math.max(0, y / maxScroll));
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    onScroll();

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;
      scrollVelocity *= 0.92;

      const isMobile = window.innerWidth < 820;

      // Scroll-reactive coastal editorial aura blobs
      if (aura1Ref.current && aura2Ref.current && aura3Ref.current && !prefersReducedMotion) {
        const s = scrollProgress;
        aura1Ref.current.style.transform = `translate3d(${-10 + Math.sin(s * 6.28) * 18}vw, ${-8 + s * 28}vh, 0) scale(${1 + Math.sin(s * 3.14) * 0.18})`;
        aura2Ref.current.style.transform = `translate3d(${14 - Math.cos(s * 6.28) * 20}vw, ${18 - s * 24}vh, 0) scale(${1.05 + Math.cos(s * 4) * 0.15})`;
        aura3Ref.current.style.transform = `translate3d(${Math.sin(s * 9.4) * 15}vw, ${-14 + Math.cos(s * 5) * 18}vh, 0) scale(${0.95 + s * 0.25})`;
      }

      // Tilt entire 3D language constellation with mouse & scroll momentum
      constellation.rotation.y += (pointer.x * 0.18 - constellation.rotation.y) * 0.06;
      constellation.rotation.x += (-pointer.y * 0.12 - constellation.rotation.x) * 0.06;

      // Soft editorial depth in Hero (never clashing with typography), subtle in middle, gentle return at bottom
      const heroFactor = Math.max(0, 1 - scrollProgress * 6.5);
      const targetOpacity = isMobile
        ? heroFactor * 0.26 + 0.06
        : scrollProgress < 0.16
          ? 0.48
          : scrollProgress > 0.78
            ? 0.36
            : 0.14;

      const spread = 1 + scrollProgress * 1.45;
      const mobileScale = isMobile ? 0.52 : 1;

      tileMeshes.forEach(({ mesh, spec, sideMat, faceMat }, idx) => {
        const [bx, by, bz] = spec.pos;
        const bobY = prefersReducedMotion ? 0 : Math.sin(t * spec.speed + spec.phase) * 0.24;
        const bobX = prefersReducedMotion ? 0 : Math.cos(t * spec.speed * 0.7 + spec.phase) * 0.14;

        mesh.position.set(
          bx * (isMobile ? 0.46 : 1) * spread + bobX,
          by * (isMobile ? 0.72 : 1) + bobY + scrollProgress * (idx % 2 === 0 ? 1.8 : -1.4),
          bz - scrollProgress * 2.2
        );

        if (!prefersReducedMotion) {
          mesh.rotation.x = spec.rot[0] + Math.sin(t * 0.5 + spec.phase) * 0.16 + scrollVelocity * 0.008;
          mesh.rotation.y = spec.rot[1] + Math.cos(t * 0.42 + spec.phase) * 0.28 + scrollProgress * 2.4;
          mesh.rotation.z = spec.rot[2] + Math.sin(t * 0.35 + spec.phase) * 0.08;
        }

        mesh.scale.setScalar(spec.scale * mobileScale);
        sideMat.opacity += (targetOpacity - sideMat.opacity) * 0.08;
        faceMat.opacity += (targetOpacity - faceMat.opacity) * 0.08;
      });

      // Update connector line endpoints to follow moving 3D language tiles
      const posAttr = lineGeo.getAttribute("position") as THREE.BufferAttribute;
      linePairs.forEach(([a, b], i) => {
        const pa = tileMeshes[a].mesh.position;
        const pb = tileMeshes[b].mesh.position;
        posAttr.setXYZ(i * 2, pa.x, pa.y, pa.z);
        posAttr.setXYZ(i * 2 + 1, pb.x, pb.y, pb.z);
      });
      posAttr.needsUpdate = true;
      lineMat.opacity += (targetOpacity * 0.26 - lineMat.opacity) * 0.08;

      ring1.rotation.z = (prefersReducedMotion ? 0 : t * 0.08) + scrollProgress * Math.PI;
      ring1Mat.opacity += (targetOpacity * 0.32 - ring1Mat.opacity) * 0.08;

      if (!prefersReducedMotion) {
        particles.rotation.y = t * 0.02 + scrollProgress * 1.1;
        particles.position.y = (scrollProgress - 0.5) * 4.5;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      tileGeometry.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      createdTextures.forEach((tex) => tex.dispose());
      createdMaterials.forEach((mat) => mat.dispose());
      envTexture.dispose();
      pmremGenerator.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <>
      {/* Scroll-reactive coastal editorial aura background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div
          ref={aura1Ref}
          className="absolute -top-32 left-[8%] h-[520px] w-[520px] rounded-full bg-[#DDAD95]/32 blur-[110px] will-change-transform"
        />
        <div
          ref={aura2Ref}
          className="absolute top-[28%] right-[4%] h-[560px] w-[560px] rounded-full bg-[#7DA3BB]/28 blur-[120px] will-change-transform"
        />
        <div
          ref={aura3Ref}
          className="absolute bottom-[-12%] left-[32%] h-[480px] w-[480px] rounded-full bg-[#B0AEC6]/28 blur-[110px] will-change-transform"
        />
      </div>

      {/* Real-time Three.js 3D Programming Language Constellation */}
      <div
        ref={containerRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      />
    </>
  );
}

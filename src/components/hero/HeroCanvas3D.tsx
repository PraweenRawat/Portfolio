import { useEffect, useRef } from 'react';
import { useIsDesktop, useReducedMotion } from '../../hooks/usePortfolioMedia';
import type { HeroVisualMode } from '../../types/portfolio';

interface HeroCanvas3DProps {
  mode: HeroVisualMode;
  isStationActive: boolean;
  highWireframe: boolean;
}

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface Edge {
  a: number;
  b: number;
  accent?: boolean;
}

interface Particle {
  u: number;
  v: number;
  speed: number;
  layer: number;
}

function lossFunction(x: number, z: number): number {
  // Multi-well non-convex loss surface scaled nicely into [-1.2, 1.2]
  const bowl = 0.22 * (x * x + z * z);
  const w1 = -0.85 * Math.exp(-((x - 0.58) ** 2 + (z - 0.42) ** 2) / 0.32);
  const w2 = -0.58 * Math.exp(-((x + 0.65) ** 2 + (z + 0.48) ** 2) / 0.36);
  const saddle = 0.16 * Math.sin(x * 2.4) * Math.cos(z * 2.1);
  return bowl + w1 + w2 + saddle;
}

function buildLossSurface(density: number) {
  const nodes: Vec3[] = [];
  const edges: Edge[] = [];
  const minCoords = [
    { x: 0.58, z: 0.42 },
    { x: -0.65, z: -0.48 },
  ];

  for (let i = 0; i < density; i++) {
    const u = (i / (density - 1)) * 2 - 1;
    for (let j = 0; j < density; j++) {
      const v = (j / (density - 1)) * 2 - 1;
      const x = u * 1.45;
      const z = v * 1.45;
      const y = lossFunction(x, z) * 1.2;
      nodes.push({ x, y, z });

      const idx = i * density + j;
      const nearWell = minCoords.some((m) => Math.hypot(x - m.x, z - m.z) < 0.34);

      if (i + 1 < density) {
        edges.push({ a: idx, b: (i + 1) * density + j, accent: nearWell });
      }
      if (j + 1 < density) {
        edges.push({ a: idx, b: i * density + (j + 1), accent: nearWell });
      }
    }
  }

  return { nodes, edges };
}

function buildVectorClusters() {
  const nodes: Vec3[] = [];
  const edges: Edge[] = [];
  const centroids: Vec3[] = [
    { x: -0.78, y: -0.45, z: 0.55 },
    { x: 0.72, y: -0.35, z: -0.52 },
    { x: -0.32, y: 0.68, z: -0.48 },
    { x: 0.56, y: 0.54, z: 0.64 },
  ];

  // Deterministic pseudo-random helper
  const prng = (seed: number) => {
    const x = Math.sin(seed * 91.731) * 43758.5453;
    return x - Math.floor(x);
  };

  centroids.forEach((c, cIdx) => {
    const centroidIndex = nodes.length;
    nodes.push({ ...c });

    const pointsPerCluster = 16;
    const clusterIndices: number[] = [];
    for (let k = 0; k < pointsPerCluster; k++) {
      const seed = cIdx * 100 + k + 1;
      const theta = prng(seed) * Math.PI * 2;
      const phi = Math.acos(2 * prng(seed + 0.5) - 1);
      const r = 0.22 + prng(seed + 0.9) * 0.36;
      const idx = nodes.length;
      nodes.push({
        x: c.x + r * Math.sin(phi) * Math.cos(theta),
        y: c.y + r * Math.sin(phi) * Math.sin(theta),
        z: c.z + r * Math.cos(phi),
      });
      clusterIndices.push(idx);
      edges.push({ a: centroidIndex, b: idx, accent: k < 3 });
    }

    // k-NN ring links inside cluster
    for (let i = 0; i < clusterIndices.length; i++) {
      const a = clusterIndices[i];
      const b = clusterIndices[(i + 1) % clusterIndices.length];
      const cNext = clusterIndices[(i + 3) % clusterIndices.length];
      edges.push({ a, b, accent: false });
      if (i % 2 === 0) edges.push({ a, b: cNext, accent: false });
    }
  });

  // Sparse topological bridge edges between cluster centroids
  edges.push({ a: 0, b: 17, accent: true });
  edges.push({ a: 17, b: 34, accent: true });
  edges.push({ a: 34, b: 51, accent: true });
  edges.push({ a: 51, b: 0, accent: true });

  return { nodes, edges, centroidCount: centroids.length, pointsPerCluster: 16 };
}

function buildAttentionDag() {
  const nodes: Vec3[] = [];
  const edges: Edge[] = [];
  const layers = [
    { x: -1.25, count: 4, spread: 0.72 },
    { x: -0.42, count: 6, spread: 0.95 },
    { x: 0.42, count: 6, spread: 0.95 },
    { x: 1.25, count: 3, spread: 0.55 },
  ];

  const layerNodeIndices: number[][] = [];

  layers.forEach((layer, lIdx) => {
    const indices: number[] = [];
    for (let i = 0; i < layer.count; i++) {
      const angle = (i / layer.count) * Math.PI * 2 + lIdx * 0.35;
      const row = layer.count === 1 ? 0 : (i / (layer.count - 1)) * 2 - 1;
      const idx = nodes.length;
      nodes.push({
        x: layer.x,
        y: row * layer.spread,
        z: Math.sin(angle) * 0.48,
      });
      indices.push(idx);
    }
    layerNodeIndices.push(indices);
  });

  for (let l = 0; l < layerNodeIndices.length - 1; l++) {
    const from = layerNodeIndices[l];
    const to = layerNodeIndices[l + 1];
    from.forEach((a, aIdx) => {
      to.forEach((b, bIdx) => {
        // Sparse structured attention connectivity
        if ((aIdx + bIdx + l) % 2 === 0 || bIdx === aIdx % to.length) {
          edges.push({
            a,
            b,
            accent: (aIdx + bIdx) % 5 === 0,
          });
        }
      });
    });
  }

  return { nodes, edges };
}

export function HeroCanvas3D({ mode, isStationActive, highWireframe }: HeroCanvas3DProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const modeRef = useRef<HeroVisualMode>(mode);
  const sweepProgressRef = useRef(0);
  const isDesktop = useIsDesktop();
  const reducedMotion = useReducedMotion();
  const isInViewportRef = useRef(true);

  useEffect(() => {
    if (modeRef.current !== mode) {
      modeRef.current = mode;
      sweepProgressRef.current = 1;
    }
  }, [mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const surfaceDense = buildLossSurface(highWireframe ? 18 : 14);
    const clusters = buildVectorClusters();
    const dag = buildAttentionDag();

    // Optimizer descent particles for Loss Surface
    const lossParticles: Particle[] = Array.from({ length: 14 }, (_, idx) => ({
      u: Math.cos(idx * 1.1) * 1.15,
      v: Math.sin(idx * 1.4) * 1.15,
      speed: 0.012 + (idx % 4) * 0.004,
      layer: idx,
    }));

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let rotY = -0.58;
    let rotX = 0.44;
    let targetTiltX = 0;
    let targetTiltY = 0;
    let dragging = false;
    let lastPointerX = 0;
    let lastPointerY = 0;
    const assemblyStart = performance.now();
    let lastFrameTime = assemblyStart;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(300, rect.width);
      height = Math.max(260, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
    };

    const project = (p: Vec3, rX: number, rY: number, scaleFactor: number) => {
      const cosY = Math.cos(rY);
      const sinY = Math.sin(rY);
      const cosX = Math.cos(rX);
      const sinX = Math.sin(rX);

      // Rotate around Y
      const x1 = p.x * cosY - p.z * sinY;
      const z1 = p.x * sinY + p.z * cosY;

      // Rotate around X
      const y2 = p.y * cosX - z1 * sinX;
      const z2 = p.y * sinX + z1 * cosX;

      const camDist = 4.2;
      const perspective = camDist / (camDist + z2);
      const centerX = isDesktop ? width * 0.64 : width * 0.5;
      const centerY = isDesktop ? height * 0.5 : height * 0.56;

      return {
        sx: centerX + x1 * scaleFactor * perspective,
        sy: centerY + y2 * scaleFactor * perspective,
        depth: z2,
        scale: perspective,
      };
    };

    const renderFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
      lastFrameTime = now;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      if (!dragging && !reducedMotion) {
        rotY += dt * 0.16;
      }

      const activeRotY = rotY + targetTiltY * 0.22;
      const activeRotX = rotX + targetTiltX * 0.14;
      const scaleFactor = Math.min(width, height) * (isDesktop ? 0.3 : 0.34);

      const assemblyT = reducedMotion ? 1 : Math.min(1, (now - assemblyStart) / 900);
      const easedAssembly = 1 - (1 - assemblyT) ** 3;

      const currentMode = modeRef.current;
      const activeModel =
        currentMode === 'loss-surface'
          ? surfaceDense
          : currentMode === 'vector-clusters'
            ? clusters
            : dag;

      // Project nodes with optional entry particle scatter -> convergence
      const projected = activeModel.nodes.map((node, i) => {
        const scatter = 1 - easedAssembly;
        const p: Vec3 =
          scatter > 0.001
            ? {
                x: node.x + Math.sin(i * 13.7) * 1.4 * scatter,
                y: node.y + Math.cos(i * 7.3) * 1.4 * scatter,
                z: node.z + Math.sin(i * 5.1) * 1.4 * scatter,
              }
            : node;
        return project(p, activeRotX, activeRotY, scaleFactor);
      });

      // Subtle outer-edge chromatic aberration on desktop wireframe passes
      if (isDesktop && !reducedMotion) {
        ctx.lineWidth = 0.8;
        ctx.strokeStyle = 'rgba(255, 90, 54, 0.12)';
        ctx.beginPath();
        for (let i = 0; i < activeModel.edges.length; i += 2) {
          const e = activeModel.edges[i];
          const pa = projected[e.a];
          const pb = projected[e.b];
          ctx.moveTo(pa.sx + 2.2, pa.sy);
          ctx.lineTo(pb.sx + 2.2, pb.sy);
        }
        ctx.stroke();
      }

      // Main teal wireframe edges
      ctx.lineWidth = highWireframe ? 1.15 : 0.95;
      ctx.strokeStyle = 'rgba(94, 234, 212, 0.34)';
      ctx.beginPath();
      for (let i = 0; i < activeModel.edges.length; i++) {
        const e = activeModel.edges[i];
        if (e.accent) continue;
        const pa = projected[e.a];
        const pb = projected[e.b];
        ctx.moveTo(pa.sx, pa.sy);
        ctx.lineTo(pb.sx, pb.sy);
      }
      ctx.stroke();

      // Highlighted ember structural edges (minima / centroid bridges / active attention paths)
      ctx.lineWidth = 1.35;
      ctx.strokeStyle = 'rgba(255, 90, 54, 0.56)';
      ctx.beginPath();
      for (let i = 0; i < activeModel.edges.length; i++) {
        const e = activeModel.edges[i];
        if (!e.accent) continue;
        const pa = projected[e.a];
        const pb = projected[e.b];
        ctx.moveTo(pa.sx, pa.sy);
        ctx.lineTo(pb.sx, pb.sy);
      }
      ctx.stroke();

      // Mode-specific vertices and live telemetry particles
      if (currentMode === 'loss-surface') {
        // Draw minima markers + descending gradient trajectories
        const minima = [
          { x: 0.58, z: 0.42 },
          { x: -0.65, z: -0.48 },
        ];
        minima.forEach((m) => {
          const mp = project(
            { x: m.x, y: lossFunction(m.x, m.z) * 1.2, z: m.z },
            activeRotX,
            activeRotY,
            scaleFactor
          );
          ctx.fillStyle = 'rgba(255, 90, 54, 0.88)';
          ctx.beginPath();
          ctx.arc(mp.sx, mp.sy, 4.2 * mp.scale, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = 'rgba(255, 90, 54, 0.35)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(mp.sx, mp.sy, 9.5 * mp.scale, 0, Math.PI * 2);
          ctx.stroke();
        });

        // Animate descending optimizer particles toward nearest minimum
        for (let i = 0; i < lossParticles.length; i++) {
          const lp = lossParticles[i];
          if (!reducedMotion) {
            const target = i % 2 === 0 ? minima[0] : minima[1];
            lp.u += (target.x - lp.u) * lp.speed;
            lp.v += (target.z - lp.v) * lp.speed;
            if (Math.hypot(target.x - lp.u, target.z - lp.v) < 0.05) {
              lp.u = Math.cos(now * 0.001 + i) * 1.25;
              lp.v = Math.sin(now * 0.0012 + i * 1.7) * 1.25;
            }
          }
          const py = lossFunction(lp.u, lp.v) * 1.2;
          const pt = project({ x: lp.u, y: py, z: lp.v }, activeRotX, activeRotY, scaleFactor);
          ctx.fillStyle = i % 3 === 0 ? '#ff5a36' : '#5eead4';
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, 2.3 * pt.scale, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (currentMode === 'vector-clusters') {
        for (let i = 0; i < projected.length; i++) {
          const p = projected[i];
          const isCentroid = i % 17 === 0;
          ctx.fillStyle = isCentroid ? '#ff5a36' : 'rgba(94, 234, 212, 0.85)';
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, (isCentroid ? 4.4 : 2.3) * p.scale, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        // Attention DAG nodes + forward-pass pulse dots
        for (let i = 0; i < projected.length; i++) {
          const p = projected[i];
          ctx.fillStyle = 'rgba(94, 234, 212, 0.9)';
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, 3.2 * p.scale, 0, Math.PI * 2);
          ctx.fill();
        }

        if (!reducedMotion) {
          const pulseT = (now * 0.00055) % 1;
          for (let i = 0; i < activeModel.edges.length; i++) {
            const e = activeModel.edges[i];
            if (!e.accent && i % 4 !== 0) continue;
            const pa = projected[e.a];
            const pb = projected[e.b];
            const t = (pulseT + (i % 5) * 0.19) % 1;
            const px = pa.sx + (pb.sx - pa.sx) * t;
            const py = pa.sy + (pb.sy - pa.sy) * t;
            ctx.fillStyle = e.accent ? '#ff5a36' : '#5eead4';
            ctx.beginPath();
            ctx.arc(px, py, 2.3, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Mode switch scanline sweep
      if (sweepProgressRef.current > 0.01 && !reducedMotion) {
        const sweepY = (1 - sweepProgressRef.current) * height;
        const grad = ctx.createLinearGradient(0, sweepY - 36, 0, sweepY + 12);
        grad.addColorStop(0, 'rgba(94, 234, 212, 0)');
        grad.addColorStop(0.6, 'rgba(94, 234, 212, 0.22)');
        grad.addColorStop(1, 'rgba(94, 234, 212, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, sweepY - 36, width, 48);
        sweepProgressRef.current = Math.max(0, sweepProgressRef.current - dt * 2.3);
      }
    };

    const canAnimate = () =>
      !reducedMotion && isStationActive && isInViewportRef.current && !document.hidden;

    const loop = (now: number) => {
      renderFrame(now);
      if (canAnimate()) {
        rafId = requestAnimationFrame(loop);
      } else {
        rafId = 0;
      }
    };

    const startOrRenderOnce = () => {
      cancelAnimationFrame(rafId);
      rafId = 0;
      if (canAnimate()) {
        lastFrameTime = performance.now();
        rafId = requestAnimationFrame(loop);
      } else {
        renderFrame(performance.now());
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      e.preventDefault();
      window.getSelection()?.removeAllRanges();
      dragging = true;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
      canvas.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      targetTiltY = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetTiltX = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

      if (dragging) {
        const dx = e.clientX - lastPointerX;
        const dy = e.clientY - lastPointerY;
        rotY += dx * 0.008;
        rotX = Math.max(-1.1, Math.min(1.1, rotX + dy * 0.008));
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;
        if (!canAnimate()) {
          renderFrame(performance.now());
        }
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      dragging = false;
      canvas.releasePointerCapture?.(e.pointerId);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isInViewportRef.current = Boolean(entry?.isIntersecting);
        startOrRenderOnce();
      },
      { threshold: 0.05 }
    );

    const onVisibility = () => startOrRenderOnce();

    resize();
    observer.observe(canvas);
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);
    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    startOrRenderOnce();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, [mode, isStationActive, highWireframe, isDesktop, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      data-cursor="ORBIT 3D"
      aria-label={`Interactive 3D ${mode.replace('-', ' ')} visualization — drag to orbit`}
      className="h-full w-full select-none cursor-grab active:cursor-grabbing touch-pan-y"
    />
  );
}

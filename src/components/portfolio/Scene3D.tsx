import { useEffect, useRef } from "react";

interface Point3D {
  x: number;
  y: number;
  z: number;
}

function createIcosahedron(): { vertices: Point3D[]; faces: [number, number, number][] } {
  const t = (1 + Math.sqrt(5)) / 2;
  const raw: Point3D[] = [
    { x: -1, y: t, z: 0 },
    { x: 1, y: t, z: 0 },
    { x: -1, y: -t, z: 0 },
    { x: 1, y: -t, z: 0 },
    { x: 0, y: -1, z: t },
    { x: 0, y: 1, z: t },
    { x: 0, y: -1, z: -t },
    { x: 0, y: 1, z: -t },
    { x: t, y: 0, z: -1 },
    { x: t, y: 0, z: 1 },
    { x: -t, y: 0, z: -1 },
    { x: -t, y: 0, z: 1 },
  ];

  const vertices = raw.map((v) => {
    const len = Math.hypot(v.x, v.y, v.z);
    return { x: v.x / len, y: v.y / len, z: v.z / len };
  });

  const faces: [number, number, number][] = [
    [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
    [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
    [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
    [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
  ];

  return { vertices, faces };
}

function rotatePoint(p: Point3D, rx: number, ry: number, rz: number): Point3D {
  const cy = Math.cos(rx);
  const sy = Math.sin(rx);
  const y1 = p.y * cy - p.z * sy;
  const z1 = p.y * sy + p.z * cy;

  const cx = Math.cos(ry);
  const sx = Math.sin(ry);
  const x2 = p.x * cx + z1 * sx;
  const z2 = -p.x * sx + z1 * cx;

  const cz = Math.cos(rz);
  const sz = Math.sin(rz);
  const x3 = x2 * cz - y1 * sz;
  const y3 = x2 * sz + y1 * cz;

  return { x: x3, y: y3, z: z2 };
}

/**
 * Architectural 3D CAD polyhedron & gyroscope rings rendered in warm paper inks
 * (charcoal, studio cobalt, and international orange) with smooth mouse & scroll inertia.
 */
export function Hero3DCanvas({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const ico = createIcosahedron();
    const orbitNodes = Array.from({ length: 14 }, (_, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / 14);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      return {
        x: Math.sin(phi) * Math.cos(theta) * 1.46,
        y: Math.sin(phi) * Math.sin(theta) * 1.46,
        z: Math.cos(phi) * 1.46,
        size: i % 3 === 0 ? 3.5 : 2.2,
        color: i % 3 === 0 ? "232, 93, 47" : i % 2 === 0 ? "37, 99, 235" : "20, 20, 19",
      };
    });

    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    let scrollFactor = 0;
    let animId = 0;
    let time = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const onMouseMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 0.85;
      targetY = (e.clientY / window.innerHeight - 0.5) * 0.85;
    };

    const onScroll = () => {
      scrollFactor = window.scrollY * 0.002;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    const render = () => {
      time += 0.0055;
      mouseX += (targetX - mouseX) * 0.05;
      mouseY += (targetY - mouseY) * 0.05;

      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;
      const radius = Math.min(w, h) * 0.34;
      const fov = 4.4;

      const rx = time * 0.45 + mouseY * 0.75 + scrollFactor;
      const ry = time * 0.75 + mouseX * 1.0 + scrollFactor * 0.65;
      const rz = time * 0.2;

      const project = (p: Point3D) => {
        const scale = fov / (fov - p.z);
        return {
          x: cx + p.x * radius * scale,
          y: cy + p.y * radius * scale,
          z: p.z,
          scale,
        };
      };

      const rotatedVerts = ico.vertices.map((v) => rotatePoint(v, rx, ry, rz));
      const projectedVerts = rotatedVerts.map(project);

      const sortedFaces = ico.faces
        .map((face) => {
          const a = rotatedVerts[face[0]];
          const b = rotatedVerts[face[1]];
          const c = rotatedVerts[face[2]];
          const avgZ = (a.z + b.z + c.z) / 3;
          const ux = b.x - a.x;
          const uy = b.y - a.y;
          const uz = b.z - a.z;
          const vx = c.x - a.x;
          const vy = c.y - a.y;
          const vz = c.z - a.z;
          const nx = uy * vz - uz * vy;
          const ny = uz * vx - ux * vz;
          const nz = ux * vy - uy * vx;
          const nLen = Math.hypot(nx, ny, nz) || 1;
          const light = Math.max(0, (nx * -0.35 + ny * -0.6 + nz * 0.72) / nLen);
          return { face, avgZ, light };
        })
        .sort((f1, f2) => f1.avgZ - f2.avgZ);

      for (const { face, avgZ, light } of sortedFaces) {
        const p0 = projectedVerts[face[0]];
        const p1 = projectedVerts[face[1]];
        const p2 = projectedVerts[face[2]];

        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.closePath();

        if (avgZ > -0.1) {
          ctx.fillStyle = `rgba(37, 99, 235, ${(0.035 + light * 0.075).toFixed(3)})`;
          ctx.fill();
          ctx.strokeStyle = `rgba(20, 20, 19, ${(0.14 + light * 0.2).toFixed(3)})`;
          ctx.lineWidth = 1.05;
          ctx.stroke();
        } else {
          ctx.strokeStyle = "rgba(20, 20, 19, 0.06)";
          ctx.lineWidth = 0.75;
          ctx.stroke();
        }
      }

      // Architectural Gyroscope Rings
      const rings = [
        { tiltX: 1.15, tiltY: 0.35, r: 1.38, color: "rgba(37, 99, 235, 0.24)" },
        { tiltX: -0.65, tiltY: 1.1, r: 1.56, color: "rgba(232, 93, 47, 0.22)" },
      ];

      for (const ring of rings) {
        ctx.beginPath();
        const steps = 64;
        for (let i = 0; i <= steps; i++) {
          const angle = (i / steps) * Math.PI * 2;
          const base = { x: Math.cos(angle) * ring.r, y: Math.sin(angle) * ring.r, z: 0 };
          const tilted = rotatePoint(base, ring.tiltX + time * 0.25, ring.tiltY - time * 0.2, scrollFactor * 0.4);
          const finalP = rotatePoint(tilted, mouseY * 0.35, mouseX * 0.35, 0);
          const proj = project(finalP);
          if (i === 0) ctx.moveTo(proj.x, proj.y);
          else ctx.lineTo(proj.x, proj.y);
        }
        ctx.strokeStyle = ring.color;
        ctx.lineWidth = 1.15;
        ctx.stroke();
      }

      // Orbiting 3D Nodes
      const projectedNodes = orbitNodes
        .map((n) => {
          const r = rotatePoint(n, -rx * 0.5, ry * 0.65, rz * 0.4);
          const p = project(r);
          return { ...p, size: n.size, color: n.color };
        })
        .sort((a, b) => a.z - b.z);

      for (const node of projectedNodes) {
        const alpha = Math.max(0.22, Math.min(0.85, (node.z + 1.5) / 3));
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.size * node.scale, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${node.color}, ${alpha.toFixed(2)})`;
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return <canvas ref={canvasRef} className={`pointer-events-none ${className}`} />;
}

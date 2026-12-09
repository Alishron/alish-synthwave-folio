import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { Billboard, Line, RoundedBox, useTexture } from "@react-three/drei";
import { useCallback, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import heroChar from "@/assets/hero-character.png";
import { skills } from "@/components/portfolio/Skills";
import { studio, useStudio } from "./studioStore";
import {
  PALETTE,
  PROJECT_SCREENS,
  drawCodeScreen,
  drawKeycapLabel,
  drawLaptopLid,
  drawMilestoneCard,
  drawNotebookLeft,
  drawNotebookRight,
  drawPostcard,
  drawStickyNote,
  drawTelemetry,
} from "./textures";
import { useCanvasTexture } from "./useCanvasTexture";
import { goldenFactor } from "./Lighting";

const DESK_TOP = 0.79;

/** Weight 0..1 for how "on stage" a chapter is — used to fade chapter-specific props. */
function chapterWeight(center: number, width = 0.75) {
  const d = Math.abs(studio.state.chapterFloat - center);
  return THREE.MathUtils.clamp(1 - d / width, 0, 1);
}

/* ───────────────────────── Room shell ───────────────────────── */

export function Room() {
  const glass = useRef<THREE.MeshStandardMaterial>(null);
  const day = useMemo(() => new THREE.Color("#FFF4DE"), []);
  const gold = useMemo(() => new THREE.Color("#FFA45E"), []);
  useFrame(() => {
    if (glass.current) glass.current.emissive.copy(day).lerp(gold, goldenFactor());
  });

  return (
    <group>
      {/* Floor plate */}
      <RoundedBox args={[4.8, 0.16, 4.0]} radius={0.05} position={[0, -0.08, -0.05]} receiveShadow>
        <meshStandardMaterial color="#EFE5D6" roughness={0.9} />
      </RoundedBox>
      {/* Rug */}
      <mesh position={[0.1, 0.006, 0.25]} receiveShadow>
        <cylinderGeometry args={[1.35, 1.35, 0.012, 64]} />
        <meshStandardMaterial color="#EBC9B5" roughness={1} />
      </mesh>
      {/* Back wall */}
      <mesh position={[0, 1.55, -2.0]} receiveShadow>
        <boxGeometry args={[4.8, 3.1, 0.1]} />
        <meshStandardMaterial color="#F7F2EA" roughness={0.95} />
      </mesh>
      {/* Window */}
      <group position={[-1.45, 2.05, -1.94]}>
        <mesh>
          <planeGeometry args={[1.0, 1.15]} />
          <meshStandardMaterial
            ref={glass}
            color="#FFF8EE"
            emissive="#FFF4DE"
            emissiveIntensity={0.9}
          />
        </mesh>
        {[
          [0, 0.6, 1.1, 0.06],
          [0, -0.6, 1.1, 0.06],
          [-0.53, 0, 0.06, 1.26],
          [0.53, 0, 0.06, 1.26],
          [0, 0, 1.0, 0.035],
          [0, 0, 0.035, 1.15],
        ].map(([x, y, w, h], i) => (
          <mesh key={i} position={[x, y, 0.025]} castShadow>
            <boxGeometry args={[w, h, 0.05]} />
            <meshStandardMaterial color={PALETTE.card} roughness={0.6} />
          </mesh>
        ))}
        <mesh position={[0, -0.64, 0.07]} castShadow>
          <boxGeometry args={[1.2, 0.04, 0.16]} />
          <meshStandardMaterial color={PALETTE.birchDark} roughness={0.7} />
        </mesh>
      </group>
      <Plant position={[-2.0, 0, -1.45]} />
    </group>
  );
}

function Plant(props: { position: [number, number, number] }) {
  const leaves = useMemo(
    () =>
      Array.from({ length: 9 }, (_, i) => ({
        a: (i / 9) * Math.PI * 2,
        tilt: 0.45 + (i % 3) * 0.18,
        len: 0.32 + (i % 4) * 0.06,
      })),
    [],
  );
  return (
    <group {...props}>
      <mesh position={[0, 0.17, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.17, 0.13, 0.34, 24]} />
        <meshStandardMaterial color={PALETTE.accent} roughness={0.85} />
      </mesh>
      {leaves.map(({ a, tilt, len }, i) => (
        <mesh
          key={i}
          position={[Math.cos(a) * 0.08, 0.34 + len * 0.45, Math.sin(a) * 0.08]}
          rotation={[Math.sin(a) * tilt, 0, -Math.cos(a) * tilt]}
          scale={[0.07, len, 0.025]}
          castShadow
        >
          <sphereGeometry args={[1, 12, 10]} />
          <meshStandardMaterial color={i % 2 ? "#6F8F5E" : "#86A574"} roughness={0.8} />
        </mesh>
      ))}
    </group>
  );
}

/* ───────────────────────── Desk ───────────────────────── */

export function Desk() {
  return (
    <group>
      <RoundedBox
        args={[3.0, 0.06, 1.4]}
        radius={0.02}
        position={[0, DESK_TOP - 0.03, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color={PALETTE.birch} roughness={0.55} />
      </RoundedBox>
      {[
        [-1.42, -0.62],
        [1.42, -0.62],
        [-1.42, 0.62],
        [1.42, 0.62],
      ].map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x, (DESK_TOP - 0.06) / 2, z]} castShadow>
          <boxGeometry args={[0.06, DESK_TOP - 0.06, 0.06]} />
          <meshStandardMaterial color={PALETTE.birchDark} roughness={0.6} />
        </mesh>
      ))}
      {/* Drawer unit */}
      <mesh position={[1.05, 0.42, 0.05]} castShadow receiveShadow>
        <boxGeometry args={[0.6, 0.62, 1.1]} />
        <meshStandardMaterial color={PALETTE.card} roughness={0.7} />
      </mesh>
      {[0.6, 0.38, 0.18].map((y) => (
        <mesh key={y} position={[1.05, y, 0.6]}>
          <boxGeometry args={[0.16, 0.018, 0.03]} />
          <meshStandardMaterial color={PALETTE.ink} />
        </mesh>
      ))}
    </group>
  );
}

/* ───────────────────────── Laptop ───────────────────────── */

export function Laptop() {
  const lid = useCanvasTexture(512, 340, drawLaptopLid);
  return (
    <group position={[0, DESK_TOP, -0.32]}>
      <RoundedBox
        args={[0.62, 0.025, 0.42]}
        radius={0.01}
        position={[0, 0.0125, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#3A3935" roughness={0.45} metalness={0.4} />
      </RoundedBox>
      {/* Hinge on the camera side, screen faces the coder (-z). */}
      <group position={[0, 0.025, 0.2]} rotation={[0.28, 0, 0]}>
        <RoundedBox args={[0.62, 0.4, 0.018]} radius={0.008} position={[0, 0.2, 0]} castShadow>
          <meshStandardMaterial color="#3A3935" roughness={0.45} metalness={0.4} />
        </RoundedBox>
        <mesh position={[0, 0.2, 0.0101]}>
          <planeGeometry args={[0.6, 0.38]} />
          <meshStandardMaterial map={lid} roughness={0.5} metalness={0.2} />
        </mesh>
        <mesh position={[0, 0.2, -0.0101]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[0.56, 0.35]} />
          <meshBasicMaterial color="#FFF8EE" toneMapped={false} />
        </mesh>
      </group>
      {/* screen glow on the coder's face */}
      <pointLight position={[0, 0.3, -0.15]} intensity={0.5} distance={1.3} color="#FFE7D2" />
    </group>
  );
}

/* ───────────────────────── Monitor (project showcase) ───────────────────────── */

export function Monitor() {
  const chapter = useStudio((s) => s.chapter);
  const projectIndex = useStudio((s) => s.projectIndex);
  const code = useCanvasTexture(1024, 640, drawCodeScreen);
  const p0 = useCanvasTexture(1024, 640, PROJECT_SCREENS[0]);
  const p1 = useCanvasTexture(1024, 640, PROJECT_SCREENS[1]);
  const p2 = useCanvasTexture(1024, 640, PROJECT_SCREENS[2]);
  const screens = [p0, p1, p2];
  const active = chapter >= 4 ? screens[Math.min(projectIndex, 2)] : code;

  const mat = useRef<THREE.MeshBasicMaterial>(null);
  const flash = useRef(1);
  useEffect(() => {
    flash.current = studio.state.reduceMotion ? 1 : 0.15;
  }, [active]);
  useFrame((_, dt) => {
    flash.current = Math.min(1, flash.current + dt * 3.5);
    mat.current?.color.setScalar(flash.current);
  });

  return (
    <group position={[-1.0, DESK_TOP, -0.32]} rotation={[0, 0.4, 0]}>
      <mesh position={[0, 0.01, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.16, 0.18, 0.02, 32]} />
        <meshStandardMaterial color="#D8D2C6" metalness={0.5} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.25, -0.03]} castShadow>
        <boxGeometry args={[0.07, 0.48, 0.03]} />
        <meshStandardMaterial color="#D8D2C6" metalness={0.5} roughness={0.35} />
      </mesh>
      <RoundedBox args={[1.12, 0.68, 0.04]} radius={0.02} position={[0, 0.55, 0]} castShadow>
        <meshStandardMaterial color={PALETTE.ink} roughness={0.5} />
      </RoundedBox>
      <mesh position={[0, 0.55, 0.0205]}>
        <planeGeometry args={[1.06, 0.6625]} />
        <meshBasicMaterial ref={mat} map={active} toneMapped={false} />
      </mesh>
    </group>
  );
}

/* ───────────────────────── Telemetry display ───────────────────────── */

export function TelemetryDisplay() {
  const telemetry = useStudio((s) => s.telemetry);
  const draw = useMemo(() => drawTelemetry(telemetry), [telemetry]);
  const tex = useCanvasTexture(560, 780, draw);
  return (
    <group position={[1.08, DESK_TOP, -0.36]} rotation={[0, -0.32, 0]}>
      <mesh position={[0, 0.012, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.3, 0.024, 0.2]} />
        <meshStandardMaterial color="#D8D2C6" metalness={0.5} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.12, -0.04]} rotation={[-0.2, 0, 0]} castShadow>
        <boxGeometry args={[0.05, 0.22, 0.025]} />
        <meshStandardMaterial color="#D8D2C6" metalness={0.5} roughness={0.35} />
      </mesh>
      <group position={[0, 0.46, 0]} rotation={[-0.1, 0, 0]}>
        <RoundedBox args={[0.52, 0.72, 0.03]} radius={0.025} castShadow>
          <meshStandardMaterial color={PALETTE.card} roughness={0.4} />
        </RoundedBox>
        <mesh position={[0, 0, 0.0155]}>
          <planeGeometry args={[0.48, 0.668]} />
          <meshBasicMaterial map={tex} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

/* ───────────────────────── Keyboard / keycap stack ───────────────────────── */

const KEY_W = 0.15;
const KEY_D = 0.13;
const PITCH_X = 0.168;
const PITCH_Z = 0.148;
const KEY_ACTIVE = new THREE.Color(PALETTE.accent);
const KEY_IDLE = new THREE.Color("#F4F1EA");
const KEY_DIM = new THREE.Color("#C9C4B9");

function Keycap({
  name,
  icon,
  cat,
  index,
}: {
  name: string;
  icon: string;
  cat: string;
  index: number;
}) {
  const filter = useStudio((s) => s.skillFilter);
  const hovered = useStudio((s) => s.hoveredSkill === name);
  const inFilter = filter === "All" || filter === cat;
  const highlighted = filter !== "All" && inFilter;
  const draw = useMemo(
    () => drawKeycapLabel(icon, name, highlighted || hovered),
    [icon, name, highlighted, hovered],
  );
  const label = useCanvasTexture(256, 220, draw);
  const cap = useRef<THREE.Group>(null);
  const body = useRef<THREE.MeshStandardMaterial>(null);

  const col = index % 5;
  const row = Math.floor(index / 5);
  const x = (col - 2) * PITCH_X;
  const z = (row - 1.5) * PITCH_Z;

  useFrame((_, dt) => {
    if (!cap.current) return;
    const up = 0.055;
    const target = hovered ? up - 0.028 : inFilter ? (highlighted ? up + 0.012 : up) : up - 0.03;
    const k = studio.state.reduceMotion ? 1 : 1 - Math.exp(-dt * 14);
    cap.current.position.y += (target - cap.current.position.y) * k;
    if (body.current) {
      const c = highlighted || hovered ? KEY_ACTIVE : inFilter ? KEY_IDLE : KEY_DIM;
      body.current.color.lerp(c, k);
    }
  });

  const over = useCallback(
    (e: ThreeEvent<PointerEvent>) => {
      e.stopPropagation();
      studio.setHoveredSkill(name);
    },
    [name],
  );
  const out = useCallback(() => {
    if (studio.state.hoveredSkill === name) studio.setHoveredSkill(null);
  }, [name]);

  return (
    <group ref={cap} position={[x, 0.055, z]}>
      <RoundedBox
        args={[KEY_W, 0.06, KEY_D]}
        radius={0.014}
        castShadow
        receiveShadow
        onPointerOver={over}
        onPointerOut={out}
      >
        <meshStandardMaterial ref={body} color="#F4F1EA" roughness={0.55} />
      </RoundedBox>
      <mesh position={[0, 0.0305, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[KEY_W - 0.022, KEY_D - 0.02]} />
        <meshStandardMaterial map={label} roughness={0.6} />
      </mesh>
    </group>
  );
}

export function Keyboard() {
  return (
    <group position={[0.08, DESK_TOP, 0.3]}>
      <RoundedBox
        args={[0.92, 0.05, 0.66]}
        radius={0.02}
        position={[0, 0.025, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color={PALETTE.ink} roughness={0.5} />
      </RoundedBox>
      {skills.map((s, i) => (
        <Keycap key={s.name} name={s.name} icon={s.icon} cat={s.cat} index={i} />
      ))}
      {/* Coiled cable back to the laptop */}
      <Line
        points={[
          [0, 0.03, -0.33],
          [0.02, 0.01, -0.45],
          [-0.06, 0.005, -0.55],
          [-0.2, 0.005, -0.6],
        ]}
        color={PALETTE.accent}
        lineWidth={2.5}
      />
    </group>
  );
}

/* ───────────────────────── Coffee mug ───────────────────────── */

export function Mug() {
  const group = useRef<THREE.Group>(null);
  const puffs = useRef<(THREE.Mesh | null)[]>([]);
  const sipStart = useRef(-10);
  const hover = useRef(false);
  const sipCount = useStudio((s) => s.sipCount);
  const clock = useRef(0);

  useEffect(() => {
    if (sipCount > 0) sipStart.current = clock.current;
  }, [sipCount]);

  useFrame((state, dt) => {
    clock.current = state.clock.elapsedTime;
    const reduce = studio.state.reduceMotion;
    const t = clock.current;
    const s = (t - sipStart.current) / 1.3; // sip progress 0..1
    const g = group.current;
    if (g) {
      const lift = s >= 0 && s <= 1 && !reduce ? Math.sin(s * Math.PI) : 0;
      g.position.y = DESK_TOP + lift * 0.16;
      g.rotation.z = lift * 0.55;
      const sc = hover.current ? 1.08 : 1;
      g.scale.setScalar(g.scale.x + (sc - g.scale.x) * Math.min(1, dt * 10));
    }
    const burst = s >= 0 && s <= 1.6 ? 1.8 : 1;
    puffs.current.forEach((p, i) => {
      if (!p) return;
      const phase = reduce ? 0.35 + i * 0.15 : (t * 0.45 + i / puffs.current.length) % 1;
      p.position.set(
        Math.sin(t * 1.3 + i * 2) * 0.025 * phase,
        0.19 + phase * 0.32,
        Math.cos(t + i) * 0.015,
      );
      p.scale.setScalar((0.02 + phase * 0.035) * burst);
      (p.material as THREE.MeshBasicMaterial).opacity = (1 - phase) * 0.55 * Math.min(1, phase * 5);
    });
  });

  return (
    <group position={[0.82, 0, 0.12]}>
      <group
        ref={group}
        position={[0, DESK_TOP, 0]}
        onClick={(e) => {
          e.stopPropagation();
          studio.sip();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          hover.current = true;
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          hover.current = false;
          document.body.style.cursor = "";
        }}
      >
        <mesh position={[0, 0.085, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.075, 0.068, 0.17, 32]} />
          <meshStandardMaterial color={PALETTE.card} roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.06, 0]}>
          <cylinderGeometry args={[0.0712, 0.0705, 0.03, 32, 1, true]} />
          <meshStandardMaterial color={PALETTE.accent} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.165, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.066, 32]} />
          <meshStandardMaterial color="#6B4428" roughness={0.3} />
        </mesh>
        <mesh position={[0.085, 0.09, 0]} castShadow>
          <torusGeometry args={[0.04, 0.012, 10, 24, Math.PI * 1.2]} />
          <meshStandardMaterial color={PALETTE.card} roughness={0.35} />
        </mesh>
        {/* Generous invisible hit area so the mug is easy to click */}
        <mesh position={[0, 0.12, 0]} visible={false}>
          <boxGeometry args={[0.26, 0.32, 0.22]} />
        </mesh>
        {Array.from({ length: 5 }).map((_, i) => (
          <mesh key={i} ref={(m) => (puffs.current[i] = m)} raycast={() => null}>
            <sphereGeometry args={[1, 12, 10]} />
            <meshBasicMaterial color="#FFFFFF" transparent opacity={0} depthWrite={false} />
          </mesh>
        ))}
      </group>
      {/* Coaster */}
      <mesh position={[0, DESK_TOP + 0.004, 0]} receiveShadow>
        <cylinderGeometry args={[0.11, 0.11, 0.008, 32]} />
        <meshStandardMaterial color={PALETTE.birchDark} roughness={0.8} />
      </mesh>
    </group>
  );
}

/* ───────────────────────── Notebook + floating capability notes ───────────────────────── */

const NOTES = [
  ["01", "AI + Machine Learning", "#FFF1C9"],
  ["02", "Full Stack Development", "#FBE2D8"],
  ["03", "Android App Development", "#FFFFFF"],
  ["04", "Backend & Databases", "#E7EEDC"],
] as const;

function StickyNote({ index }: { index: number }) {
  const [num, title, color] = NOTES[index];
  const draw = useMemo(() => drawStickyNote(num, title, color), [num, title, color]);
  const tex = useCanvasTexture(320, 320, draw);
  const ref = useRef<THREE.Group>(null);
  const mat = useRef<THREE.MeshStandardMaterial>(null);
  const base = useMemo(
    () =>
      new THREE.Vector3(
        -0.95 + index * 0.27,
        1.12 + (index % 2) * 0.1,
        0.05 - Math.abs(index - 1.5) * 0.06,
      ),
    [index],
  );
  useFrame(({ clock }) => {
    const w = chapterWeight(1.3, 0.8);
    if (!ref.current || !mat.current) return;
    ref.current.visible = w > 0.01;
    const bob = studio.state.reduceMotion ? 0 : Math.sin(clock.elapsedTime * 1.4 + index) * 0.015;
    ref.current.position.set(base.x, base.y + bob - (1 - w) * 0.25, base.z);
    ref.current.scale.setScalar(0.6 + w * 0.4);
    mat.current.opacity = w;
  });
  return (
    <group ref={ref}>
      <Billboard>
        <mesh rotation={[0, 0, (index - 1.5) * 0.06]}>
          <planeGeometry args={[0.2, 0.2]} />
          <meshStandardMaterial
            ref={mat}
            map={tex}
            transparent
            roughness={0.9}
            side={THREE.DoubleSide}
          />
        </mesh>
      </Billboard>
    </group>
  );
}

export function Notebook() {
  const left = useCanvasTexture(500, 660, drawNotebookLeft);
  const right = useCanvasTexture(500, 660, drawNotebookRight);
  return (
    <group>
      <group position={[-0.55, DESK_TOP, 0.3]} rotation={[0, 0.12, 0]}>
        <mesh position={[0, 0.005, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.66, 0.01, 0.43]} />
          <meshStandardMaterial color={PALETTE.accent} roughness={0.8} />
        </mesh>
        <mesh position={[-0.158, 0.013, 0]} rotation={[-Math.PI / 2, 0.04, 0]} receiveShadow>
          <planeGeometry args={[0.31, 0.41]} />
          <meshStandardMaterial map={left} roughness={0.95} />
        </mesh>
        <mesh position={[0.158, 0.013, 0]} rotation={[-Math.PI / 2, -0.04, 0]} receiveShadow>
          <planeGeometry args={[0.31, 0.41]} />
          <meshStandardMaterial map={right} roughness={0.95} />
        </mesh>
        {Array.from({ length: 9 }).map((_, i) => (
          <mesh key={i} position={[0, 0.018, -0.18 + i * 0.045]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.012, 0.0025, 6, 14]} />
            <meshStandardMaterial color="#8C8880" metalness={0.7} roughness={0.3} />
          </mesh>
        ))}
        {/* Pencil */}
        <mesh position={[0.36, 0.012, 0.05]} rotation={[0, 0.5, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.008, 0.008, 0.26, 6]} />
          <meshStandardMaterial color="#E5B567" />
        </mesh>
      </group>
      {NOTES.map((_, i) => (
        <StickyNote key={i} index={i} />
      ))}
    </group>
  );
}

/* ───────────────────────── Polaroid ───────────────────────── */

export function Polaroid() {
  const photo = useTexture(heroChar);
  photo.colorSpace = THREE.SRGBColorSpace;
  return (
    <group position={[0.5, DESK_TOP, -0.52]} rotation={[0, -0.25, 0]}>
      <group rotation={[-0.22, 0, 0.04]} position={[0, 0.15, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.24, 0.29, 0.006]} />
          <meshStandardMaterial color={PALETTE.card} roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.025, 0.0035]}>
          <planeGeometry args={[0.205, 0.205]} />
          <meshStandardMaterial map={photo} roughness={0.5} />
        </mesh>
        {/* washi tape */}
        <mesh position={[0, 0.14, 0.005]} rotation={[0, 0, -0.08]}>
          <planeGeometry args={[0.1, 0.035]} />
          <meshStandardMaterial color="#F1D9A8" transparent opacity={0.85} />
        </mesh>
      </group>
    </group>
  );
}

/* ───────────────────────── Postcard ───────────────────────── */

export function Postcard() {
  const tex = useCanvasTexture(840, 560, drawPostcard);
  const ref = useRef<THREE.Group>(null);
  useFrame(() => {
    if (!ref.current) return;
    // lifts slightly off the desk as the contact chapter arrives
    const w = chapterWeight(5.9, 0.5);
    ref.current.position.y = 0.006 + w * 0.06;
    ref.current.rotation.x = -Math.PI / 2 + w * 0.35;
  });
  return (
    <group position={[1.12, DESK_TOP, 0.42]} rotation={[0, -0.22, 0]}>
      <group ref={ref} rotation={[-Math.PI / 2, 0, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.42, 0.28, 0.004]} />
          <meshStandardMaterial color="#FFFDF8" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0, 0.0025]}>
          <planeGeometry args={[0.42, 0.28]} />
          <meshStandardMaterial map={tex} roughness={0.9} />
        </mesh>
      </group>
    </group>
  );
}

/* ───────────────────────── Corkboard timeline ───────────────────────── */

const MILESTONES = [
  ["2022", "B.Tech · NITK", "NITK Surathkal", "where it all started"],
  ["2025", "SWE Intern", "Tech Mahindra", "shipped for 48+ teams!"],
  ["2026", "Sr. AI Engineer", "Tech Mahindra", "building AI agents ✦"],
] as const;

function MilestoneCard({ index, x }: { index: number; x: number }) {
  const [year, title, org, note] = MILESTONES[index];
  const draw = useMemo(() => drawMilestoneCard(year, title, org, note), [year, title, org, note]);
  const tex = useCanvasTexture(620, 420, draw);
  const ref = useRef<THREE.Group>(null);
  const tilt = [-0.05, 0.035, -0.02][index];
  useFrame(() => {
    if (!ref.current) return;
    // each card lifts off the board as the tracking shot passes it
    const center = 3.08 + index * 0.37;
    const w = chapterWeight(center, 0.3);
    ref.current.position.z = 0.02 + w * 0.06;
    ref.current.scale.setScalar(1 + w * 0.06);
  });
  return (
    <group position={[x, 0, 0]}>
      <group ref={ref} rotation={[0, 0, tilt]}>
        <mesh castShadow>
          <planeGeometry args={[0.62, 0.42]} />
          <meshStandardMaterial map={tex} roughness={0.85} />
        </mesh>
      </group>
      <mesh position={[0, 0.19, 0.1]} castShadow>
        <sphereGeometry args={[0.022, 12, 10]} />
        <meshStandardMaterial color={PALETTE.accent} roughness={0.4} />
      </mesh>
    </group>
  );
}

export function Corkboard() {
  const xs = [-0.8, 0.02, 0.84];
  return (
    <group position={[0.62, 2.28, -1.93]}>
      <mesh receiveShadow>
        <boxGeometry args={[2.55, 0.86, 0.03]} />
        <meshStandardMaterial color="#C9A47A" roughness={1} />
      </mesh>
      {[
        [0, 0.45, 2.65, 0.05],
        [0, -0.45, 2.65, 0.05],
        [-1.3, 0, 0.05, 0.95],
        [1.3, 0, 0.05, 0.95],
      ].map(([x, y, w, h], i) => (
        <mesh key={i} position={[x, y, 0.02]} castShadow>
          <boxGeometry args={[w, h, 0.05]} />
          <meshStandardMaterial color={PALETTE.birchDark} roughness={0.6} />
        </mesh>
      ))}
      <group position={[0, 0, 0.02]}>
        {xs.map((x, i) => (
          <MilestoneCard key={i} index={i} x={x} />
        ))}
      </group>
      {/* String connecting the pins: the momentum line */}
      <Line
        points={xs.map((x) => [x, 0.21, 0.13] as [number, number, number])}
        color={PALETTE.accent}
        lineWidth={2}
      />
    </group>
  );
}

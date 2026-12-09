import { useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { studio } from "./studioStore";

type Key = { at: number; pos: [number, number, number]; look: [number, number, number] };

/**
 * Camera waypoints keyed by `chapterFloat` (chapter N spans N → N+1).
 * Each chapter holds on its subject for most of its span and travels to the
 * next subject while the section boundary passes the middle of the viewport.
 */
const KEYS: Key[] = [
  // 1 · Hero — wide isometric establishing shot
  { at: 0.0, pos: [4.6, 3.3, 5.4], look: [-0.1, 1.1, -0.3] },
  { at: 0.8, pos: [4.2, 3.05, 5.0], look: [-0.1, 1.1, -0.3] },
  // 2 · Origin — the open NITK notebook with capability notes floating above
  { at: 1.08, pos: [-1.25, 2.55, 1.95], look: [-0.6, 0.98, 0.2] },
  { at: 1.82, pos: [-1.0, 2.45, 1.85], look: [-0.58, 0.98, 0.2] },
  // 3 · Keycap stack — near top-down over the keyboard
  { at: 2.08, pos: [0.1, 3.1, 1.3], look: [0.08, 0.84, 0.3] },
  { at: 2.82, pos: [0.08, 2.95, 1.2], look: [0.08, 0.84, 0.3] },
  // 4 · Momentum — tracking shot along the corkboard: 2022 → 2025 → 2026
  { at: 3.08, pos: [-0.2, 2.3, -0.15], look: [-0.18, 2.26, -1.9] },
  { at: 3.45, pos: [0.64, 2.3, -0.15], look: [0.64, 2.26, -1.9] },
  { at: 3.82, pos: [1.46, 2.3, -0.15], look: [1.46, 2.26, -1.9] },
  // 5 · Selected work — the desk monitor
  { at: 4.08, pos: [-0.06, 1.48, 1.9], look: [-1.0, 1.32, -0.32] },
  { at: 4.82, pos: [-0.16, 1.45, 1.7], look: [-1.0, 1.32, -0.32] },
  // 6 · Telemetry + certs display → contact postcard (golden hour)
  { at: 5.08, pos: [0.43, 1.62, 1.66], look: [1.08, 1.2, -0.36] },
  { at: 5.55, pos: [0.5, 1.58, 1.55], look: [1.08, 1.2, -0.36] },
  { at: 5.8, pos: [0.88, 1.8, 1.5], look: [1.12, 0.84, 0.42] },
  { at: 6.0, pos: [0.92, 1.75, 1.42], look: [1.12, 0.84, 0.42] },
];

const STATIC_KEY = KEYS[1];

const _b = new THREE.Vector3();
const _dir = new THREE.Vector3();

const smooth = (t: number) => t * t * (3 - 2 * t);

function sample(f: number, outPos: THREE.Vector3, outLook: THREE.Vector3) {
  let i = 0;
  while (i < KEYS.length - 2 && f > KEYS[i + 1].at) i++;
  const a = KEYS[i];
  const b = KEYS[i + 1];
  const t = smooth(THREE.MathUtils.clamp((f - a.at) / (b.at - a.at || 1), 0, 1));
  outPos.set(...a.pos).lerp(_b.set(...b.pos), t);
  outLook.set(...a.look).lerp(_b.set(...b.look), t);
}

export function CameraRig() {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const size = useThree((s) => s.size);
  const pointer = useThree((s) => s.pointer);

  const targetPos = useMemo(() => new THREE.Vector3(), []);
  const targetLook = useMemo(() => new THREE.Vector3(), []);
  const look = useRef(new THREE.Vector3(...STATIC_KEY.look));
  const shift = useRef(0);
  const first = useRef(true);

  useFrame((_, dt) => {
    const { reduceMotion, chapterFloat } = studio.state;
    const isDesktop = size.width >= 1024;
    const isMobile = size.width < 768;

    if (reduceMotion) {
      targetPos.set(...STATIC_KEY.pos);
      targetLook.set(...STATIC_KEY.look);
    } else {
      sample(chapterFloat, targetPos, targetLook);
      // gentle pointer parallax
      targetPos.x += pointer.x * 0.12;
      targetPos.y += pointer.y * 0.08;
    }

    // Close-up chapters are authored tight; dolly out so each subject fits the
    // free right-hand side on desktop, and fits behind the text on mobile.
    const closeUp = reduceMotion ? 0 : THREE.MathUtils.smoothstep(chapterFloat, 0.8, 1.08);
    const dolly = 1 + closeUp * (isDesktop ? 0.5 : 0.35) + (isMobile ? 0.3 : 0);
    if (dolly !== 1) {
      _dir.copy(targetPos).sub(targetLook);
      targetPos.copy(targetLook).add(_dir.multiplyScalar(dolly));
    }

    const snap = reduceMotion || first.current;
    const k = snap ? 1 : 1 - Math.exp(-dt * 3.2);
    camera.position.lerp(targetPos, k);
    look.current.lerp(targetLook, k);
    camera.lookAt(look.current);

    // On desktop the HTML column sits on the left, so slide the rendered
    // frame left (subject appears right of centre) via a view offset.
    const targetShift = isDesktop ? 0.24 : 0;
    shift.current += (targetShift - shift.current) * (snap ? 1 : k);
    const fov = isMobile ? 42 : 35;
    if (camera.fov !== fov) camera.fov = fov;
    camera.setViewOffset(
      size.width,
      size.height,
      -shift.current * size.width,
      0,
      size.width,
      size.height,
    );
    camera.updateProjectionMatrix();
    first.current = false;
  });

  return null;
}

import { useFrame, useThree } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { Component, Suspense, useMemo, useRef, type ReactNode, type RefObject } from "react";
import * as THREE from "three";
import { studio } from "./studioStore";

/** 0 during daylight, ramps to 1 across chapter 5 → 6 for golden hour. */
export function goldenFactor() {
  const f = studio.state.chapterFloat;
  return THREE.MathUtils.smoothstep(f, 4.65, 5.55);
}

class SilentBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

const DAY = {
  sunColor: new THREE.Color("#FFF2DF"),
  sunPos: new THREE.Vector3(-3.5, 6.2, 4.2),
  sunIntensity: 2.4,
  sky: new THREE.Color("#FFF7EC"),
  ambient: new THREE.Color("#FFF3E4"),
  env: 0.65,
};
const GOLD = {
  sunColor: new THREE.Color("#FF9A55"),
  sunPos: new THREE.Vector3(-5.8, 2.1, 2.6),
  sunIntensity: 2.5,
  sky: new THREE.Color("#FFC995"),
  ambient: new THREE.Color("#FFB98A"),
  env: 0.42,
};

export function Lighting({ overlayRef }: { overlayRef: RefObject<HTMLDivElement | null> }) {
  const sun = useRef<THREE.DirectionalLight>(null);
  const hemi = useRef<THREE.HemisphereLight>(null);
  const amb = useRef<THREE.AmbientLight>(null);
  const scene = useThree((s) => s.scene);
  const tmp = useMemo(() => new THREE.Color(), []);
  const g = useRef(0);

  useFrame((_, dt) => {
    const target = goldenFactor();
    g.current += (target - g.current) * Math.min(1, dt * 3);
    const t = g.current;
    if (sun.current) {
      sun.current.color.copy(DAY.sunColor).lerp(GOLD.sunColor, t);
      sun.current.position.copy(DAY.sunPos).lerp(GOLD.sunPos, t);
      sun.current.intensity = THREE.MathUtils.lerp(DAY.sunIntensity, GOLD.sunIntensity, t);
    }
    if (hemi.current) hemi.current.color.copy(tmp.copy(DAY.sky).lerp(GOLD.sky, t));
    if (amb.current) amb.current.color.copy(tmp.copy(DAY.ambient).lerp(GOLD.ambient, t));
    scene.environmentIntensity = THREE.MathUtils.lerp(DAY.env, GOLD.env, t);
    if (overlayRef.current) overlayRef.current.style.opacity = t.toFixed(3);
  });

  return (
    <>
      <ambientLight ref={amb} intensity={0.35} />
      <hemisphereLight ref={hemi} args={["#FFF7EC", "#E6CFA8", 0.55]} />
      <directionalLight
        ref={sun}
        castShadow
        position={DAY.sunPos.toArray()}
        intensity={DAY.sunIntensity}
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.025}
        shadow-radius={6}
        shadow-camera-left={-4}
        shadow-camera-right={4}
        shadow-camera-top={4}
        shadow-camera-bottom={-4}
        shadow-camera-near={0.5}
        shadow-camera-far={20}
      />
      {/* The HDR comes from the drei CDN; if it can't load, the lights above still read well. */}
      <SilentBoundary>
        <Suspense fallback={null}>
          <Environment preset="apartment" environmentIntensity={DAY.env} />
        </Suspense>
      </SilentBoundary>
    </>
  );
}

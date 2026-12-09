import { Canvas } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import { Component, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";
import { CameraRig } from "./CameraRig";
import { Lighting } from "./Lighting";
import { GLBCoder, HAS_CODER_MODEL, ProceduralCoder } from "./Coder";
import {
  Corkboard,
  Desk,
  Keyboard,
  Laptop,
  Monitor,
  Mug,
  Notebook,
  Polaroid,
  Postcard,
  Room,
  TelemetryDisplay,
} from "./Props";

/** If WebGL is unavailable (or anything in the scene throws), the HTML page still works. */
class SceneBoundary extends Component<
  { children: ReactNode; fallback?: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: unknown) {
    console.warn("[studio] 3D scene disabled:", error);
  }
  render() {
    return this.state.failed ? (this.props.fallback ?? null) : this.props.children;
  }
}

function Coder() {
  return (
    <group position={[0, 0, -1.12]}>
      {HAS_CODER_MODEL ? (
        <SceneBoundary fallback={<ProceduralCoder />}>
          <Suspense fallback={<ProceduralCoder />}>
            <GLBCoder />
          </Suspense>
        </SceneBoundary>
      ) : (
        <ProceduralCoder />
      )}
    </group>
  );
}

function Workbench() {
  return (
    <group>
      <Room />
      <Desk />
      <Coder />
      <Laptop />
      <Monitor />
      <TelemetryDisplay />
      <Keyboard />
      <Mug />
      <Notebook />
      <Suspense fallback={null}>
        <Polaroid />
      </Suspense>
      <Postcard />
      <Corkboard />
      <ContactShadows
        position={[0, -0.17, 0]}
        scale={9}
        blur={2.6}
        opacity={0.22}
        far={1.2}
        frames={1}
        color="#5a4632"
      />
    </group>
  );
}

/**
 * The single persistent full-screen canvas. It sits behind the HTML chapters and
 * never unmounts; pointer events are sourced from <body> so the mug and keycaps
 * stay interactive even though the canvas itself ignores the pointer.
 */
export default function StudioCanvas() {
  const overlay = useRef<HTMLDivElement>(null);
  const [eventSource, setEventSource] = useState<HTMLElement | null>(null);

  useEffect(() => {
    setEventSource(document.body);
  }, []);

  if (!eventSource) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      <div className="absolute inset-0 opacity-45 transition-opacity duration-700 lg:opacity-100">
        <SceneBoundary>
          <Canvas
            shadows
            dpr={[1, 1.75]}
            eventSource={eventSource}
            eventPrefix="client"
            camera={{ fov: 35, near: 0.1, far: 60, position: [4.6, 3.3, 5.4] }}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
            onCreated={({ gl }) => {
              gl.toneMapping = THREE.ACESFilmicToneMapping;
              gl.toneMappingExposure = 1.0;
              gl.setClearColor(0x000000, 0);
            }}
          >
            <Lighting overlayRef={overlay} />
            <CameraRig />
            <Suspense fallback={null}>
              <Workbench />
            </Suspense>
          </Canvas>
        </SceneBoundary>
      </div>
      {/* Paper veil behind the text column keeps copy legible over the scene */}
      <div className="absolute inset-0 bg-[#FAF8F5]/40 lg:bg-transparent lg:bg-[linear-gradient(90deg,rgba(250,248,245,0.92)_0%,rgba(250,248,245,0.78)_38%,rgba(250,248,245,0)_62%)]" />
      {/* Golden-hour wash, faded in by the lighting rig as Contact approaches */}
      <div
        ref={overlay}
        className="absolute inset-0"
        style={{
          opacity: 0,
          background:
            "radial-gradient(120% 80% at 85% 15%, rgba(255, 166, 94, 0.18), transparent 60%), linear-gradient(180deg, rgba(255, 196, 140, 0.08), rgba(217, 93, 57, 0.05))",
        }}
      />
    </div>
  );
}

import { useFrame } from "@react-three/fiber";
import { useAnimations, useGLTF } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { PALETTE } from "./textures";
import { studio } from "./studioStore";

export const CODER_MODEL_URL = "/models/coder.glb";

/**
 * Build-time check for an optional drop-in model at public/models/coder.glb.
 * The glob is resolved by Vite (and re-evaluated in dev when the file appears),
 * so a missing model never triggers a 404 request.
 */
const glbMatches = import.meta.glob("/public/models/coder.glb", {
  query: "?url",
  import: "default",
});
export const HAS_CODER_MODEL = Object.keys(glbMatches).length > 0;

/** Cylinder stretched between two points — used for arms and legs. */
function Limb({
  from,
  to,
  radius,
  color,
}: {
  from: [number, number, number];
  to: [number, number, number];
  radius: number;
  color: string;
}) {
  const { position, quaternion, length } = useMemo(() => {
    const a = new THREE.Vector3(...from);
    const b = new THREE.Vector3(...to);
    const dir = b.clone().sub(a);
    const len = dir.length();
    const q = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      dir.normalize(),
    );
    return { position: a.add(b).multiplyScalar(0.5), quaternion: q, length: len };
  }, [from, to]);
  return (
    <mesh position={position} quaternion={quaternion} castShadow>
      <capsuleGeometry args={[radius, length, 6, 12]} />
      <meshStandardMaterial color={color} roughness={0.85} />
    </mesh>
  );
}

const SKIN = "#F1C7A5";
const HAIR = "#3E2A1E";
const HOODIE = "#2E2D2A";
const PANTS = "#47443F";

// Fixed limb anchors (local to the coder group, which faces +z).
const L_SHOULDER: [number, number, number] = [-0.25, 1.0, 0.02];
const R_SHOULDER: [number, number, number] = [0.25, 1.0, 0.02];
const L_HAND: [number, number, number] = [-0.13, 0.83, 0.66];
const R_HAND: [number, number, number] = [0.13, 0.83, 0.66];

/**
 * Stylised chibi coder (big head, headphones, charcoal hoodie) seated behind
 * the desk and typing at the laptop, matching the hero avatar illustration.
 */
export function ProceduralCoder() {
  const head = useRef<THREE.Group>(null);
  const lHand = useRef<THREE.Mesh>(null);
  const rHand = useRef<THREE.Mesh>(null);
  const torso = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (studio.state.reduceMotion) return;
    const t = clock.elapsedTime;
    if (lHand.current) lHand.current.position.y = L_HAND[1] + Math.max(0, Math.sin(t * 13)) * 0.022;
    if (rHand.current)
      rHand.current.position.y = R_HAND[1] + Math.max(0, Math.sin(t * 13 + 1.9)) * 0.022;
    if (head.current) {
      // nodding along to whatever is in the headphones
      head.current.rotation.x = 0.1 + Math.sin(t * 4.2) * 0.035;
      head.current.rotation.z = Math.sin(t * 2.1) * 0.03;
    }
    if (torso.current) torso.current.position.y = Math.sin(t * 2.1) * 0.006;
  });

  return (
    <group>
      {/* Chair */}
      <group position={[0, 0, -0.06]}>
        <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.6, 0.07, 0.55]} />
          <meshStandardMaterial color={PALETTE.ink} roughness={0.7} />
        </mesh>
        <mesh position={[0, 0.95, -0.27]} rotation={[-0.08, 0, 0]} castShadow>
          <boxGeometry args={[0.56, 0.75, 0.06]} />
          <meshStandardMaterial color={PALETTE.ink} roughness={0.7} />
        </mesh>
        <mesh position={[0, 0.25, 0]} castShadow>
          <cylinderGeometry args={[0.035, 0.035, 0.45, 12]} />
          <meshStandardMaterial color="#8C8880" metalness={0.6} roughness={0.35} />
        </mesh>
        {[0, 1, 2, 3, 4].map((i) => {
          const a = (i / 5) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(a) * 0.16, 0.04, Math.sin(a) * 0.16]}
              rotation={[0, -a, 0]}
              castShadow
            >
              <boxGeometry args={[0.32, 0.03, 0.04]} />
              <meshStandardMaterial color="#8C8880" metalness={0.6} roughness={0.35} />
            </mesh>
          );
        })}
      </group>

      {/* Legs */}
      <Limb from={[-0.12, 0.6, 0.0]} to={[-0.13, 0.58, 0.4]} radius={0.075} color={PANTS} />
      <Limb from={[0.12, 0.6, 0.0]} to={[0.13, 0.58, 0.4]} radius={0.075} color={PANTS} />
      <Limb from={[-0.13, 0.56, 0.42]} to={[-0.14, 0.1, 0.46]} radius={0.065} color={PANTS} />
      <Limb from={[0.13, 0.56, 0.42]} to={[0.14, 0.1, 0.46]} radius={0.065} color={PANTS} />
      {[-0.14, 0.14].map((x) => (
        <mesh key={x} position={[x, 0.05, 0.52]} castShadow>
          <boxGeometry args={[0.13, 0.09, 0.24]} />
          <meshStandardMaterial color={PALETTE.card} roughness={0.6} />
        </mesh>
      ))}

      <group ref={torso}>
        {/* Hoodie torso */}
        <mesh position={[0, 0.86, 0]} castShadow>
          <capsuleGeometry args={[0.24, 0.26, 8, 18]} />
          <meshStandardMaterial color={HOODIE} roughness={0.9} />
        </mesh>
        {/* Hood bunched behind neck */}
        <mesh position={[0, 1.1, -0.1]} rotation={[1.2, 0, 0]} castShadow>
          <torusGeometry args={[0.15, 0.065, 10, 24]} />
          <meshStandardMaterial color={HOODIE} roughness={0.9} />
        </mesh>
        {/* Drawstrings */}
        {[-0.06, 0.06].map((x) => (
          <mesh key={x} position={[x, 0.96, 0.225]}>
            <cylinderGeometry args={[0.009, 0.009, 0.16, 6]} />
            <meshStandardMaterial color={PALETTE.accent} />
          </mesh>
        ))}
        {/* Kangaroo pocket */}
        <mesh position={[0, 0.74, 0.215]} rotation={[-0.15, 0, 0]}>
          <boxGeometry args={[0.26, 0.11, 0.02]} />
          <meshStandardMaterial color="#3A3935" roughness={0.9} />
        </mesh>

        {/* Arms */}
        <Limb from={L_SHOULDER} to={[-0.27, 0.82, 0.3]} radius={0.07} color={HOODIE} />
        <Limb from={R_SHOULDER} to={[0.27, 0.82, 0.3]} radius={0.07} color={HOODIE} />
        <Limb
          from={[-0.27, 0.82, 0.3]}
          to={[L_HAND[0], L_HAND[1] + 0.01, L_HAND[2] - 0.06]}
          radius={0.06}
          color={HOODIE}
        />
        <Limb
          from={[0.27, 0.82, 0.3]}
          to={[R_HAND[0], R_HAND[1] + 0.01, R_HAND[2] - 0.06]}
          radius={0.06}
          color={HOODIE}
        />
        <mesh ref={lHand} position={L_HAND} castShadow>
          <sphereGeometry args={[0.055, 16, 12]} />
          <meshStandardMaterial color={SKIN} roughness={0.7} />
        </mesh>
        <mesh ref={rHand} position={R_HAND} castShadow>
          <sphereGeometry args={[0.055, 16, 12]} />
          <meshStandardMaterial color={SKIN} roughness={0.7} />
        </mesh>

        {/* Head */}
        <group ref={head} position={[0, 1.2, 0]} rotation={[0.1, 0, 0]}>
          <mesh position={[0, 0.06, 0]} castShadow>
            <cylinderGeometry args={[0.06, 0.07, 0.12, 12]} />
            <meshStandardMaterial color={SKIN} roughness={0.7} />
          </mesh>
          <mesh position={[0, 0.3, 0.02]} scale={[1, 0.94, 0.96]} castShadow>
            <sphereGeometry args={[0.28, 32, 24]} />
            <meshStandardMaterial color={SKIN} roughness={0.65} />
          </mesh>
          {/* Hair cap + fringe */}
          <mesh position={[0, 0.34, -0.01]} rotation={[-0.35, 0, 0]} castShadow>
            <sphereGeometry args={[0.295, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
            <meshStandardMaterial color={HAIR} roughness={0.8} side={THREE.DoubleSide} />
          </mesh>
          {[-0.14, -0.05, 0.05, 0.14].map((x, i) => (
            <mesh
              key={x}
              position={[x, 0.47 - Math.abs(x) * 0.25, 0.2]}
              rotation={[0.9, 0, (i - 1.5) * -0.35]}
              scale={[1, 1.6, 0.7]}
            >
              <sphereGeometry args={[0.075, 14, 10]} />
              <meshStandardMaterial color={HAIR} roughness={0.8} />
            </mesh>
          ))}
          {/* Eyes */}
          {[-0.1, 0.1].map((x) => (
            <group key={x} position={[x, 0.28, 0.268]}>
              <mesh scale={[1, 1.15, 0.6]}>
                <sphereGeometry args={[0.048, 20, 16]} />
                <meshStandardMaterial color="#1F1A17" roughness={0.25} />
              </mesh>
              <mesh position={[0.016, 0.02, 0.026]}>
                <sphereGeometry args={[0.014, 10, 8]} />
                <meshBasicMaterial color="#FFFFFF" />
              </mesh>
              {/* brow */}
              <mesh position={[0, 0.085, 0.012]} rotation={[0, 0, x > 0 ? -0.12 : 0.12]}>
                <boxGeometry args={[0.08, 0.016, 0.02]} />
                <meshStandardMaterial color={HAIR} />
              </mesh>
              {/* blush */}
              <mesh position={[x > 0 ? 0.04 : -0.04, -0.075, -0.012]}>
                <sphereGeometry args={[0.032, 12, 8]} />
                <meshStandardMaterial color="#EE9C86" transparent opacity={0.55} />
              </mesh>
            </group>
          ))}
          <mesh position={[0, 0.215, 0.29]}>
            <sphereGeometry args={[0.022, 10, 8]} />
            <meshStandardMaterial color="#E7A98A" />
          </mesh>
          <mesh position={[0, 0.16, 0.252]} rotation={[0.25, 0, Math.PI]}>
            <torusGeometry args={[0.04, 0.008, 6, 16, Math.PI]} />
            <meshStandardMaterial color="#7A3E2E" />
          </mesh>
          {/* Headphones */}
          <mesh position={[0, 0.32, 0]} rotation={[0, 0, 0]}>
            <torusGeometry args={[0.315, 0.026, 10, 40, Math.PI]} />
            <meshStandardMaterial color={PALETTE.ink} roughness={0.4} metalness={0.3} />
          </mesh>
          {[-1, 1].map((s) => (
            <group key={s} position={[s * 0.3, 0.28, 0]} rotation={[0, 0, Math.PI / 2]}>
              <mesh castShadow>
                <cylinderGeometry args={[0.1, 0.1, 0.08, 24]} />
                <meshStandardMaterial color={PALETTE.ink} roughness={0.4} metalness={0.3} />
              </mesh>
              <mesh position={[0, s * 0.042, 0]}>
                <torusGeometry args={[0.075, 0.012, 8, 24]} />
                <meshStandardMaterial color={PALETTE.accent} roughness={0.5} />
              </mesh>
            </group>
          ))}
        </group>
      </group>
    </group>
  );
}

/** Optional drop-in: public/models/coder.glb replaces the procedural coder. */
export function GLBCoder() {
  const group = useRef<THREE.Group>(null);
  const { scene, animations } = useGLTF(CODER_MODEL_URL);
  const model = useMemo(() => {
    const clone = scene.clone(true);
    const box = new THREE.Box3().setFromObject(clone);
    const height = box.max.y - box.min.y || 1;
    const s = 1.55 / height;
    clone.scale.setScalar(s);
    clone.position.y = -box.min.y * s;
    clone.traverse((o) => {
      if ((o as THREE.Mesh).isMesh) {
        o.castShadow = true;
        o.receiveShadow = true;
      }
    });
    return clone;
  }, [scene]);
  const { actions, names } = useAnimations(animations, group);

  useEffect(() => {
    const name = names.find((n) => /typ|work|idle|sit/i.test(n)) ?? names[0];
    const action = name ? actions[name] : undefined;
    action?.reset().fadeIn(0.4).play();
    return () => {
      action?.fadeOut(0.3);
    };
  }, [actions, names]);

  useFrame(() => {
    const action = names[0] ? actions[names[0]] : undefined;
    if (action) action.paused = studio.state.reduceMotion;
  });

  return (
    <group ref={group}>
      <primitive object={model} />
    </group>
  );
}

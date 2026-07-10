"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";
import type { CinematicVariant } from "./scroll-cinematic-bg";

/** Per-page chrome tint — now in the violet brand family (matches --mkt-accent). */
const CHROME_COLOR: Record<CinematicVariant, string> = {
  home: "#8b5cf6",
  fcps: "#8b5cf6",
  jcat: "#a78bfa",
};

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

/** Caps DPR at 2 and pauses the render loop when the tab isn't visible. */
function PerfGuard() {
  const { gl, invalidate } = useThree();
  useEffect(() => {
    gl.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  }, [gl]);
  useEffect(() => {
    function onVis() {
      if (document.visibilityState === "visible") invalidate();
    }
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, [invalidate]);
  return null;
}

/** Shared pointer-follow tilt: gentle auto-rotate plus a subtle offset toward the cursor. */
function useDriftRotation(reduced: boolean) {
  const target = useRef({ x: 0, y: 0 });
  useEffect(() => {
    if (reduced) return;
    function onMove(e: PointerEvent) {
      target.current.x = (e.clientY / window.innerHeight - 0.5) * 0.4;
      target.current.y = (e.clientX / window.innerWidth - 0.5) * 0.6;
    }
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced]);
  return target;
}

function MoleculeCore({ reduced, color }: { reduced: boolean; color: string }) {
  const group = useRef<THREE.Group>(null);
  const drift = useDriftRotation(reduced);

  const orbits = useMemo(
    () => [
      { radius: 1.55, tilt: 0.35, speed: 0.35, size: 0.11, phase: 0 },
      { radius: 1.85, tilt: -0.55, speed: -0.24, size: 0.09, phase: 2.1 },
      { radius: 1.35, tilt: 1.15, speed: 0.3, size: 0.08, phase: 4.2 },
    ],
    [],
  );
  const electronRefs = useRef<Array<THREE.Mesh | null>>([]);

  useFrame((state, delta) => {
    if (!group.current) return;
    if (!reduced) group.current.rotation.y += delta * 0.12;
    group.current.rotation.x += (drift.current.x - group.current.rotation.x) * 0.04;
    const breathe = reduced ? 1 : 1 + Math.sin(state.clock.elapsedTime * 0.6) * 0.02;
    group.current.scale.setScalar(breathe);

    if (!reduced) {
      const t = state.clock.elapsedTime;
      orbits.forEach((orbit, i) => {
        const mesh = electronRefs.current[i];
        if (!mesh) return;
        const angle = t * orbit.speed + orbit.phase;
        const x = Math.cos(angle) * orbit.radius;
        const z = Math.sin(angle) * orbit.radius;
        const y = Math.sin(angle) * orbit.radius * Math.sin(orbit.tilt);
        mesh.position.set(x, y, z * Math.cos(orbit.tilt));
      });
    }
  });

  return (
    <group ref={group}>
      {/* Nucleus */}
      <mesh>
        <icosahedronGeometry args={[0.85, 4]} />
        <MeshDistortMaterial
          color={color}
          metalness={0.92}
          roughness={0.22}
          clearcoat={1}
          clearcoatRoughness={0.1}
          envMapIntensity={1.5}
          distort={reduced ? 0 : 0.22}
          speed={reduced ? 0 : 1.1}
        />
      </mesh>
      {/* Orbit rings (thin torus outlines) */}
      {orbits.map((orbit, i) => (
        <mesh key={`ring-${i}`} rotation={[orbit.tilt, 0, 0]}>
          <torusGeometry args={[orbit.radius, 0.008, 8, 80]} />
          <meshBasicMaterial color={color} transparent opacity={0.25} />
        </mesh>
      ))}
      {/* Orbiting electrons */}
      {orbits.map((orbit, i) => (
        <mesh
          key={`electron-${i}`}
          ref={(el) => {
            electronRefs.current[i] = el;
          }}
          position={[orbit.radius, 0, 0]}
        >
          <sphereGeometry args={[orbit.size, 20, 20]} />
          <meshPhysicalMaterial
            color="#eafbf1"
            metalness={0.85}
            roughness={0.25}
            clearcoat={1}
            envMapIntensity={1.5}
          />
        </mesh>
      ))}
    </group>
  );
}

function DnaHelix({ reduced, color }: { reduced: boolean; color: string }) {
  const group = useRef<THREE.Group>(null);
  const drift = useDriftRotation(reduced);
  const rungs = 22;

  useFrame((state, delta) => {
    if (!group.current) return;
    if (!reduced) group.current.rotation.y += delta * 0.3;
    group.current.rotation.x += (drift.current.x - group.current.rotation.x) * 0.04;
    const breathe = reduced ? 1 : 1 + Math.sin(state.clock.elapsedTime * 0.6) * 0.02;
    group.current.scale.setScalar(breathe);
  });

  const strandPoints = (offset: number) =>
    Array.from({ length: rungs }, (_, i) => {
      const t = (i / rungs) * Math.PI * 4;
      const y = i * 0.16 - (rungs * 0.16) / 2;
      return new THREE.Vector3(Math.sin(t + offset) * 0.7, y, Math.cos(t + offset) * 0.7);
    });

  const strandA = strandPoints(0);
  const strandB = strandPoints(Math.PI);
  const curveA = new THREE.CatmullRomCurve3(strandA);
  const curveB = new THREE.CatmullRomCurve3(strandB);

  return (
    <group ref={group}>
      <mesh>
        <tubeGeometry args={[curveA, 64, 0.05, 12, false]} />
        <meshPhysicalMaterial
          color={color}
          metalness={0.9}
          roughness={0.22}
          clearcoat={1}
          clearcoatRoughness={0.1}
          envMapIntensity={1.5}
        />
      </mesh>
      <mesh>
        <tubeGeometry args={[curveB, 64, 0.05, 12, false]} />
        <meshPhysicalMaterial
          color="#eafbf1"
          metalness={0.85}
          roughness={0.28}
          clearcoat={1}
          clearcoatRoughness={0.15}
          envMapIntensity={1.5}
        />
      </mesh>
      {strandA.map((p, i) => (
        <mesh key={`rung-${i}`} position={p.clone().lerp(strandB[i], 0.5)}>
          <boxGeometry args={[0.9, 0.03, 0.03]} />
          <meshPhysicalMaterial color={color} metalness={0.8} roughness={0.3} transparent opacity={0.75} />
        </mesh>
      ))}
    </group>
  );
}

function ChromeRibbon({ reduced, color }: { reduced: boolean; color: string }) {
  const group = useRef<THREE.Group>(null);
  const drift = useDriftRotation(reduced);

  useFrame((state) => {
    if (!group.current) return;
    if (!reduced) group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.22) * 0.35 + state.clock.elapsedTime * 0.08;
    group.current.rotation.x += (drift.current.x - group.current.rotation.x) * 0.04;
    const breathe = reduced ? 1 : 1 + Math.sin(state.clock.elapsedTime * 0.6) * 0.02;
    group.current.scale.setScalar(breathe);
  });

  const ribbonPoints = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let x = -1.6; x <= 1.6; x += 0.04) {
      const phase = ((x + 1.6) * 2.2) % 1.6;
      let y = 0;
      if (phase < 0.18) y = -phase * 2.4;
      else if (phase < 0.32) y = -0.43 + (phase - 0.18) * 5.9;
      else if (phase < 0.46) y = 0.4 - (phase - 0.32) * 7.1;
      pts.push(new THREE.Vector3(x, y * 0.55, Math.sin(x * 1.3) * 0.35));
    }
    return pts;
  }, []);
  const ribbonCurve = new THREE.CatmullRomCurve3(ribbonPoints);

  return (
    <group ref={group}>
      <mesh>
        <tubeGeometry args={[ribbonCurve, 100, 0.06, 16, false]} />
        <meshPhysicalMaterial
          color={color}
          metalness={0.9}
          roughness={0.2}
          clearcoat={1}
          clearcoatRoughness={0.1}
          envMapIntensity={1.5}
        />
      </mesh>
      <mesh position={[0, 0.05, -0.4]} rotation={[0.2, 0.3, 0]}>
        <torusGeometry args={[1.1, 0.03, 16, 60]} />
        <meshPhysicalMaterial
          color="#eafbf1"
          metalness={0.85}
          roughness={0.28}
          clearcoat={1}
          transparent
          opacity={0.55}
        />
      </mesh>
    </group>
  );
}

function Scene({ variant, reduced }: { variant: CinematicVariant; reduced: boolean }) {
  const color = CHROME_COLOR[variant];
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 4, 2]} intensity={1.4} />
      <directionalLight position={[-3, -2, -2]} intensity={0.4} color="#eafbf1" />
      {!reduced && <Environment preset="studio" />}
      {variant === "home" && <MoleculeCore reduced={reduced} color={color} />}
      {variant === "fcps" && <DnaHelix reduced={reduced} color={color} />}
      {variant === "jcat" && <ChromeRibbon reduced={reduced} color={color} />}
      <PerfGuard />
    </>
  );
}

/**
 * Real Three.js hero object. Mounts lazily (see hero-3d-scene-lazy.tsx) and
 * only renders once the hero has scrolled into view. Auto-rotates gently;
 * on non-reduced-motion devices it also drifts toward the cursor position.
 * Pointer-based drift falls back to gentle idle auto-rotation on touch
 * devices, since there's no cursor to follow.
 */
export function Hero3DScene({ variant }: { variant: CinematicVariant }) {
  const reduced = useReducedMotion();
  return (
    <div
      style={{ width: "100%", height: 260, position: "relative" }}
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 0, 4.2], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Scene variant={variant} reduced={reduced} />
      </Canvas>
    </div>
  );
}

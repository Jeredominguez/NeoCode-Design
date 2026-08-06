"use client";

import { Suspense, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  Line,
  Lightformer,
  PerformanceMonitor,
  Sparkles,
} from "@react-three/drei";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import type { Group, Mesh, MeshBasicMaterial, MeshStandardMaterial } from "three";
import { DoubleSide, MathUtils, Vector3 } from "three";

function useScrollProgress() {
  const progress = useRef(0);

  useFrame(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const target = max > 0 ? window.scrollY / max : 0;
    progress.current = MathUtils.damp(progress.current, target, 4, 0.016);
  });

  return progress;
}

type ScrollRef = React.RefObject<number>;

type PanelDef = {
  id: string;
  size: [number, number];
  scatterPos: [number, number, number];
  scatterRot: [number, number, number];
  targetPos: [number, number, number];
  delay: number;
};

const PANELS: PanelDef[] = [
  { id: "navbar", size: [2.5, 0.24], scatterPos: [1.9, 2.3, -1.6], scatterRot: [0.6, 1.1, 0.3], targetPos: [0, 1.05, 0], delay: 0 },
  { id: "hero", size: [1.4, 0.3], scatterPos: [-2.3, 1.5, -0.9], scatterRot: [-0.4, -0.8, 0.5], targetPos: [-0.55, 0.55, 0.02], delay: 0.05 },
  { id: "sub", size: [1.6, 0.16], scatterPos: [-2.7, -0.4, -1.9], scatterRot: [0.3, 1.4, -0.2], targetPos: [-0.5, 0.26, 0.02], delay: 0.09 },
  { id: "cta", size: [0.6, 0.2], scatterPos: [-1.5, -2.1, 0.7], scatterRot: [0.9, -0.5, 0.7], targetPos: [-0.85, -0.02, 0.04], delay: 0.14 },
  { id: "card1", size: [0.6, 0.44], scatterPos: [2.5, -1.1, 0.5], scatterRot: [-0.6, 0.9, -0.4], targetPos: [-0.5, -0.62, 0.02], delay: 0.19 },
  { id: "card2", size: [0.6, 0.44], scatterPos: [0.2, 2.7, 1.3], scatterRot: [0.5, -1.2, 0.6], targetPos: [0.14, -0.62, 0.02], delay: 0.23 },
  { id: "card3", size: [0.6, 0.44], scatterPos: [2.1, 1.9, -0.6], scatterRot: [-0.7, -0.6, -0.3], targetPos: [0.78, -0.62, 0.02], delay: 0.27 },
];

const FRAME_SIZE: [number, number] = [2.8, 2.05];
const FRAME_CENTER: [number, number, number] = [0, 0.13, -0.04];
const CTA_WORLD_POS: [number, number, number] = [-0.85, -0.02, 0.06];

function rectPoints(w: number, h: number): [number, number, number][] {
  return [
    [-w / 2, -h / 2, 0],
    [w / 2, -h / 2, 0],
    [w / 2, h / 2, 0],
    [-w / 2, h / 2, 0],
    [-w / 2, -h / 2, 0],
  ];
}

function AssemblyPanel({ panel, scrollProgress }: { panel: PanelDef; scrollProgress: ScrollRef }) {
  const groupRef = useRef<Group>(null);
  const fillRef = useRef<MeshStandardMaterial>(null);
  const scatter = useMemo(() => new Vector3(...panel.scatterPos), [panel.scatterPos]);
  const target = useMemo(() => new Vector3(...panel.targetPos), [panel.targetPos]);
  const points = useMemo(() => rectPoints(...panel.size), [panel.size]);

  useFrame((_, delta) => {
    const scroll = scrollProgress.current;
    const t = MathUtils.clamp((scroll * 1.35 - panel.delay) / 0.5, 0, 1);
    const eased = t * t * (3 - 2 * t);

    const group = groupRef.current;
    if (group) {
      group.position.lerpVectors(scatter, target, eased);
      group.rotation.x = panel.scatterRot[0] * (1 - eased);
      group.rotation.y = panel.scatterRot[1] * (1 - eased);
      group.rotation.z = panel.scatterRot[2] * (1 - eased);
      if (eased < 0.98) {
        group.rotation.x += delta * 0.12 * (1 - eased);
        group.rotation.y += delta * 0.18 * (1 - eased);
      }
    }
    if (fillRef.current) {
      fillRef.current.opacity = MathUtils.damp(fillRef.current.opacity, 0.08 + eased * 0.32, 4, delta);
    }
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <planeGeometry args={panel.size} />
        <meshStandardMaterial
          ref={fillRef}
          color="#3b82f6"
          emissive="#22d3ee"
          emissiveIntensity={0.2}
          roughness={0.25}
          metalness={0.4}
          transparent
          opacity={0.08}
          side={DoubleSide}
        />
      </mesh>
      <Line points={points} color="#67e8f9" transparent opacity={0.55} lineWidth={1} />
    </group>
  );
}

function BrowserFrame({ scrollProgress }: { scrollProgress: ScrollRef }) {
  const groupRef = useRef<Group>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const lineRef = useRef<any>(null);
  const dotRefs = useRef<(Mesh | null)[]>([]);
  const points = useMemo(() => rectPoints(...FRAME_SIZE), []);
  const dotColors = ["#f87171", "#fbbf24", "#4ade80"];

  useFrame((_, delta) => {
    const scroll = scrollProgress.current;
    const t = MathUtils.clamp((scroll * 1.35 - 0.32) / 0.35, 0, 1);
    const eased = t * t * (3 - 2 * t);

    if (groupRef.current) {
      groupRef.current.scale.setScalar(
        MathUtils.damp(groupRef.current.scale.x, 0.94 + eased * 0.06, 4, delta)
      );
    }
    const lineMat = lineRef.current?.material;
    if (lineMat) {
      lineMat.opacity = MathUtils.damp(lineMat.opacity ?? 0, eased * 0.6, 4, delta);
    }
    dotRefs.current.forEach((dot) => {
      if (!dot) return;
      const mat = dot.material as MeshBasicMaterial;
      mat.opacity = MathUtils.damp(mat.opacity, eased, 4, delta);
    });
  });

  return (
    <group ref={groupRef} position={FRAME_CENTER}>
      <Line ref={lineRef} points={points} color="#22d3ee" transparent opacity={0} lineWidth={1.5} />
      {dotColors.map((c, i) => (
        <mesh
          key={c}
          ref={(el) => {
            dotRefs.current[i] = el;
          }}
          position={[-FRAME_SIZE[0] / 2 + 0.16 + i * 0.13, FRAME_SIZE[1] / 2 - 0.1, 0.01]}
        >
          <circleGeometry args={[0.028, 16]} />
          <meshBasicMaterial color={c} transparent opacity={0} />
        </mesh>
      ))}
    </group>
  );
}

function AssemblyCursor({ scrollProgress }: { scrollProgress: ScrollRef }) {
  const groupRef = useRef<Group>(null);
  const ringRef = useRef<Mesh>(null);
  const start = useMemo(() => new Vector3(2.6, -2.6, 1.2), []);
  const end = useMemo(() => new Vector3(...CTA_WORLD_POS), []);

  useFrame((state) => {
    const scroll = scrollProgress.current;
    const t = MathUtils.clamp((scroll * 1.35 - 0.78) / 0.3, 0, 1);
    const eased = t * t * (3 - 2 * t);
    const group = groupRef.current;
    if (group) {
      group.position.lerpVectors(start, end, eased);
      group.visible = eased > 0.01;
    }
    if (ringRef.current) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 3) * 0.12 * eased;
      ringRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <group ref={groupRef} visible={false}>
      <mesh>
        <circleGeometry args={[0.028, 20]} />
        <meshBasicMaterial color="#e8ecf7" />
      </mesh>
      <mesh ref={ringRef}>
        <ringGeometry args={[0.05, 0.058, 24]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.8} />
      </mesh>
    </group>
  );
}

function AssemblyScene() {
  const groupRef = useRef<Group>(null);
  const sparklesRef = useRef<Group>(null);
  const scrollProgress = useScrollProgress();

  useFrame((_, delta) => {
    const scroll = scrollProgress.current;
    if (groupRef.current) {
      groupRef.current.position.y = MathUtils.damp(groupRef.current.position.y, -scroll * 1.4, 4, delta);
      groupRef.current.position.x = MathUtils.damp(groupRef.current.position.x, 0.6 - scroll * 0.5, 4, delta);
    }
    if (sparklesRef.current) {
      sparklesRef.current.rotation.y += delta * 0.02;
    }
  });

  return (
    <group ref={groupRef} position={[0.6, 0, 0]}>
      {PANELS.map((panel) => (
        <AssemblyPanel key={panel.id} panel={panel} scrollProgress={scrollProgress} />
      ))}
      <BrowserFrame scrollProgress={scrollProgress} />
      <AssemblyCursor scrollProgress={scrollProgress} />
      <group ref={sparklesRef}>
        <Sparkles count={90} scale={7} size={1.4} speed={0.3} color="#67e8f9" opacity={0.5} />
      </group>
    </group>
  );
}

export default function HeroScene() {
  const [dpr, setDpr] = useState(1.5);
  const [effectsEnabled, setEffectsEnabled] = useState(true);

  return (
    <Canvas
      dpr={dpr}
      gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
      camera={{ position: [0, 0, 5.2], fov: 45 }}
      className="!absolute !inset-0"
    >
      <PerformanceMonitor
        factor={1}
        onIncline={() => setDpr(1.5)}
        onDecline={() => setDpr(1)}
        onFallback={() => setEffectsEnabled(false)}
      />
      <ambientLight intensity={0.6} />
      <pointLight position={[4, 4, 4]} intensity={2} color="#22d3ee" />
      <pointLight position={[-4, -3, -2]} intensity={1.4} color="#6366f1" />
      <Suspense fallback={null}>
        <AssemblyScene />
      </Suspense>
      {effectsEnabled && (
        <>
          <Suspense fallback={null}>
            <Environment resolution={128}>
              <Lightformer intensity={3} color="#22d3ee" position={[4, 3, 2]} scale={[6, 3, 1]} />
              <Lightformer intensity={2} color="#6366f1" position={[-4, -2, -3]} scale={[5, 3, 1]} />
              <Lightformer
                intensity={1}
                color="#ffffff"
                position={[0, 5, -5]}
                scale={[10, 5, 1]}
                rotation={[Math.PI / 2, 0, 0]}
              />
            </Environment>
          </Suspense>
          <EffectComposer>
            <Bloom
              mipmapBlur
              resolutionScale={0.5}
              luminanceThreshold={0.15}
              luminanceSmoothing={0.9}
              intensity={0.65}
            />
          </EffectComposer>
        </>
      )}
    </Canvas>
  );
}

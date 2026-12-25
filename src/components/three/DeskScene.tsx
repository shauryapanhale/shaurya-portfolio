"use client";

import { useMemo, useRef } from "react";
import type { ReactNode } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox, ContactShadows, Sparkles } from "@react-three/drei";
import { useTheme } from "next-themes";

const palettes = {
  dark: {
    desk: "#2b3763",
    leg: "#1a2342",
    frame: "#0a0f1f",
    kb: "#1b2441",
    key: "#2b3760",
    metal: "#7f93c9",
    accent: "#4c74e6",
    ambient: 0.5,
    keyLight: 0.9,
    lamp: 9,
    screenLight: 4,
    spark: "#7cc4e4",
    shadow: 0.6,
  },
  light: {
    desk: "#c3d0f7",
    leg: "#9fb1e8",
    frame: "#1a2240",
    kb: "#eef2ff",
    key: "#ffffff",
    metal: "#7f93c9",
    accent: "#1f4fff",
    ambient: 1.1,
    keyLight: 1.4,
    lamp: 2,
    screenLight: 2,
    spark: "#1f4fff",
    shadow: 0.35,
  },
};
type Palette = typeof palettes.dark;

type Seg = [string, string];
type Line = { indent: number; segs: Seg[] };

const C = {
  kw: "#c792ea",
  fn: "#82aaff",
  str: "#c3e88d",
  cm: "#546e7a",
  num: "#f78c6c",
  txt: "#d6deff",
};

const CODE: Line[] = [
  { indent: 0, segs: [["import ", C.kw], ["torch", C.txt]] },
  { indent: 0, segs: [["class ", C.kw], ["CropNet", C.fn], ["(nn.Module):", C.txt]] },
  { indent: 1, segs: [["def ", C.kw], ["forward", C.fn], ["(self, x):", C.txt]] },
  { indent: 2, segs: [["x = ", C.txt], ["self.backbone", C.fn], ["(x)", C.txt]] },
  { indent: 2, segs: [["# NDVI + SAR fusion", C.cm]] },
  { indent: 2, segs: [["return ", C.kw], ["self.head", C.fn], ["(x)", C.txt]] },
  { indent: 0, segs: [] },
  { indent: 0, segs: [["@app.post", C.fn], ['("/predict")', C.str]] },
  { indent: 0, segs: [["async def ", C.kw], ["predict", C.fn], ["(img):", C.txt]] },
  { indent: 1, segs: [["out = ", C.txt], ["await ", C.kw], ["model", C.fn], ["(img)", C.txt]] },
  { indent: 1, segs: [["return ", C.kw], ['{"ok": ', C.txt], ["True", C.num], ["}", C.txt]] },
  { indent: 0, segs: [] },
  { indent: 0, segs: [["agent = ", C.txt], ["Agent", C.fn], ["(tools=[rag])", C.txt]] },
  { indent: 0, segs: [["agent.", C.txt], ["run", C.fn], ["(", C.txt], ['"ship it"', C.str], [")", C.txt]] },
];

function makeScreenCanvas() {
  const W = 640;
  const BLOCK = 360;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = BLOCK * 2;
  const ctx = c.getContext("2d");
  if (!ctx) return c;
  ctx.fillStyle = "#0b1224";
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.font = "15px monospace";
  ctx.textBaseline = "middle";
  for (let b = 0; b < 2; b++) {
    CODE.forEach((line, i) => {
      let x = 20 + line.indent * 22;
      const y = b * BLOCK + 30 + i * 24;
      line.segs.forEach(([text, color]) => {
        ctx.fillStyle = color;
        ctx.fillText(text, x, y);
        x += ctx.measureText(text).width;
      });
    });
  }
  return c;
}

function Screen({ animate }: { animate: boolean }) {
  const canvas = useMemo(() => makeScreenCanvas(), []);
  const tex = useRef<THREE.CanvasTexture>(null);
  useFrame((_, delta) => {
    if (animate && tex.current) {
      tex.current.offset.y = (tex.current.offset.y - delta * 0.035 + 1) % 1;
    }
  });
  return (
    <mesh position={[0, 0, 0.045]}>
      <planeGeometry args={[1.94, 1.09]} />
      <meshBasicMaterial toneMapped={false}>
        <canvasTexture
          ref={tex}
          attach="map"
          args={[canvas]}
          wrapS={THREE.RepeatWrapping}
          wrapT={THREE.RepeatWrapping}
          repeat={[1, 0.5]}
          colorSpace={THREE.SRGBColorSpace}
        />
      </meshBasicMaterial>
    </mesh>
  );
}

function Desk({ p }: { p: Palette }) {
  const legs: [number, number][] = [
    [-1.9, -0.85],
    [1.9, -0.85],
    [-1.9, 0.85],
    [1.9, 0.85],
  ];
  return (
    <group>
      <RoundedBox args={[4.2, 0.14, 2.1]} radius={0.05} smoothness={4}>
        <meshStandardMaterial color={p.desk} roughness={0.55} />
      </RoundedBox>
      {legs.map(([x, z], i) => (
        <mesh key={i} position={[x, -0.57, z]}>
          <boxGeometry args={[0.1, 1.0, 0.1]} />
          <meshStandardMaterial color={p.leg} roughness={0.6} />
        </mesh>
      ))}
    </group>
  );
}

function Monitor({ p, animate }: { p: Palette; animate: boolean }) {
  return (
    <group position={[0, 0.07, -0.4]}>
      <RoundedBox args={[0.9, 0.04, 0.45]} radius={0.02} position={[0, 0.02, 0]}>
        <meshStandardMaterial color={p.frame} roughness={0.4} metalness={0.3} />
      </RoundedBox>
      <RoundedBox args={[0.14, 0.62, 0.07]} radius={0.02} position={[0, 0.34, -0.05]}>
        <meshStandardMaterial color={p.frame} roughness={0.4} metalness={0.3} />
      </RoundedBox>
      <group position={[0, 1.2, 0]}>
        <RoundedBox args={[2.1, 1.25, 0.08]} radius={0.05} smoothness={4}>
          <meshStandardMaterial color={p.frame} roughness={0.35} metalness={0.4} />
        </RoundedBox>
        <Screen animate={animate} />
      </group>
    </group>
  );
}

function Keyboard({ p }: { p: Palette }) {
  const keys = useMemo(() => {
    const out: [number, number][] = [];
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 11; c++) out.push([-0.57 + c * 0.114, -0.12 + r * 0.115]);
    }
    return out;
  }, []);
  return (
    <group position={[0, 0.07, 0.45]}>
      <RoundedBox args={[1.4, 0.04, 0.46]} radius={0.02} position={[0, 0.02, 0]}>
        <meshStandardMaterial color={p.kb} roughness={0.6} />
      </RoundedBox>
      {keys.map(([x, z], i) => (
        <mesh key={i} position={[x, 0.052, z]}>
          <boxGeometry args={[0.09, 0.025, 0.09]} />
          <meshStandardMaterial color={p.key} roughness={0.5} />
        </mesh>
      ))}
      <RoundedBox args={[0.17, 0.05, 0.27]} radius={0.06} position={[1.0, 0.025, 0.05]}>
        <meshStandardMaterial color={p.kb} roughness={0.5} />
      </RoundedBox>
    </group>
  );
}

function Mug({ p }: { p: Palette }) {
  return (
    <group position={[-1.5, 0.07, 0.4]}>
      <mesh position={[0, 0.13, 0]}>
        <cylinderGeometry args={[0.14, 0.14, 0.26, 32]} />
        <meshStandardMaterial color={p.accent} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.256, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.12, 32]} />
        <meshStandardMaterial color="#3b2416" roughness={0.3} />
      </mesh>
      <mesh position={[0.15, 0.13, 0]}>
        <torusGeometry args={[0.07, 0.02, 12, 24]} />
        <meshStandardMaterial color={p.accent} roughness={0.4} />
      </mesh>
    </group>
  );
}

function Lamp({ p }: { p: Palette }) {
  return (
    <group position={[1.65, 0.07, -0.55]}>
      <mesh position={[0, 0.025, 0]}>
        <cylinderGeometry args={[0.2, 0.22, 0.05, 32]} />
        <meshStandardMaterial color={p.metal} roughness={0.4} metalness={0.4} />
      </mesh>
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 0.95, 16]} />
        <meshStandardMaterial color={p.metal} roughness={0.4} metalness={0.4} />
      </mesh>
      <group position={[-0.18, 1.0, 0]} rotation={[0, 0, 0.45]}>
        <mesh>
          <cylinderGeometry args={[0.06, 0.22, 0.28, 32, 1, true]} />
          <meshStandardMaterial
            color={p.metal}
            roughness={0.4}
            metalness={0.4}
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh position={[0, -0.1, 0]}>
          <sphereGeometry args={[0.07, 16, 16]} />
          <meshBasicMaterial color="#ffe3b0" toneMapped={false} />
        </mesh>
        <pointLight
          position={[0, -0.15, 0]}
          color="#ffd9a0"
          intensity={p.lamp}
          distance={7}
          decay={2}
        />
      </group>
    </group>
  );
}

function Plant() {
  const angles = [0, 1.05, 2.1, 3.15, 4.2, 5.25];
  return (
    <group position={[-1.7, 0.07, -0.6]}>
      <mesh position={[0, 0.11, 0]}>
        <cylinderGeometry args={[0.17, 0.12, 0.22, 24]} />
        <meshStandardMaterial color="#c9694a" roughness={0.7} />
      </mesh>
      {angles.map((a, i) => (
        <group key={i} rotation={[0, a, 0]}>
          <mesh position={[0.09, 0.38, 0]} rotation={[0, 0, -0.5]} scale={[0.07, 0.28, 0.025]}>
            <sphereGeometry args={[1, 16, 16]} />
            <meshStandardMaterial color="#3fbf7f" roughness={0.6} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Rig({ children, animate }: { children: ReactNode; animate: boolean }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    const g = ref.current;
    if (!g) return;
    if (!animate) {
      g.rotation.set(0.06, -0.4, 0);
      return;
    }
    const tx = state.pointer.x * 0.35;
    const ty = state.pointer.y * 0.08;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, -0.4 + tx, 3, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, 0.06 - ty, 3, delta);
    g.position.y = -0.2 + Math.sin(state.clock.elapsedTime * 0.8) * 0.04;
  });
  return (
    <group ref={ref} position={[0, -0.2, 0]}>
      {children}
    </group>
  );
}

type Props = { animate: boolean; active: boolean };

export default function DeskScene({ animate, active }: Props) {
  const { resolvedTheme } = useTheme();
  const p = resolvedTheme === "light" ? palettes.light : palettes.dark;
  const frameloop: "always" | "demand" | "never" = !animate
    ? "demand"
    : active
      ? "always"
      : "never";

  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={frameloop}
      camera={{ position: [0, 1.4, 8.4], fov: 32 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={p.ambient} />
      <directionalLight position={[4, 6, 5]} intensity={p.keyLight} />
      <pointLight
        position={[0, 1.2, 1.4]}
        intensity={p.screenLight}
        color={p.accent}
        distance={5}
        decay={2}
      />
      <Rig animate={animate}>
        <Desk p={p} />
        <Monitor p={p} animate={animate} />
        <Keyboard p={p} />
        <Mug p={p} />
        <Lamp p={p} />
        <Plant />
        <ContactShadows
          position={[0, -1.08, 0]}
          opacity={p.shadow}
          scale={10}
          blur={2.6}
          far={3}
        />
        <Sparkles
          count={36}
          scale={[6, 3.2, 3]}
          position={[0, 0.9, 0]}
          size={2.4}
          speed={0.35}
          opacity={0.8}
          color={p.spark}
        />
      </Rig>
    </Canvas>
  );
}
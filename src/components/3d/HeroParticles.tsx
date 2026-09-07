"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Warm light-dust drifting up through the hero, like the glow around the
 * café's pendant lamps. Parallaxes gently against the pointer.
 */
const vertex = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  attribute float aSize;
  attribute float aPhase;
  attribute float aSpeed;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    float t = uTime * aSpeed;
    p.y = mod(p.y + t * 0.25, 12.0) - 6.0;
    p.x += sin(t * 0.6 + aPhase) * 0.35;
    p.z += cos(t * 0.4 + aPhase) * 0.2;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float twinkle = 0.55 + 0.45 * sin(uTime * 1.5 + aPhase * 6.0);
    gl_PointSize = aSize * uPixelRatio * (18.0 / -mv.z) * twinkle;
    vAlpha = smoothstep(-6.0, -3.0, p.y) * (1.0 - smoothstep(3.0, 6.0, p.y)) * twinkle;
  }
`;

const fragment = /* glsl */ `
  uniform vec3 uColor;
  varying float vAlpha;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    float a = smoothstep(0.5, 0.05, d);
    gl_FragColor = vec4(uColor, a * vAlpha * 0.9);
  }
`;

/** Deterministic hash so the field is identical on every render. */
const hash = (i: number, salt: number) => {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
};

function buildField(count: number) {
  const positions = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const phases = new Float32Array(count);
  const speeds = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (hash(i, 1) - 0.5) * 16;
    positions[i * 3 + 1] = (hash(i, 2) - 0.5) * 12;
    positions[i * 3 + 2] = (hash(i, 3) - 0.5) * 6;
    sizes[i] = 0.6 + hash(i, 4) * 2.2;
    phases[i] = hash(i, 5) * Math.PI * 2;
    speeds[i] = 0.4 + hash(i, 6) * 0.9;
  }
  return { positions, sizes, phases, speeds };
}

function Dust({ count, color }: { count: number; color: string }) {
  const material = useRef<THREE.ShaderMaterial>(null);
  const group = useRef<THREE.Group>(null);
  const { viewport, pointer } = useThree();

  const field = useMemo(() => buildField(count), [count]);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: 1 },
      uColor: { value: new THREE.Color(color) },
    }),
    [color],
  );

  useFrame((state, delta) => {
    const m = material.current;
    if (m) {
      m.uniforms.uTime.value += delta;
      m.uniforms.uPixelRatio.value = state.gl.getPixelRatio();
    }
    const g = group.current;
    if (g) {
      const tx = pointer.x * 0.6;
      const ty = pointer.y * 0.4;
      g.position.x += (tx - g.position.x) * 0.04;
      g.position.y += (ty - g.position.y) * 0.04;
      g.rotation.z += (pointer.x * 0.05 - g.rotation.z) * 0.03;
    }
  });

  return (
    <group ref={group} scale={[viewport.width / 16, viewport.height / 12, 1]}>
      <points>
        <bufferGeometry key={count}>
          <bufferAttribute attach="attributes-position" args={[field.positions, 3]} />
          <bufferAttribute attach="attributes-aSize" args={[field.sizes, 1]} />
          <bufferAttribute attach="attributes-aPhase" args={[field.phases, 1]} />
          <bufferAttribute attach="attributes-aSpeed" args={[field.speeds, 1]} />
        </bufferGeometry>
        <shaderMaterial
          ref={material}
          vertexShader={vertex}
          fragmentShader={fragment}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

export default function HeroParticles({
  className,
  color = "#f0be78",
}: {
  className?: string;
  color?: string;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);
  // Client-only component (dynamic, ssr: false), so window is available at first render.
  const [count] = useState(() => (window.innerWidth < 768 ? 120 : 260));

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className={className} aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        frameloop={active ? "always" : "never"}
        gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
        camera={{ position: [0, 0, 10], fov: 50 }}
        style={{ pointerEvents: "none" }}
        eventSource={document.body}
        eventPrefix="client"
      >
        <Dust count={count} color={color} />
      </Canvas>
    </div>
  );
}

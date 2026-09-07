"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Float } from "@react-three/drei";
import * as THREE from "three";

/**
 * Bellissimo's kraft takeaway cup, built procedurally: a lathe body with the
 * round "Fresh & Natural · Bellissimo · Coffee" stamp painted to a canvas
 * texture, a white lid, and a paper sleeve band. Drag to spin, hover to tilt.
 */

function makeStampTexture(): THREE.CanvasTexture {
  const w = 2048;
  const h = 1024;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;

  // Kraft paper base with faint fibre noise.
  ctx.fillStyle = "#c7a274";
  ctx.fillRect(0, 0, w, h);
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (Math.random() - 0.5) * 18;
    d[i] += n;
    d[i + 1] += n;
    d[i + 2] += n * 0.8;
  }
  ctx.putImageData(img, 0, 0);

  const cx = w * 0.5;
  const cy = h * 0.5;
  const R = 300;
  const brown = "#3a2115";

  const serif = document.fonts?.check('italic 100px "Fraunces"') ? '"Fraunces"' : "Georgia";
  const sans = document.fonts?.check('600 40px "Manrope"') ? '"Manrope"' : "Arial";

  ctx.strokeStyle = brown;
  ctx.fillStyle = brown;
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, R - 22, 0, Math.PI * 2);
  ctx.stroke();

  const arcText = (text: string, radius: number, startAngle: number, size: number, flip = false) => {
    ctx.save();
    ctx.font = `600 ${size}px ${sans}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const spacing = 0.075;
    const total = spacing * (text.length - 1);
    let a = startAngle - total / 2;
    for (const ch of text) {
      ctx.save();
      ctx.translate(cx + Math.cos(a) * radius, cy + Math.sin(a) * radius);
      ctx.rotate(a + (flip ? -Math.PI / 2 : Math.PI / 2));
      ctx.fillText(ch, 0, 0);
      ctx.restore();
      a += spacing;
    }
    ctx.restore();
  };
  arcText("FRESH & NATURAL", R - 70, -Math.PI / 2, 34);
  arcText("COFFEE", R - 70, Math.PI / 2, 44, true);

  // Stars
  ctx.font = `700 34px ${sans}`;
  ctx.textAlign = "center";
  ctx.fillText("★  ★  ★", cx, cy - 138);

  // Script-like wordmark
  ctx.font = `italic 500 132px ${serif}`;
  ctx.fillText("Bellissimo", cx, cy - 12);

  // Cup glyph
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(cx - 60, cy + 70);
  ctx.lineTo(cx + 60, cy + 70);
  ctx.lineTo(cx + 44, cy + 140);
  ctx.lineTo(cx - 44, cy + 140);
  ctx.closePath();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx + 78, cy + 100, 22, -Math.PI / 2, Math.PI / 2);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  tex.offset.x = 0.5; // stamp centred on the front (u = 0 faces +z)
  return tex;
}

function Cup({ spinRef }: { spinRef: React.MutableRefObject<{ v: number; drag: boolean; x: number }> }) {
  const group = useRef<THREE.Group>(null);
  const { pointer } = useThree();
  const [stamp, setStamp] = useState<THREE.CanvasTexture | null>(null);

  useEffect(() => {
    let alive = true;
    const build = () => alive && setStamp(makeStampTexture());
    if (document.fonts?.ready) document.fonts.ready.then(build);
    else build();
    return () => {
      alive = false;
    };
  }, []);

  const bodyGeo = useMemo(() => {
    const pts: THREE.Vector2[] = [];
    pts.push(new THREE.Vector2(0, 0));
    pts.push(new THREE.Vector2(0.58, 0));
    pts.push(new THREE.Vector2(0.62, 0.04));
    for (let i = 0; i <= 10; i++) {
      const t = i / 10;
      pts.push(new THREE.Vector2(0.62 + t * 0.2, 0.04 + t * 1.96));
    }
    pts.push(new THREE.Vector2(0.84, 2.02));
    pts.push(new THREE.Vector2(0.86, 2.06));
    pts.push(new THREE.Vector2(0.8, 2.06));
    return new THREE.LatheGeometry(pts, 96);
  }, []);

  const lidGeo = useMemo(() => {
    const pts: THREE.Vector2[] = [
      new THREE.Vector2(0.82, 2.0),
      new THREE.Vector2(0.9, 2.02),
      new THREE.Vector2(0.9, 2.16),
      new THREE.Vector2(0.86, 2.2),
      new THREE.Vector2(0.62, 2.22),
      new THREE.Vector2(0.6, 2.3),
      new THREE.Vector2(0.52, 2.36),
      new THREE.Vector2(0.44, 2.46),
      new THREE.Vector2(0.3, 2.5),
      new THREE.Vector2(0, 2.5),
    ];
    return new THREE.LatheGeometry(pts, 96);
  }, []);

  useFrame((_, delta) => {
    const g = group.current;
    if (!g) return;
    const s = spinRef.current;
    if (!s.drag) s.v *= 0.94;
    g.rotation.y += s.v + (s.drag ? 0 : 0.0035);
    const targetX = pointer.y * -0.18;
    const targetZ = pointer.x * 0.12;
    g.rotation.x += (targetX - g.rotation.x) * Math.min(1, delta * 3);
    g.rotation.z += (targetZ - g.rotation.z) * Math.min(1, delta * 3);
  });

  return (
    <group ref={group} position={[0, -1.15, 0]} rotation={[0, -0.35, 0]}>
      <mesh geometry={bodyGeo} castShadow>
        <meshStandardMaterial
          color={stamp ? "#ffffff" : "#c7a274"}
          map={stamp ?? undefined}
          roughness={0.82}
          metalness={0}
        />
      </mesh>
      <mesh geometry={lidGeo}>
        <meshPhysicalMaterial color="#f1ece3" roughness={0.35} clearcoat={0.4} clearcoatRoughness={0.4} />
      </mesh>
    </group>
  );
}

function Scene() {
  const spin = useRef({ v: 0, drag: false, x: 0 });
  const { gl } = useThree();

  useEffect(() => {
    const el = gl.domElement;
    const down = (e: PointerEvent) => {
      spin.current.drag = true;
      spin.current.x = e.clientX;
      el.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!spin.current.drag) return;
      const dx = e.clientX - spin.current.x;
      spin.current.x = e.clientX;
      spin.current.v = dx * 0.008;
    };
    const up = () => {
      spin.current.drag = false;
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    return () => {
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
  }, [gl]);

  return (
    <>
      <ambientLight intensity={0.55} color="#f3e6d3" />
      <directionalLight position={[3, 5, 4]} intensity={2.2} color="#ffd6a3" castShadow />
      <directionalLight position={[-4, 2, -2]} intensity={0.6} color="#9fb4d1" />
      <spotLight position={[0, 6, -4]} intensity={3} color="#ffb86b" angle={0.6} penumbra={1} />
      <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.5}>
        <Cup spinRef={spin} />
      </Float>
      <ContactShadows position={[0, -1.3, 0]} opacity={0.55} scale={6} blur={2.6} far={3} color="#000000" />
    </>
  );
}

export default function CoffeeCup({ className }: { className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className={className} style={{ touchAction: "pan-y" }}>
      <Canvas
        dpr={[1, 1.75]}
        frameloop={active ? "always" : "never"}
        shadows
        gl={{ antialias: true, alpha: true }}
        camera={{ position: [0, 0.6, 6.2], fov: 32 }}
        style={{ cursor: "grab" }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}

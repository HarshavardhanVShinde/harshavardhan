"use client";

import { useRef, useMemo, useCallback, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/* ─────────────────────────────────────────────
   VERTEX SHADER — Morphing particle field
   Inspired by threejs.org hero aesthetic
───────────────────────────────────────────── */
const vertexShader = `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uMouseRadius;

  attribute float aRandom;
  attribute float aSize;
  attribute vec3 aColor;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vDistance;

  //
  // Simplex-like noise for organic motion
  //
  vec3 mod289(vec3 x) { return x - floor(x * (1.0/289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0/289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0/6.0, 1.0/3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod289(i);
    vec4 p = permute(permute(permute(
      i.z + vec4(0.0, i1.z, i2.z, 1.0))
      + i.y + vec4(0.0, i1.y, i2.y, 1.0))
      + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0)*2.0 + 1.0;
    vec4 s1 = floor(b1)*2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m*m, vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
  }

  void main() {
    vec3 pos = position;

    // ── Organic noise displacement ──
    float t = uTime * 0.15;
    float noiseScale = 0.8;
    float n1 = snoise(pos * noiseScale + vec3(t, 0.0, 0.0)) * 0.5;
    float n2 = snoise(pos * noiseScale + vec3(0.0, t * 0.7, 0.0)) * 0.5;
    float n3 = snoise(pos * noiseScale + vec3(0.0, 0.0, t * 0.5)) * 0.3;
    pos += vec3(n1, n2, n3);

    // ── Gentle wave ──
    pos.y += sin(pos.x * 0.5 + uTime * 0.3) * 0.15;
    pos.x += cos(pos.z * 0.5 + uTime * 0.2) * 0.1;

    // ── Breathing ──
    float breathe = 1.0 + sin(uTime * 0.4) * 0.02;
    pos *= breathe;

    // ── Mouse interaction — elegant repulsion with swirl ──
    vec3 mousePos = vec3(uMouse * 3.0, 0.0);
    vec3 diff = pos - mousePos;
    float dist2Mouse = length(diff);
    float mouseInfluence = smoothstep(uMouseRadius, 0.0, dist2Mouse);

    // Repulsion push
    vec3 pushDir = dist2Mouse > 0.001 ? normalize(diff) : vec3(0.0, 1.0, 0.0);
    pos += pushDir * mouseInfluence * 0.8;

    // Swirl around cursor (tangential force)
    vec3 tangent = normalize(cross(pushDir, vec3(0.0, 0.0, 1.0)));
    pos += tangent * mouseInfluence * 0.4 * sin(uTime * 2.0 + aRandom * 6.28);

    // Z push for depth
    pos.z += mouseInfluence * 0.6;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    vDistance = length(mvPosition.xyz);
    vColor = aColor;

    // Particles near mouse get brighter and bigger
    float sizeMult = 1.0 + mouseInfluence * 2.5;
    gl_PointSize = aSize * sizeMult * (100.0 / vDistance);

    // Alpha based on depth and mouse proximity
    float depthAlpha = smoothstep(14.0, 4.0, vDistance);
    float mouseAlpha = mouseInfluence * 0.5;
    vAlpha = depthAlpha * (0.35 + mouseAlpha);
  }
`;

/* ─────────────────────────────────────────────
   FRAGMENT SHADER — Soft particles with glow
───────────────────────────────────────────── */
const fragmentShader = `
  uniform float uTime;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vDistance;

  void main() {
    // Soft circle with glow falloff
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;

    // Core: sharp inner, soft outer
    float core = 1.0 - smoothstep(0.0, 0.15, dist);
    float glow = 1.0 - smoothstep(0.0, 0.5, dist);
    glow = pow(glow, 1.8);

    float alpha = (core * 0.8 + glow * 0.6) * vAlpha * 1.5;

    // Subtle twinkle
    float twinkle = sin(uTime * 1.5 + vDistance * 3.0) * 0.2 + 0.8;

    gl_FragColor = vec4(vColor, alpha * twinkle);
  }
`;

/* ─────────────────────────────────────────────
   PARTICLE FIELD — Main scene component
───────────────────────────────────────────── */
function ParticleField() {
  const pointsRef = useRef<THREE.Points>(null);
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const mouse = useRef({ x: 999, y: 999 });
  const smoothMouse = useRef({ x: 999, y: 999 });
  const { viewport } = useThree();

  const count = 2500;

  const { geometry } = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const randoms = new Float32Array(count);
    const sizes = new Float32Array(count);
    const colors = new Float32Array(count * 3);

    // Color palette
    const palette = [
      new THREE.Color("#4FFFA4"), // Accent green
      new THREE.Color("#00E5FF"), // Cyan
      new THREE.Color("#7B61FF"), // Purple
      new THREE.Color("#4FFFA4"), // More green (weighted)
      new THREE.Color("#00D4AA"), // Teal
      new THREE.Color("#8B5CF6"), // Violet
    ];

    for (let i = 0; i < count; i++) {
      // Distribute in a wide field — fills the viewport
      // Mix of sphere distribution and flat spread for depth
      const method = Math.random();

      if (method < 0.4) {
        // Fibonacci sphere — creates the central dense cluster
        const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
        const theta = Math.PI * (1 + Math.sqrt(5)) * i;
        const r = 2.5 + (Math.random() - 0.5) * 1.0;
        positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        positions[i * 3 + 2] = r * Math.cos(phi) + (Math.random() - 0.5) * 2;
      } else if (method < 0.75) {
        // Wide flat spread — ambient background particles
        positions[i * 3] = (Math.random() - 0.5) * 14;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
      } else {
        // Flowing curves — create elegant streaks
        const t = Math.random() * Math.PI * 4;
        const r = 1.5 + Math.random() * 3;
        positions[i * 3] = r * Math.cos(t) + (Math.random() - 0.5);
        positions[i * 3 + 1] = Math.sin(t * 0.5) * 2 + (Math.random() - 0.5) * 2;
        positions[i * 3 + 2] = r * Math.sin(t) * 0.5 + (Math.random() - 0.5) * 2;
      }

      randoms[i] = Math.random();
      sizes[i] = 0.4 + Math.random() * 2.5;

      // Assign color from palette
      const color = palette[Math.floor(Math.random() * palette.length)];
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }

    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("aRandom", new THREE.BufferAttribute(randoms, 1));
    geo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));

    return { geometry: geo };
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(999, 999) },
      uMouseRadius: { value: 2.5 },
    }),
    []
  );

  const handlePointerMove = useCallback(
    (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    },
    []
  );

  useEffect(() => {
    window.addEventListener("mousemove", handlePointerMove);
    return () => window.removeEventListener("mousemove", handlePointerMove);
  }, [handlePointerMove]);

  useFrame(({ clock }) => {
    if (!matRef.current || !pointsRef.current) return;
    const t = clock.getElapsedTime();

    // Smooth mouse following
    smoothMouse.current.x += (mouse.current.x - smoothMouse.current.x) * 0.05;
    smoothMouse.current.y += (mouse.current.y - smoothMouse.current.y) * 0.05;

    matRef.current.uniforms.uTime.value = t;
    matRef.current.uniforms.uMouse.value.set(
      smoothMouse.current.x * viewport.width * 0.5,
      smoothMouse.current.y * viewport.height * 0.5
    );

    // Very slow ambient rotation
    pointsRef.current.rotation.y = t * 0.02;
    pointsRef.current.rotation.x = Math.sin(t * 0.03) * 0.05;
  });

  return (
    <group position={[1.5, 0, 0]}>
      {/* Main particle system */}
      <points ref={pointsRef} geometry={geometry}>
        <shaderMaterial
          ref={matRef}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

/* ─────────────────────────────────────────────
   CANVAS WRAPPER
───────────────────────────────────────────── */
export default function ParticleSphereCanvas() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ background: "transparent" }}
      >
        <ParticleField />
      </Canvas>
    </div>
  );
}

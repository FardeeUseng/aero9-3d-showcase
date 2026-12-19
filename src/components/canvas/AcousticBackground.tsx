"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { scrollState } from "@/lib/scrollState";

const HALO_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const HALO_FRAGMENT_SHADER = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vec2 centered = (vUv - 0.5) * 2.0;
    float d = length(centered * vec2(0.88, 1.0));

    // Soft multi-layered diffused studio backlight separating dark titanium from #151618
    float inner = exp(-d * d * 3.1) * 0.34;
    float outer = exp(-d * d * 1.15) * 0.16;
    float vignetteMask = 1.0 - smoothstep(0.65, 1.0, d);

    vec3 innerCol = vec3(0.46, 0.55, 0.66);
    vec3 outerCol = vec3(0.24, 0.31, 0.39);
    vec3 color = innerCol * inner + outerCol * outer;
    float alpha = (inner + outer) * vignetteMask;

    gl_FragColor = vec4(color, clamp(alpha, 0.0, 0.42));
  }
`;

interface WaveStrandConfig {
  color: string;
  opacity: number;
  freq: number;
  speed: number;
  amp: number;
  phase: number;
  zOffset: number;
  verticalShift: number;
  geometry: THREE.BufferGeometry;
  positions: Float32Array;
  material: THREE.LineBasicMaterial;
  line: THREE.Line;
}

const WAVE_SEGMENTS = 160;
const WAVE_SPAN = 11.2;

function createMeasurementTicks(
  radius: number,
  count: number,
  majorEvery: number,
  minorLen: number,
  majorLen: number,
): THREE.BufferGeometry {
  const positions: number[] = [];
  for (let i = 0; i < count; i += 1) {
    const angle = (i / count) * Math.PI * 2;
    const isMajor = i % majorEvery === 0;
    const r0 = radius;
    const r1 = radius + (isMajor ? majorLen : minorLen);
    positions.push(
      Math.cos(angle) * r0,
      Math.sin(angle) * r0,
      0,
      Math.cos(angle) * r1,
      Math.sin(angle) * r1,
      0,
    );
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  return geo;
}

function createPartialArc(
  radius: number,
  startRad: number,
  endRad: number,
  steps: number,
): THREE.BufferGeometry {
  const positions: number[] = [];
  for (let i = 0; i < steps; i += 1) {
    const a0 = THREE.MathUtils.lerp(startRad, endRad, i / steps);
    const a1 = THREE.MathUtils.lerp(startRad, endRad, (i + 1) / steps);
    positions.push(
      Math.cos(a0) * radius,
      Math.sin(a0) * radius,
      0,
      Math.cos(a1) * radius,
      Math.sin(a1) * radius,
      0,
    );
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));

  return geo;
}

/**
 * Quiet-luxury animated 3D acoustic background rendered behind the AERO-9:
 * - Diffused radial studio backlight halo
 * - Slowly rotating concentric acoustic measurement rings with delicate ticks
 * - Real-time kinetic silver-gray & ice-blue sine-wave soundwave ribbons
 *   reacting smoothly to scroll velocity
 * - Minimal floating micro-particles via drei <Sparkles />
 * - Subtle mouse parallax isolated from OrbitControls
 */
export function AcousticBackground() {
  const rootRef = useRef<THREE.Group>(null);
  const parallaxRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Group>(null);
  const ringBRef = useRef<THREE.Group>(null);
  const ringCRef = useRef<THREE.Group>(null);
  const wavePhaseRef = useRef(0);
  const smoothVelRef = useRef(0);

  const ringAssets = useMemo(() => {
    const ticksInner = createMeasurementTicks(1.52, 72, 9, 0.032, 0.068);
    const ticksMid = createMeasurementTicks(2.12, 120, 10, 0.036, 0.082);
    const ticksOuter = createMeasurementTicks(2.85, 60, 10, 0.025, 0.055);
    const arcA = createPartialArc(1.82, -0.35, Math.PI * 0.42, 48);
    const arcB = createPartialArc(1.82, Math.PI * 0.85, Math.PI * 1.55, 48);
    const arcC = createPartialArc(2.44, Math.PI * 0.18, Math.PI * 0.78, 48);
    const arcD = createPartialArc(2.44, Math.PI * 1.25, Math.PI * 1.88, 48);

    const axisCross = new THREE.BufferGeometry();
    axisCross.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(
        [-3.4, 0, 0, 3.4, 0, 0, 0, -2.8, 0, 0, 2.8, 0],
        3,
      ),
    );

    return {
      ticksInner,
      ticksMid,
      ticksOuter,
      arcA,
      arcB,
      arcC,
      arcD,
      axisCross,
    };
  }, []);

  // Pre-allocate all kinetic sine-wave strand buffers once for zero-GC 60fps updates.
  const waveStrands = useMemo<WaveStrandConfig[]>(() => {
    const strands: WaveStrandConfig[] = [];
    const total = 14;

    for (let i = 0; i < total; i += 1) {
      const ratio = i / (total - 1);
      const isIceBlue = i % 3 === 0 || i === 6;
      const color = isIceBlue ? "#7DD3FC" : "#94A3B8";
      const opacity = isIceBlue
        ? 0.17 + (1 - Math.abs(ratio - 0.5) * 1.6) * 0.16
        : 0.12 + (1 - Math.abs(ratio - 0.5) * 1.6) * 0.14;
      const positions = new Float32Array(WAVE_SEGMENTS * 3);

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute(
        "position",
        new THREE.BufferAttribute(positions, 3),
      );

      const material = new THREE.LineBasicMaterial({
        color,
        transparent: true,
        opacity: Math.max(0.08, opacity),
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });

      const line = new THREE.Line(geometry, material);

      strands.push({
        color,
        opacity,
        freq: 1.45 + (i % 4) * 0.18,
        speed: 0.72 + (ratio - 0.5) * 0.34,
        amp: 0.42 + (i % 5) * 0.11,
        phase: ratio * Math.PI * 1.45,
        zOffset: -1.85 - (i % 3) * 0.08,
        verticalShift: (ratio - 0.5) * 0.24,
        geometry,
        positions,
        material,
        line,
      });
    }

    return strands;
  }, []);

  useEffect(() => {
    return () => {
      Object.values(ringAssets).forEach((geo) => geo.dispose());

      for (const strand of waveStrands) {
        strand.geometry.dispose();
        strand.material.dispose();
      }
    };
  }, [ringAssets, waveStrands]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    const p = scrollState.progress;

    // Smoothly react to scroll velocity while decaying gracefully at rest.
    const rawVel = Math.min(8, Math.abs(scrollState.velocity));
    smoothVelRef.current = THREE.MathUtils.lerp(
      smoothVelRef.current,
      rawVel,
      Math.min(1, delta * 5),
    );
    scrollState.velocity *= Math.exp(-delta * 6);

    const energy = smoothVelRef.current;
    wavePhaseRef.current += delta * (0.85 + energy * 0.52);

    // Keep the acoustic backdrop softly oriented to the camera behind the model.
    const root = rootRef.current;
    if (root) {
      root.quaternion.slerp(state.camera.quaternion, Math.min(1, delta * 4.5));
    }

    // Gentle isolated mouse parallax on background layers only.
    const parallax = parallaxRef.current;
    if (parallax) {
      const targetX = -scrollState.pointerX * 0.22;
      const targetY = scrollState.pointerY * 0.14;
      parallax.position.x = THREE.MathUtils.lerp(
        parallax.position.x,
        targetX,
        Math.min(1, delta * 3),
      );
      parallax.position.y = THREE.MathUtils.lerp(
        parallax.position.y,
        targetY,
        Math.min(1, delta * 3),
      );
    }

    // Delicate Z-axis rotation of concentric acoustic measurement rings.
    if (ringARef.current) {
      ringARef.current.rotation.z = t * 0.024 + p * 0.55;
    }

    if (ringBRef.current) {
      ringBRef.current.rotation.z = -t * 0.017 - p * 0.42;
    }

    if (ringCRef.current) {
      ringCRef.current.rotation.z = t * 0.011 + p * 0.28;
    }

    // Update intertwined sine-wave ribbon soundwave strands.
    const waveTime = wavePhaseRef.current;
    const ampBoost = 1 + Math.min(0.45, energy * 0.08);
    const halfSpan = WAVE_SPAN * 0.5;

    for (let s = 0; s < waveStrands.length; s += 1) {
      const strand = waveStrands[s];
      const posAttr = strand.geometry.getAttribute(
        "position",
      ) as THREE.BufferAttribute;
      const arr = strand.positions;

      for (let i = 0; i < WAVE_SEGMENTS; i += 1) {
        const u = i / (WAVE_SEGMENTS - 1);
        const x = u * WAVE_SPAN - halfSpan;

        // Taper smoothly at outer edges with harmonic waist nodes echoing acoustic reference art.
        const edgeFade = Math.sin(u * Math.PI);
        const pinch =
          0.22 +
          0.78 *
            Math.abs(Math.sin(x * 0.72 + Math.sin(waveTime * 0.28) * 0.18));
        const envelope = edgeFade * pinch;

        const carrier = Math.sin(
          x * strand.freq - waveTime * strand.speed + strand.phase,
        );
        const overtone =
          Math.sin(
            x * (strand.freq * 1.9) + waveTime * 0.42 + strand.phase * 1.6,
          ) * 0.16;

        const y =
          (carrier + overtone) * strand.amp * ampBoost * envelope +
          strand.verticalShift * edgeFade;

        const idx = i * 3;
        arr[idx] = x;
        arr[idx + 1] = y - 0.12;
        arr[idx + 2] = 0;
      }

      posAttr.needsUpdate = true;
    }
  });

  return (
    <group ref={rootRef} position={[0, 1.08, 0]}>
      <group ref={parallaxRef}>
        {/* Soft diffused radial backlight halo behind headphones */}
        <mesh position={[0, 0, -2.55]} renderOrder={-4}>
          <planeGeometry args={[10.5, 9.2]} />
          <shaderMaterial
            vertexShader={HALO_VERTEX_SHADER}
            fragmentShader={HALO_FRAGMENT_SHADER}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        {/* Faint crosshair guide axes */}
        <lineSegments geometry={ringAssets.axisCross} position={[0, 0, -2.35]}>
          <lineBasicMaterial
            color="#94A3B8"
            transparent
            opacity={0.07}
            depthWrite={false}
          />
        </lineSegments>

        {/* Inner concentric measurement ring */}
        <group ref={ringARef} position={[0, 0, -2.18]}>
          <mesh>
            <ringGeometry args={[1.514, 1.52, 128]} />
            <meshBasicMaterial
              color="#CBD5E1"
              transparent
              opacity={0.14}
              depthWrite={false}
            />
          </mesh>
          <lineSegments geometry={ringAssets.ticksInner}>
            <lineBasicMaterial
              color="#94A3B8"
              transparent
              opacity={0.16}
              depthWrite={false}
            />
          </lineSegments>
        </group>

        {/* Middle concentric acoustic calibration ring + partial arcs */}
        <group ref={ringBRef} position={[0, 0, -2.28]}>
          <mesh>
            <ringGeometry args={[2.114, 2.12, 128]} />
            <meshBasicMaterial
              color="#94A3B8"
              transparent
              opacity={0.11}
              depthWrite={false}
            />
          </mesh>
          <lineSegments geometry={ringAssets.ticksMid}>
            <lineBasicMaterial
              color="#94A3B8"
              transparent
              opacity={0.14}
              depthWrite={false}
            />
          </lineSegments>
          <lineSegments geometry={ringAssets.arcA}>
            <lineBasicMaterial
              color="#7DD3FC"
              transparent
              opacity={0.22}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </lineSegments>
          <lineSegments geometry={ringAssets.arcB}>
            <lineBasicMaterial
              color="#CBD5E1"
              transparent
              opacity={0.18}
              depthWrite={false}
            />
          </lineSegments>
        </group>

        {/* Outer faint architectural ring */}
        <group ref={ringCRef} position={[0, 0, -2.38]}>
          <mesh>
            <ringGeometry args={[2.845, 2.85, 128]} />
            <meshBasicMaterial
              color="#94A3B8"
              transparent
              opacity={0.075}
              depthWrite={false}
            />
          </mesh>
          <lineSegments geometry={ringAssets.ticksOuter}>
            <lineBasicMaterial
              color="#94A3B8"
              transparent
              opacity={0.09}
              depthWrite={false}
            />
          </lineSegments>
          <lineSegments geometry={ringAssets.arcC}>
            <lineBasicMaterial
              color="#94A3B8"
              transparent
              opacity={0.14}
              depthWrite={false}
            />
          </lineSegments>
          <lineSegments geometry={ringAssets.arcD}>
            <lineBasicMaterial
              color="#7DD3FC"
              transparent
              opacity={0.16}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </lineSegments>
        </group>

        {/* Kinetic intertwined silver-gray & soft ice-blue sine-wave lines */}
        {waveStrands.map((strand, index) => (
          <primitive
            key={index}
            object={strand.line}
            position={[0, 0, strand.zOffset]}
          />
        ))}
      </group>

      {/* Minimal floating micro-particles requested by spec */}
      <Sparkles
        count={45}
        scale={8}
        size={1.2}
        speed={0.15}
        opacity={0.25}
        color="#CBD5E1"
      />
    </group>
  );
}

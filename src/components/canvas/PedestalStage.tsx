"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import { scrollState } from "@/lib/scrollState";

function smoothStep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Refined matte graphite turntable pedestal rendered beneath the headphones
 * during Section 03 (3D Customizer) with delicate silver/slate calibration ticks.
 */
export function PedestalStage() {
  const groupRef = useRef<THREE.Group>(null);
  const topDiscMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const sideMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const ringMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const innerRingMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const gridMatRef = useRef<THREE.LineBasicMaterial>(null);

  const subtleRingGeo = useMemo(
    () => new THREE.RingGeometry(1.16, 1.174, 96),
    [],
  );
  const innerRingGeo = useMemo(
    () => new THREE.RingGeometry(1.04, 1.048, 96),
    [],
  );

  const tickLinesGeo = useMemo(() => {
    const positions: number[] = [];
    const tickCount = 72;
    for (let i = 0; i < tickCount; i += 1) {
      const angle = (i / tickCount) * Math.PI * 2;
      const isMajor = i % 6 === 0;
      const innerR = isMajor ? 1.24 : 1.28;
      const outerR = isMajor ? 1.36 : 1.32;
      positions.push(
        Math.cos(angle) * innerR,
        0,
        Math.sin(angle) * innerR,
        Math.cos(angle) * outerR,
        0,
        Math.sin(angle) * outerR,
      );
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(positions, 3),
    );

    return geo;
  }, []);

  useFrame((_, delta) => {
    const group = groupRef.current;
    if (!group) {
      return;
    }

    const p = scrollState.progress;
    const b = scrollState.sectionBounds;
    const enter = smoothStep(
      b.customizerStart - 0.04,
      b.customizerStart + 0.04,
      p,
    );
    const exit = 1 - smoothStep(b.specsStart - 0.05, b.specsStart + 0.03, p);
    const targetVisibility = enter * exit;

    const currentScale = group.userData.vis ?? 0;
    const lerpFactor = 1 - Math.exp(-delta * 6.5);
    const nextVis =
      currentScale + (targetVisibility - currentScale) * lerpFactor;
    group.userData.vis = nextVis;

    group.visible = nextVis > 0.01;
    if (!group.visible) {
      return;
    }

    group.position.y = -0.114 - (1 - nextVis) * 0.32;
    const s = 0.9 + nextVis * 0.1;
    group.scale.set(s, 1, s);

    if (topDiscMatRef.current) {
      topDiscMatRef.current.opacity = nextVis * 0.96;
    }

    if (sideMatRef.current) {
      sideMatRef.current.opacity = nextVis * 0.92;
    }

    if (ringMatRef.current) {
      ringMatRef.current.opacity = nextVis * 0.38;
    }

    if (innerRingMatRef.current) {
      innerRingMatRef.current.opacity = nextVis * 0.2;
    }

    if (gridMatRef.current) {
      gridMatRef.current.opacity = nextVis * 0.26;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.114, 0]} visible={false}>
      <mesh position={[0, 0.055, 0]} receiveShadow>
        <cylinderGeometry args={[1.22, 1.25, 0.11, 96]} />
        <meshStandardMaterial
          ref={topDiscMatRef}
          color="#17191D"
          roughness={0.88}
          metalness={0.08}
          transparent
          opacity={0}
        />
      </mesh>

      <mesh position={[0, -0.02, 0]} receiveShadow>
        <cylinderGeometry args={[1.27, 1.31, 0.045, 96]} />
        <meshStandardMaterial
          ref={sideMatRef}
          color="#23262C"
          roughness={0.58}
          metalness={0.42}
          transparent
          opacity={0}
        />
      </mesh>

      <mesh
        geometry={subtleRingGeo}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.112, 0]}
      >
        <meshBasicMaterial
          ref={ringMatRef}
          color="#CBD5E1"
          transparent
          opacity={0}
        />
      </mesh>

      <mesh
        geometry={innerRingGeo}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.112, 0]}
      >
        <meshBasicMaterial
          ref={innerRingMatRef}
          color="#94A3B8"
          transparent
          opacity={0}
        />
      </mesh>

      <lineSegments geometry={tickLinesGeo} position={[0, 0.008, 0]}>
        <lineBasicMaterial
          ref={gridMatRef}
          color="#94A3B8"
          transparent
          opacity={0}
        />
      </lineSegments>
    </group>
  );
}

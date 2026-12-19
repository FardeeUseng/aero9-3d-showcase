"use client";

import { Component, Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment } from "@react-three/drei";
import * as THREE from "three";

import { useShowcaseStore } from "@/store/useShowcaseStore";

import { CameraRig } from "@/components/canvas/CameraRig";
import { Aero9Model } from "@/components/canvas/Aero9Model";
import { CanvasLoader } from "@/components/canvas/CanvasLoader";
import { PedestalStage } from "@/components/canvas/PedestalStage";
import { AcousticBackground } from "@/components/canvas/AcousticBackground";

import { cn } from "@/lib/utils";
import { scrollState } from "@/lib/scrollState";

interface ErrorBoundaryState {
  hasError: boolean;
}

class SceneErrorBoundary extends Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full w-full items-center justify-center bg-[#151618] p-8 text-center">
          <div className="max-w-sm rounded-xl border border-white/10 bg-[#1A1C20]/80 p-6 shadow-2xl backdrop-blur-md">
            <h2 className="text-sm font-medium text-[#F1F5F9]">
              3D Preview Unavailable
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
              WebGL could not initialize in this browser context. Please enable
              hardware acceleration or refresh the page.
            </p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

/**
 * Fixed full-screen Dark Matte Graphite (#151618) React Three Fiber canvas with
 * quiet-luxury brushed-titanium studio lighting and animated acoustic backdrop.
 */
export function SceneCanvas() {
  const rigGroupRef = useRef<THREE.Group | null>(null);
  const activeSection = useShowcaseStore((state) => state.activeSection);
  const isOrbitInteracting = useShowcaseStore(
    (state) => state.isOrbitInteracting,
  );
  const [contextLost, setContextLost] = useState(false);

  const isCustomizerActive = activeSection === "customizer";

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      if (window.innerWidth === 0 || window.innerHeight === 0) {
        return;
      }

      scrollState.pointerX = (event.clientX / window.innerWidth) * 2 - 1;
      scrollState.pointerY = (event.clientY / window.innerHeight) * 2 - 1;
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  if (contextLost) {
    return (
      <div className="fixed inset-0 z-0 flex items-center justify-center bg-[#151618]">
        <div
          className={cn(
            "rounded-xl border px-6 py-4 text-xs",
            "text-[#94A3B8] backdrop-blur-md border-white/10 bg-[#1A1C20]/80",
          )}
        >
          WebGL context lost — please refresh to restore the 3D studio.
        </div>
      </div>
    );
  }

  let cursorClass = "pointer-events-none";
  if (isCustomizerActive && isOrbitInteracting) {
    cursorClass = "pointer-events-auto cursor-grabbing";
  } else if (isCustomizerActive) {
    cursorClass = "pointer-events-auto cursor-grab";
  }

  return (
    <div
      className={cn(
        "fixed inset-0 z-0 h-screen w-screen bg-[#151618]",
        cursorClass,
      )}
      aria-label="AERO-9 Dark Matte Graphite 3D Studio Canvas"
    >
      <SceneErrorBoundary>
        <Canvas
          shadows="percentage"
          dpr={[1, 2]}
          camera={{ fov: 35, near: 0.1, far: 60, position: [2.35, 1.5, 4.78] }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.08,
          }}
          onCreated={({ gl }) => {
            const canvasEl = gl.domElement;
            canvasEl.addEventListener("webglcontextlost", (event) => {
              event.preventDefault();
              setContextLost(true);
            });
          }}
        >
          <color attach="background" args={["#151618"]} />
          <fog attach="fog" args={["#151618", 10.5, 26]} />

          {/* Controlled studio IBL so brushed gunmetal titanium stays rich & luminous */}
          <Environment preset="studio" environmentIntensity={0.55} />

          {/* Quiet-luxury studio lighting rig */}
          <ambientLight intensity={0.22} color="#DCE2EC" />
          <hemisphereLight args={["#E2E8F0", "#181A1E", 0.42]} />

          {/* Crisp front-top sculpting key light */}
          <directionalLight
            position={[3.4, 6.2, 5.2]}
            intensity={2.4}
            color="#F8FAFC"
            castShadow
            shadow-mapSize={[2048, 2048]}
            shadow-bias={-0.0003}
            shadow-normalBias={0.02}
            shadow-radius={4}
            shadow-camera-left={-3.5}
            shadow-camera-right={3.5}
            shadow-camera-top={3.5}
            shadow-camera-bottom={-3.5}
            shadow-camera-near={1}
            shadow-camera-far={20}
          />

          {/* Cool-white / silver rim light tracing headband arch & earcup bezels */}
          <directionalLight
            position={[-4.8, 3.8, -4.6]}
            intensity={1.95}
            color="#E2E8F0"
          />

          {/* Subtle warm-neutral right edge fill separating titanium arms from matte dark backdrop */}
          <directionalLight
            position={[5.0, 2.2, -3.5]}
            intensity={0.9}
            color="#CBD5E1"
          />

          {/* Gentle front shadow lift keeping perforated leather readable */}
          <directionalLight
            position={[-2.6, 1.4, 4.8]}
            intensity={0.62}
            color="#E2E8F0"
          />

          {/* Animated acoustic rings, kinetic soundwave lines, halo & sparkles */}
          <AcousticBackground />

          <Suspense fallback={<CanvasLoader />}>
            <Aero9Model rigGroupRef={rigGroupRef} />
            <PedestalStage />
            <ContactShadows
              position={[0, -0.003, 0]}
              opacity={0.48}
              scale={5.8}
              blur={2.8}
              far={3.2}
              resolution={512}
              color="#000000"
            />
          </Suspense>

          <CameraRig rigGroupRef={rigGroupRef} />
        </Canvas>
      </SceneErrorBoundary>
    </div>
  );
}

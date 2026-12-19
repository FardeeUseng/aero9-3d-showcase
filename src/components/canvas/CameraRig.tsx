"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";

import { useShowcaseStore } from "@/store/useShowcaseStore";

import { scrollState } from "@/lib/scrollState";

interface CameraPose {
  camPos: THREE.Vector3;
  target: THREE.Vector3;
  screenX: number;
  screenY: number;
  modelRotY: number;
}

type PoseKey =
  | "hero"
  | "features"
  | "featuresExploded"
  | "customizer"
  | "specs";

const DESKTOP_POSES: Record<PoseKey, CameraPose> = {
  hero: {
    camPos: new THREE.Vector3(2.35, 1.5, 4.78),
    target: new THREE.Vector3(0, 1.12, 0),
    screenX: 0.68,
    screenY: 0.51,
    modelRotY: 0,
  },
  features: {
    camPos: new THREE.Vector3(-3.35, 0.92, -2.55),
    target: new THREE.Vector3(-0.55, 0.72, 0.02),
    screenX: 0.27,
    screenY: 0.5,
    modelRotY: 0,
  },
  featuresExploded: {
    camPos: new THREE.Vector3(-4.95, 1.68, -6.75),
    target: new THREE.Vector3(0, 0.92, 0),
    screenX: 0.26,
    screenY: 0.51,
    modelRotY: 0,
  },
  customizer: {
    camPos: new THREE.Vector3(2.28, 1.56, 5.55),
    target: new THREE.Vector3(0, 0.98, 0),
    screenX: 0.31,
    screenY: 0.45,
    modelRotY: 0,
  },
  specs: {
    camPos: new THREE.Vector3(2.85, 1.68, 5.95),
    target: new THREE.Vector3(0, 1.12, 0),
    screenX: 0.2,
    screenY: 0.42,
    modelRotY: 0,
  },
};

const MOBILE_POSES: Record<PoseKey, CameraPose> = {
  hero: {
    camPos: new THREE.Vector3(3.15, 1.9, 6.75),
    target: new THREE.Vector3(0, 1.1, 0),
    screenX: 0.5,
    screenY: 0.35,
    modelRotY: 0,
  },
  features: {
    camPos: new THREE.Vector3(-3.8, 0.98, -3.15),
    target: new THREE.Vector3(-0.5, 0.72, 0),
    screenX: 0.5,
    screenY: 0.28,
    modelRotY: 0,
  },
  featuresExploded: {
    camPos: new THREE.Vector3(-5.0, 1.6, -7.2),
    target: new THREE.Vector3(0, 0.95, 0),
    screenX: 0.5,
    screenY: 0.29,
    modelRotY: 0,
  },
  customizer: {
    camPos: new THREE.Vector3(3.1, 1.85, 6.85),
    target: new THREE.Vector3(0, 1.05, 0),
    screenX: 0.5,
    screenY: 0.29,
    modelRotY: 0,
  },
  specs: {
    camPos: new THREE.Vector3(3.2, 1.85, 7.6),
    target: new THREE.Vector3(0, 1.12, 0),
    screenX: 0.5,
    screenY: 0.28,
    modelRotY: 0,
  },
};

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function smoothStep(edge0: number, edge1: number, x: number): number {
  const span = Math.max(0.0001, edge1 - edge0);
  const t = clamp01((x - edge0) / span);
  return t * t * (3 - 2 * t);
}

function blendPose(
  a: CameraPose,
  b: CameraPose,
  t: number,
  out: CameraPose,
): void {
  out.camPos.lerpVectors(a.camPos, b.camPos, t);
  out.target.lerpVectors(a.target, b.target, t);
  out.screenX = THREE.MathUtils.lerp(a.screenX, b.screenX, t);
  out.screenY = THREE.MathUtils.lerp(a.screenY, b.screenY, t);
  out.modelRotY = THREE.MathUtils.lerp(a.modelRotY, b.modelRotY, t);
}

export interface CameraRigProps {
  rigGroupRef: React.RefObject<THREE.Group | null>;
}

/**
 * Choreographs C1-smooth camera transitions across the 4 sections using
 * `camera.setViewOffset` so OrbitControls always pivots cleanly around origin.
 */
export function CameraRig({ rigGroupRef }: CameraRigProps) {
  const { camera, size } = useThree();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);

  const isExploded = useShowcaseStore((state) => state.isExploded);
  const activeSection = useShowcaseStore((state) => state.activeSection);
  const cameraResetToken = useShowcaseStore((state) => state.cameraResetToken);
  const setOrbitInteracting = useShowcaseStore(
    (state) => state.setOrbitInteracting,
  );

  const isUserDraggingRef = useRef(false);
  const userHasOrbitedRef = useRef(false);
  const currentScreenXRef = useRef(0.68);
  const currentScreenYRef = useRef(0.51);
  const currentTargetRef = useRef(new THREE.Vector3(0, 1.12, 0));
  const currentCamPosRef = useRef(new THREE.Vector3(2.35, 1.5, 4.78));

  const tempPoseRef = useRef<CameraPose>({
    camPos: new THREE.Vector3(),
    target: new THREE.Vector3(),
    screenX: 0.68,
    screenY: 0.51,
    modelRotY: 0,
  });

  const scratchSpecsPoseRef = useRef<CameraPose>({
    camPos: new THREE.Vector3(),
    target: new THREE.Vector3(),
    screenX: 0.2,
    screenY: 0.42,
    modelRotY: 0,
  });

  const isCustomizerActive = activeSection === "customizer";

  useEffect(() => {
    if (!isCustomizerActive) {
      userHasOrbitedRef.current = false;
      isUserDraggingRef.current = false;
      setOrbitInteracting(false);
    }
  }, [isCustomizerActive, setOrbitInteracting]);

  useEffect(() => {
    if (cameraResetToken === 0) {
      return;
    }

    userHasOrbitedRef.current = false;
  }, [cameraResetToken]);

  useEffect(() => {
    return () => {
      if (camera instanceof THREE.PerspectiveCamera) {
        camera.clearViewOffset();
        camera.updateProjectionMatrix();
      }
    };
  }, [camera]);

  useFrame((_, rawDelta) => {
    if (!(camera instanceof THREE.PerspectiveCamera)) {
      return;
    }

    const delta = Math.min(rawDelta, 0.05);
    const isMobile = size.width < 1024;
    const poses = isMobile ? MOBILE_POSES : DESKTOP_POSES;
    const p = scrollState.progress;
    const b = scrollState.sectionBounds;
    const desired = tempPoseRef.current;

    const featurePose = isExploded ? poses.featuresExploded : poses.features;

    // Dynamically measure Section 04 Hi-Res Audio Bento card bounding box.
    const specsPose = scratchSpecsPoseRef.current;
    specsPose.camPos.copy(poses.specs.camPos);
    specsPose.target.copy(poses.specs.target);
    specsPose.screenX = poses.specs.screenX;
    specsPose.screenY = poses.specs.screenY;
    specsPose.modelRotY = poses.specs.modelRotY;

    const slotEl = scrollState.hiResSlotElement;
    let lockSlotScreenY = false;
    if (
      slotEl &&
      size.width > 0 &&
      size.height > 0 &&
      p > b.customizerStart + 0.05
    ) {
      const rect = slotEl.getBoundingClientRect();
      if (rect.width > 40 && rect.height > 40) {
        const cx = (rect.left + rect.width * 0.5) / size.width;
        const cy = (rect.top + rect.height * 0.41) / size.height;
        specsPose.screenX = cx;
        specsPose.screenY = cy;
        lockSlotScreenY = p >= b.specsStart;

        const hRatio = Math.max(0.22, rect.height / size.height);
        const wRatio = Math.max(0.18, rect.width / size.width);
        const distFromH = 0.72 / hRatio;
        const distFromW = isMobile ? 0.95 / wRatio : 0.44 / wRatio;
        const distScale = THREE.MathUtils.clamp(
          Math.max(distFromH, distFromW),
          1.05,
          2.55,
        );

        const dir = poses.specs.camPos.clone().sub(poses.specs.target);
        dir.multiplyScalar(distScale);
        specsPose.camPos.copy(poses.specs.target).add(dir);
      }
    }

    const blendSpan = 0.1;
    if (p < b.featuresStart) {
      desired.camPos.copy(poses.hero.camPos);
      desired.target.copy(poses.hero.target);
      desired.screenX = poses.hero.screenX;
      desired.screenY = poses.hero.screenY;
      desired.modelRotY = poses.hero.modelRotY;
    } else if (p < b.customizerStart) {
      const t = smoothStep(b.featuresStart, b.featuresStart + blendSpan, p);
      blendPose(poses.hero, featurePose, t, desired);
    } else if (p < b.specsStart) {
      const t = smoothStep(b.customizerStart, b.customizerStart + blendSpan, p);
      blendPose(featurePose, poses.customizer, t, desired);
    } else {
      const t = smoothStep(b.specsStart, b.specsStart + blendSpan, p);
      blendPose(poses.customizer, specsPose, t, desired);
    }

    const parallaxWeight = isCustomizerActive
      ? 0
      : 1 - smoothStep(b.customizerStart - 0.08, b.customizerStart + 0.02, p);
    const px = scrollState.pointerX * 0.1 * parallaxWeight;
    const py = scrollState.pointerY * 0.05 * parallaxWeight;

    const damp = 1 - Math.exp(-delta * 5.8);
    const screenDampY = lockSlotScreenY ? 1 - Math.exp(-delta * 18.0) : damp;

    currentScreenXRef.current = THREE.MathUtils.lerp(
      currentScreenXRef.current,
      desired.screenX,
      damp,
    );
    currentScreenYRef.current = THREE.MathUtils.lerp(
      currentScreenYRef.current,
      desired.screenY,
      screenDampY,
    );

    const viewW = Math.max(1, size.width);
    const viewH = Math.max(1, size.height);
    const offsetX = viewW * (0.5 - currentScreenXRef.current);
    const offsetY = viewH * (0.5 - currentScreenYRef.current);
    camera.setViewOffset(viewW, viewH, offsetX, offsetY, viewW, viewH);
    camera.updateProjectionMatrix();

    const controls = controlsRef.current;
    const respectUserOrbit =
      isCustomizerActive &&
      (isUserDraggingRef.current || userHasOrbitedRef.current);

    if (respectUserOrbit && controls) {
      currentCamPosRef.current.copy(camera.position);
      currentTargetRef.current.copy(controls.target);
      controls.update();
    } else {
      const targetCamX = desired.camPos.x + px;
      const targetCamY = desired.camPos.y - py;
      const targetCamZ = desired.camPos.z;

      currentCamPosRef.current.lerp(
        new THREE.Vector3(targetCamX, targetCamY, targetCamZ),
        damp,
      );
      currentTargetRef.current.lerp(desired.target, damp);

      camera.position.copy(currentCamPosRef.current);
      if (controls) {
        controls.target.copy(currentTargetRef.current);
        controls.update();
      } else {
        camera.lookAt(currentTargetRef.current);
      }
    }

    const rig = rigGroupRef.current;
    if (rig) {
      rig.rotation.y = THREE.MathUtils.lerp(
        rig.rotation.y,
        desired.modelRotY,
        damp,
      );
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enabled={isCustomizerActive}
      enableDamping
      dampingFactor={0.07}
      enablePan={false}
      enableZoom={false}
      minPolarAngle={Math.PI * 0.22}
      maxPolarAngle={Math.PI * 0.52}
      rotateSpeed={0.85}
      onStart={() => {
        isUserDraggingRef.current = true;
        userHasOrbitedRef.current = true;
        setOrbitInteracting(true);
      }}
      onEnd={() => {
        isUserDraggingRef.current = false;
        setOrbitInteracting(false);
      }}
    />
  );
}

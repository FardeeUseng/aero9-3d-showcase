"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import manifestJson from "@/data/aero9-manifest.json";

import { useShowcaseStore } from "@/store/useShowcaseStore";

import {
  MODEL_URL,
  COLORWAY_MAP,
  LAYER_Z_OFFSETS,
  HOTSPOT_DEFINITIONS,
  type Aero9Manifest,
  type HotspotDefinition,
} from "@/lib/constants";
import { cn } from "@/lib/utils";
import { scrollState } from "@/lib/scrollState";
import { TRANSLATIONS } from "@/lib/translations";
import { getMeshFabricTextures } from "@/lib/textures";

const manifest = manifestJson as Aero9Manifest;

const METAL_MATERIAL_NAMES = new Set([
  "mat_metal_frame",
  "mat_headband_metal",
  "mat_slider_metal",
]);

const LEATHER_MATERIAL_NAMES = new Set([
  "mat_leather_perf",
  "mat_leather_band",
  "mat_leather_smooth",
]);

const TOUCH_PLATE_NAMES = new Set(["mat_touch_plate_R", "mat_touch_plate_L"]);

interface CachedLeatherMaps {
  normalMap: THREE.Texture | null;
  bumpMap: THREE.Texture | null;
  roughnessMap: THREE.Texture | null;
  bumpScale: number;
  normalScale: THREE.Vector2;
}

interface ModelMetrics {
  scale: number;
  offset: THREE.Vector3;
}

export interface Aero9ModelProps {
  rigGroupRef?: React.RefObject<THREE.Group | null>;
}

interface HotspotPinProps {
  hotspot: HotspotDefinition;
  visible: boolean;
  isActive: boolean;
  anchorObject: THREE.Object3D | null;
  containerRef: React.RefObject<THREE.Group | null>;
  onSelect: (hotspot: HotspotDefinition) => void;
}

function HotspotPin({
  hotspot,
  visible,
  isActive,
  anchorObject,
  containerRef,
  onSelect,
}: HotspotPinProps) {
  // Subscribing strictly inside this leaf <Html> component prevents Aero9Model
  // and the WebGL canvas from re-rendering when switching EN / TH.
  const locale = useShowcaseStore((state) => state.locale);
  const label = TRANSLATIONS[locale].features.hotspots[hotspot.id].shortLabel;
  const isThai = locale === "th";

  const worldMarkerRef = useRef<THREE.Group>(null);
  const localVec = useMemo(
    () => new THREE.Vector3(...hotspot.localOffset),
    [hotspot.localOffset],
  );
  const tempWorldVec = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    const marker = worldMarkerRef.current;
    const container = containerRef.current;
    if (!marker || !anchorObject || !container) {
      return;
    }

    anchorObject.updateWorldMatrix(true, false);
    container.updateWorldMatrix(true, false);
    tempWorldVec.copy(localVec);
    anchorObject.localToWorld(tempWorldVec);
    container.worldToLocal(tempWorldVec);
    marker.position.copy(tempWorldVec);
  });

  if (!anchorObject) {
    return null;
  }

  return (
    <group ref={worldMarkerRef}>
      <Html
        position={[0, 0, 0]}
        center
        zIndexRange={[20, 1]}
        style={{
          pointerEvents: visible ? "auto" : "none",
          transition: "opacity 260ms ease, transform 260ms ease",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0px)" : "translateY(4px)",
        }}
      >
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();

            onSelect(hotspot);
          }}
          className={cn(
            "group flex items-center gap-2 px-2.5 py-1 text-left",
            "whitespace-nowrap rounded-sm border backdrop-blur-md transition-all duration-200",
            "focus:outline-none focus-visible:ring-1 focus-visible:ring-[#F1F5F9]",
            isActive && "border-[#F1F5F9]/75 bg-[#F1F5F9] text-[#151618]",
            !isActive &&
              "border-white/20 bg-[#1A1C20]/78 text-[#F1F5F9] hover:border-white/45 hover:bg-[#22252B]/90",
          )}
        >
          <span className="relative flex h-2 w-2 shrink-0 items-center justify-center">
            <span
              className={cn(
                "absolute inline-flex h-full w-full animate-ping rounded-full opacity-55",
                isActive && "bg-[#151618]",
                !isActive && "bg-[#7DD3FC]",
              )}
            />
            <span
              className={cn(
                "relative inline-flex h-1.5 w-1.5 rounded-full",
                isActive && "bg-[#151618]",
                !isActive && "bg-[#7DD3FC]",
              )}
            />
          </span>
          <span
            className={cn(
              isThai &&
                "text-[11px] font-normal leading-relaxed tracking-normal",
              !isThai && "font-mono text-[10px] tracking-[0.04em]",
            )}
          >
            {label}
          </span>
        </button>
      </Html>
    </group>
  );
}

/**
 * Loads the AERO-9 GLTF model, normalizes scale/centering, binds PBR materials
 * to Zustand, supports exploded anatomy preview inside Section 02, and mounts
 * refined hairline <Html> hotspot pins during Section 02.
 */
export function Aero9Model({ rigGroupRef }: Aero9ModelProps) {
  const { scene } = useGLTF(MODEL_URL);

  const colorway = useShowcaseStore((state) => state.colorway);
  const finish = useShowcaseStore((state) => state.finish);
  const cushionStyle = useShowcaseStore((state) => state.cushionStyle);
  const isExploded = useShowcaseStore((state) => state.isExploded);
  const activeHotspot = useShowcaseStore((state) => state.activeHotspot);
  const setActiveHotspot = useShowcaseStore((state) => state.setActiveHotspot);

  const internalGroupRef = useRef<THREE.Group>(null);
  const explodeProgressRef = useRef(0);
  const hotspotsVisibleRef = useRef(false);
  const [hotspotsVisible, setHotspotsVisible] = useState(false);

  const modelData = useMemo(() => {
    const clonedScene = scene.clone(true);
    const materialsByName = new Map<string, THREE.MeshStandardMaterial>();
    const originalLeatherMaps = new Map<string, CachedLeatherMaps>();
    const nodesByName = new Map<string, THREE.Object3D>();
    const basePositions = new Map<string, THREE.Vector3>();

    clonedScene.traverse((obj) => {
      if (obj.name) {
        nodesByName.set(obj.name, obj);
      }

      if (!(obj instanceof THREE.Mesh)) {
        return;
      }

      obj.castShadow = true;
      obj.receiveShadow = true;

      const assignMaterial = (mat: THREE.Material): THREE.Material => {
        if (!(mat instanceof THREE.MeshStandardMaterial)) {
          return mat;
        }

        const existing = materialsByName.get(mat.name);
        if (existing) {
          return existing;
        }

        const clonedMat = mat.clone();
        materialsByName.set(clonedMat.name, clonedMat);

        if (LEATHER_MATERIAL_NAMES.has(clonedMat.name)) {
          originalLeatherMaps.set(clonedMat.name, {
            normalMap: clonedMat.normalMap,
            bumpMap: clonedMat.bumpMap,
            roughnessMap: clonedMat.roughnessMap,
            bumpScale: clonedMat.bumpScale,
            normalScale: clonedMat.normalScale.clone(),
          });
        }

        return clonedMat;
      };

      if (Array.isArray(obj.material)) {
        obj.material = obj.material.map(assignMaterial);
      } else {
        obj.material = assignMaterial(obj.material);
      }
    });

    for (const part of manifest.parts) {
      const target = nodesByName.get(part.name);
      if (!target) {
        continue;
      }

      basePositions.set(part.name, target.position.clone());
    }

    clonedScene.updateMatrixWorld(true);
    const bounds = new THREE.Box3().setFromObject(clonedScene);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    bounds.getSize(size);
    bounds.getCenter(center);

    const maxHeight = Math.max(size.y, 0.001);
    const targetHeight = 2.2;
    const normalizedScale = targetHeight / maxHeight;

    const metrics: ModelMetrics = {
      scale: normalizedScale,
      offset: new THREE.Vector3(
        -center.x * normalizedScale,
        -bounds.min.y * normalizedScale,
        -center.z * normalizedScale,
      ),
    };

    return {
      clonedScene,
      materialsByName,
      originalLeatherMaps,
      nodesByName,
      basePositions,
      metrics,
    };
  }, [scene]);

  useEffect(() => {
    return () => {
      for (const mat of modelData.materialsByName.values()) {
        mat.dispose();
      }
    };
  }, [modelData]);

  useEffect(() => {
    const cw = COLORWAY_MAP[colorway];
    if (!cw) {
      return;
    }

    const isAnodized = finish === "anodized_metal";
    const isLeather = cushionStyle === "perforated_leather";
    const fabricMaps = isLeather ? null : getMeshFabricTextures();

    for (const matName of METAL_MATERIAL_NAMES) {
      const mat = modelData.materialsByName.get(matName);
      if (!mat) {
        continue;
      }

      mat.color.set(cw.metal);
      mat.metalness = isAnodized ? 0.88 : 0.18;
      mat.roughness = isAnodized ? 0.3 : 0.68;

      if (mat.normalScale) {
        const scale = isAnodized ? 0.78 : 0.14;
        mat.normalScale.set(scale, scale);
      }

      mat.needsUpdate = true;
    }

    const shellMat = modelData.materialsByName.get("mat_shell_housing");
    if (shellMat) {
      shellMat.color.set(cw.shell);
      shellMat.metalness = isAnodized ? 0.56 : 0.14;
      shellMat.roughness = isAnodized ? 0.36 : 0.72;
      shellMat.needsUpdate = true;
    }

    for (const plateName of TOUCH_PLATE_NAMES) {
      const plateMat = modelData.materialsByName.get(plateName);
      if (!plateMat) {
        continue;
      }

      plateMat.color.set(cw.touch);
      plateMat.metalness = isAnodized ? 0.38 : 0.1;
      plateMat.roughness = isAnodized ? 0.34 : 0.7;
      plateMat.needsUpdate = true;
    }

    for (const leatherName of LEATHER_MATERIAL_NAMES) {
      const mat = modelData.materialsByName.get(leatherName);
      const original = modelData.originalLeatherMaps.get(leatherName);
      if (!mat || !original) {
        continue;
      }

      if (isLeather) {
        mat.color.set(cw.leather);
        mat.normalMap = original.normalMap;
        mat.bumpMap = original.bumpMap;
        mat.roughnessMap = original.roughnessMap;
        mat.bumpScale = original.bumpScale;
        mat.normalScale.copy(original.normalScale);
        mat.roughness = leatherName === "mat_leather_smooth" ? 0.62 : 0.78;
        mat.metalness = 0.04;
      } else {
        mat.color.set(cw.fabric);
        if (fabricMaps) {
          mat.normalMap = null;
          mat.bumpMap = fabricMaps.bumpMap;
          mat.bumpScale = 0.042;
          mat.roughnessMap = fabricMaps.roughnessMap;
        }

        mat.roughness = 0.94;
        mat.metalness = 0.02;
      }

      mat.needsUpdate = true;
    }

    const ledMat = modelData.materialsByName.get("mat_led_accent");
    if (ledMat) {
      ledMat.color.set(cw.accent);
      ledMat.emissive.set(cw.accent);
      ledMat.emissiveIntensity = 1.4;
      ledMat.needsUpdate = true;
    }
  }, [colorway, finish, cushionStyle, modelData]);

  const hotspotAnchorObjects = useMemo(() => {
    const map = new Map<string, THREE.Object3D>();
    for (const def of HOTSPOT_DEFINITIONS) {
      const obj = modelData.nodesByName.get(def.anchorNodeName);
      if (obj) {
        map.set(def.id, obj);
      }
    }

    return map;
  }, [modelData]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const p = scrollState.progress;
    const b = scrollState.sectionBounds;

    const inFeaturesZone =
      p >= b.featuresStart - 0.01 && p < b.customizerStart - 0.01;
    if (inFeaturesZone !== hotspotsVisibleRef.current) {
      hotspotsVisibleRef.current = inFeaturesZone;
      setHotspotsVisible(inFeaturesZone);
    }

    const targetExplode = isExploded && inFeaturesZone ? 1 : 0;
    const damp = 1 - Math.exp(-delta * 5.8);
    explodeProgressRef.current +=
      (targetExplode - explodeProgressRef.current) * damp;
    if (Math.abs(explodeProgressRef.current - targetExplode) < 0.002) {
      explodeProgressRef.current = targetExplode;
    }

    const amount = explodeProgressRef.current;
    for (const part of manifest.parts) {
      const obj = modelData.nodesByName.get(part.name);
      const base = modelData.basePositions.get(part.name);
      if (!obj || !base) {
        continue;
      }

      const [ox, oy, oz] = part.explodeOffset;
      const extraZ = LAYER_Z_OFFSETS[part.name] ?? 0;
      obj.position.set(
        base.x + ox * amount,
        base.y + oy * amount,
        base.z + (oz + extraZ) * amount,
      );
    }

    const modelGroup = internalGroupRef.current;
    if (modelGroup) {
      const inCustomizer = p >= b.customizerStart && p < b.specsStart;
      const hoverAmp = inCustomizer ? 0 : 0.022;
      const targetY =
        hoverAmp > 0 ? Math.sin(state.clock.elapsedTime * 1.25) * hoverAmp : 0;
      modelGroup.position.y +=
        (targetY - modelGroup.position.y) * Math.min(1, delta * 5);
    }
  });

  const handleHotspotSelect = (hotspot: HotspotDefinition) => {
    if (activeHotspot === hotspot.id) {
      setActiveHotspot(null);

      return;
    }

    setActiveHotspot(hotspot.id);
  };

  return (
    <group ref={rigGroupRef ?? undefined}>
      <group ref={internalGroupRef}>
        <group
          position={[
            modelData.metrics.offset.x,
            modelData.metrics.offset.y,
            modelData.metrics.offset.z,
          ]}
          scale={modelData.metrics.scale}
        >
          <primitive object={modelData.clonedScene} />
        </group>

        {HOTSPOT_DEFINITIONS.map((hotspot) => {
          const isInterior = hotspot.category === "interior";
          const showPin =
            hotspotsVisible &&
            (isInterior ? isExploded : !isExploded || hotspot.id === "touch");
          const anchor = hotspotAnchorObjects.get(hotspot.id) ?? null;

          return (
            <HotspotPin
              key={hotspot.id}
              hotspot={hotspot}
              visible={showPin}
              isActive={activeHotspot === hotspot.id}
              anchorObject={anchor}
              containerRef={internalGroupRef}
              onSelect={handleHotspotSelect}
            />
          );
        })}
      </group>
    </group>
  );
}

useGLTF.preload(MODEL_URL);

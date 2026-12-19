import * as THREE from "three";

export interface FabricTextureSet {
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  dispose: () => void;
}

let cachedFabricTextures: FabricTextureSet | null = null;

/**
 * Generates a tileable woven acoustic mesh fabric bump and roughness texture pair
 * so toggling Cushion style between Perforated Leather and Mesh Fabric produces
 * a crisp, physically believable material change in Three.js.
 */
export function getMeshFabricTextures(): FabricTextureSet | null {
  if (typeof document === "undefined") {
    return null;
  }

  if (cachedFabricTextures) {
    return cachedFabricTextures;
  }

  const size = 256;
  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bumpCtx = bumpCanvas.getContext("2d");

  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = size;
  roughCanvas.height = size;
  const roughCtx = roughCanvas.getContext("2d");

  if (!bumpCtx || !roughCtx) {
    return null;
  }

  bumpCtx.fillStyle = "#363636";
  bumpCtx.fillRect(0, 0, size, size);
  roughCtx.fillStyle = "#ececec";
  roughCtx.fillRect(0, 0, size, size);

  const cell = 8;
  for (let y = 0; y < size; y += cell) {
    for (let x = 0; x < size; x += cell) {
      const isWarp = ((x + y) / cell) % 2 === 0;
      if (isWarp) {
        bumpCtx.fillStyle = "#d8d8d8";
        bumpCtx.fillRect(x + 1, y + 1, cell - 2, cell - 3);
        bumpCtx.fillStyle = "#9c9c9c";
        bumpCtx.fillRect(x + 2, y + 2, cell - 4, cell - 5);

        roughCtx.fillStyle = "#cfcfcf";
        roughCtx.fillRect(x + 1, y + 1, cell - 2, cell - 3);
      } else {
        bumpCtx.fillStyle = "#c4c4c4";
        bumpCtx.fillRect(x + 1, y + 1, cell - 3, cell - 2);
        bumpCtx.fillStyle = "#686868";
        bumpCtx.fillRect(x + 2, y + 2, cell - 5, cell - 4);

        roughCtx.fillStyle = "#f2f2f2";
        roughCtx.fillRect(x + 1, y + 1, cell - 3, cell - 2);
      }
    }
  }

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(9, 9);
  bumpMap.anisotropy = 4;
  bumpMap.needsUpdate = true;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(9, 9);
  roughnessMap.anisotropy = 4;
  roughnessMap.needsUpdate = true;

  cachedFabricTextures = {
    bumpMap,
    roughnessMap,
    dispose: () => {
      bumpMap.dispose();
      roughnessMap.dispose();
      cachedFabricTextures = null;
    },
  };

  return cachedFabricTextures;
}

"use client";

import { create } from "zustand";

import type {
  HotspotId,
  SectionId,
  FinishType,
  ColorwayId,
  CushionStyle,
} from "@/lib/constants";
import type { Locale } from "@/lib/translations";

export const LOCALE_STORAGE_KEY = "aero9-locale";

function persistLocaleToBrowser(locale: Locale): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Ignore storage quota or privacy-mode restrictions.
  }

  document.documentElement.lang = locale;
  document.documentElement.dataset.locale = locale;
}

export interface ShowcaseState {
  locale: Locale;
  activeSection: SectionId;
  colorway: ColorwayId;
  finish: FinishType;
  cushionStyle: CushionStyle;
  activeHotspot: HotspotId | null;
  isExploded: boolean;
  wishlisted: boolean;
  isPreOrderOpen: boolean;
  isCompareOpen: boolean;
  isOrbitInteracting: boolean;
  cameraResetToken: number;

  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  hydrateLocale: () => void;
  setActiveSection: (section: SectionId) => void;
  setColorway: (colorway: ColorwayId) => void;
  setFinish: (finish: FinishType) => void;
  setCushionStyle: (cushionStyle: CushionStyle) => void;
  setActiveHotspot: (hotspot: HotspotId | null) => void;
  setIsExploded: (exploded: boolean) => void;
  toggleExploded: () => void;
  toggleWishlisted: () => void;
  setPreOrderOpen: (open: boolean) => void;
  setCompareOpen: (open: boolean) => void;
  setOrbitInteracting: (interacting: boolean) => void;
  triggerCameraReset: () => void;
}

export const useShowcaseStore = create<ShowcaseState>((set) => ({
  // Default deterministically to 'en' on SSR and initial hydration to avoid mismatches.
  locale: "en",
  activeSection: "overview",
  colorway: "titanium_silver",
  finish: "anodized_metal",
  cushionStyle: "perforated_leather",
  activeHotspot: null,
  isExploded: false,
  wishlisted: false,
  isPreOrderOpen: false,
  isCompareOpen: false,
  isOrbitInteracting: false,
  cameraResetToken: 0,

  setLocale: (locale) => {
    persistLocaleToBrowser(locale);
    set({ locale });
  },
  toggleLocale: () => {
    set((state) => {
      const next: Locale = state.locale === "en" ? "th" : "en";
      persistLocaleToBrowser(next);

      return { locale: next };
    });
  },
  hydrateLocale: () => {
    if (typeof window === "undefined") {
      return;
    }

    try {
      const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
      if (saved === "th" || saved === "en") {
        document.documentElement.lang = saved;
        document.documentElement.dataset.locale = saved;
        set({ locale: saved });
      }
    } catch {
      // Ignore storage read failures.
    }
  },
  setActiveSection: (activeSection) => set({ activeSection }),
  setColorway: (colorway) => set({ colorway }),
  setFinish: (finish) => set({ finish }),
  setCushionStyle: (cushionStyle) => set({ cushionStyle }),
  setActiveHotspot: (activeHotspot) => {
    if (activeHotspot === "driver" || activeHotspot === "pcb") {
      set({ activeHotspot, isExploded: true });

      return;
    }

    set({ activeHotspot });
  },
  setIsExploded: (isExploded) => {
    set({ isExploded });
  },
  toggleExploded: () =>
    set((state) => {
      const nextExploded = !state.isExploded;
      if (
        !nextExploded &&
        (state.activeHotspot === "driver" || state.activeHotspot === "pcb")
      ) {
        return { isExploded: false, activeHotspot: null };
      }

      return { isExploded: nextExploded };
    }),
  toggleWishlisted: () => {
    set((state) => ({ wishlisted: !state.wishlisted }));
  },
  setPreOrderOpen: (isPreOrderOpen) => {
    set({ isPreOrderOpen });
  },
  setCompareOpen: (isCompareOpen) => {
    set({ isCompareOpen });
  },
  setOrbitInteracting: (isOrbitInteracting) => {
    set({ isOrbitInteracting });
  },
  triggerCameraReset: () =>
    set((state) => ({ cameraResetToken: state.cameraResetToken + 1 })),
}));

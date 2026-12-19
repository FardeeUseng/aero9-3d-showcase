export interface SectionProgressBounds {
  featuresStart: number;
  customizerStart: number;
  specsStart: number;
}

export interface ScrollState {
  /** Normalized full-page scroll progress from 0 (top) to 1 (bottom). */
  progress: number;
  /** Instantaneous scroll velocity written by Lenis so soundwaves react subtly. */
  velocity: number;
  /** Normalized scroll trigger positions for the 4 sections. */
  sectionBounds: SectionProgressBounds;
  /** Pointer normalized coordinates in [-1, 1] for subtle parallax. */
  pointerX: number;
  pointerY: number;
  /** Optional DOM element reference for the Hi-Res Bento Card 3D window. */
  hiResSlotElement: HTMLElement | null;
  /** Optional Lenis scroll-to callback registered by SmoothScrollProvider. */
  scrollTo: ((target: string | number) => void) | null;
}

export const scrollState: ScrollState = {
  progress: 0,
  velocity: 0,
  sectionBounds: {
    featuresStart: 0.24,
    customizerStart: 0.54,
    specsStart: 0.8,
  },
  pointerX: 0,
  pointerY: 0,
  hiResSlotElement: null,
  scrollTo: null,
};

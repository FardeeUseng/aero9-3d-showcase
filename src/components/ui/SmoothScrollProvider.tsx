"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { useShowcaseStore } from "@/store/useShowcaseStore";

import type { SectionId } from "@/lib/constants";

import { scrollState } from "@/lib/scrollState";
import { TRANSLATIONS } from "@/lib/translations";

gsap.registerPlugin(ScrollTrigger);

function resolveSectionFromProgress(progress: number): SectionId {
  const b = scrollState.sectionBounds;
  if (progress < b.featuresStart) {
    return "overview";
  }

  if (progress < b.customizerStart) {
    return "features";
  }

  if (progress < b.specsStart) {
    return "customizer";
  }

  return "specs";
}

export interface SmoothScrollProviderProps {
  children: React.ReactNode;
}

/**
 * Integrates Lenis smooth scrolling with GSAP ScrollTrigger and feeds
 * normalized progress, scroll velocity, and exact DOM section bounds into
 * `scrollState` at 60fps without React re-renders.
 */
export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  // Restore saved locale on client mount only so SSR & initial hydration match 'en'.
  useEffect(() => {
    useShowcaseStore.getState().hydrateLocale();

    const unsub = useShowcaseStore.subscribe((state, prev) => {
      if (state.locale !== prev.locale) {
        document.title = TRANSLATIONS[state.locale].meta.title;
      }
    });

    document.title =
      TRANSLATIONS[useShowcaseStore.getState().locale].meta.title;

    return unsub;
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
    });

    const measureSectionBounds = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );

      const vh = window.innerHeight;

      const getStartProgress = (selector: string, fallback: number): number => {
        const el = document.querySelector(selector);
        if (!el) {
          return fallback;
        }

        const top = el.getBoundingClientRect().top + window.scrollY;

        return Math.max(0, Math.min(1, (top - vh * 0.36) / maxScroll));
      };

      scrollState.sectionBounds = {
        featuresStart: getStartProgress("#features", 0.24),
        customizerStart: getStartProgress("#customizer", 0.54),
        specsStart: getStartProgress("#specs", 0.8),
      };
    };

    const updateProgress = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );

      const progress = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      scrollState.progress = progress;

      const store = useShowcaseStore.getState();
      const nextSection = resolveSectionFromProgress(progress);
      if (store.activeSection !== nextSection) {
        store.setActiveSection(nextSection);
      }
    };

    const handleResize = () => {
      measureSectionBounds();
      ScrollTrigger.refresh();
      updateProgress();
    };

    lenis.on("scroll", (event: Lenis) => {
      scrollState.velocity = event.velocity;
      ScrollTrigger.update();
      updateProgress();
    });

    const rafCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(rafCallback);
    gsap.ticker.lagSmoothing(0);

    scrollState.scrollTo = (target: string | number) => {
      lenis.scrollTo(target, { duration: 1.15 });
    };

    measureSectionBounds();
    updateProgress();
    const settleTimer = window.setTimeout(handleResize, 250);

    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("scroll", updateProgress, { passive: true });

    return () => {
      window.clearTimeout(settleTimer);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", updateProgress);
      gsap.ticker.remove(rafCallback);
      scrollState.scrollTo = null;
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}

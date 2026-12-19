"use client";

import { useShowcaseStore } from "@/store/useShowcaseStore";

import { cn } from "@/lib/utils";
import { scrollState } from "@/lib/scrollState";
import { TRANSLATIONS } from "@/lib/translations";

/**
 * Section 01: Hero Landing — bilingual EN / TH matching the Dark Matte Graphite reference.
 */
export function HeroSection() {
  const locale = useShowcaseStore((state) => state.locale);
  const setPreOrderOpen = useShowcaseStore((state) => state.setPreOrderOpen);

  const t = TRANSLATIONS[locale].hero;
  const isThai = locale === "th";

  const handleExploreClick = () => {
    if (scrollState.scrollTo) {
      scrollState.scrollTo("#features");

      return;
    }

    const target = document.querySelector("#features");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="overview"
      className="pointer-events-none relative z-10 flex min-h-screen w-full items-center"
    >
      <div
        className={cn(
          "mx-auto flex min-h-screen w-full max-w-[1440px] flex-col justify-between px-6 pb-0 pt-24",
          "sm:px-10",
          "lg:px-14 lg:pt-28",
        )}
      >
        <div className="h-4" />

        {/* Main Hero Typography */}
        <div
          className={cn(
            "pointer-events-auto mt-auto max-w-2xl pt-[42vh]",
            "lg:my-auto lg:pt-0",
          )}
        >
          <div
            className={cn(
              isThai &&
                "font-mono text-[11.5px] font-normal leading-relaxed tracking-normal text-[#94A3B8]",
              !isThai &&
                "font-mono text-[11px] font-normal tracking-[0.14em] text-[#94A3B8]",
            )}
          >
            {t.eyebrow}
          </div>

          <h1
            className={cn(
              "mt-3 text-[58px] font-light leading-[0.98] tracking-[-0.02em] text-[#F1F5F9]",
              "sm:text-[78px]",
              "lg:text-[98px]",
            )}
          >
            AERO-9
          </h1>

          <p
            className={cn(
              isThai &&
                cn(
                  "mt-3.5 text-[22px] font-light leading-relaxed tracking-normal text-[#F1F5F9]/92",
                  "sm:text-[28px]",
                  "lg:text-[32px]",
                ),
              !isThai &&
                cn(
                  "mt-2.5 text-[24px] font-light tracking-[0.02em] text-[#F1F5F9]/92",
                  "sm:text-[32px]",
                  "lg:text-[36px]",
                ),
            )}
          >
            {t.headline}
          </p>

          <p
            className={cn(
              isThai &&
                cn(
                  "mt-3 text-[13.5px] font-normal leading-relaxed tracking-normal text-[#94A3B8]",
                  "sm:text-[15px]",
                ),
              !isThai &&
                cn(
                  "mt-3 text-[13.5px] font-normal tracking-[0.01em] text-[#94A3B8]",
                  "sm:text-[14.5px]",
                ),
            )}
          >
            {t.subtitle}
          </p>

          {/* Understated hairline rectangular buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={handleExploreClick}
              className={cn(
                cn(
                  "border px-6 py-2.5 backdrop-blur-sm transition-all duration-300",
                  "rounded-[3px] border-white/25 bg-white/[0.02] text-[#F1F5F9]",
                  "hover:border-white/60 hover:bg-white/[0.08] hover:shadow-[0_0_24px_rgba(241,245,249,0.1)]",
                ),
                isThai &&
                  "text-[12.5px] font-normal leading-relaxed tracking-normal",
                !isThai &&
                  "text-[11px] font-medium uppercase tracking-[0.14em]",
              )}
            >
              {t.explore}
            </button>
            <button
              type="button"
              onClick={() => setPreOrderOpen(true)}
              className={cn(
                cn(
                  "border px-6 py-2.5 backdrop-blur-sm transition-all duration-300",
                  "bg-transparent rounded-[3px] border-white/25 text-[#F1F5F9]/90",
                  "hover:border-white/60 hover:bg-white/[0.06] hover:text-[#F1F5F9]",
                  "hover:shadow-[0_0_24px_rgba(241,245,249,0.08)]",
                ),
                isThai &&
                  "text-[12.5px] font-normal leading-relaxed tracking-normal",
                !isThai &&
                  "text-[11px] font-medium uppercase tracking-[0.14em]",
              )}
            >
              {t.preOrder}
            </button>
          </div>
        </div>

        {/* Bottom-left minimal scroll indicator */}
        <div
          className={cn(
            "pointer-events-auto mt-10 flex flex-col items-start gap-3",
            "lg:mt-0",
          )}
        >
          <button
            type="button"
            onClick={handleExploreClick}
            className={cn(
              "text-[#94A3B8] transition-colors hover:text-[#F1F5F9]",
              isThai && "text-[11.5px] leading-relaxed tracking-normal",
              !isThai && "font-mono text-[10.5px] tracking-[0.14em]",
            )}
          >
            {t.scrollIndicator}
          </button>
          <span
            className="ml-1 block h-11 w-px bg-gradient-to-b from-white/40 to-transparent"
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}

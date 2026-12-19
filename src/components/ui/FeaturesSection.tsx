"use client";

import { Hand, Layers, Speaker, Waves, X } from "lucide-react";

import {
  FEATURE_CARDS,
  HOTSPOT_DEFINITIONS,
  type FeatureCardItem,
} from "@/lib/constants";
import { cn } from "@/lib/utils";
import { TRANSLATIONS } from "@/lib/translations";

import { useShowcaseStore } from "@/store/useShowcaseStore";
import { useMemo } from "react";

function renderFeatureIcon(iconName: FeatureCardItem["iconName"]) {
  if (iconName === "waves") {
    return <Waves className="h-4 w-4 text-[#CBD5E1]" strokeWidth={1.5} />;
  }

  if (iconName === "speaker") {
    return <Speaker className="h-4 w-4 text-[#CBD5E1]" strokeWidth={1.5} />;
  }

  return <Hand className="h-4 w-4 text-[#CBD5E1]" strokeWidth={1.5} />;
}

/**
 * Section 02: Macro Features & Hotspots — bilingual EN / TH.
 */
export function FeaturesSection() {
  const locale = useShowcaseStore((state) => state.locale);
  const activeHotspot = useShowcaseStore((state) => state.activeHotspot);
  const isExploded = useShowcaseStore((state) => state.isExploded);
  const setActiveHotspot = useShowcaseStore((state) => state.setActiveHotspot);
  const toggleExploded = useShowcaseStore((state) => state.toggleExploded);

  const t = TRANSLATIONS[locale].features;
  const isThai = locale === "th";

  const selectedHotspotDef = useMemo(() => {
    return HOTSPOT_DEFINITIONS.find((item) => item.id === activeHotspot);
  }, [activeHotspot, HOTSPOT_DEFINITIONS]);

  const selectedHotspotCopy = useMemo(() => {
    if (selectedHotspotDef) {
      return t.hotspots[selectedHotspotDef.id];
    }

    return null;
  }, [selectedHotspotDef, t.hotspots]);

  return (
    <section
      id="features"
      className={cn(
        "pointer-events-none relative z-10 flex min-h-[125vh] w-full items-center py-20",
        "lg:py-24",
      )}
    >
      <div
        className={cn(
          "mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-8 px-6",
          "sm:px-10",
          "lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-14",
        )}
      >
        {/* Left Column — Open window over zoomed-in earcup */}
        <div className="flex min-h-[42vh] flex-col justify-end lg:col-span-6 lg:min-h-[68vh]">
          <div className="pointer-events-auto flex flex-wrap items-center gap-2.5 self-start">
            <button
              type="button"
              onClick={toggleExploded}
              className={cn(
                "inline-flex items-center gap-2 rounded-[3px] border px-3.5 py-2 backdrop-blur-md transition-all duration-200",
                isThai && "text-[11.5px] leading-relaxed tracking-normal",
                !isThai && "font-mono text-[10px] uppercase tracking-[0.1em]",
                isExploded && "border-[#F1F5F9]/70 bg-[#F1F5F9] text-[#151618]",
                !isExploded &&
                  "border-white/20 bg-[#1A1C20]/70 text-[#F1F5F9] hover:border-white/45 hover:bg-white/[0.08]",
              )}
            >
              <Layers className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>{isExploded ? t.assembleButton : t.explodeButton}</span>
            </button>

            <span
              className={cn(
                "hidden rounded-[3px] border border-white/10 bg-[#1A1C20]/65 px-3 py-2 text-[#94A3B8] backdrop-blur-md",
                "sm:inline-block",
                isThai && "text-[11px] leading-relaxed tracking-normal",
                !isThai && "font-mono text-[10px] tracking-[0.06em]",
              )}
            >
              {t.clickPinsBadge}
            </span>
          </div>
        </div>

        {/* Right Column — 02 // PRECISION ACOUSTICS */}
        <div className={cn("pointer-events-auto", "lg:col-span-6")}>
          <div
            className={cn(
              "rounded-lg border border-white/10 bg-[#1A1C20]/70 p-6 backdrop-blur-md",
              "sm:p-8",
            )}
          >
            <div
              className={cn(
                isThai &&
                  "font-mono text-[11.5px] leading-relaxed tracking-normal text-[#94A3B8]",
                !isThai &&
                  "font-mono text-[11px] tracking-[0.14em] text-[#94A3B8]",
              )}
            >
              {t.eyebrow}
            </div>
            <h2
              className={cn(
                isThai &&
                  cn(
                    "mt-2.5 text-[26px] font-light leading-relaxed tracking-normal text-[#F1F5F9]",
                    "sm:text-[32px]",
                  ),
                !isThai &&
                  cn(
                    "mt-2.5 text-[28px] font-light leading-[1.08] tracking-[-0.02em] text-[#F1F5F9]",
                    "sm:text-[38px]",
                  ),
              )}
            >
              {t.headline}
            </h2>
            <p className="mt-2.5 max-w-md text-[13.5px] font-normal leading-relaxed text-[#94A3B8]">
              {t.subtitle}
            </p>

            {/* 3 Feature Cards + Anatomy cutaway trigger */}
            <div
              className={cn("mt-6 grid grid-cols-1 gap-3.5", "sm:grid-cols-2")}
            >
              {FEATURE_CARDS.map((card) => {
                const isSelected = activeHotspot === card.hotspotId;
                const copy = t.cards[card.id as "anc" | "drivers" | "gestures"];

                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => {
                      if (activeHotspot === card.hotspotId) {
                        setActiveHotspot(null);
                        return;
                      }
                      setActiveHotspot(card.hotspotId);
                    }}
                    className={cn(
                      "group flex flex-col items-start rounded-md border p-4 text-left transition-all duration-200",
                      isSelected && "border-white/40 bg-white/[0.07]",
                      !isSelected &&
                        "border-white/10 bg-[#151618]/55 hover:border-white/25 hover:bg-white/[0.04]",
                    )}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <div
                        className={cn(
                          "flex h-8 w-8 shrink-0 items-center justify-center",
                          "rounded-sm border border-white/10 bg-[#1A1C20]",
                        )}
                      >
                        {renderFeatureIcon(card.iconName)}
                      </div>
                      <span
                        className={cn(
                          isThai &&
                            "text-[10.5px] leading-relaxed tracking-normal text-[#94A3B8]",
                          !isThai && "font-mono text-[10px] text-[#94A3B8]",
                        )}
                      >
                        {copy.metric}
                      </span>
                    </div>
                    <h3
                      className={cn(
                        isThai &&
                          "mt-3 text-[13.5px] font-medium leading-relaxed tracking-normal text-[#F1F5F9]",
                        !isThai &&
                          "mt-3 text-[13px] font-medium tracking-[0.01em] text-[#F1F5F9]",
                      )}
                    >
                      {copy.title}
                    </h3>
                    <p className="mt-1.5 text-[12px] leading-relaxed text-[#94A3B8]">
                      {copy.description}
                    </p>
                  </button>
                );
              })}

              <div
                className={cn(
                  "flex flex-col justify-between p-4",
                  "rounded-md border border-dashed border-white/15 bg-[#151618]/45",
                )}
              >
                <div
                  className={cn(
                    isThai &&
                      "text-[11px] leading-relaxed tracking-normal text-[#94A3B8]",
                    !isThai &&
                      "font-mono text-[10px] uppercase tracking-[0.12em] text-[#94A3B8]",
                  )}
                >
                  {t.interiorEyebrow}
                </div>
                <p className="mt-2 text-[12px] leading-relaxed text-[#94A3B8]">
                  {t.interiorBody}
                </p>
                <button
                  type="button"
                  onClick={toggleExploded}
                  className={cn(
                    "mt-3 self-start underline underline-offset-4 transition-colors",
                    "text-[#F1F5F9] decoration-white/30 hover:decoration-white",
                    isThai && "text-[11.5px] leading-relaxed tracking-normal",
                    !isThai && "font-mono text-[10.5px]",
                  )}
                >
                  {isExploded ? t.closeCutaway : t.inspectCutaway}
                </button>
              </div>
            </div>

            {selectedHotspotDef && selectedHotspotCopy ? (
              <div className="mt-4 rounded-md border border-white/20 bg-[#151618]/85 p-4 text-[#F1F5F9]">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={cn(
                          isThai &&
                            "text-[11px] leading-relaxed tracking-normal text-[#94A3B8]",
                          !isThai &&
                            "font-mono text-[10px] uppercase tracking-[0.12em] text-[#94A3B8]",
                        )}
                      >
                        {selectedHotspotDef.category === "interior"
                          ? t.interiorBadge
                          : t.hardwareBadge}
                      </span>
                      <span
                        className={cn(
                          "text-[10px] px-1.5 py-0.5 font-mono rounded-sm border",
                          "text-[#CBD5E1] border-white/12 bg-white/[0.04]",
                        )}
                      >
                        {selectedHotspotCopy.specBadge}
                      </span>
                    </div>
                    <h4
                      className={cn(
                        isThai &&
                          "mt-1.5 text-[14.5px] font-medium leading-relaxed tracking-normal text-[#F1F5F9]",
                        !isThai &&
                          "mt-1.5 text-[14px] font-medium text-[#F1F5F9]",
                      )}
                    >
                      {selectedHotspotCopy.title}
                    </h4>
                    <p className="mt-1 text-[12px] leading-relaxed text-[#94A3B8]">
                      {selectedHotspotCopy.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label={t.closeDetails}
                    onClick={() => setActiveHotspot(null)}
                    className="rounded-sm p-1 text-[#94A3B8] transition-colors hover:bg-white/10 hover:text-[#F1F5F9]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ) : (
              <div
                className={cn(
                  isThai &&
                    "mt-5 text-[11px] leading-relaxed tracking-normal text-[#94A3B8]/80",
                  !isThai &&
                    "mt-5 font-mono text-[10px] tracking-[0.08em] text-[#94A3B8]/80",
                )}
              >
                {t.hint}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

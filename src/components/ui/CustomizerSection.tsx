"use client";

import { Heart, RotateCcw } from "lucide-react";

import {
  FINISH_OPTIONS,
  CUSHION_OPTIONS,
  COLORWAY_OPTIONS,
} from "@/lib/constants";
import { cn } from "@/lib/utils";
import { TRANSLATIONS } from "@/lib/translations";

import { useShowcaseStore } from "@/store/useShowcaseStore";

/**
 * Section 03: 3D Customizer — bilingual EN / TH ($299 / ฿10,900).
 */
export function CustomizerSection() {
  const locale = useShowcaseStore((state) => state.locale);
  const colorway = useShowcaseStore((state) => state.colorway);
  const finish = useShowcaseStore((state) => state.finish);
  const cushionStyle = useShowcaseStore((state) => state.cushionStyle);
  const wishlisted = useShowcaseStore((state) => state.wishlisted);
  const setColorway = useShowcaseStore((state) => state.setColorway);
  const setFinish = useShowcaseStore((state) => state.setFinish);
  const setCushionStyle = useShowcaseStore((state) => state.setCushionStyle);
  const toggleWishlisted = useShowcaseStore((state) => state.toggleWishlisted);
  const setPreOrderOpen = useShowcaseStore((state) => state.setPreOrderOpen);
  const triggerCameraReset = useShowcaseStore(
    (state) => state.triggerCameraReset,
  );

  const t = TRANSLATIONS[locale].customizer;
  const isThai = locale === "th";

  return (
    <section
      id="customizer"
      className={cn(
        "pointer-events-none relative z-10 flex min-h-[115vh] w-full items-center py-20",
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
        {/* Left Interactive Pedestal Column */}
        <div
          className={cn(
            "flex min-h-[46vh] flex-col justify-between",
            "lg:col-span-7 lg:min-h-[82vh]",
          )}
        >
          <div className={cn("flex justify-start", "lg:justify-end")}>
            <div
              className={cn(
                "rounded-[3px] border border-white/10 bg-[#1A1C20]/65 px-3 py-1.5 text-[#94A3B8] backdrop-blur-md",
                isThai && "text-[11px] leading-relaxed tracking-normal",
                !isThai && "font-mono text-[10px] tracking-[0.06em]",
              )}
            >
              {t.orbitBadge}
            </div>
          </div>

          <div
            className={cn(
              "mt-auto flex flex-col items-center gap-1.5 pb-1 pt-8",
              "lg:translate-y-4",
            )}
          >
            <svg
              viewBox="0 0 280 34"
              className="h-7 w-56 text-[#94A3B8]/65"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M18 10 C75 30, 205 30, 262 10"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
              />
              <path
                d="M254 8 L263 10 L257 17"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M26 8 L17 10 L23 17"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <div className="pointer-events-auto flex items-center gap-2.5">
              <span
                className={cn(
                  isThai &&
                    "text-[11.5px] leading-relaxed tracking-normal text-[#94A3B8]",
                  !isThai &&
                    "font-mono text-[10px] uppercase tracking-[0.16em] text-[#94A3B8]",
                )}
              >
                {t.dragHint}
              </span>
              <button
                type="button"
                onClick={triggerCameraReset}
                title={t.resetTitle}
                className={cn(
                  "inline-flex items-center gap-1 rounded-[3px] border px-2.5 py-0.5 backdrop-blur-md transition-colors",
                  "border-white/15 bg-[#1A1C20]/70 text-[#CBD5E1] hover:border-white/40 hover:text-[#F1F5F9]",
                  isThai && "text-[11px] leading-relaxed tracking-normal",
                  !isThai && "font-mono text-[10px]",
                )}
              >
                <RotateCcw className="h-2.5 w-2.5" strokeWidth={1.5} />
                <span>{t.reset}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Customizer Panel */}
        <div className={cn("pointer-events-auto", "lg:col-span-5")}>
          <div
            className={cn(
              "mx-auto max-w-md rounded-lg border border-white/10 bg-[#1A1C20]/70 p-6 backdrop-blur-md",
              "sm:p-7",
              "lg:ml-auto lg:mr-0",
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
                    "mt-2 text-[21px] font-light leading-relaxed tracking-normal text-[#F1F5F9]",
                    "sm:text-[23px]",
                  ),
                !isThai &&
                  cn(
                    "mt-2 text-[22px] font-light tracking-[-0.01em] text-[#F1F5F9]",
                    "sm:text-[24px]",
                  ),
              )}
            >
              {t.headline}
            </h2>

            {/* Color Selector */}
            <div className="mt-6">
              <div
                className={cn(
                  isThai &&
                    "text-[11px] leading-relaxed tracking-normal text-[#94A3B8]",
                  !isThai &&
                    "font-mono text-[10px] uppercase tracking-[0.12em] text-[#94A3B8]",
                )}
              >
                {t.colorLabel}
              </div>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                {COLORWAY_OPTIONS.map((opt) => {
                  const isActive = colorway === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setColorway(opt.id);
                      }}
                      className={cn(
                        "flex items-center gap-2.5 rounded-[3px] border px-3 py-2",
                        "text-left text-[12px] font-normal transition-all duration-150",
                        isThai && "leading-relaxed tracking-normal",
                        isActive &&
                          "border-white/55 bg-white/[0.08] text-[#F1F5F9]",
                        !isThai &&
                          "border-white/10 bg-[#151618]/50 text-[#94A3B8] hover:border-white/25 hover:text-[#F1F5F9]",
                      )}
                    >
                      <span
                        className="h-3.5 w-3.5 shrink-0 rounded-full border border-white/25"
                        style={{ backgroundColor: opt.swatch }}
                      />
                      <span className="truncate">{t.colors[opt.id]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Material Selector */}
            <div className="mt-5">
              <div
                className={cn(
                  isThai &&
                    "text-[11px] leading-relaxed tracking-normal text-[#94A3B8]",
                  !isThai &&
                    "font-mono text-[10px] uppercase tracking-[0.12em] text-[#94A3B8]",
                )}
              >
                {t.materialLabel}
              </div>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                {FINISH_OPTIONS.map((opt) => {
                  const isActive = finish === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setFinish(opt.id)}
                      className={cn(
                        "rounded-[3px] border px-3 py-2 text-center text-[12px] font-normal transition-all duration-150",
                        isThai && "leading-relaxed tracking-normal",
                        isActive &&
                          "border-white/60 bg-[#F1F5F9] text-[#151618]",
                        !isActive &&
                          "border-white/10 bg-[#151618]/50 text-[#94A3B8] hover:border-white/25 hover:text-[#F1F5F9]",
                      )}
                    >
                      {t.finishes[opt.id]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Cushion Style Selector */}
            <div className="mt-5">
              <div
                className={cn(
                  isThai &&
                    "text-[11px] leading-relaxed tracking-normal text-[#94A3B8]",
                  !isThai &&
                    "font-mono text-[10px] uppercase tracking-[0.12em] text-[#94A3B8]",
                )}
              >
                {t.cushionLabel}
              </div>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                {CUSHION_OPTIONS.map((opt) => {
                  const isActive = cushionStyle === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setCushionStyle(opt.id)}
                      className={cn(
                        "rounded-[3px] border px-3 py-2 text-center text-[12px] font-normal transition-all duration-150",
                        isThai && "leading-relaxed tracking-normal",
                        isActive &&
                          "border-white/60 bg-[#F1F5F9] text-[#151618]",
                        !isActive &&
                          "border-white/10 bg-[#151618]/50 text-[#94A3B8] hover:border-white/25 hover:text-[#F1F5F9]",
                      )}
                    >
                      {t.cushions[opt.id]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Divider + Price + Hairline CTAs */}
            <div className="mt-6 border-t border-white/10 pt-5">
              <div className="flex items-baseline justify-between gap-3">
                <div className="text-[28px] font-light tracking-[-0.02em] text-[#F1F5F9]">
                  {t.priceFormatted}
                </div>
                <span
                  className={cn(
                    isThai &&
                      "text-[11px] leading-relaxed tracking-normal text-[#94A3B8]",
                    !isThai &&
                      "font-mono text-[10px] uppercase tracking-[0.1em] text-[#94A3B8]",
                  )}
                >
                  {t.shipping}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setPreOrderOpen(true)}
                className={cn(
                  "mt-4 w-full rounded-[3px] border px-4 py-3 transition-all duration-200",
                  "border-white/30 bg-white/[0.08] text-[#F1F5F9] hover:border-white/65 hover:bg-[#F1F5F9] hover:text-[#151618]",
                  isThai &&
                    "text-[13px] font-medium leading-relaxed tracking-normal",
                  !isThai &&
                    "text-[11px] font-medium uppercase tracking-[0.16em]",
                )}
              >
                {t.preOrderCta}
              </button>

              <button
                type="button"
                onClick={toggleWishlisted}
                className={cn(
                  "mt-2.5 flex w-full items-center justify-center gap-2 px-4 py-2.5",
                  "text-[12px] font-normal border rounded-[3px] transition-all duration-150",
                  isThai && "leading-relaxed tracking-normal",
                  wishlisted &&
                    "border-white/35 bg-white/[0.06] text-[#F1F5F9]",
                  !wishlisted &&
                    "border-white/12 bg-transparent text-[#94A3B8] hover:border-white/30 hover:text-[#F1F5F9]",
                )}
              >
                <Heart
                  className={cn(
                    "h-3.5 w-3.5",
                    wishlisted && "fill-[#F1F5F9] text-[#F1F5F9]",
                  )}
                  strokeWidth={1.5}
                />
                <span>{wishlisted ? t.wishlistSaved : t.wishlistAdd}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

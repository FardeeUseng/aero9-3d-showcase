"use client";

import { useEffect, useRef, useState } from "react";
import { Bluetooth, CheckCircle2, Radio } from "lucide-react";

import { useShowcaseStore } from "@/store/useShowcaseStore";

import { cn } from "@/lib/utils";
import { scrollState } from "@/lib/scrollState";
import { TRANSLATIONS } from "@/lib/translations";

function BatteryGaugeSvg({ hrsLabel }: { hrsLabel: string }) {
  const ticks = Array.from({ length: 21 }, (_, idx) => {
    const ratio = idx / 20;
    const angleDeg = 180 + ratio * 180;
    const angleRad = (angleDeg * Math.PI) / 180;
    const isMajor = idx % 5 === 0;
    const cx = 120;
    const cy = 112;
    const rOuter = 82;
    const rInner = isMajor ? 69 : 74;

    return {
      idx,
      isMajor,
      x1: (cx + Math.cos(angleRad) * rInner).toFixed(2),
      y1: (cy + Math.sin(angleRad) * rInner).toFixed(2),
      x2: (cx + Math.cos(angleRad) * rOuter).toFixed(2),
      y2: (cy + Math.sin(angleRad) * rOuter).toFixed(2),
    };
  });

  return (
    <svg
      viewBox="0 0 240 128"
      className="mx-auto h-auto w-full max-w-[230px]"
      aria-label={`45 ${hrsLabel}`}
    >
      <path
        d="M 28 112 A 92 92 0 0 1 212 112"
        fill="none"
        stroke="rgba(255,255,255,0.1)"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M 28 112 A 92 92 0 0 1 206 84"
        fill="none"
        stroke="#CBD5E1"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M 52 112 A 68 68 0 0 1 188 112"
        fill="none"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="1"
      />
      {ticks.map((tick) => (
        <line
          key={tick.idx}
          x1={tick.x1}
          y1={tick.y1}
          x2={tick.x2}
          y2={tick.y2}
          stroke={tick.isMajor ? "#CBD5E1" : "#64748B"}
          strokeWidth={tick.isMajor ? 1.2 : 0.8}
          strokeOpacity={tick.isMajor ? 0.65 : 0.5}
        />
      ))}
      <text
        x="120"
        y="90"
        textAnchor="middle"
        className="fill-[#F1F5F9] text-[34px] font-light tracking-[-0.03em]"
      >
        45
      </text>
      <text
        x="120"
        y="110"
        textAnchor="middle"
        className="fill-[#94A3B8] font-mono text-[10px] tracking-[0.16em]"
      >
        {hrsLabel}
      </text>
    </svg>
  );
}

function AncWaveformSvg({
  ambientLabel,
  cancelledLabel,
}: {
  ambientLabel: string;
  cancelledLabel: string;
}) {
  return (
    <svg
      viewBox="0 0 360 110"
      className="h-auto w-full"
      aria-label="Active noise cancelling attenuation waveform"
    >
      <line
        x1="0"
        y1="55"
        x2="360"
        y2="55"
        stroke="rgba(255,255,255,0.1)"
        strokeWidth="1"
      />
      <line
        x1="0"
        y1="25"
        x2="360"
        y2="25"
        stroke="rgba(255,255,255,0.06)"
        strokeWidth="1"
        strokeDasharray="3 4"
      />
      <line
        x1="0"
        y1="85"
        x2="360"
        y2="85"
        stroke="rgba(255,255,255,0.06)"
        strokeWidth="1"
        strokeDasharray="3 4"
      />

      <path
        d="M0 55 L14 48 L24 63 L34 38 L44 74 L54 28 L64 85 L74 22 L84 88 L94 31 L104 79 L114 39 L124 72 L134 41 L144 69 L154 44 L164 66 L176 47 L186 62 L198 49 L210 60 L222 51 L234 58 L248 53 L264 56 L284 54.5 L312 55 L360 55"
        fill="none"
        stroke="#7DD3FC"
        strokeOpacity="0.82"
        strokeWidth="1.25"
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      <path
        d="M0 55 L14 60 L24 49 L34 69 L44 41 L54 75 L64 33 L74 79 L84 32 L94 72 L104 37 L114 68 L124 43 L134 66 L144 46 L154 64 L164 48 L176 61 L186 51 L198 59 L210 52 L222 57 L234 53.5 L248 56 L264 54.8 L360 55"
        fill="none"
        stroke="#94A3B8"
        strokeOpacity="0.55"
        strokeWidth="1"
        strokeLinejoin="round"
        strokeLinecap="round"
        strokeDasharray="3 3"
      />

      <text x="10" y="16" className="fill-[#94A3B8] text-[9.5px]">
        {ambientLabel}
      </text>
      <text
        x="350"
        y="16"
        textAnchor="end"
        className="fill-[#CBD5E1] text-[9.5px]"
      >
        {cancelledLabel}
      </text>
    </svg>
  );
}

function FrequencyGraphSvg() {
  return (
    <svg
      viewBox="0 0 360 116"
      className="h-auto w-full"
      aria-label="40mm beryllium driver frequency response curve"
    >
      <defs>
        <linearGradient id="freqFillGraphite" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#94A3B8" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#94A3B8" stopOpacity="0.01" />
        </linearGradient>
      </defs>

      {[20, 48, 76, 98].map((y) => (
        <line
          key={y}
          x1="12"
          y1={y}
          x2="348"
          y2={y}
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="1"
        />
      ))}
      {[12, 82, 152, 222, 292, 348].map((x) => (
        <line
          key={x}
          x1={x}
          y1="14"
          x2={x}
          y2="98"
          stroke="rgba(255,255,255,0.045)"
          strokeWidth="1"
        />
      ))}

      <path
        d="M12 72 C34 52, 58 46, 92 50 C128 54, 156 64, 192 58 C226 52, 258 32, 286 38 C312 44, 330 62, 348 76 L348 98 L12 98 Z"
        fill="url(#freqFillGraphite)"
      />
      <path
        d="M12 72 C34 52, 58 46, 92 50 C128 54, 156 64, 192 58 C226 52, 258 32, 286 38 C312 44, 330 62, 348 76"
        fill="none"
        stroke="#E2E8F0"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M12 56 L348 56"
        fill="none"
        stroke="#64748B"
        strokeWidth="1"
        strokeDasharray="3 4"
      />

      <text x="14" y="112" className="fill-[#94A3B8] font-mono text-[8.5px]">
        20 Hz
      </text>
      <text x="150" y="112" className="fill-[#94A3B8] font-mono text-[8.5px]">
        1 kHz
      </text>
      <text x="278" y="112" className="fill-[#94A3B8] font-mono text-[8.5px]">
        10 kHz
      </text>
      <text
        x="348"
        y="112"
        textAnchor="end"
        className="fill-[#94A3B8] font-mono text-[8.5px]"
      >
        40 kHz
      </text>
    </svg>
  );
}

/**
 * Section 04: Tech Specs Bento Grid & Footer — bilingual EN / TH.
 */
export function SpecsFooterSection() {
  const hiResCardRef = useRef<HTMLDivElement>(null);
  const locale = useShowcaseStore((state) => state.locale);
  const setPreOrderOpen = useShowcaseStore((state) => state.setPreOrderOpen);
  const setCompareOpen = useShowcaseStore((state) => state.setCompareOpen);
  const setIsExploded = useShowcaseStore((state) => state.setIsExploded);

  const [email, setEmail] = useState("");
  const [newsletterError, setNewsletterError] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const ts = TRANSLATIONS[locale].specs;
  const tf = TRANSLATIONS[locale].footer;
  const priceLabel = TRANSLATIONS[locale].customizer.priceFormatted;
  const isThai = locale === "th";

  useEffect(() => {
    scrollState.hiResSlotElement = hiResCardRef.current;

    return () => {
      scrollState.hiResSlotElement = null;
    };
  }, []);

  const scrollToHref = (href: string, explode = false) => {
    setIsExploded(explode);

    if (scrollState.scrollTo) {
      scrollState.scrollTo(href);

      return;
    }

    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleNewsletterSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes("@") || !trimmed.includes(".")) {
      setNewsletterError(tf.emailError);

      return;
    }

    setNewsletterError("");
    setSubscribed(true);
    setEmail("");
  };

  return (
    <section
      id="specs"
      className={cn(
        "pointer-events-none relative z-10 flex w-full flex-col justify-between pt-20",
        "lg:pt-24",
      )}
    >
      {/* Bento Grid */}
      <div
        className={cn(
          "mx-auto w-full max-w-[1440px] px-6 pb-16",
          "sm:px-10",
          "lg:px-14 lg:pb-20",
        )}
      >
        <div
          className={cn(
            isThai &&
              "mb-5 font-mono text-[11.5px] leading-relaxed tracking-normal text-[#94A3B8]",
            !isThai &&
              "mb-5 font-mono text-[11px] tracking-[0.14em] text-[#94A3B8]",
          )}
        >
          {ts.eyebrow}
        </div>

        <div
          className={cn(
            "grid grid-cols-1 gap-4",
            "md:grid-cols-2",
            "lg:grid-cols-12 lg:grid-rows-2",
          )}
        >
          {/* Left Tall Card: Transparent live 3D window */}
          <div
            ref={hiResCardRef}
            className={cn(
              "pointer-events-auto relative flex p-6 flex-col justify-between overflow-hidden",
              "rounded-lg border border-white/10 bg-[#1A1C20]/22 min-h-[340px]",
              "md:col-span-2",
              "lg:col-span-4 lg:row-span-2 lg:min-h-[420px]",
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className={cn(
                  "rounded-[3px] border border-white/15 bg-[#1A1C20]/70 px-2.5 py-1 text-[#CBD5E1] backdrop-blur-md",
                  isThai && "text-[10.5px] leading-relaxed tracking-normal",
                  !isThai &&
                    "font-mono text-[10px] uppercase tracking-[0.12em]",
                )}
              >
                {ts.liveFinish}
              </span>
              <span className="font-mono text-[10px] text-[#94A3B8]">
                24-bit / 96 kHz
              </span>
            </div>

            <div
              className={cn(
                "mt-auto px-4 py-2.5 text-center backdrop-blur-md",
                "rounded-md border border-white/10 bg-[#1A1C20]/70",
              )}
            >
              <div
                className={cn(
                  isThai &&
                    "text-[12.5px] font-medium leading-relaxed tracking-normal text-[#F1F5F9]",
                  !isThai &&
                    "text-[12px] font-medium tracking-[0.1em] text-[#F1F5F9]",
                )}
              >
                {ts.hiResTitle}
              </div>
              <div className="mt-0.5 text-[10.5px] leading-relaxed text-[#94A3B8]">
                {ts.hiResSubtitle}
              </div>
            </div>
          </div>

          {/* Middle Top: 45 HRS Battery Gauge */}
          <div
            className={cn(
              "pointer-events-auto flex flex-col items-center justify-between p-6",
              "rounded-lg border border-white/10 bg-[#1A1C20]/70 backdrop-blur-md",
              "lg:col-span-4",
            )}
          >
            <BatteryGaugeSvg hrsLabel={ts.hrsUnit} />
            <div
              className={cn(
                isThai &&
                  "mt-2 text-center text-[11px] leading-relaxed tracking-normal text-[#94A3B8]",
                !isThai &&
                  "mt-2 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-[#94A3B8]",
              )}
            >
              {ts.batteryFootnote}
            </div>
          </div>

          {/* Right Top: Active Noise Cancelling Waveform */}
          <div
            className={cn(
              "pointer-events-auto flex flex-col justify-between p-6",
              "rounded-lg border border-white/10 bg-[#1A1C20]/70 backdrop-blur-md",
              "lg:col-span-4",
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <h3
                className={cn(
                  isThai &&
                    "text-[12.5px] font-normal leading-relaxed tracking-normal text-[#F1F5F9]",
                  !isThai &&
                    "font-mono text-[11px] font-normal tracking-[0.1em] text-[#F1F5F9]",
                )}
              >
                {ts.ancTitle}
              </h3>
              <span
                className={cn(
                  "shrink-0 px-2 py-0.5 font-mono text-[9.5px]",
                  "rounded-[2px] border border-white/12 text-[#94A3B8]",
                )}
              >
                4x MEMS
              </span>
            </div>
            <div className="mt-4">
              <AncWaveformSvg
                ambientLabel={ts.ambientNoise}
                cancelledLabel={ts.ancCancelled}
              />
            </div>
          </div>

          {/* Middle Bottom: Bluetooth 5.3 */}
          <div
            className={cn(
              "pointer-events-auto flex flex-col justify-between p-6",
              "rounded-lg border border-white/10 bg-[#1A1C20]/70 backdrop-blur-md",
              "lg:col-span-4",
            )}
          >
            <div>
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-[11px] font-normal tracking-[0.1em] text-[#F1F5F9]">
                  {ts.btTitle}
                </h3>
                <Bluetooth
                  className="h-4 w-4 text-[#CBD5E1]"
                  strokeWidth={1.5}
                />
              </div>
              <p className="mt-3 text-[12.5px] leading-relaxed text-[#94A3B8]">
                {ts.btBody}
              </p>
            </div>
            <div
              className={cn(
                "mt-5 inline-flex items-center gap-2 self-start px-3 py-1",
                "rounded-[3px] border border-white/12 bg-[#151618]/55 text-[#CBD5E1]",
                isThai && "text-[11px] leading-relaxed tracking-normal",
                !isThai && "font-mono text-[10px]",
              )}
            >
              <Radio
                className="h-3 w-3 shrink-0 text-[#94A3B8]"
                strokeWidth={1.5}
              />
              <span>{ts.btBadge}</span>
            </div>
          </div>

          {/* Right Bottom: 40mm Beryllium Drivers Frequency Graph */}
          <div
            className={cn(
              "pointer-events-auto flex flex-col justify-between p-6",
              "rounded-lg border border-white/10 bg-[#1A1C20]/70 backdrop-blur-md",
              "lg:col-span-4",
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <h3
                className={cn(
                  isThai &&
                    "text-[12.5px] font-normal leading-relaxed tracking-normal text-[#F1F5F9]",
                  !isThai &&
                    "font-mono text-[11px] font-normal tracking-[0.1em] text-[#F1F5F9]",
                )}
              >
                {ts.driverTitle}
              </h3>
              <span className="font-mono text-[10px] text-[#94A3B8]">
                ±1.5 dB
              </span>
            </div>
            <div className="mt-3">
              <FrequencyGraphSvg />
            </div>
          </div>
        </div>
      </div>

      {/* Matte Graphite Footer */}
      <footer className="pointer-events-auto border-t border-white/[0.08] bg-[#111214]">
        <div
          className={cn(
            "mx-auto max-w-[1440px] px-6 py-12",
            "sm:px-10",
            "lg:px-14 lg:py-14",
          )}
        >
          <div className={cn("grid grid-cols-1 gap-10", "lg:grid-cols-12")}>
            {/* Left Brand CTA */}
            <div className="lg:col-span-4">
              <h2
                className={cn(
                  isThai &&
                    cn(
                      "text-[23px] font-light leading-relaxed tracking-normal text-[#F1F5F9]",
                      "sm:text-[26px]",
                    ),
                  !isThai &&
                    cn(
                      "text-[24px] font-light leading-[1.12] tracking-[-0.01em] text-[#F1F5F9]",
                      "sm:text-[28px]",
                    ),
                )}
              >
                {tf.headlineLine1}
                <br />
                {tf.headlineLine2}
              </h2>
              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setPreOrderOpen(true)}
                  className={cn(
                    "rounded-[3px] border border-white/25 bg-white/[0.05] px-4 py-2 transition-all duration-200",
                    "text-[#F1F5F9] hover:border-white/60 hover:bg-[#F1F5F9] hover:text-[#151618]",
                    isThai &&
                      "text-[12px] font-medium leading-relaxed tracking-normal",
                    !isThai &&
                      "text-[11px] font-medium uppercase tracking-[0.12em]",
                  )}
                >
                  {tf.orderPrefix} {priceLabel}
                </button>
                <button
                  type="button"
                  onClick={() => setCompareOpen(true)}
                  className={cn(
                    "rounded-[3px] border bg-transparent px-4 py-2 transition-colors",
                    "text-[#94A3B8] border-white/15 hover:border-white/40 hover:text-[#F1F5F9]",
                    isThai && "text-[12px] leading-relaxed tracking-normal",
                    !isThai && "text-[11px] font-normal tracking-[0.06em]",
                  )}
                >
                  {tf.compareModels}
                </button>
              </div>
            </div>

            {/* Right Columns */}
            <div
              className={cn(
                "grid grid-cols-2 gap-8",
                "sm:grid-cols-4",
                "lg:col-span-8",
              )}
            >
              <div>
                <div
                  className={cn(
                    isThai &&
                      "text-[11.5px] font-medium leading-relaxed tracking-normal text-[#F1F5F9]",
                    !isThai &&
                      "font-mono text-[10px] uppercase tracking-[0.12em] text-[#F1F5F9]",
                  )}
                >
                  {tf.siteMapTitle}
                </div>
                <ul className="mt-3 space-y-2 text-[12px] text-[#94A3B8]">
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        scrollToHref("#overview");
                      }}
                      className="transition-colors hover:text-[#F1F5F9]"
                    >
                      {tf.links.overview}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        scrollToHref("#features", false);
                      }}
                      className="transition-colors hover:text-[#F1F5F9]"
                    >
                      {tf.links.features}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        scrollToHref("#features", true);
                      }}
                      className="transition-colors hover:text-[#F1F5F9]"
                    >
                      {tf.links.anatomy}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        scrollToHref("#customizer");
                      }}
                      className="transition-colors hover:text-[#F1F5F9]"
                    >
                      {tf.links.customizer}
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <div
                  className={cn(
                    isThai &&
                      "text-[11.5px] font-medium leading-relaxed tracking-normal text-[#F1F5F9]",
                    !isThai &&
                      "font-mono text-[10px] uppercase tracking-[0.12em] text-[#F1F5F9]",
                  )}
                >
                  {tf.specsTitle}
                </div>
                <ul className="mt-3 space-y-2 text-[12px] text-[#94A3B8]">
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        scrollToHref("#specs");
                      }}
                      className="transition-colors hover:text-[#F1F5F9]"
                    >
                      {tf.links.hiRes}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        scrollToHref("#specs");
                      }}
                      className="transition-colors hover:text-[#F1F5F9]"
                    >
                      {tf.links.battery}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        setCompareOpen(true);
                      }}
                      className="transition-colors hover:text-[#F1F5F9]"
                    >
                      {tf.links.compare}
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <div
                  className={cn(
                    isThai &&
                      "text-[11.5px] font-medium leading-relaxed tracking-normal text-[#F1F5F9]",
                    !isThai &&
                      "font-mono text-[10px] uppercase tracking-[0.12em] text-[#F1F5F9]",
                  )}
                >
                  {tf.supportTitle}
                </div>
                <ul className="mt-3 space-y-2 text-[12px] text-[#94A3B8]">
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        setPreOrderOpen(true);
                      }}
                      className="transition-colors hover:text-[#F1F5F9]"
                    >
                      {tf.links.warranty}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        scrollToHref("#customizer");
                      }}
                      className="transition-colors hover:text-[#F1F5F9]"
                    >
                      {tf.links.care}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        setCompareOpen(true);
                      }}
                      className="transition-colors hover:text-[#F1F5F9]"
                    >
                      {tf.links.lab}
                    </button>
                  </li>
                </ul>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <div
                  className={cn(
                    isThai &&
                      "text-[11.5px] font-medium leading-relaxed tracking-normal text-[#F1F5F9]",
                    !isThai &&
                      "font-mono text-[10px] uppercase tracking-[0.12em] text-[#F1F5F9]",
                  )}
                >
                  {tf.newsletterTitle}
                </div>
                <p className="mt-2.5 text-[11.5px] leading-relaxed text-[#94A3B8]">
                  {tf.newsletterBody}
                </p>

                {subscribed ? (
                  <div
                    className={cn(
                      "mt-3 flex items-center gap-1.5 px-2.5 py-2 text-[11px] border",
                      "rounded-[3px] border-white/20 bg-[#1A1C20] text-[#F1F5F9]",
                    )}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#CBD5E1]" />
                    <span>{tf.subscribed}</span>
                  </div>
                ) : (
                  <form
                    onSubmit={handleNewsletterSubmit}
                    className="mt-3"
                    noValidate
                  >
                    <div className="flex gap-1.5">
                      <input
                        type="email"
                        value={email}
                        onChange={(event) => {
                          setEmail(event.target.value);

                          if (newsletterError) {
                            setNewsletterError("");
                          }
                        }}
                        placeholder={tf.emailPlaceholder}
                        aria-label={tf.emailAria}
                        className={cn(
                          "w-full min-w-0 rounded-[3px] border px-2.5 py-1.5",
                          "border-white/15 bg-[#151618] text-[#F1F5F9] text-[11.5px]",
                          "placeholder:text-[#64748B] focus:border-white/45 focus:outline-none",
                        )}
                      />
                      <button
                        type="submit"
                        className={cn(
                          "shrink-0 px-3 py-1.5 text-[11px] border",
                          "rounded-[3px] border-white/25 bg-white/[0.06] font-medium ",
                          "text-[#F1F5F9] transition-colors hover:bg-[#F1F5F9] hover:text-[#151618]",
                        )}
                      >
                        {tf.join}
                      </button>
                    </div>
                    {newsletterError ? (
                      <p className="mt-1.5 text-[10.5px] text-[#FCA5A5]">
                        {newsletterError}
                      </p>
                    ) : null}
                  </form>
                )}
              </div>
            </div>
          </div>

          <div
            className={cn(
              "mt-10 flex flex-col items-start justify-between gap-2",
              "border-t border-white/[0.06] pt-5 text-[11px] text-[#64748B]",
              "sm:flex-row sm:items-center",
            )}
          >
            <div>{tf.copyright}</div>
            <div
              className={cn(
                isThai &&
                  "text-[11px] leading-relaxed tracking-normal text-[#94A3B8]",
                !isThai && "font-mono text-[10px] text-[#94A3B8]",
              )}
            >
              {tf.tag}
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
}

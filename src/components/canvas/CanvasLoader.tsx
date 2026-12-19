'use client';

import { Html, useProgress } from '@react-three/drei';
import { TRANSLATIONS } from '@/lib/translations';
import { useShowcaseStore } from '@/store/useShowcaseStore';

export function CanvasLoader() {
  const { progress } = useProgress();
  const locale = useShowcaseStore((state) => state.locale);
  const clamped = Math.min(100, Math.max(0, Math.round(progress)));
  const isThai = locale === 'th';

  return (
    <Html center>
      <div className="flex flex-col items-center gap-3 rounded-lg border border-white/10 bg-[#1A1C20]/80 px-6 py-4 backdrop-blur-md">
        <div
          className={
            isThai
              ? 'text-[11px] leading-relaxed tracking-normal text-[#CBD5E1]'
              : 'font-mono text-[10px] uppercase tracking-[0.2em] text-[#CBD5E1]'
          }
        >
          {TRANSLATIONS[locale].loader.label}
        </div>
        <div className="h-px w-36 overflow-hidden bg-white/12">
          <div
            className="h-full bg-[#F1F5F9] transition-all duration-200 ease-out"
            style={{ width: `${clamped}%` }}
          />
        </div>
        <div className="font-mono text-[10px] tabular-nums text-[#94A3B8]">
          {clamped}%
        </div>
      </div>
    </Html>
  );
}

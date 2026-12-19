import { ImageResponse } from 'next/og';

export const alt = 'AERO-9 — Brushed Titanium ANC Headphones in Interactive 3D';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          position: 'relative',
          overflow: 'hidden',
          backgroundColor: '#151618',
          color: '#F1F5F9',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Subtle background acoustic rings + kinetic soundwave + headphones silhouette */}
        <svg
          width="1200"
          height="630"
          viewBox="0 0 1200 630"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
          }}
        >
          <defs>
            <radialGradient id="studioGlow" cx="74%" cy="50%" r="42%">
              <stop offset="0%" stopColor="#94A3B8" stopOpacity="0.16" />
              <stop offset="55%" stopColor="#475569" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#151618" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="waveSlate" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#94A3B8" stopOpacity="0" />
              <stop offset="35%" stopColor="#94A3B8" stopOpacity="0.4" />
              <stop offset="70%" stopColor="#7DD3FC" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#7DD3FC" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="titaniumArch" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E2E8F0" />
              <stop offset="45%" stopColor="#94A3B8" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
            <linearGradient id="cupShell" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3A3F47" />
              <stop offset="55%" stopColor="#1F2227" />
              <stop offset="100%" stopColor="#121316" />
            </linearGradient>
          </defs>

          <rect x="0" y="0" width="1200" height="630" fill="url(#studioGlow)" />

          {/* Concentric measurement rings */}
          <circle
            cx="890"
            cy="315"
            r="270"
            fill="none"
            stroke="#94A3B8"
            strokeOpacity="0.14"
            strokeWidth="1"
          />
          <circle
            cx="890"
            cy="315"
            r="210"
            fill="none"
            stroke="#94A3B8"
            strokeOpacity="0.18"
            strokeWidth="1"
            strokeDasharray="3 8"
          />
          <circle
            cx="890"
            cy="315"
            r="152"
            fill="none"
            stroke="#CBD5E1"
            strokeOpacity="0.1"
            strokeWidth="1"
          />

          {/* Crosshair ticks */}
          <line x1="600" y1="315" x2="640" y2="315" stroke="#94A3B8" strokeOpacity="0.24" strokeWidth="1" />
          <line x1="1140" y1="315" x2="1180" y2="315" stroke="#94A3B8" strokeOpacity="0.24" strokeWidth="1" />
          <line x1="890" y1="28" x2="890" y2="62" stroke="#94A3B8" strokeOpacity="0.24" strokeWidth="1" />
          <line x1="890" y1="568" x2="890" y2="602" stroke="#94A3B8" strokeOpacity="0.24" strokeWidth="1" />

          {/* Kinetic sine soundwaves */}
          <path
            d="M460 315 C540 245, 620 385, 700 315 C780 245, 860 385, 940 315 C1020 245, 1100 385, 1180 315"
            fill="none"
            stroke="url(#waveSlate)"
            strokeWidth="1.5"
          />
          <path
            d="M470 322 C560 380, 650 250, 740 322 C830 390, 920 250, 1010 322 C1085 375, 1135 280, 1190 310"
            fill="none"
            stroke="url(#waveSlate)"
            strokeOpacity="0.7"
            strokeWidth="1"
          />

          {/* Minimalist stylized AERO-9 headphones silhouette */}
          <g transform="translate(718, 128)">
            {/* Headband outer titanium arch */}
            <path
              d="M52 212 C52 88, 118 24, 172 24 C226 24, 292 88, 292 212"
              fill="none"
              stroke="url(#titaniumArch)"
              strokeWidth="22"
              strokeLinecap="round"
            />
            {/* Inner headband cushion */}
            <path
              d="M72 174 C86 84, 125 40, 172 40 C219 40, 258 84, 272 174"
              fill="none"
              stroke="#1A1D22"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M90 120 C110 72, 138 48, 172 48 C206 48, 234 72, 254 120"
              fill="none"
              stroke="#94A3B8"
              strokeOpacity="0.22"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            {/* Left yoke & slider */}
            <rect x="44" y="196" width="16" height="58" rx="6" fill="#64748B" />
            <rect x="284" y="196" width="16" height="58" rx="6" fill="#64748B" />
            {/* Left ear cushion + outer cup */}
            <rect
              x="28"
              y="224"
              width="76"
              height="156"
              rx="38"
              fill="#1E2126"
              stroke="#94A3B8"
              strokeOpacity="0.28"
              strokeWidth="2"
            />
            <rect
              x="16"
              y="238"
              width="52"
              height="128"
              rx="26"
              fill="url(#cupShell)"
              stroke="#CBD5E1"
              strokeOpacity="0.45"
              strokeWidth="2"
            />
            {/* Right ear cushion + outer cup */}
            <rect
              x="240"
              y="224"
              width="76"
              height="156"
              rx="38"
              fill="#1E2126"
              stroke="#94A3B8"
              strokeOpacity="0.28"
              strokeWidth="2"
            />
            <rect
              x="276"
              y="238"
              width="52"
              height="128"
              rx="26"
              fill="url(#cupShell)"
              stroke="#CBD5E1"
              strokeOpacity="0.45"
              strokeWidth="2"
            />
            {/* Subtle ice-blue status accent */}
            <circle cx="302" cy="302" r="3" fill="#7DD3FC" fillOpacity="0.9" />
          </g>

          {/* Outer hairline frame */}
          <rect
            x="28"
            y="28"
            width="1144"
            height="574"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.08"
            strokeWidth="1"
          />
        </svg>

        {/* Left typography block */}
        <div
          style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            width: '100%',
            height: '100%',
            padding: '72px 80px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                fontSize: 15,
                letterSpacing: '0.26em',
                color: '#94A3B8',
                textTransform: 'uppercase',
              }}
            >
              01 // INTERACTIVE 3D SHOWCASE
            </div>
            <div
              style={{
                display: 'flex',
                fontSize: 14,
                letterSpacing: '0.22em',
                color: '#CBD5E1',
                border: '1px solid rgba(255,255,255,0.2)',
                padding: '6px 14px',
              }}
            >
              EN / TH
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 620 }}>
            <div
              style={{
                display: 'flex',
                fontSize: 108,
                fontWeight: 300,
                letterSpacing: '0.06em',
                lineHeight: 1,
                color: '#F1F5F9',
              }}
            >
              AERO-9
            </div>
            <div
              style={{
                display: 'flex',
                marginTop: 18,
                fontSize: 34,
                fontWeight: 300,
                letterSpacing: '0.14em',
                color: '#E2E8F0',
              }}
            >
              SOUND, REFINED.
            </div>
            <div
              style={{
                display: 'flex',
                marginTop: 16,
                fontSize: 20,
                fontWeight: 300,
                color: '#94A3B8',
                letterSpacing: '0.03em',
              }}
            >
              Active Noise Cancelling / Hi-Res Audio
            </div>

            <div style={{ display: 'flex', gap: 12, marginTop: 36 }}>
              {['40mm Beryllium', '-42 dB Hybrid ANC', '45 HRS'].map((spec) => (
                <div
                  key={spec}
                  style={{
                    display: 'flex',
                    fontSize: 14,
                    letterSpacing: '0.08em',
                    color: '#CBD5E1',
                    backgroundColor: 'rgba(26,28,32,0.72)',
                    border: '1px solid rgba(255,255,255,0.16)',
                    padding: '10px 18px',
                  }}
                >
                  {spec}
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: 14,
              letterSpacing: '0.18em',
              color: '#64748B',
            }}
          >
            <div style={{ display: 'flex' }}>BRUSHED TITANIUM · REAL-TIME WEBGL</div>
            <div style={{ display: 'flex', color: '#CBD5E1' }}>USD $299</div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

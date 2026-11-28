import type { CSSProperties } from "react";
import type { VisualProps } from "./types";
import { wavePath } from "./geometry";

/*
 * Drift: the sound made visible. The world is drawn in bone, the music in
 * lime, braided together and always moving, like the film's score.
 */

const LIME = "#D9FF3D";
const NIGHT = "#12140A";
const BLACK = "#070805";
const BONE = "#EDEAE3";
const MOSS = "#B9C79A";

const W = 1600;
// Wavelengths divide W, so a path drawn 2×W wide loops seamlessly.
const WORLD = Array.from({ length: 13 }, (_, i) => ({
  y: 170 + i * 46,
  amp: 10 + (i % 4) * 7,
  wavelength: [W / 2, W / 3, W / 4][i % 3],
  phase: i * 0.7,
}));
const MUSIC = Array.from({ length: 7 }, (_, i) => ({
  y: 450 + (i - 3) * 9,
  amp: 120 - Math.abs(i - 3) * 16,
  wavelength: W / 2,
  phase: i * 0.32,
}));

/** Two drifting layers of waves in a 1600×900 slice-cropped field. */
function WaveField({ calm = false }: { calm?: boolean }) {
  return (
    <svg aria-hidden className="absolute inset-0 h-full w-full" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
      <g className="v-anim v-drift" style={{ "--vdur": "38s" } as CSSProperties}>
        {WORLD.map((l, i) => (
          <path
            key={i}
            d={wavePath({ width: W * 2, y: l.y, amp: l.amp, wavelength: l.wavelength, phase: l.phase, step: calm ? 40 : 16 })}
            fill="none"
            stroke={BONE}
            strokeOpacity={0.16}
            strokeWidth={1.2}
          />
        ))}
      </g>
      <g className="v-anim v-drift" style={{ "--vdur": calm ? "30s" : "16s" } as CSSProperties}>
        {MUSIC.map((l, i) => (
          <path
            key={i}
            d={wavePath({ width: W * 2, y: l.y, amp: l.amp, wavelength: l.wavelength, phase: l.phase, harmonic: 0.22, step: calm ? 24 : 16 })}
            fill="none"
            stroke={LIME}
            strokeOpacity={0.35 + (3 - Math.abs(i - 3)) * 0.18}
            strokeWidth={i === 3 ? 3 : 1.6}
          />
        ))}
      </g>
    </svg>
  );
}

/** The product, abstracted: an open-ear hook and pod. */
function Earpiece({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 200 240" className={className}>
      <path d="M150 40 C 60 0, 20 90, 70 150 C 95 180, 92 205, 72 222" fill="none" stroke={BONE} strokeWidth="16" strokeLinecap="round" />
      <ellipse cx="148" cy="118" rx="34" ry="44" fill={NIGHT} stroke={LIME} strokeWidth="6" />
      <circle cx="148" cy="118" r="9" fill={LIME} />
    </svg>
  );
}

function Wordmark({ className = "", color = BONE }: { className?: string; color?: string }) {
  return (
    <span className={`font-display font-semibold leading-[0.8] tracking-[-0.04em] ${className}`} style={{ color }}>
      Drift<span style={{ color: LIME }}>.</span>
    </span>
  );
}

function Hero({ compact }: { compact: boolean }) {
  return (
    <div
      className="@container relative h-full w-full overflow-hidden"
      style={{ background: `radial-gradient(ellipse at 68% 50%, rgba(217,255,61,0.22), transparent 60%), ${NIGHT}` }}
    >
      <WaveField calm={compact} />

      <Earpiece className="absolute left-[60%] top-1/2 w-[17%] -translate-y-1/2 drop-shadow-[0_30px_40px_rgba(0,0,0,0.6)] @max-sm:left-[54%] @max-sm:w-[34%]" />

      {/* Letterbox: it's a film */}
      {!compact && (
        <>
          <div className="absolute inset-x-0 top-0 flex h-[9%] items-center justify-between px-[4%] text-[clamp(8px,1cqw,13px)] uppercase tracking-[0.25em]" style={{ background: BLACK, color: MOSS }}>
            <span>Drift / Launch film</span>
            <span>90 sec</span>
          </div>
          <div className="absolute inset-x-0 bottom-0 flex h-[9%] items-center justify-between px-[4%] text-[clamp(8px,1cqw,13px)] uppercase tracking-[0.25em] tabular-nums" style={{ background: BLACK, color: MOSS }}>
            <span>00:00:42:12</span>
            <span className="flex items-center gap-[0.6em]">
              <span className="v-anim v-beat block h-[0.7em] w-[0.7em] rounded-full" style={{ background: LIME, "--vdur": "1.6s" } as CSSProperties} />
              Sc 04 / Tk 2
            </span>
          </div>
          <p className="absolute left-[4%] top-[15%] font-display text-[clamp(14px,3cqw,44px)] font-medium leading-[1.05] tracking-tight" style={{ color: LIME }}>
            Let the world in.
            <br />
            <span style={{ color: BONE }}>Keep the music.</span>
          </p>
        </>
      )}

      <Wordmark className={`absolute left-[4%] ${compact ? "bottom-[6%] text-[30cqw]" : "bottom-[13%] text-[21cqw] @max-sm:text-[30cqw]"}`} />
    </div>
  );
}

const STEMS = [
  { name: "Score", color: LIME, amp: 70, wavelength: W / 4, bars: [0.9, 0.6, 0.8, 0.5, 0.7] },
  { name: "World", color: BONE, amp: 34, wavelength: W / 8, bars: [0.4, 0.55, 0.3, 0.5, 0.35] },
  { name: "Voice", color: MOSS, amp: 50, wavelength: W / 5, bars: [0.6, 0.3, 0.75, 0.45, 0.6] },
];

/** Detail A: each stem of the score drives its own band of waves. */
function Stems() {
  return (
    <div className="@container relative flex h-full w-full overflow-hidden" style={{ background: "#0E1008" }}>
      <ul className="relative w-[26%] border-r" style={{ borderColor: "rgba(237,234,227,0.08)" }}>
        {STEMS.map((s, i) => (
          <li key={s.name} className="absolute inset-x-[12%] flex -translate-y-1/2 items-center justify-between gap-[1cqw]" style={{ top: `${((190 + i * 260) / 900) * 100}%` }}>
            <span className="font-display text-[clamp(11px,2.2cqw,26px)] font-medium" style={{ color: BONE }}>
              {s.name}
            </span>
            <span className="flex h-[clamp(14px,3cqw,36px)] items-end gap-[0.4cqw]">
              {s.bars.map((b, j) => (
                <span
                  key={j}
                  className="v-anim v-beat block w-[clamp(2px,0.5cqw,6px)] origin-bottom rounded-full"
                  style={{ height: `${b * 100}%`, background: s.color, "--vdur": `${0.7 + i * 0.15}s`, "--vd": `${j * 0.09}s` } as CSSProperties}
                />
              ))}
            </span>
          </li>
        ))}
      </ul>
      <div className="relative flex-1">
        <svg aria-hidden className="absolute inset-0 h-full w-full" viewBox="0 0 1600 900" preserveAspectRatio="none">
          {STEMS.map((s, i) => (
            <g key={s.name} className="v-anim v-drift" style={{ "--vdur": `${12 + i * 5}s` } as CSSProperties}>
              {[0, 1, 2].map((k) => (
                <path
                  key={k}
                  d={wavePath({ width: W * 2, y: 190 + i * 260, amp: s.amp - k * 12, wavelength: s.wavelength, phase: k * 0.6, harmonic: 0.3, step: 6 })}
                  fill="none"
                  stroke={s.color}
                  strokeOpacity={0.85 - k * 0.3}
                  strokeWidth={k === 0 ? 3 : 1.5}
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </g>
          ))}
        </svg>
        {/* Playhead */}
        <div className="v-anim v-travel absolute inset-y-0 left-0 right-0" style={{ "--vdur": "9s", "--vease": "linear" } as CSSProperties}>
          <span className="absolute inset-y-[6%] left-0 w-px" style={{ background: BONE }} />
          <span className="absolute left-0 top-[6%] block h-[1.2cqw] w-[1.2cqw] -translate-x-1/2 rotate-45" style={{ background: BONE }} />
        </div>
      </div>
    </div>
  );
}

/** Detail B: kinetic type locked to the beat grid. */
function BeatGrid() {
  return (
    <div className="@container relative flex h-full w-full flex-col justify-between overflow-hidden p-[6cqw]" style={{ background: LIME, color: NIGHT }}>
      {/* 16 beats across the frame */}
      <div aria-hidden className="absolute inset-0 grid grid-cols-16">
        {Array.from({ length: 16 }, (_, i) => (
          <span key={i} className="border-r" style={{ borderColor: `rgba(18,20,10,${i % 4 === 3 ? 0.3 : 0.1})` }} />
        ))}
      </div>
      <div className="relative flex justify-between text-[clamp(8px,1.8cqw,14px)] tabular-nums tracking-[0.2em]">
        <span>BAR 12</span>
        <span>118 BPM</span>
      </div>
      <p className="relative font-display text-[clamp(26px,14cqw,180px)] font-semibold uppercase leading-[0.84] tracking-[-0.03em]">
        Hear
        <br />
        <span className="ml-[25%]">the world.</span>
      </p>
      <div className="relative flex items-center gap-[2.5cqw]">
        {[0, 1, 2, 3].map((b) => (
          <span
            key={b}
            className="v-anim v-beat block aspect-square w-[clamp(8px,2.6cqw,20px)] rounded-full"
            style={{ background: NIGHT, "--vdur": "2.03s", "--vd": `${b * 0.508}s` } as CSSProperties}
          />
        ))}
        <span className="ml-auto text-[clamp(8px,1.8cqw,14px)] tracking-[0.2em]">1 · 2 · 3 · 4</span>
      </div>
    </div>
  );
}

// Aspect ratios of the cutdowns, in rows; 14 in all.
const CUTS: [number, string, string][][] = [
  [[16 / 9, "16:9", "90s"], [9 / 16, "9:16", "15s"], [1, "1:1", "30s"], [4 / 5, "4:5", "15s"], [9 / 16, "9:16", "6s"]],
  [[1, "1:1", "6s"], [16 / 9, "16:9", "30s"], [4 / 5, "4:5", "30s"], [9 / 16, "9:16", "30s"]],
  [[4 / 5, "4:5", "6s"], [9 / 16, "9:16", "45s"], [16 / 9, "16:9", "60s"], [1, "1:1", "15s"], [9 / 16, "9:16", "10s"]],
];

// Running number of the first cutdown in each row.
const ROW_START = CUTS.map((_, r) => CUTS.slice(0, r).reduce((s, row) => s + row.length, 0));

/** Detail C: fourteen cutdowns from one master timeline. */
function Cutdowns() {
  return (
    <div className="relative flex h-full w-full flex-col justify-center gap-[3cqh] overflow-hidden px-[5cqw] [container-type:size]" style={{ background: NIGHT }}>
      {CUTS.map((row, r) => (
        <div key={r} className="flex h-[22cqh] justify-center gap-[2cqw]">
          {row.map(([ratio, label, dur], c) => {
            const n = ROW_START[r] + c + 1;
            const lit = n === 1;
            return (
              <div
                key={n}
                className="relative h-full shrink-0 overflow-hidden rounded-[0.8cqw]"
                style={{
                  aspectRatio: ratio,
                  background: lit ? LIME : "#1C2010",
                  boxShadow: lit ? "none" : "inset 0 0 0 1px rgba(237,234,227,0.08)",
                }}
              >
                <svg aria-hidden viewBox="0 0 160 90" preserveAspectRatio="none" className="absolute inset-x-0 top-1/2 h-1/2 w-full -translate-y-1/2">
                  <path d={wavePath({ width: 160, y: 45, amp: 14, wavelength: 80, phase: n, step: 4 })} fill="none" stroke={lit ? NIGHT : LIME} strokeOpacity={lit ? 0.8 : 0.6} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
                </svg>
                <span className="absolute bottom-[6%] left-[8%] whitespace-nowrap text-[clamp(6px,2.6cqh,11px)] tabular-nums tracking-wider" style={{ color: lit ? NIGHT : MOSS }}>
                  {ratio < 0.6 ? dur : `${label} · ${dur}`}
                </span>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

export default function DriftVisual({ variant, className = "" }: VisualProps) {
  const body =
    variant === "detail-a" ? <Stems /> :
    variant === "detail-b" ? <BeatGrid /> :
    variant === "detail-c" ? <Cutdowns /> :
    <Hero compact={variant === "preview"} />;
  return <div className={`h-full w-full ${className}`}>{body}</div>;
}

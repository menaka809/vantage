import type { CSSProperties } from "react";
import type { VisualProps } from "./types";
import { polar, seeded } from "./geometry";

/*
 * Nova: light you can hold. Scroll is the time of day, from a cool dawn
 * burst to an amber dusk; the burst of rays is the campaign's signature.
 */

const BLUE = "#6E9BFF";
const ICE = "#EAF1FF";
const NAVY = "#0B1020";
const INK = "#060912";
const AMBER = "#FFB35C";
const MIST = "#A9B8E0";
// Keeps small labels legible where rays cross them.
const SHADOW = "0 1px 10px rgba(6,9,18,0.95), 0 0 2px rgba(6,9,18,0.9)";

// 56 rays with seeded lengths, so the burst looks organic but never changes.
const RAYS = Array.from({ length: 56 }, (_, i) => ({
  deg: (i * 360) / 56 + (seeded(i + 2) - 0.5) * 3,
  inner: 70 + seeded(i + 7) * 30,
  outer: 200 + seeded(i + 13) * 300,
  w: 1 + seeded(i + 21) * 2.2,
  o: 0.25 + seeded(i + 31) * 0.55,
}));

/** The light burst: glow, slowly turning rays and a hot core. */
function Burst({ id, cx, cy, scale = 1, warm = false }: { id: string; cx: number; cy: number; scale?: number; warm?: boolean }) {
  const tint = warm ? AMBER : ICE;
  return (
    <g>
      <defs>
        <radialGradient id={`nova-glow-${id}`}>
          <stop offset="0%" stopColor={tint} stopOpacity="0.95" />
          <stop offset="18%" stopColor={warm ? AMBER : BLUE} stopOpacity="0.6" />
          <stop offset="100%" stopColor={warm ? AMBER : BLUE} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={cx} cy={cy} r={520 * scale} fill={`url(#nova-glow-${id})`} />
      <g className="v-anim v-spin" style={{ "--vdur": "90s", transformBox: "view-box", transformOrigin: `${cx}px ${cy}px` } as CSSProperties}>
        {RAYS.map((r, i) => {
          const a = polar(cx, cy, r.inner * scale, r.deg);
          const b = polar(cx, cy, r.outer * scale, r.deg);
          return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={tint} strokeOpacity={r.o} strokeWidth={r.w} strokeLinecap="round" />;
        })}
      </g>
      <circle className="v-anim v-breathe" cx={cx} cy={cy} r={46 * scale} fill={tint} />
    </g>
  );
}

function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-display font-semibold leading-[0.8] tracking-[-0.04em] ${className}`} style={{ color: ICE }}>
      Nova<span style={{ color: BLUE }}>.</span>
    </span>
  );
}

function Hero({ compact }: { compact: boolean }) {
  return (
    <div
      className="@container relative h-full w-full overflow-hidden"
      style={{ background: `linear-gradient(180deg, #121A36 0%, ${NAVY} 55%, ${INK} 100%)` }}
    >
      <svg aria-hidden className="absolute inset-0 h-full w-full" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
        <Burst id={compact ? "preview" : "hero"} cx={900} cy={360} />
        {/* The lamp: a disc shade on a hairline stem, catching the light */}
        <line x1="900" y1="406" x2="900" y2="900" stroke={MIST} strokeOpacity="0.35" strokeWidth="2" />
        <ellipse cx="900" cy="900" rx="160" ry="18" fill={BLUE} fillOpacity="0.25" />
      </svg>

      {!compact && (
        <>
          <div className="absolute left-[4%] top-[7%] text-[clamp(9px,1.1cqw,14px)] uppercase tracking-[0.2em]" style={{ color: MIST, textShadow: SHADOW }}>
            Nova / Hold the light / 2023
          </div>
          {/* Soft scrim so the rail reads over the rays */}
          <div aria-hidden className="absolute inset-y-0 right-0 w-[24%] @max-sm:w-[50%]" style={{ background: "linear-gradient(270deg, rgba(6,9,18,0.75), rgba(6,9,18,0))" }} />
          {/* Time-of-day rail: scroll position = time */}
          <div className="absolute right-[4%] top-[12%] flex h-[62%] flex-col items-end justify-between text-[clamp(8px,1cqw,13px)] tabular-nums tracking-[0.15em]" style={{ color: MIST, textShadow: SHADOW }}>
            {["06:00", "09:00", "12:00", "15:00", "18:00", "21:00"].map((t, i) => (
              <span key={t} className="flex items-center gap-[0.8em]" style={i === 0 ? { color: ICE } : undefined}>
                {i === 0 && <span>Dawn · 6,500K</span>}
                {t}
                <span className="block h-px w-[1.6em]" style={{ background: i === 0 ? ICE : "rgba(169,184,224,0.4)" }} />
              </span>
            ))}
          </div>
        </>
      )}

      <Wordmark className={`absolute bottom-[6%] left-[4%] ${compact ? "text-[30cqw]" : "text-[22cqw] @max-sm:text-[32cqw]"}`} />
    </div>
  );
}

/** Detail A: the dawn burst as it opens the microsite, with the scroll rail. */
function Dawn() {
  return (
    <div className="@container relative h-full w-full overflow-hidden" style={{ background: INK }}>
      <svg aria-hidden className="absolute inset-0 h-full w-full" viewBox="0 0 1600 760" preserveAspectRatio="xMidYMid slice">
        <Burst id="dawn" cx={800} cy={-40} scale={1.25} />
      </svg>
      <div className="absolute inset-x-0 bottom-[10%] flex flex-col items-center text-center">
        <span className="text-[clamp(8px,1.1cqw,13px)] uppercase tracking-[0.3em]" style={{ color: MIST }}>
          06:12 · Scroll to move the sun
        </span>
        <span className="mt-[1.2cqw] font-display text-[clamp(20px,6cqw,84px)] font-semibold leading-[0.9] tracking-tight" style={{ color: ICE }}>
          Good morning.
        </span>
      </div>
      {/* Scroll progress rail */}
      <div className="absolute bottom-[10%] left-[4%] top-[10%] w-px" style={{ background: "rgba(169,184,224,0.25)" }}>
        <span className="absolute left-0 top-0 h-[14%] w-px" style={{ background: ICE }} />
      </div>
    </div>
  );
}

const TEMPS = [
  { t: "06:00", k: "6,500K", c: "#CFE0FF" },
  { t: "09:00", k: "5,200K", c: "#F2F5FF" },
  { t: "12:00", k: "4,500K", c: "#FFF6E8" },
  { t: "18:00", k: "3,200K", c: "#FFD9A6" },
  { t: "21:00", k: "2,700K", c: AMBER },
];

/** Detail B: the colour-temperature rail, 2,700K to 6,500K. */
function TemperatureRail() {
  return (
    <div className="@container relative flex h-full w-full flex-col justify-center gap-[7cqw] overflow-hidden px-[7cqw]" style={{ background: NAVY }}>
      <div>
        <div className="mb-[2cqw] flex justify-between text-[clamp(8px,2cqw,14px)] tabular-nums tracking-[0.15em]" style={{ color: MIST, textShadow: SHADOW }}>
          <span>6,500K</span>
          <span>2,700K</span>
        </div>
        <div className="relative h-[clamp(10px,3cqw,24px)] rounded-full" style={{ background: `linear-gradient(90deg, #BFD5FF, #F4F6FF 35%, #FFE9C8 65%, ${AMBER})` }}>
          <div className="v-anim v-travel absolute inset-y-0 left-0 right-[clamp(18px,5.4cqw,44px)]" style={{ "--vdur": "5s", "--vease": "cubic-bezier(0.45,0,0.55,1)" } as CSSProperties}>
            <span
              className="absolute top-1/2 block aspect-square w-[clamp(18px,5.4cqw,44px)] -translate-y-1/2 rounded-full border-[clamp(2px,0.6cqw,5px)]"
              style={{ borderColor: NAVY, background: ICE, boxShadow: "0 0 0 1px rgba(234,241,255,0.6), 0 8px 24px rgba(0,0,0,0.5)" }}
            />
          </div>
        </div>
      </div>
      <ul className="grid grid-cols-5 gap-[2cqw]">
        {TEMPS.map((s) => (
          <li key={s.t}>
            <span className="block aspect-square rounded-[1.5cqw]" style={{ background: s.c }} />
            <span className="mt-[1.2cqw] block font-display text-[clamp(10px,2.6cqw,20px)] font-medium tabular-nums" style={{ color: ICE }}>
              {s.t}
            </span>
            <span className="block text-[clamp(7px,1.8cqw,12px)] tabular-nums" style={{ color: MIST }}>
              {s.k}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Detail C: the fallback room with no WebGL, lit by a CSS light pool. */
function Room() {
  return (
    <div className="@container relative h-full w-full overflow-hidden" style={{ background: "#141A30" }}>
      {/* Floor plane */}
      <div className="absolute inset-x-0 bottom-0 h-[38%]" style={{ background: "#0D1226", clipPath: "polygon(12% 0, 88% 0, 100% 100%, 0 100%)" }} />
      <div className="absolute inset-x-0 bottom-0 h-[38%]" style={{ background: "#0A0E1F", clipPath: "polygon(0 0, 12% 0, 0 100%)" }} />
      <div className="absolute inset-x-0 bottom-0 h-[38%]" style={{ background: "#0A0E1F", clipPath: "polygon(88% 0, 100% 0, 100% 100%)" }} />
      {/* Window light on the back wall */}
      <div className="absolute left-[18%] top-[16%] h-[34%] w-[20%] rounded-[0.6cqw]" style={{ background: "linear-gradient(180deg, rgba(207,224,255,0.55), rgba(110,155,255,0.15))" }} />
      {/* Lamp and its warm pool */}
      <div className="v-anim v-breathe absolute bottom-[12%] left-[33%] h-[46%] w-[46%] rounded-full" style={{ background: "radial-gradient(closest-side, rgba(255,179,92,0.55), rgba(255,179,92,0.12) 60%, transparent)" }} />
      <div className="absolute bottom-[30%] left-[56%] h-[34%] w-[0.5cqw] -translate-x-1/2" style={{ background: MIST, opacity: 0.6 }} />
      <div className="absolute bottom-[62%] left-[56%] h-[5cqw] w-[13cqw] -translate-x-1/2 rounded-t-full" style={{ background: AMBER }} />
      <span className="absolute bottom-[6%] left-[5%] text-[clamp(8px,2cqw,14px)] uppercase tracking-[0.2em]" style={{ color: MIST }}>
        No WebGL · 18:40 · 3,200K
      </span>
    </div>
  );
}

export default function NovaVisual({ variant, className = "" }: VisualProps) {
  const body =
    variant === "detail-a" ? <Dawn /> :
    variant === "detail-b" ? <TemperatureRail /> :
    variant === "detail-c" ? <Room /> :
    <Hero compact={variant === "preview"} />;
  return <div className={`h-full w-full ${className}`}>{body}</div>;
}

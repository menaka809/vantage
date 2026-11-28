import type { CSSProperties } from "react";
import type { VisualProps } from "./types";

/*
 * Halo: everything is built from one shape, the ring. It expands when money
 * arrives and settles into the mark at rest.
 */

const CORAL = "#FF4D2E";
const EMBER = "#7A2617";
const DEEP = "#1A0F0C";
const BONE = "#EDEAE3";
const BLUSH = "#FFD9CF";

const RINGS = [70, 128, 196, 274, 362, 460, 568, 686];

/** Concentric rings + ripples, in a 1600×900 slice-cropped field. */
function RingField({ cx, cy, ripples = true }: { cx: number; cy: number; ripples?: boolean }) {
  return (
    <svg
      aria-hidden
      className="absolute inset-0 h-full w-full"
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
    >
      {RINGS.map((r, i) => (
        <circle
          key={r}
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke={DEEP}
          strokeOpacity={0.5 - i * 0.045}
          strokeWidth={1.5}
        />
      ))}
      {ripples &&
        [0, 1.6, 3.2].map((d) => (
          <circle
            key={d}
            className="v-anim v-ripple"
            style={{ "--vd": `${d}s` } as CSSProperties}
            cx={cx}
            cy={cy}
            r={300}
            fill="none"
            stroke={BLUSH}
            strokeOpacity={0.55}
            strokeWidth={2}
            opacity={0.35}
          />
        ))}
      {/* The mark: a heavy ring at rest */}
      <circle
        className="v-anim v-breathe"
        cx={cx}
        cy={cy}
        r={46}
        fill="none"
        stroke={DEEP}
        strokeWidth={22}
      />
    </svg>
  );
}

function Wordmark({ className = "", color = BONE }: { className?: string; color?: string }) {
  return (
    <span
      className={`font-display font-semibold leading-[0.8] tracking-[-0.04em] ${className}`}
      style={{ color }}
    >
      Halo<span style={{ color: CORAL }}>.</span>
    </span>
  );
}

function Hero({ compact }: { compact: boolean }) {
  return (
    <div
      className="@container relative h-full w-full overflow-hidden"
      style={{
        background: `radial-gradient(circle at 40% 55%, ${CORAL} 0%, #F0472B 20%, ${EMBER} 50%, ${DEEP} 82%)`,
      }}
    >
      <RingField cx={640} cy={495} ripples={!compact} />

      {/* A payment landing, set like the app's confirmation */}
      {!compact && (
        <div
          className="absolute left-[46%] top-[22%] flex items-center gap-[0.6em] rounded-full px-[1em] py-[0.55em] text-[clamp(10px,1.35cqw,17px)] font-medium shadow-2xl"
          style={{ background: "rgba(26,15,12,0.82)", color: BONE }}
        >
          <span
            className="block h-[0.7em] w-[0.7em] rounded-full"
            style={{ border: `0.18em solid ${CORAL}` }}
          />
          +£1,240.00
          <span style={{ color: BLUSH, opacity: 0.8 }}>from Ada · Rent</span>
        </div>
      )}

      {!compact && (
        <div
          className="absolute left-[4%] top-[6%] text-[clamp(9px,1.1cqw,14px)] uppercase tracking-[0.2em]"
          style={{ color: BLUSH, opacity: 0.75 }}
        >
          Halo / Identity system / 2024
        </div>
      )}

      <Wordmark
        className={`absolute bottom-[5%] right-[4%] ${
          compact ? "text-[30cqw]" : "text-[24cqw] @max-sm:text-[34cqw]"
        }`}
      />
    </div>
  );
}

/** Detail A: the ring as the payment confirmation, on a phone screen. */
function Confirmation() {
  return (
    // A size container: the phone is sized from the figure's height (cqh).
    <div className="relative flex h-full w-full items-center justify-center gap-[6cqw] overflow-hidden px-[6cqw] [container-type:size]" style={{ background: DEEP }}>
      <div
        className="relative flex aspect-[9/17] h-[84%] flex-col items-center rounded-[2.2cqh] border px-[4%] py-[6%]"
        style={{ borderColor: "rgba(237,234,227,0.14)", background: "#120A08" }}
      >
        <span className="text-[clamp(8px,2.2cqh,13px)] uppercase tracking-[0.2em]" style={{ color: BLUSH, opacity: 0.7 }}>
          Today
        </span>
        <div className="relative my-auto aspect-square w-[70%]">
          <svg aria-hidden viewBox="0 0 200 200" className="absolute inset-0 h-full w-full">
            {[0, 1.6, 3.2].map((d) => (
              <circle
                key={d}
                className="v-anim v-ripple"
                style={{ "--vd": `${d}s` } as CSSProperties}
                cx="100"
                cy="100"
                r="60"
                fill="none"
                stroke={CORAL}
                strokeWidth="2"
                opacity="0.3"
              />
            ))}
            <circle className="v-anim v-breathe" cx="100" cy="100" r="34" fill="none" stroke={CORAL} strokeWidth="12" />
          </svg>
        </div>
        <span className="font-display text-[clamp(14px,6cqh,34px)] font-semibold tracking-tight" style={{ color: BONE }}>
          +£1,240.00
        </span>
        <span className="mt-[2%] text-[clamp(8px,2.4cqh,13px)]" style={{ color: BLUSH, opacity: 0.75 }}>
          from Ada Lovelace · Rent split
        </span>
        <div className="mt-[8%] flex w-full items-center gap-[4%] text-[clamp(7px,2cqh,11px)] uppercase tracking-[0.15em]" style={{ color: BONE }}>
          <span>Arrived</span>
          <span className="h-px flex-1" style={{ background: CORAL }} />
          <span style={{ color: CORAL }}>Settled</span>
        </div>
      </div>

      <ol className="hidden max-w-[34cqw] space-y-[3cqh] @min-[560px]:block">
        {[
          ["01", "Arrives", "The ring expands outward from the balance."],
          ["02", "Settles", "It eases back and comes to rest as the mark."],
          ["03", "Rests", "One slow breath, then stillness. Never a snap."],
        ].map(([n, t, d]) => (
          <li key={n} className="flex gap-[1.2cqw]">
            <span className="font-display text-[clamp(10px,1.4cqw,15px)]" style={{ color: CORAL }}>
              {n}
            </span>
            <span>
              <span className="block font-display text-[clamp(14px,2.4cqw,30px)] font-medium leading-none" style={{ color: BONE }}>
                {t}
              </span>
              <span className="mt-[0.5em] block text-[clamp(10px,1.3cqw,15px)] leading-snug" style={{ color: BLUSH, opacity: 0.75 }}>
                {d}
              </span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Detail B: card emboss and app icon share one geometry. */
function CardAndIcon() {
  return (
    <div className="@container relative h-full w-full overflow-hidden" style={{ background: CORAL }}>
      <div
        className="absolute left-[8%] top-[16%] aspect-[1.586] w-[66%] -rotate-[8deg] overflow-hidden rounded-[5cqw] shadow-[0_30px_60px_-20px_rgba(26,15,12,0.7)]"
        style={{
          background: `repeating-radial-gradient(circle at 78% 34%, transparent 0 2.4cqw, rgba(255,217,207,0.08) 2.4cqw 2.6cqw), linear-gradient(135deg, #2A1712, ${DEEP})`,
        }}
      >
        <span
          className="absolute left-[8%] top-[34%] block aspect-[1.3] w-[13%] rounded-[1cqw]"
          style={{ background: "linear-gradient(135deg, #E9C7A9, #A9805F)" }}
        />
        <Wordmark className="absolute bottom-[10%] left-[8%] text-[7cqw]" />
        <span className="absolute bottom-[12%] right-[8%] text-[clamp(7px,1.6cqw,12px)] tracking-[0.2em]" style={{ color: BLUSH, opacity: 0.7 }}>
          •••• 0419
        </span>
      </div>

      <div
        className="absolute bottom-[10%] right-[8%] flex aspect-square w-[24%] items-center justify-center rounded-[22%] shadow-[0_20px_40px_-12px_rgba(26,15,12,0.6)]"
        style={{ background: DEEP }}
      >
        <svg aria-hidden viewBox="0 0 100 100" className="h-[62%] w-[62%]">
          <circle cx="50" cy="50" r="24" fill="none" stroke={CORAL} strokeWidth="13" />
          <circle cx="50" cy="50" r="42" fill="none" stroke={CORAL} strokeOpacity="0.35" strokeWidth="2" />
        </svg>
      </div>
    </div>
  );
}

const TOKENS = [
  { name: "Settle", ms: 480, ease: "cubic-bezier(0.16, 1, 0.3, 1)", curve: "M0 100 C16 0, 30 0, 100 0" },
  { name: "Breathe", ms: 900, ease: "cubic-bezier(0.45, 0, 0.55, 1)", curve: "M0 100 C45 100, 55 0, 100 0" },
  { name: "Glide", ms: 1400, ease: "cubic-bezier(0.65, 0, 0.35, 1)", curve: "M0 100 C65 100, 35 0, 100 0" },
];

/** Detail C: the motion tokens, each demonstrated by its own easing. */
function MotionTokens() {
  return (
    <div className="@container relative flex h-full w-full flex-col justify-center gap-[5cqh] overflow-hidden px-[7cqw]" style={{ background: "#120A08" }}>
      {TOKENS.map((t, i) => (
        <div key={t.name} className="flex items-center gap-[4cqw]">
          <svg aria-hidden viewBox="-4 -4 108 108" className="h-[clamp(28px,11cqw,72px)] w-[clamp(28px,11cqw,72px)] shrink-0">
            <rect x="-4" y="-4" width="108" height="108" fill="none" stroke={BONE} strokeOpacity="0.12" />
            <path d={t.curve} fill="none" stroke={CORAL} strokeWidth="5" strokeLinecap="round" />
          </svg>
          <div className="min-w-[22cqw]">
            <span className="block font-display text-[clamp(13px,4.2cqw,30px)] font-medium leading-none" style={{ color: BONE }}>
              {t.name}
            </span>
            <span className="mt-[0.4em] block text-[clamp(9px,2.2cqw,14px)] tabular-nums" style={{ color: BLUSH, opacity: 0.7 }}>
              {t.ms}ms
            </span>
          </div>
          {/* The dot travels its track with the token's real easing */}
          <div className="relative h-[2px] flex-1" style={{ background: "rgba(237,234,227,0.12)" }}>
            <div
              className="v-anim v-travel absolute inset-y-0 left-0 right-[clamp(8px,2.4cqw,16px)]"
              style={{ "--vdur": `${t.ms * 2}ms`, "--vease": t.ease, "--vd": `${i * 0.15}s` } as CSSProperties}
            >
              <span
                className="absolute top-1/2 block aspect-square w-[clamp(8px,2.4cqw,16px)] -translate-y-1/2 rounded-full"
                style={{ background: CORAL }}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function HaloVisual({ variant, className = "" }: VisualProps) {
  const body =
    variant === "detail-a" ? <Confirmation /> :
    variant === "detail-b" ? <CardAndIcon /> :
    variant === "detail-c" ? <MotionTokens /> :
    <Hero compact={variant === "preview"} />;
  return <div className={`h-full w-full ${className}`}>{body}</div>;
}

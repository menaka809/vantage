import type { CSSProperties } from "react";
import type { VisualProps } from "./types";
import { polar } from "./geometry";

/*
 * Orbit: one mark, never the same twice. Four modules ride three circular
 * tracks; each host city's coordinates set where they come to rest.
 */

const BONE = "#EDEAE3";
const INK = "#151515";
const CORAL = "#FF4D2E";
const STONE = "#6B6862";

type City = { name: string; lat: number; lon: number };
const LONDON: City = { name: "London", lat: 51.5072, lon: -0.1276 };
const CITIES: City[] = [
  LONDON,
  { name: "Lisbon", lat: 38.7223, lon: -9.1393 },
  { name: "Seoul", lat: 37.5665, lon: 126.978 },
];

const mod = (n: number) => ((n % 360) + 360) % 360;
/** Resting angles of the modules for a city. */
function angles({ lat, lon }: City) {
  return { a1: mod(lon + 180), a2: mod(lat * 7), a3: mod((lat - lon) * 3) };
}

const fmt = ({ lat, lon }: City) =>
  `${Math.abs(lat).toFixed(4)}° ${lat >= 0 ? "N" : "S"} · ${Math.abs(lon).toFixed(4)}° ${lon >= 0 ? "E" : "W"}`;

/** The mark in a 400×400 box. With `moving`, each track turns at its own pace. */
function Mark({
  city = LONDON,
  moving = false,
  ink = INK,
  className = "",
}: {
  city?: City;
  moving?: boolean;
  ink?: string;
  className?: string;
}) {
  const { a1, a2, a3 } = angles(city);
  const c = 200;
  const p1 = polar(c, c, 62, a1);
  const p2 = polar(c, c, 112, a2);
  const p3 = polar(c, c, 165, a3);
  const p4 = polar(c, c, 165, a3 + 150);
  const spin = (dur: string, dir: "normal" | "reverse") =>
    moving
      ? {
          className: "v-anim v-spin",
          // Rotate about the mark centre, not the group box (the module skews it).
          style: { "--vdur": dur, "--vdir": dir, transformBox: "view-box", transformOrigin: "200px 200px" } as CSSProperties,
        }
      : {};

  return (
    <svg aria-hidden viewBox="0 0 400 400" className={className}>
      <g {...spin("26s", "normal")}>
        <circle cx={c} cy={c} r={62} fill="none" stroke={ink} strokeOpacity="0.22" strokeWidth="1.5" />
        <circle cx={p1.x} cy={p1.y} r={22} fill={ink} />
      </g>
      <g {...spin("40s", "reverse")}>
        <circle cx={c} cy={c} r={112} fill="none" stroke={ink} strokeOpacity="0.22" strokeWidth="1.5" />
        <rect x={p2.x - 19} y={p2.y - 19} width="38" height="38" fill={ink} transform={`rotate(${a2} ${p2.x} ${p2.y})`} />
      </g>
      <g {...spin("58s", "normal")}>
        <circle cx={c} cy={c} r={165} fill="none" stroke={ink} strokeOpacity="0.22" strokeWidth="1.5" />
        <path
          d={`M ${p3.x - 30} ${p3.y} A 30 30 0 0 1 ${p3.x + 30} ${p3.y} Z`}
          fill={ink}
          transform={`rotate(${a3} ${p3.x} ${p3.y})`}
        />
        <circle cx={p4.x} cy={p4.y} r={11} fill={CORAL} />
      </g>
      <circle cx={c} cy={c} r={9} fill={ink} />
    </svg>
  );
}

function Wordmark({ className = "", color = INK }: { className?: string; color?: string }) {
  return (
    <span className={`font-display font-semibold leading-[0.8] tracking-[-0.04em] ${className}`} style={{ color }}>
      Orbit<span style={{ color: CORAL }}>.</span>
    </span>
  );
}

function Hero({ compact }: { compact: boolean }) {
  return (
    <div className="@container relative h-full w-full overflow-hidden" style={{ background: BONE }}>
      {/* Crosshair hairlines through the mark's centre */}
      <span aria-hidden className="absolute inset-x-0 top-1/2 h-px @max-sm:top-[38%]" style={{ background: "rgba(21,21,21,0.1)" }} />
      <span aria-hidden className="absolute inset-y-0 left-[68%] w-px @max-sm:left-1/2" style={{ background: "rgba(21,21,21,0.1)" }} />

      <Mark
        moving={!compact}
        className="absolute left-[68%] top-1/2 h-full -translate-x-1/2 -translate-y-1/2 @max-sm:left-1/2 @max-sm:top-[38%] @max-sm:h-auto @max-sm:w-[110%]"
      />

      {!compact && (
        <div className="absolute left-[4%] top-[7%] text-[clamp(9px,1.1cqw,14px)] uppercase tracking-[0.2em]" style={{ color: STONE }}>
          <span className="block" style={{ color: INK }}>
            Orbit / London edition / 2023
          </span>
          <span className="mt-[0.6em] block tabular-nums">{fmt(LONDON)}</span>
        </div>
      )}

      <Wordmark className={`absolute bottom-[6%] left-[4%] ${compact ? "text-[30cqw]" : "text-[16cqw] @max-sm:text-[30cqw]"}`} />
    </div>
  );
}

/** Detail A: three editions, three resting states of the same system. */
function Editions() {
  return (
    // Container queries match ancestors only, so the grid sits one level in.
    <div className="@container h-full w-full overflow-hidden" style={{ background: BONE }}>
      <div className="grid h-full grid-cols-3 @max-[560px]:grid-cols-1">
        {CITIES.map((city, i) => (
          <div
            key={city.name}
            className={`flex min-h-0 flex-col items-center justify-center gap-[1.5cqw] p-[2cqw] @max-[560px]:flex-row @max-[560px]:justify-start @max-[560px]:gap-[6cqw] @max-[560px]:px-[8cqw] ${
              i > 0 ? "border-l @max-[560px]:border-l-0 @max-[560px]:border-t" : ""
            }`}
            style={{ borderColor: "rgba(21,21,21,0.1)" }}
          >
            <Mark city={city} className="aspect-square w-[78%] shrink-0 @max-[560px]:w-[36%]" />
            <div className="text-center @max-[560px]:text-left">
              <span className="block font-display text-[clamp(16px,2.4cqw,30px)] font-medium" style={{ color: INK }}>
                {city.name}
              </span>
              <span className="mt-[0.3em] block text-[clamp(10px,1.1cqw,13px)] tabular-nums tracking-wider" style={{ color: STONE }}>
                {fmt(city)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Detail B: the generator. Type a title, get an on-brand poster. */
function Generator() {
  const field = (label: string, value: string, caret = false) => (
    <div>
      <span className="block text-[clamp(7px,1.6cqw,12px)] uppercase tracking-[0.2em]" style={{ color: "#8D8A84" }}>
        {label}
      </span>
      <span className="mt-[0.5em] flex items-center border-b pb-[0.5em] text-[clamp(10px,2.6cqw,20px)]" style={{ color: BONE, borderColor: "rgba(237,234,227,0.2)" }}>
        {value}
        {caret && <span className="v-anim v-beat ml-[2px] inline-block h-[1em] w-[2px]" style={{ background: CORAL, "--vdur": "1.1s" } as CSSProperties} />}
      </span>
    </div>
  );
  return (
    <div className="@container grid h-full w-full grid-cols-[1fr_1.1fr] overflow-hidden" style={{ background: INK }}>
      <div className="flex flex-col justify-center gap-[3.5cqw] px-[5cqw]">
        {field("Title", "Orbit Talks", true)}
        {field("Date", "14.06")}
        {field("City", "Lisbon")}
        <span className="mt-[1cqw] inline-flex w-fit items-center rounded-full px-[1.2em] py-[0.6em] text-[clamp(8px,1.8cqw,13px)] font-medium uppercase tracking-[0.15em]" style={{ background: CORAL, color: INK }}>
          Generate
        </span>
      </div>
      <div className="flex items-center justify-center p-[4cqw]" style={{ background: "#1F1F1E" }}>
        <div className="relative flex aspect-[3/4] h-[92%] flex-col justify-between overflow-hidden p-[6%] shadow-[0_24px_48px_-16px_rgba(0,0,0,0.7)]" style={{ background: BONE }}>
          <Mark city={CITIES[1]} className="absolute -right-[22%] top-[6%] w-[105%]" />
          <span className="relative text-[clamp(6px,1.3cqw,10px)] uppercase tracking-[0.2em]" style={{ color: STONE }}>
            Orbit 2023
          </span>
          <span className="relative">
            <span className="block font-display text-[clamp(14px,4.4cqw,36px)] font-semibold leading-[0.9] tracking-tight" style={{ color: INK }}>
              Orbit
              <br />
              Talks
            </span>
            <span className="mt-[0.5em] block text-[clamp(6px,1.4cqw,11px)] tabular-nums tracking-[0.15em]" style={{ color: INK }}>
              14.06 · LISBON
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}

/** Detail C: a screen title, the modules gliding along their orbits. */
function Sting() {
  return (
    <div className="@container relative h-full w-full overflow-hidden" style={{ background: INK }}>
      <Mark moving ink={BONE} className="absolute -right-[12%] top-1/2 w-[72%] -translate-y-1/2" />
      <div className="absolute bottom-[10%] left-[7%]">
        <span className="block text-[clamp(8px,1.8cqw,13px)] uppercase tracking-[0.25em]" style={{ color: CORAL }}>
          Day 02
        </span>
        <span className="mt-[0.3em] block font-display text-[clamp(20px,7.5cqw,64px)] font-semibold leading-[0.9] tracking-tight" style={{ color: BONE }}>
          Main hall
        </span>
        <span className="mt-[0.6em] block text-[clamp(8px,1.8cqw,13px)] tabular-nums" style={{ color: "#8D8A84" }}>
          10:30 · Opening keynote
        </span>
      </div>
    </div>
  );
}

export default function OrbitVisual({ variant, className = "" }: VisualProps) {
  const body =
    variant === "detail-a" ? <Editions /> :
    variant === "detail-b" ? <Generator /> :
    variant === "detail-c" ? <Sting /> :
    <Hero compact={variant === "preview"} />;
  return <div className={`h-full w-full ${className}`}>{body}</div>;
}

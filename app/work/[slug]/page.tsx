import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PROJECTS, getProject, nextProject } from "@/lib/projects";

const pad = (n: number) => String(n).padStart(2, "0");
import { ProjectVisual } from "@/components/visuals";
import CountUp from "@/components/case/CountUp";
import NextProject from "@/components/case/NextProject";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  const title = `${p.name}: ${p.category}`;
  return {
    title,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { type: "article", title, description: p.summary, url: `/work/${p.slug}` },
    twitter: { card: "summary_large_image", title, description: p.summary },
  };
}

/** One beat of the story: a numbered label and a sentence or two, set large. */
function Story({
  n,
  label,
  text,
  dim = false,
}: {
  n: number;
  label: string;
  text: string;
  dim?: boolean;
}) {
  const id = `story-${n}`;
  return (
    <div>
      <h2 id={id} className="flex items-center gap-3 text-xs uppercase tracking-widest text-muted">
        <span className="font-display tabular-nums text-accent">{pad(n)}</span>
        {label}
      </h2>
      <p
        className={`mt-6 font-display text-2xl font-medium leading-[1.22] tracking-[-0.01em] md:text-3xl lg:text-[2.5rem] ${
          dim ? "text-muted" : "text-offwhite"
        }`}
      >
        {text}
      </p>
    </div>
  );
}

function Figure({
  n,
  caption,
  className = "",
  children,
}: {
  n: number;
  caption: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <figure className={`min-w-0 ${className}`}>
      {/* Height comes from the aspect ratio set by the caller, never the row. */}
      <div className="relative w-full overflow-hidden rounded-lg">{children}</div>
      <figcaption className="mt-4 flex items-baseline gap-3 text-sm">
        <span className="font-display text-xs tabular-nums text-muted">Fig. {pad(n)}</span>
        <span className="text-offwhite">{caption}</span>
      </figcaption>
    </figure>
  );
}

export default async function CaseStudyPage({ params }: { params: Promise<Params> }) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const next = nextProject(p.slug);

  return (
    <article>
      {/* Title + meta */}
      <header className="mx-auto max-w-[1500px] px-6 pt-28 md:px-10 md:pt-36">
        {/*
          Above the title on purpose: the giant title's tight line-height
          lets its text box reach up over this row and swallow clicks.
        */}
        <div className="relative z-10 text-xs uppercase tracking-widest text-muted">
          <Link
            href="/#work"
            className="group -ml-1 inline-flex min-h-11 items-center gap-2 px-1 transition-colors hover:text-offwhite"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden />
            All work
          </Link>
        </div>

        {/* Title, balanced by the project's story on its baseline */}
        <div className="mt-8 grid gap-8 md:mt-10 lg:grid-cols-12 lg:items-end lg:gap-10">
          <h1
            aria-label={p.name}
            className="font-display text-[26vw] font-semibold leading-[0.78] tracking-tight text-offwhite md:text-[21vw] lg:col-span-8 lg:text-[min(17vw,290px)]"
          >
            <span aria-hidden className="flex whitespace-nowrap">
              {[...p.name, "."].map((ch, i) => (
                <span
                  key={i}
                  className="mask-letter"
                  style={{ "--md": `${(0.1 + i * 0.05 + 1.1).toFixed(2)}s` } as CSSProperties}
                >
                  <span
                    className={`mask-rise ${ch === "." ? "text-accent" : ""}`}
                    style={{ "--kd": `${(0.1 + i * 0.05).toFixed(2)}s` } as CSSProperties}
                  >
                    {ch}
                  </span>
                </span>
              ))}
            </span>
          </h1>

          <div
            style={{ "--rd": "0.5s" } as CSSProperties}
            className="rise-in max-w-md lg:col-span-4 lg:max-w-none lg:pb-[0.6vw]"
          >
            <p className="flex items-center gap-2.5 text-xs uppercase tracking-widest text-offwhite">
              <span
                aria-hidden
                className="block h-2 w-2 rounded-full ring-1 ring-line"
                style={{ background: p.from }}
              />
              {p.category}
            </p>
            <p className="mt-4 text-lg leading-snug text-muted md:text-xl">{p.summary}</p>
          </div>
        </div>

        {/*
          Spec strip: four equal cells between hairlines, one row from 768px.
          On phones: Client | Year on top, then Role and Services full width.
        */}
        <dl className="mt-12 grid grid-cols-2 border-y border-border md:mt-16 md:grid-cols-4">
          {[
            {
              label: "Client",
              value: <>{p.client}</>,
              cls: "border-b border-r pr-4 md:border-b-0 md:border-r-0 md:pr-6",
            },
            {
              label: "Role",
              value: <>{p.role}</>,
              cls: "order-3 col-span-2 border-b md:order-none md:col-span-1 md:border-b-0 md:border-l md:px-6",
            },
            {
              label: "Services",
              value: (
                <ul>
                  {p.services.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              ),
              cls: "order-4 col-span-2 md:order-none md:col-span-1 md:border-l md:px-6",
            },
            {
              label: "Year",
              value: <span className="tabular-nums">{p.year}</span>,
              cls: "order-2 border-b pl-4 md:order-none md:border-b-0 md:border-l md:pl-6",
            },
          ].map((cell) => (
            <div key={cell.label} className={`border-border py-6 md:py-8 ${cell.cls}`}>
              <dt className="text-[11px] uppercase tracking-widest text-muted">{cell.label}</dt>
              <dd className="mt-3 text-base font-medium leading-snug text-offwhite md:text-lg">
                {cell.value}
              </dd>
            </div>
          ))}
        </dl>

      </header>

      {/* Full-bleed hero visual */}
      <div className="mt-16 aspect-[4/5] w-full sm:aspect-[16/10] md:mt-20 lg:aspect-[16/9]">
        <ProjectVisual project={p} variant="hero" />
      </div>

      {/* The story: problem and idea, side by side */}
      <section
        aria-label="The story"
        className="mx-auto grid max-w-[1500px] gap-14 px-6 py-24 md:grid-cols-2 md:gap-12 md:px-10 md:py-36 lg:gap-24"
      >
        <Story n={1} label="The challenge" text={p.challenge} dim />
        <Story n={2} label="The idea" text={p.idea} />
      </section>

      {/* Visuals and the one-line idea, alternating */}
      <div className="mx-auto max-w-[1500px] px-6 md:px-10">
        <Figure n={1} caption={p.details[0]} className="[&>div]:aspect-[4/5] sm:[&>div]:aspect-[21/10]">
          <ProjectVisual project={p} variant="detail-a" />
        </Figure>

        <figure className="mx-auto max-w-5xl py-28 text-center md:py-40">
          <blockquote className="font-display text-4xl font-medium leading-[1.05] tracking-tight text-offwhite sm:text-5xl md:text-6xl lg:text-7xl">
            <span className="text-accent">&ldquo;</span>
            {p.quote}
            <span className="text-accent">&rdquo;</span>
          </blockquote>
          <figcaption className="mt-8 text-xs uppercase tracking-widest text-muted">
            The idea in one line
          </figcaption>
        </figure>

        <div className="grid gap-x-6 gap-y-12 md:grid-cols-2">
          <Figure n={2} caption={p.details[1]} className="[&>div]:aspect-[4/3]">
            <ProjectVisual project={p} variant="detail-b" />
          </Figure>
          <Figure n={3} caption={p.details[2]} className="[&>div]:aspect-[4/3]">
            <ProjectVisual project={p} variant="detail-c" />
          </Figure>
        </div>
      </div>

      {/* Results */}
      <section aria-labelledby="results" className="mx-auto max-w-[1500px] px-6 py-28 md:px-10 md:py-40">
        <h2 id="results" className="flex items-center gap-3 text-xs uppercase tracking-widest text-muted">
          <span className="font-display tabular-nums text-accent">03</span>
          The result
        </h2>
        <ul className="mt-8 grid border-y border-border md:grid-cols-3">
          {p.results.map((m, i) => (
            <li
              key={m.label}
              className={`py-8 md:px-8 md:py-12 ${i > 0 ? "border-t border-border md:border-l md:border-t-0" : ""} md:first:pl-0`}
            >
              <CountUp
                value={m.value}
                className="block font-display text-6xl font-semibold leading-none tracking-tight text-offwhite md:text-7xl xl:text-8xl"
              />
              <p className="mt-4 max-w-xs text-sm text-muted">{m.label}</p>
            </li>
          ))}
        </ul>
      </section>

      <NextProject project={next} number={PROJECTS.indexOf(next) + 1} total={PROJECTS.length} />
    </article>
  );
}

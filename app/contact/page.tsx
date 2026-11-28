import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Start a project",
  description:
    "Tell Vantage about your launch, rebrand or interactive idea. Four quick questions, and we reply within two days.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen px-6 pt-32 pb-24 md:px-10 md:pt-40">
      <div className="mx-auto grid max-w-[1500px] gap-14 lg:grid-cols-12 lg:gap-10">
        {/* Intro: stays in view on desktop while the form scrolls */}
        <div className="lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
          <p className="text-xs uppercase tracking-widest text-muted">Start a project</p>
          <h1 className="mt-6 font-display text-6xl font-semibold leading-[0.9] tracking-tight text-offwhite md:text-8xl lg:text-[clamp(4rem,6.2vw,6rem)]">
            Let&rsquo;s make
            <br />
            <span className="text-accent">something.</span>
          </h1>
          <p className="mt-8 max-w-sm text-lg leading-relaxed text-muted">
            Tell us what you&rsquo;re building. We take on a handful of projects
            at a time, and we reply within two days.
          </p>
        </div>

        {/* Form, starting on the same line as the intro */}
        <div className="lg:col-span-6 lg:col-start-7 lg:pt-1">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, m } from "framer-motion";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import Magnetic from "./Magnetic";
import { useCursor } from "./Cursor";

const schema = z.object({
  name: z.string().trim().min(1, "Your name?").max(120, "That's a long name. Shorten it?"),
  email: z.string().trim().min(1, "Your email?").pipe(z.email("Check that email")),
  service: z.string({ error: "Pick one" }).min(1, "Pick one"),
  message: z
    .string()
    .trim()
    .min(2, "Tell us a little")
    .max(5000, "Keep it under 5,000 characters"),
  // Honeypot: hidden field, must stay empty.
  company: z.string().optional(),
});
type Values = z.infer<typeof schema>;

const SERVICES = [
  "Motion Design",
  "Interactive Web",
  "Brand Identity",
  "Art Direction",
];

export default function ContactForm() {
  const { setVariant } = useCursor();
  const {
    register,
    handleSubmit,
    control,
    reset,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(schema), mode: "onTouched" });

  const [sent, setSent] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  // Move focus to the confirmation so screen readers announce it.
  useEffect(() => {
    if (sent) successRef.current?.focus();
  }, [sent]);

  const onSubmit = async (data: Values) => {
    setSubmitError(null);
    if (typeof navigator !== "undefined" && !navigator.onLine) {
      setSubmitError("You're offline. Reconnect and send it again; your brief is still here.");
      return;
    }
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json?.ok === false) {
        setSubmitError(json?.error || "Something went wrong on our side. Please try again.");
        return;
      }
      setSent(true);
      reset();
    } catch {
      setSubmitError("We couldn't reach the server. Check your connection and try again.");
    }
  };

  const v = useWatch({ control });
  const valid = {
    name: !!v.name?.trim(),
    email: /^\S+@\S+\.\S+$/.test(v.email || ""),
    service: !!v.service,
    message: !!(v.message && v.message.trim().length >= 2),
  };
  const done = Object.values(valid).filter(Boolean).length;

  const hover = {
    onMouseEnter: () => setVariant("link"),
    onMouseLeave: () => setVariant("default"),
  };

  if (sent) {
    return (
      <m.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-start gap-6 py-10"
      >
        <m.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 16, delay: 0.1 }}
          className="flex h-16 w-16 items-center justify-center rounded-full bg-accent"
          aria-hidden
        >
          <Check className="h-8 w-8 text-bg" strokeWidth={3} />
        </m.span>
        <h2
          ref={successRef}
          tabIndex={-1}
          className="font-display text-4xl font-medium tracking-tight text-offwhite md:text-5xl"
        >
          Brief received.
          <br />
          <span className="text-muted">We&rsquo;ll reply within two days.</span>
        </h2>
        <div className="flex flex-wrap items-center gap-x-6">
          <button
            type="button"
            onClick={() => setSent(false)}
            {...hover}
            className="inline-flex min-h-11 items-center text-xs uppercase tracking-widest text-offwhite underline decoration-border underline-offset-4 transition-colors hover:decoration-accent"
          >
            Send another
          </button>
          <Link
            href="/#work"
            {...hover}
            className="inline-flex min-h-11 items-center text-xs uppercase tracking-widest text-muted transition-colors hover:text-offwhite"
          >
            Back to the work
          </Link>
        </div>
      </m.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit, (errs) => {
        // Send keyboard and screen-reader users to the first problem.
        const first = (["name", "email", "service", "message"] as const).find((k) => errs[k]);
        if (first && first !== "service") setFocus(first);
        else if (first) document.getElementById("service-0")?.focus();
      })}
      noValidate
      aria-label="Project brief"
      className="space-y-9"
    >
      {/* Honeypot: hidden from people, irresistible to bots */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label>
          Company
          <input {...register("company")} type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <Field id="name" num="01" label="What should we call you?" error={errors.name?.message} valid={valid.name}>
        {(a11y) => (
          <input
            {...register("name")}
            {...a11y}
            {...hover}
            autoComplete="name"
            placeholder="Full name"
            className="w-full bg-transparent pr-8 font-display text-2xl text-offwhite outline-none placeholder:font-sans placeholder:text-xl placeholder:text-placeholder md:text-3xl md:placeholder:text-2xl"
          />
        )}
      </Field>

      <Field id="email" num="02" label="Where can we reach you?" error={errors.email?.message} valid={valid.email}>
        {(a11y) => (
          <input
            {...register("email")}
            {...a11y}
            {...hover}
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@company.com"
            className="w-full bg-transparent pr-8 font-display text-2xl text-offwhite outline-none placeholder:font-sans placeholder:text-xl placeholder:text-placeholder md:text-3xl md:placeholder:text-2xl"
          />
        )}
      </Field>

      <fieldset
        aria-labelledby="service-label"
        aria-describedby={errors.service ? "service-error" : undefined}
      >
        <FieldLabel
          as="span"
          labelId="service-label"
          num="03"
          label="What do you need?"
          error={errors.service?.message}
          errorId="service-error"
          valid={valid.service}
        />
        <div className="flex flex-wrap gap-2.5 pt-1">
          {SERVICES.map((s, i) => (
            <label key={s} {...hover} className="cursor-pointer">
              <input
                id={`service-${i}`}
                type="radio"
                value={s}
                {...register("service")}
                className="peer sr-only"
              />
              <span className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm text-muted transition-colors duration-300 hover:border-offwhite/40 hover:text-offwhite peer-checked:border-accent peer-checked:bg-accent peer-checked:text-bg peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-accent">
                {s}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <Field id="message" num="04" label="Tell us about it" error={errors.message?.message} valid={valid.message}>
        {(a11y) => (
          <textarea
            {...register("message")}
            {...a11y}
            {...hover}
            rows={3}
            placeholder="A few lines about the project: what it is, when it launches, what success looks like."
            className="w-full resize-none bg-transparent pr-8 text-lg text-offwhite outline-none placeholder:text-placeholder"
          />
        )}
      </Field>

      {/* Action: the button, with the privacy note beside it */}
      <div className="pt-6 md:pt-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
          <Magnetic strength={0.35} className="self-start sm:self-auto">
            <button
              type="submit"
              disabled={isSubmitting}
              aria-disabled={isSubmitting}
              {...hover}
              className={`group flex min-h-13 items-center gap-3 rounded-full px-8 text-sm font-medium uppercase tracking-widest text-bg transition-colors disabled:cursor-wait ${
                done === 4 ? "bg-accent" : "bg-offwhite hover:bg-accent"
              }`}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                  Sending…
                </>
              ) : (
                <>
                  Send it
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </>
              )}
            </button>
          </Magnetic>
          <p className="text-xs text-muted">
            We only use your details to reply.{" "}
            <Link
              href="/privacy"
              {...hover}
              className="text-offwhite underline decoration-border underline-offset-4 transition-colors hover:decoration-accent"
            >
              Privacy
            </Link>
          </p>
        </div>
        <p role="alert" className="mt-4 text-sm text-accent empty:hidden">
          {submitError}
        </p>
      </div>
    </form>
  );
}

function FieldLabel({
  as = "label",
  htmlFor,
  labelId,
  num,
  label,
  error,
  errorId,
  valid,
}: {
  as?: "label" | "span";
  htmlFor?: string;
  labelId?: string;
  num: string;
  label: string;
  error?: string;
  errorId: string;
  valid?: boolean;
}) {
  const Tag = as;
  return (
    <div className="mb-3 flex items-center gap-4">
      <span aria-hidden className={`font-display text-sm ${valid ? "text-accent" : "text-muted"}`}>
        {num}
      </span>
      <Tag
        id={labelId}
        htmlFor={as === "label" ? htmlFor : undefined}
        className="text-xs uppercase tracking-widest text-muted"
      >
        {label}
      </Tag>
      <AnimatePresence mode="wait" initial={false}>
        {error ? (
          <m.span
            key="err"
            id={errorId}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="ml-auto text-xs text-accent"
          >
            {error}
          </m.span>
        ) : valid ? (
          <m.span
            key="ok"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="ml-auto flex h-4 w-4 items-center justify-center rounded-full bg-accent"
            aria-hidden
          >
            <Check className="h-3 w-3 text-bg" strokeWidth={3} />
          </m.span>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

type A11yProps = {
  id: string;
  "aria-invalid": boolean;
  "aria-describedby"?: string;
};

function Field({
  id,
  num,
  label,
  error,
  valid,
  children,
}: {
  id: string;
  num: string;
  label: string;
  error?: string;
  valid?: boolean;
  children: (a11y: A11yProps) => React.ReactNode;
}) {
  const uid = useId();
  const inputId = `${id}-${uid}`;
  const errorId = `${inputId}-error`;
  return (
    <div className="group">
      <FieldLabel htmlFor={inputId} num={num} label={label} error={error} errorId={errorId} valid={valid} />
      <div className="relative pb-3">
        {children({
          id: inputId,
          "aria-invalid": !!error,
          "aria-describedby": error ? errorId : undefined,
        })}
        <span className="absolute bottom-0 left-0 h-px w-full bg-line" />
        <span
          className={`pointer-events-none absolute bottom-0 left-0 h-0.5 w-full origin-left transition-transform duration-500 ease-out ${
            error ? "scale-x-100 bg-accent" : valid ? "scale-x-100 bg-accent" : "scale-x-0 bg-accent group-focus-within:scale-x-100"
          }`}
        />
      </div>
    </div>
  );
}

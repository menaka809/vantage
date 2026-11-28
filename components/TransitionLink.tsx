"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";
import { useReducedMotion } from "framer-motion";
import { usePageTransition } from "./PageTransition";

type Props = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

/**
 * A real link (middle-click, Cmd/Ctrl-click and "open in new tab" all work)
 * that plays the coral cover wipe before navigating on a plain left click.
 * With reduced motion it navigates straight away.
 */
export default function TransitionLink({ href, onClick, ...rest }: Props) {
  const { navigate } = usePageTransition();
  const reduced = useReducedMotion();

  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (
      e.defaultPrevented ||
      reduced ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey
    )
      return;
    e.preventDefault();
    navigate(href);
  };

  return <Link href={href} onClick={handle} {...rest} />;
}

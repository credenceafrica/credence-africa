"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { PlusMark } from "./primitives";

/** Calls `onTarget` with the element the address points at, now and whenever the address changes. */
function useTarget(onTarget: (target: HTMLElement) => void) {
  const latest = useRef(onTarget);
  latest.current = onTarget;
  useEffect(() => {
    const check = () => {
      const target = document.getElementById(window.location.hash.slice(1));
      if (target) latest.current(target);
    };
    check();
    window.addEventListener("hashchange", check);
    return () => window.removeEventListener("hashchange", check);
  }, []);
}

/** The products after the lead ones, closed until asked for. They stay in the page's HTML for search engines. */
export function SeeAll({ children }: { children: ReactNode }) {
  const details = useRef<HTMLDetailsElement>(null);
  // Old product addresses redirect to products in here, which the browser cannot scroll to while it is closed.
  useTarget((target) => {
    if (!details.current?.contains(target)) return;
    details.current.open = true;
    target.scrollIntoView();
  });
  return (
    <div className="faq">
      {/* The reveal animation is timed by height, so it would leave the long open list half faded. */}
      <details ref={details} className="!animate-none">
        <summary className="flex items-center justify-between gap-4 border border-t-0 border-line px-7 py-6 text-[17px] font-medium tracking-[-0.01em] max-[720px]:px-5">
          See all products
          <PlusMark />
        </summary>
        <div className="pt-7">{children}</div>
      </details>
    </div>
  );
}

/**
 * One service or product: a full-width row, or a `cell` of a card grid. On phones its title opens
 * the text; wider screens always show it.
 */
export function LedgerRow({
  id,
  title,
  heading: Heading,
  dark,
  cell,
  className,
  children,
}: {
  id: string;
  title: ReactNode;
  heading: "h3" | "h4";
  dark?: boolean;
  cell?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  useTarget((target) => target.id === id && setOpen(true));

  return (
    <div
      id={id}
      className={cn(
        "scroll-mt-24",
        cell
          ? "cell flex min-w-0 flex-col gap-3 bg-white p-7 max-[720px]:px-5 max-[720px]:py-[18px]"
          : "grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-start gap-x-14 border-t py-9 max-[900px]:grid-cols-1 max-[900px]:gap-y-4 max-[720px]:py-5",
        dark ? "border-line-dark" : "border-line",
        className,
      )}
    >
      <div className="relative max-[720px]:pr-9">
        <Heading id={`${id}-title`} className="m-0 text-balance text-[19px] font-medium leading-[1.3] tracking-[-0.015em] max-[720px]:text-[17px]">
          {title}
        </Heading>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-text`}
          aria-labelledby={`${id}-title`}
          onClick={() => setOpen(!open)}
          className="absolute inset-x-0 -inset-y-[18px] hidden cursor-pointer items-center justify-end max-[720px]:flex"
        >
          <svg
            width={16}
            height={16}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className={cn("transition-transform", open && "rotate-180")}
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
      </div>
      <div id={`${id}-text`} className={cn("flex flex-col gap-[18px]", cell ? "grow" : "max-w-[720px]", !open && "max-[720px]:hidden")}>
        {children}
      </div>
    </div>
  );
}

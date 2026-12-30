"use client";

import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const Chevron = ({ open, className }: { open: boolean; className?: string }) => (
  <svg
    width={12}
    height={12}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={cn("transition-transform", open && "rotate-180", className)}
  >
    <path d="M6 9l6 6 6-6" />
  </svg>
);

/** On phones the children start hidden behind a Read more button; wider screens always show them. */
export function ReadMore({ children, label = "Read more" }: { children: ReactNode; label?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className={cn("flex flex-col gap-[18px]", !open && "max-[720px]:hidden")}>{children}</div>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="hit hidden items-center gap-1.5 self-start text-[13px] font-semibold max-[720px]:inline-flex"
      >
        {open ? "Read less" : label}
        <Chevron open={open} />
      </button>
    </>
  );
}

/** One numbered service or product. On phones its title opens the text; wider screens always show it. */
export function LedgerRow({
  id,
  number,
  title,
  heading: Heading,
  dark,
  children,
}: {
  id: string;
  number: string;
  title: string;
  heading: "h3" | "h4";
  dark: boolean;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  // An address that ends in this row's id opens it: the retired product pages redirect to these.
  useEffect(() => {
    const openIfTarget = () => {
      if (window.location.hash === `#${id}`) setOpen(true);
    };
    openIfTarget();
    window.addEventListener("hashchange", openIfTarget);
    return () => window.removeEventListener("hashchange", openIfTarget);
  }, [id]);

  return (
    <div
      id={id}
      className={cn(
        "grid scroll-mt-24 grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-start gap-x-14 border-t py-9 max-[900px]:grid-cols-1 max-[900px]:gap-y-4 max-[720px]:py-5",
        dark ? "border-line-dark" : "border-line",
      )}
    >
      <div className="relative grid grid-cols-[56px_minmax(0,1fr)] items-baseline max-[720px]:grid-cols-[44px_minmax(0,1fr)_28px]">
        <span aria-hidden="true" className={cn("text-[27px] font-light leading-none tracking-[-0.02em] max-[720px]:text-[21px]", dark ? "text-[#5A5A5A]" : "text-[#B5B5B5]")}>
          {number}
        </span>
        <Heading id={`${id}-title`} className="m-0 text-balance text-[19px] font-medium leading-[1.3] tracking-[-0.015em] max-[720px]:text-[17px]">
          {title}
        </Heading>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-text`}
          aria-labelledby={`${id}-title`}
          onClick={() => setOpen(!open)}
          className="absolute inset-x-0 -inset-y-5 hidden cursor-pointer items-center justify-end max-[720px]:flex"
        >
          <Chevron open={open} className="size-4" />
        </button>
      </div>
      <div id={`${id}-text`} className={cn("flex max-w-[720px] flex-col gap-[18px]", !open && "max-[720px]:hidden")}>
        {children}
      </div>
    </div>
  );
}

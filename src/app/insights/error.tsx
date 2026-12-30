"use client";

import { Hero } from "@/components/site/hero";

/** Shown when an insight can't be read. The dark hero keeps the white header legible, as on the 404 page. */
export default function InsightsError() {
  return (
    <Hero
      title="We couldn't load this page."
      intro="Something went wrong on our side. Please refresh the page in a moment."
      crumbs={[{ label: "Insights" }]}
      btn1={{ label: "All insights", href: "/insights" }}
    />
  );
}

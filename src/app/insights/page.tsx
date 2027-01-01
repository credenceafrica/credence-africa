import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { BriefingsBand } from "@/components/site/briefings-band";
import { Hero } from "@/components/site/hero";
import { Pill, SmartLink, num } from "@/components/site/primitives";
import { getInsights } from "@/lib/insights";

// An insight goes live as soon as it is published, so the list is read on every visit.
export const dynamic = "force-dynamic";

const intro =
  "Clarity that Powers Strategy. Intelligence that Shapes Action. Expert briefings, regulatory intelligence, capital-market updates and sector-specific analysis for Africa-focused businesses, investors and innovators.";

export const metadata: Metadata = {
  title: "Insights on African Markets and Policy",
  description:
    "Briefings, regulatory updates, capital market analysis and sector research for businesses, investors and institutions in Kenya and across Africa.",
};

const categories = [
  { t: "Capital, Investment and Blended Finance", b: "Funding trends, investor mandates and catalytic finance models." },
  { t: "Regulatory, Compliance and Licensing", b: "Legislation updates, licensing pathways and compliance navigation." },
  { t: "Policy, Public Affairs and Government Strategy", b: "Bills, policy reforms, ESG mandates and advocacy intelligence." },
  { t: "IP, Brand and Digital Asset Strategy", b: "IP monetisation, NIL rights and influencer strategy." },
  { t: "Corporate Structuring, Tax and Expansion", b: "Cross-border structuring, tax efficiency and jurisdictional risk." },
  { t: "Market Entry and Sector Intelligence", b: "Localization playbooks, sector outlooks and trade updates." },
];

const h2 = "h2 m-0 text-[clamp(30.5px,3.33vw,48.5px)] font-normal leading-[1.1] tracking-[-0.035em]";

async function RecentInsights() {
  const insights = await getInsights();
  if (insights.length === 0) return <p className="m-0 text-[14px] text-body-2">No insights found.</p>;

  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-7">
      {insights.map((p) => (
        <SmartLink key={p.id} href={`/insights/${p.slug}`} className="flex flex-col gap-3.5 text-ink">
          <div className="ph relative h-[240px]">
            {p.image && <Image src={p.image} alt="" fill sizes="(max-width: 720px) 100vw, 33vw" className="object-cover" />}
            <span className="absolute bottom-2.5 left-2.5 flex gap-1 text-[10.5px] text-ink">
              <span className="bg-white px-2 py-[3px]">{p.date}</span>
              {p.category && <span className="bg-primary px-2 py-[3px]">{p.category}</span>}
            </span>
          </div>
          <h3 className="m-0 text-[17px] font-medium leading-[1.3] tracking-[-0.01em]">{p.title}</h3>
        </SmartLink>
      ))}
    </div>
  );
}

export default function InsightsPage() {
  return (
    <>
      <Hero
        title="Credence Insights"
        intro={intro}
        crumbs={[{ label: "Insights" }]}
        btn1={{ label: "Book a Consultation", href: "/consult" }}
      />

      <section className="bg-white py-32 text-ink">
        <div className="wrap">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <h2 className={h2}>Recent Insights</h2>
            <Pill href="https://perspectives.credence.africa" variant="dark">
              View all on Credible Perspectives
            </Pill>
          </div>
          {/* Streamed in after the rest, so a click on Insights opens the page without waiting for the whole list. */}
          <Suspense fallback={<p className="m-0 text-[14px] text-body-2">Loading insights...</p>}>
            <RecentInsights />
          </Suspense>
        </div>
      </section>

      <section className="bg-white pb-32 text-ink">
        <div className="wrap">
          <div className="eb mb-[18px] text-[12px]">Credence Insights</div>
          <h2 className={`${h2} mb-14 text-mute`}>Content Categories</h2>
          <div className="bgrid grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] border-l border-t border-line">
            {categories.map((c, i) => (
              <div key={c.t} className="flex min-h-[220px] flex-col gap-2.5 bg-white p-7">
                <span className="tile flex size-11 items-center justify-center bg-ink text-[15.5px] text-primary">{num(i)}</span>
                <h3 className="mb-0 mt-9 text-[17px] font-medium leading-[1.3] tracking-[-0.01em]">{c.t}</h3>
                <p className="m-0 text-[13px] text-body-2">{c.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BriefingsBand />
    </>
  );
}

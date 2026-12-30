import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Case Studies: Advisory Work in African Markets",
  description:
    "See how Credence Africa supported a mobility startup, an agro-export business, a creative technology company and a fintech platform. Request the full reports.",
};

export default function CaseStudiesLayout({ children }: { children: React.ReactNode }) {
  return children;
}

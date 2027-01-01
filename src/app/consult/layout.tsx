import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Discuss Your Institutional Requirement | Credence Africa" },
  description:
    "Contact Credence Africa about investment, public affairs, trade, enterprise development, research or media. Share your objective, market and timing.",
};

export default function ConsultLayout({ children }: { children: React.ReactNode }) {
  return children;
}

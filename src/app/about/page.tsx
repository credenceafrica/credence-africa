import type { Metadata } from "next";
import { CopyPageView } from "@/components/site/copy-sections";
import { aboutPage } from "@/lib/copy-pages";

export const metadata: Metadata = {
  title: { absolute: "About Credence Africa | Strategic Advisory and Market Development" },
  description:
    "An African strategic advisory and market development firm based in Nairobi, working across investment, enterprise, trade, public policy and development.",
};

export default function AboutPage() {
  return <CopyPageView page={aboutPage} />;
}

import type { Metadata } from "next";
import { CopyPageView } from "@/components/site/copy-sections";
import { servicesPage } from "@/lib/copy-pages";

export const metadata: Metadata = {
  title: { absolute: "Core Services in Kenya and Africa | Credence Africa" },
  description:
    "Six core services: capital and investment, public affairs, trade and market access, enterprise development, market intelligence, media and publishing.",
};

export default function ServicesPage() {
  return <CopyPageView page={servicesPage} />;
}

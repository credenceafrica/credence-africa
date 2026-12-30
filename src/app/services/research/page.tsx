import { BriefingsBand } from "@/components/site/briefings-band";
import { CopySections, pageMetadata } from "@/components/site/copy-sections";
import { Hero } from "@/components/site/hero";
import { servicePages } from "@/lib/service-pages";

const page = servicePages["research"];
// The briefings sign-up follows the products, whose first row links to it.
const afterProducts = page.sections.findIndex((s) => s.id === "solutions") + 1;

export const metadata = pageMetadata(page);

export default function Page() {
  return (
    <>
      <Hero {...page.hero} />
      <CopySections sections={page.sections.slice(0, afterProducts)} />
      <BriefingsBand />
      <CopySections sections={page.sections.slice(afterProducts)} />
    </>
  );
}

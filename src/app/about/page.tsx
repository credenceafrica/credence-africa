import { CopyPageView, pageMetadata } from "@/components/site/copy-sections";
import { aboutPage } from "@/lib/copy-pages";

export const metadata = pageMetadata(aboutPage);

export default function AboutPage() {
  return <CopyPageView page={aboutPage} />;
}

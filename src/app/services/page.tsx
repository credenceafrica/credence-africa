import { CopyPageView, pageMetadata } from "@/components/site/copy-sections";
import { servicesPage } from "@/lib/copy-pages";

export const metadata = pageMetadata(servicesPage);

export default function ServicesPage() {
  return <CopyPageView page={servicesPage} />;
}

import { CopyPageView, pageMetadata } from "@/components/site/copy-sections";
import { homePage } from "@/lib/copy-pages";

export const metadata = pageMetadata(homePage);

export default function Home() {
  return <CopyPageView page={homePage} />;
}

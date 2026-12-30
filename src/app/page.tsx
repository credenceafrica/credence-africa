import type { Metadata } from "next";
import { CopyPageView } from "@/components/site/copy-sections";
import { homePage } from "@/lib/copy-pages";

export const metadata: Metadata = {
  title: { absolute: "Credence Africa | Investment, Trade and Public Policy Advisory" },
  description:
    "Strategic advisory and market development firm helping investors, businesses and institutions mobilise capital, enter markets and grow in Kenya and Africa.",
};

export default function Home() {
  return <CopyPageView page={homePage} />;
}

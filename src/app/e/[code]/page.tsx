import { redirect } from "next/navigation";
import { engageEventUrl, resolveEventShortLink } from "@/lib/external-data";

export const dynamic = "force-dynamic";

export default async function EventShortLinkPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const resolution = await resolveEventShortLink(code);

  if (!resolution) {
    redirect("/events");
  }

  redirect(engageEventUrl(resolution.eventId, resolution.userId));
}

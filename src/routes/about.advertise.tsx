import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { AdvertiseView } from "@/components/AdvertiseView";
import { advertiseHead } from "@/lib/advertiseSeo";
import { fetchArtistStats } from "@/lib/artists";

export const Route = createFileRoute("/about/advertise")({
  loader: () => fetchArtistStats().catch(() => null),
  component: AdvertisePage,
  head: () => advertiseHead("en"),
});

function AdvertisePage() {
  const stats = Route.useLoaderData();
  return (
    <PageShell>
      <AdvertiseView artistCount={stats?.artistCount} />
    </PageShell>
  );
}

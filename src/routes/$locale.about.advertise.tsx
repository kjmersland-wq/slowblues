import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { AdvertiseView } from "@/components/AdvertiseView";
import { isLocale } from "@/lib/locale";
import { advertiseHead } from "@/lib/advertiseSeo";
import { fetchArtistStats } from "@/lib/artists";

export const Route = createFileRoute("/$locale/about/advertise")({
  beforeLoad: ({ params }) => {
    // English is the unprefixed page, same model as / and /support.
    if (params.locale === "en") throw redirect({ to: "/about/advertise", statusCode: 301 });
    if (!isLocale(params.locale)) throw notFound();
  },
  loader: () => fetchArtistStats().catch(() => null),
  component: AdvertisePage,
  head: ({ params }) => advertiseHead(isLocale(params.locale) ? params.locale : "en"),
});

function AdvertisePage() {
  const stats = Route.useLoaderData();
  return (
    <PageShell>
      <AdvertiseView artistCount={stats?.artistCount} />
    </PageShell>
  );
}

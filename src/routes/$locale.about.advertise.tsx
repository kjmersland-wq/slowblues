import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { AdvertiseView } from "@/components/AdvertiseView";
import { isLocale } from "@/lib/locale";
import { advertiseHead } from "@/lib/advertiseSeo";

export const Route = createFileRoute("/$locale/about/advertise")({
  beforeLoad: ({ params }) => {
    // English is the unprefixed page, same model as / and /support.
    if (params.locale === "en") throw redirect({ to: "/about/advertise", statusCode: 301 });
    if (!isLocale(params.locale)) throw notFound();
  },
  component: () => (
    <PageShell>
      <AdvertiseView />
    </PageShell>
  ),
  head: ({ params }) => advertiseHead(isLocale(params.locale) ? params.locale : "en"),
});

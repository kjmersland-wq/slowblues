import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { AdvertiseView } from "@/components/AdvertiseView";
import { advertiseHead } from "@/lib/advertiseSeo";

export const Route = createFileRoute("/about/advertise")({
  component: () => (
    <PageShell>
      <AdvertiseView />
    </PageShell>
  ),
  head: () => advertiseHead("en"),
});

import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/pageSeo";
import { PageShell } from "@/components/PageShell";
import { BluesOrganisationsView } from "@/components/BluesOrganisationsView";

export const Route = createFileRoute("/about/blues-organisations")({
  component: BluesOrganisationsPage,
  head: () => pageHead("/about/blues-organisations", "en"),
});

export function BluesOrganisationsPage() {
  return (
    <PageShell>
      <BluesOrganisationsView />
    </PageShell>
  );
}

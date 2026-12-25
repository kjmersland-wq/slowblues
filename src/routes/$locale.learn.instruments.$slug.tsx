import { createFileRoute, notFound } from "@tanstack/react-router";
import { LearnGuidePage } from "@/components/learn/LearnGuidePage";
import { findLearnGuide } from "@/data/learnGuides";
import { requireLearnLocale } from "@/lib/learnGuideRoute";
import { learnGuideHead } from "@/lib/learnGuideSeo";

// English lives unprefixed at /learn/instruments/<slug>; this serves /no.
export const Route = createFileRoute("/$locale/learn/instruments/$slug")({
  beforeLoad: ({ params }) => {
    const id = findLearnGuide("instruments", params.slug);
    if (!id) throw notFound();
    requireLearnLocale(params.locale, id);
  },
  component: () => <LearnGuidePage id={findLearnGuide("instruments", Route.useParams().slug)!} />,
  head: ({ params }) => {
    const id = findLearnGuide("instruments", params.slug);
    return id ? learnGuideHead(id, "no") : { meta: [{ title: "SlowBlues" }] };
  },
});

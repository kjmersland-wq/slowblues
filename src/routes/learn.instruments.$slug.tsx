import { createFileRoute, notFound } from "@tanstack/react-router";
import { LearnGuidePage } from "@/components/learn/LearnGuidePage";
import { findLearnGuide } from "@/data/learnGuides";
import { learnGuideHead } from "@/lib/learnGuideSeo";

export const Route = createFileRoute("/learn/instruments/$slug")({
  beforeLoad: ({ params }) => {
    if (!findLearnGuide("instruments", params.slug)) throw notFound();
  },
  component: () => <LearnGuidePage id={findLearnGuide("instruments", Route.useParams().slug)!} />,
  head: ({ params }) => {
    const id = findLearnGuide("instruments", params.slug);
    return id ? learnGuideHead(id, "en") : { meta: [{ title: "SlowBlues" }] };
  },
});

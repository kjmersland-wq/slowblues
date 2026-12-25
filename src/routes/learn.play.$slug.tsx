import { createFileRoute, notFound } from "@tanstack/react-router";
import { LearnGuidePage } from "@/components/learn/LearnGuidePage";
import { findLearnGuide } from "@/data/learnGuides";
import { learnGuideHead } from "@/lib/learnGuideSeo";

export const Route = createFileRoute("/learn/play/$slug")({
  beforeLoad: ({ params }) => {
    if (!findLearnGuide("play", params.slug)) throw notFound();
  },
  component: () => <LearnGuidePage id={findLearnGuide("play", Route.useParams().slug)!} />,
  head: ({ params }) => {
    const id = findLearnGuide("play", params.slug);
    return id ? learnGuideHead(id, "en") : { meta: [{ title: "SlowBlues" }] };
  },
});

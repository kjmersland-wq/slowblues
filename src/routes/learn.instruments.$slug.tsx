import { createFileRoute } from "@tanstack/react-router";
import { LearnGuidePage } from "@/components/learn/LearnGuidePage";
import { loadLearnGuide } from "@/data/learnGuides/load";
import { learnGuideRouteHead, requireLearnGuide } from "@/lib/learnGuideRoute";

export const Route = createFileRoute("/learn/instruments/$slug")({
  loader: ({ params }) => loadLearnGuide(requireLearnGuide("instruments", params.slug), "en"),
  component: () => <LearnGuidePage guide={Route.useLoaderData()} />,
  head: ({ loaderData }) => learnGuideRouteHead(loaderData),
});

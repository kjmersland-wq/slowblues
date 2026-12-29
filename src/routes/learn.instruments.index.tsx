import { createFileRoute } from "@tanstack/react-router";
import { LearnGuidePage } from "@/components/learn/LearnGuidePage";
import { loadLearnGuide } from "@/data/learnGuides/load";
import { learnGuideRouteHead } from "@/lib/learnGuideRoute";

export const Route = createFileRoute("/learn/instruments/")({
  loader: () => loadLearnGuide("instruments", "en"),
  component: () => <LearnGuidePage guide={Route.useLoaderData()} />,
  head: ({ loaderData }) => learnGuideRouteHead(loaderData),
});

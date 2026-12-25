import { createFileRoute } from "@tanstack/react-router";
import { LearnGuidePage } from "@/components/learn/LearnGuidePage";
import { learnGuideRouteHead, loadLocalizedLearnGuide } from "@/lib/learnGuideRoute";

// English lives unprefixed at /learn/instruments; this serves /no, /sv, /de and /pl.
export const Route = createFileRoute("/$locale/learn/instruments/")({
  loader: ({ params }) => loadLocalizedLearnGuide(params.locale, "instruments"),
  component: () => <LearnGuidePage guide={Route.useLoaderData()} />,
  head: ({ loaderData }) => learnGuideRouteHead(loaderData),
});

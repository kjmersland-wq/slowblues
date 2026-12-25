import { createFileRoute } from "@tanstack/react-router";
import { LearnGuidePage } from "@/components/learn/LearnGuidePage";
import { learnGuideRouteHead, loadLocalizedLearnGuide, requireLearnGuide } from "@/lib/learnGuideRoute";

// English lives unprefixed at /learn/instruments/<slug>; this serves /no, /sv, /de and /pl.
export const Route = createFileRoute("/$locale/learn/instruments/$slug")({
  loader: ({ params }) => loadLocalizedLearnGuide(params.locale, requireLearnGuide("instruments", params.slug)),
  component: () => <LearnGuidePage guide={Route.useLoaderData()} />,
  head: ({ loaderData }) => learnGuideRouteHead(loaderData),
});

import { createFileRoute } from "@tanstack/react-router";
import { LearnGuidePage } from "@/components/learn/LearnGuidePage";
import { requireLearnLocale } from "@/lib/learnGuideRoute";
import { learnGuideHead } from "@/lib/learnGuideSeo";

// English lives unprefixed at /learn/instruments; this serves /no.
export const Route = createFileRoute("/$locale/learn/instruments/")({
  beforeLoad: ({ params }) => requireLearnLocale(params.locale, "instruments"),
  component: () => <LearnGuidePage id="instruments" />,
  head: () => learnGuideHead("instruments", "no"),
});

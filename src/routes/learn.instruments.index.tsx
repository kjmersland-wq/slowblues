import { createFileRoute } from "@tanstack/react-router";
import { LearnGuidePage } from "@/components/learn/LearnGuidePage";
import { learnGuideHead } from "@/lib/learnGuideSeo";

export const Route = createFileRoute("/learn/instruments/")({
  component: () => <LearnGuidePage id="instruments" />,
  head: () => learnGuideHead("instruments", "en"),
});

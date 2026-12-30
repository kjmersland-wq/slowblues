import { createFileRoute } from "@tanstack/react-router";
import { LearnPlayTrackPage } from "@/components/learn/LearnPlayTrackPage";
import { courseHead } from "@/lib/courseSeo";

export const Route = createFileRoute("/learn/play/guitar")({
  component: () => <LearnPlayTrackPage trackId="guitar" />,
  head: () => courseHead("guitar", "en"),
});

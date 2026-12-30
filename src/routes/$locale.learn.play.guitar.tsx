import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { LearnPlayTrackPage } from "@/components/learn/LearnPlayTrackPage";
import { isLocale } from "@/lib/locale";
import { courseHead } from "@/lib/courseSeo";

// English lives unprefixed at /learn/play/guitar; this serves /no, /sv, /de and /pl.
export const Route = createFileRoute("/$locale/learn/play/guitar")({
  beforeLoad: ({ params }) => {
    if (params.locale === "en") throw redirect({ to: "/learn/play/guitar", statusCode: 301 });
    if (!isLocale(params.locale)) throw notFound();
  },
  component: () => <LearnPlayTrackPage trackId="guitar" />,
  head: ({ params }) => courseHead("guitar", isLocale(params.locale) ? params.locale : "en"),
});

import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { LearnPlayTrackPage } from "@/components/learn/LearnPlayTrackPage";
import { isLocale } from "@/lib/locale";
import { courseHead } from "@/lib/courseSeo";

// English lives unprefixed at /learn/play/harmonica; this serves /no, /sv, /de and /pl.
export const Route = createFileRoute("/$locale/learn/play/harmonica")({
  beforeLoad: ({ params }) => {
    if (params.locale === "en") throw redirect({ to: "/learn/play/harmonica", statusCode: 301 });
    if (!isLocale(params.locale)) throw notFound();
  },
  component: () => <LearnPlayTrackPage trackId="harmonica" />,
  head: ({ params }) => courseHead("harmonica", isLocale(params.locale) ? params.locale : "en"),
});

import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { isLocale } from "@/lib/locale";
import { QuizPage, loadQuiz, quizHead } from "./quiz.index";

// English lives unprefixed at /quiz; this serves /no, /sv, /de and /pl.
export const Route = createFileRoute("/$locale/quiz/")({
  beforeLoad: ({ params }) => {
    if (params.locale === "en") throw redirect({ to: "/quiz", statusCode: 301 });
    if (!isLocale(params.locale)) throw notFound();
  },
  loader: loadQuiz,
  component: () => <QuizPage data={Route.useLoaderData()} />,
  head: ({ params, loaderData }) => quizHead(isLocale(params.locale) ? params.locale : "en", loaderData),
});

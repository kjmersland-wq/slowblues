import { createFileRoute } from "@tanstack/react-router";
import { GearBrandNotFound, GearBrandPage } from "@/components/gear/GearBrandPage";
import { gearBrandHead, loadLocalizedGearBrand } from "@/lib/gearBrandRoute";

// English lives unprefixed at /learn/gear/<id>; this serves /no, /sv, /de and /pl.
export const Route = createFileRoute("/$locale/learn/gear/$id")({
  loader: ({ params }) => loadLocalizedGearBrand(params.id, params.locale),
  component: () => <GearBrandPage brand={Route.useLoaderData()} />,
  notFoundComponent: GearBrandNotFound,
  head: ({ loaderData }) => gearBrandHead(loaderData),
});

import { createFileRoute } from "@tanstack/react-router";
import { GearBrandNotFound, GearBrandPage } from "@/components/gear/GearBrandPage";
import { gearBrandHead, loadGearBrand } from "@/lib/gearBrandRoute";

export const Route = createFileRoute("/learn/gear/$id")({
  loader: ({ params }) => loadGearBrand(params.id, "en"),
  component: () => <GearBrandPage brand={Route.useLoaderData()} />,
  notFoundComponent: GearBrandNotFound,
  head: ({ loaderData }) => gearBrandHead(loaderData),
});

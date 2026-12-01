import type { Metadata } from "next";
import { CatalogueView } from "@/components/catalogue-view";

export const metadata: Metadata = {
  title: "Catalogue",
  description: "Portes, portails, carrelage, sanitaires et décoration importés de Chine pour vos chantiers en Afrique.",
};

export default function CataloguePage() {
  return <CatalogueView />;
}

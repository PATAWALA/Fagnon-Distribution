import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CatalogueView } from "@/components/catalogue-view";
import { getCategory } from "@/lib/catalogue";
import { categories } from "@/lib/site";

export function generateStaticParams() {
  return categories.map((c) => ({ categorie: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/catalogue/[categorie]">): Promise<Metadata> {
  const { categorie } = await params;
  const c = getCategory(categorie);
  return c ? { title: c.name, description: c.description } : {};
}

export default async function CategoriePage({ params }: PageProps<"/catalogue/[categorie]">) {
  const { categorie } = await params;
  if (!getCategory(categorie)) notFound();
  return <CatalogueView active={categorie} />;
}

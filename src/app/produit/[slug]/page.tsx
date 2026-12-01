import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/cta-band";
import { ExtLink } from "@/components/ext-link";
import { ProductCard } from "@/components/product-card";
import { ProductGallery } from "@/components/product-gallery";
import { getCategory, getProduct, products, productsOf } from "@/lib/catalogue";
import { whatsappLink } from "@/lib/site";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/produit/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  return p ? { title: p.name, description: p.blurb } : {};
}

export default async function ProduitPage({ params }: PageProps<"/produit/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const category = getCategory(product.category);
  const similar = productsOf(product.category)
    .filter((p) => p.slug !== product.slug)
    .slice(0, 4);

  const specs: [string, string][] = [
    ...product.specs,
    ["Origine", "Chine"],
    ["Dimensions", "Sur demande"],
    ["Prix", "Sur devis"],
  ];

  return (
    <>
      <div className="wrap pt-8 lg:pt-12">
        <Link
          href={`/catalogue/${product.category}`}
          className="eyebrow inline-flex items-center gap-2 transition-colors hover:text-ink"
        >
          <span aria-hidden="true">←</span> {category?.name ?? "Catalogue"}
        </Link>
      </div>

      <section className="wrap mt-6 grid gap-10 lg:mt-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <ProductGallery images={product.images} name={product.name} />
        </div>

        <div className="lg:col-span-5 lg:pt-4">
          <p className="eyebrow">{product.kind}</p>
          <h1 className="display mt-4 text-4xl sm:text-5xl">{product.name}</h1>
          <p className="mt-5 text-base leading-7 text-muted-foreground">{product.blurb}</p>

          <dl className="mt-9 border-t border-border text-sm">
            {specs.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-6 border-b border-border py-3.5">
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="text-right">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href={`/contact?produit=${product.slug}#devis`} className="btn">
              Demander un devis
            </Link>
            <ExtLink
              href={whatsappLink(`Bonjour Fagnon Distribution, je suis intéressé par : ${product.name}.`)}
              className="btn-outline"
            >
              WhatsApp
            </ExtLink>
          </div>
        </div>
      </section>

      {similar.length ? (
        <section className="wrap mt-24 lg:mt-32">
          <h2 className="display border-b border-ink pb-5 text-3xl sm:text-4xl">Dans la même famille</h2>
          <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8">
            {similar.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </ul>
        </section>
      ) : null}

      <CtaBand />
    </>
  );
}

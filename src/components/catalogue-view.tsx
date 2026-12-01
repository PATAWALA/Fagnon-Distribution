import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { ProductCard } from "@/components/product-card";
import { productsOf, products } from "@/lib/catalogue";
import { categories } from "@/lib/site";
import { cn } from "@/lib/utils";

const tab =
  "shrink-0 border-b-2 px-1 py-4 text-[0.72rem] font-semibold uppercase tracking-[0.14em] whitespace-nowrap transition-colors";

/** Catalogue filtré par famille. `active` vide = tous les produits. */
export function CatalogueView({ active }: { active?: string }) {
  const list = active ? productsOf(active) : products;
  const current = categories.find((c) => c.slug === active);

  return (
    <>
      <section className="wrap pt-12 lg:pt-20">
        <p className="eyebrow">Catalogue</p>
        <h1 className="display mt-4 text-5xl sm:text-6xl">{current ? current.name : "Tous les produits"}</h1>
      </section>

      <nav
        aria-label="Familles de produits"
        className="sticky top-20 z-30 mt-8 border-b border-border bg-background lg:mt-12"
      >
        <ul className="wrap flex gap-6 overflow-x-auto sm:gap-9 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <li>
            <Link
              href="/catalogue"
              aria-current={!active ? "page" : undefined}
              className={cn(tab, !active ? "border-ink text-ink" : "border-transparent text-ink/55 hover:text-ink")}
            >
              Tous <span className="font-normal text-ink/45">{products.length}</span>
            </Link>
          </li>
          {categories.map((c) => {
            const isActive = c.slug === active;
            return (
              <li key={c.slug}>
                <Link
                  href={`/catalogue/${c.slug}`}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(tab, isActive ? "border-ink text-ink" : "border-transparent text-ink/55 hover:text-ink")}
                >
                  {c.name} <span className="font-normal text-ink/45">{productsOf(c.slug).length}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <section className="wrap mt-10 lg:mt-14">
        {list.length ? (
          <ul className="grid grid-cols-2 gap-x-4 gap-y-12 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-16">
            {list.map((p, i) => (
              <ProductCard key={p.slug} product={p} priority={i < 4} />
            ))}
          </ul>
        ) : (
          <div className="border-t border-border py-16">
            <p className="display text-3xl">Modèles à venir.</p>
            <p className="mt-4 max-w-sm text-base leading-7 text-muted-foreground">
              Décrivez ce que vous cherchez, nous vous envoyons les modèles disponibles.
            </p>
            <Link href="/contact#devis" className="btn mt-8">
              Demander un devis
            </Link>
          </div>
        )}
      </section>

      <CtaBand />
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { categories } from "@/lib/site";

export const metadata: Metadata = {
  title: "Produits",
  description: "Portes, carrelage, sanitaires et décoration importés de Chine pour vos chantiers en Afrique.",
};

export default function ProduitsPage() {
  return (
    <>
      <PageHero eyebrow="Produits" title="La finition de vos bâtiments" image="/images/carrelage-noir.jpg">
        Portes, carrelage, sanitaires et décoration, importés de Chine et contrôlés avant l'expédition.
      </PageHero>

      <div className="wrap mt-16 space-y-24 lg:mt-24 lg:space-y-32">
        {categories.map((c, i) => (
          <Reveal key={c.slug}>
            <section
              id={c.slug}
              className="grid scroll-mt-28 gap-10 lg:grid-cols-12 lg:items-center lg:gap-20"
            >
              <div className={`relative aspect-[4/3] lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}>
                <Image
                  src={c.image}
                  alt={c.name}
                  fill
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className={`lg:col-span-5 ${i % 2 ? "lg:order-1" : ""}`}>
                <h2 className="display text-4xl sm:text-5xl">{c.name}</h2>
                <p className="mt-6 text-base leading-7 text-muted-foreground">{c.description}</p>
                <ul className="mt-8 border-t border-border text-sm">
                  {c.items.map((it) => (
                    <li key={it} className="border-b border-border py-3">
                      {it}
                    </li>
                  ))}
                </ul>
                <Link href="/devis" className="link-arrow mt-9">
                  Demander un devis
                </Link>
              </div>
            </section>
          </Reveal>
        ))}
      </div>

      <CtaBand />
    </>
  );
}

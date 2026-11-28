import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { CtaBanner } from "@/components/cta-banner";
import { Reveal } from "@/components/reveal";
import { categories, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Produits",
  description: "Portes, carrelage, sanitaires et décoration importés de Chine pour vos chantiers en Afrique.",
};

export default function ProduitsPage() {
  return (
    <>
      <PageHero eyebrow="Produits" title="Tout pour la finition de vos bâtiments">
        Quatre familles de produits importés de Chine pour les chantiers résidentiels, hôteliers et commerciaux.
        Chaque commande est contrôlée en Chine avant l'expédition.
      </PageHero>

      <nav
        aria-label="Familles de produits"
        className="sticky top-16 z-30 mt-10 border-y border-border/70 bg-background/90 backdrop-blur-xl"
      >
        <ul className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-3 sm:px-6 lg:px-8">
          {categories.map((c) => (
            <li key={c.slug} className="shrink-0">
              <a
                href={`#${c.slug}`}
                className="inline-flex rounded-full border border-border bg-card px-5 py-2.5 text-base font-semibold transition-colors hover:border-primary/40 hover:text-primary"
              >
                {c.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:px-8">
        {categories.map((c, i) => (
          <Reveal key={c.slug}>
            <section
              id={c.slug}
              className="grid scroll-mt-40 overflow-hidden rounded-[2rem] border border-border bg-card lg:grid-cols-2"
            >
              <div className={`relative min-h-72 lg:min-h-[30rem] ${i % 2 ? "lg:order-2" : ""}`}>
                <Image src={c.image} alt={c.name} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="flex flex-col justify-center p-8 sm:p-12">
                <p className="text-sm font-bold uppercase tracking-wider text-primary">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-2 text-4xl font-extrabold tracking-tight">{c.name}</h2>
                <p className="mt-5 text-lg leading-8 text-muted-foreground">{c.description}</p>
                <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                  {c.items.map((it) => (
                    <li key={it} className="flex items-center gap-3 text-base font-semibold">
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Check className="size-3.5" aria-hidden="true" />
                      </span>
                      {it}
                    </li>
                  ))}
                </ul>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="/devis"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-bold text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    Demander un devis <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={whatsappLink(`Bonjour, je m'intéresse à la catégorie ${c.name}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full border border-border px-7 py-3.5 text-base font-bold transition-colors hover:bg-muted"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </section>
          </Reveal>
        ))}
      </div>

      <CtaBanner />
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { DoorArt } from "@/components/door-art";
import { Reveal } from "@/components/reveal";
import { categories, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Produits",
  description: "Portes, carrelage, sanitaires et décoration importés de Chine pour vos chantiers au Bénin.",
};

export default function ProduitsPage() {
  return (
    <>
      <PageHero eyebrow="Produits" title="Tout pour la finition de vos bâtiments">
        Quatre familles de produits importés de Chine, sélectionnés et contrôlés pour vos projets résidentiels,
        hôteliers et commerciaux.
      </PageHero>

      <div className="mx-auto mt-12 flex max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:px-8">
        {categories.map((c, i) => (
          <Reveal key={c.slug}>
            <section
              id={c.slug}
              className="grid scroll-mt-24 overflow-hidden rounded-[2rem] border border-border bg-card lg:grid-cols-2"
            >
              <div className={`relative min-h-64 lg:min-h-[26rem] ${i % 2 ? "lg:order-2" : ""}`}>
                {c.image ? (
                  <Image src={c.image} alt={c.name} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                ) : (
                  <DoorArt className="absolute inset-0" />
                )}
              </div>
              <div className="flex flex-col justify-center p-7 sm:p-10">
                <h2 className="text-3xl font-extrabold tracking-tight">{c.name}</h2>
                <p className="mt-4 leading-7 text-muted-foreground">{c.description}</p>
                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {c.items.map((it) => (
                    <li key={it} className="flex items-center gap-2.5 text-sm font-semibold">
                      <span className="flex size-5 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Check className="size-3" aria-hidden="true" />
                      </span>
                      {it}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="/devis"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    Demander un devis <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={whatsappLink(`Bonjour, je m'intéresse à la catégorie ${c.name}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full border border-border px-6 py-3 text-sm font-bold transition-colors hover:bg-muted"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </section>
          </Reveal>
        ))}
      </div>
    </>
  );
}

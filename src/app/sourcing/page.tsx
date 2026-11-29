import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Sourcing Chine",
  description:
    "Agent de sourcing en Chine : négociation, contrôle qualité, regroupement de colis et suivi logistique jusqu'à destination en Afrique.",
};

const prestations = [
  "Mise en relation directe avec des fournisseurs",
  "Négociation des prix",
  "Vérification des produits avant l'expédition",
  "Regroupement de vos colis en un seul envoi",
  "Groupage pour certaines petites quantités",
  "Suivi de la logistique jusqu'à la livraison",
];

export default function SourcingPage() {
  return (
    <>
      <PageHero eyebrow="Sourcing" title="Votre agent sur place, en Chine" image="/images/plans.jpg">
        Vous achetez déjà sur des sites chinois ? Nous sommes sur place et vérifions la marchandise avant de
        l'envoyer en Afrique.
      </PageHero>

      <section className="wrap mt-16 grid gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-6">
          <div className="relative aspect-[4/5]">
            <Image
              src="/images/carrelage-metro.jpg"
              alt="Faïence blanche, robinet chromé et évier"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>
        <Reveal delay={0.08} className="lg:col-span-5 lg:col-start-8">
          <h2 className="display text-4xl sm:text-5xl">Ce que nous faisons</h2>
          <ul className="mt-9 border-t border-border">
            {prestations.map((p) => (
              <li key={p} className="border-b border-border py-4 text-base">
                {p}
              </li>
            ))}
          </ul>
          <p className="mt-10 text-base leading-7 text-muted-foreground">
            Vous nous indiquez les produits, les quantités et le délai. Nous contactons les fournisseurs, vérifions la
            marchandise sur place, puis regroupons vos colis avant l'expédition. Nous suivons ensuite le transport
            jusqu'à son arrivée en Afrique.
          </p>
        </Reveal>
      </section>

      <CtaBand />
    </>
  );
}

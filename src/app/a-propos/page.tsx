import type { Metadata } from "next";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { CtaBanner } from "@/components/cta-banner";
import { Reveal } from "@/components/reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "À propos",
  description: "Fagnon Distribution, partenaire de vos projets BTP : import de matériaux de finition depuis la Chine vers l'Afrique.",
};

const presence = [
  {
    place: "Chine",
    text: "Négociation avec les fournisseurs, contrôle de la marchandise, regroupement des colis.",
    phone: site.phones.chine,
  },
  {
    place: "Bénin",
    text: "Contact client, demandes de devis et suivi de votre commande.",
    phone: site.phones.benin,
  },
];

export default function AProposPage() {
  return (
    <>
      <PageHero eyebrow="À propos" title="Un partenaire entre la Chine et l'Afrique" />

      <section className="mx-auto mt-12 grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-8">
        <Reveal>
          <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-[2.5rem]">
            <Image
              src="/brand/fondateur.jpg"
              alt="Le fondateur de Fagnon Distribution"
              fill
              sizes="(min-width: 1024px) 400px, 90vw"
              className="object-cover"
            />
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="space-y-6 text-lg leading-8 text-muted-foreground">
            <p className="text-2xl font-bold leading-snug text-foreground sm:text-3xl">
              Fagnon Distribution importe des matériaux de finition de Chine pour les professionnels du BTP et les
              particuliers en Afrique.
            </p>
            <p>
              Nous travaillons sur quatre familles de produits : portes, carrelage, sanitaires et décoration. Nous
              trouvons les fournisseurs en Chine, contrôlons la marchandise sur place et suivons la logistique jusqu'à
              la livraison.
            </p>
            <p>
              Acheter à distance comporte des risques : produit non conforme, colis incomplet, délais flous. Notre rôle
              est de les réduire en étant présents en Chine et au Bénin.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto mt-16 grid max-w-7xl gap-4 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
        {presence.map(({ place, text, phone }, i) => (
          <Reveal key={place} delay={i * 0.06}>
            <div className="h-full rounded-[1.75rem] border border-border bg-card p-8">
              <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-primary">
                <MapPin className="size-4" aria-hidden="true" />
                {place}
              </p>
              <p className="mt-4 text-lg leading-8">{text}</p>
              <a href={`tel:${phone.tel}`} className="mt-5 inline-block text-xl font-extrabold hover:text-primary">
                {phone.label}
              </a>
            </div>
          </Reveal>
        ))}
      </section>

      <CtaBanner title="Parlons de votre projet">
        Un chantier, une revente ou un achat ponctuel : écrivez-nous, nous vous répondons avec un chiffrage.
      </CtaBanner>
    </>
  );
}

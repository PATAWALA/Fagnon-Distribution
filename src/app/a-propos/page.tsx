import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "À propos",
  description: "Fagnon Distribution, partenaire de vos projets BTP : import de matériaux de finition depuis la Chine vers l'Afrique.",
};

export default function AProposPage() {
  return (
    <>
      <PageHero eyebrow="À propos" title="Entre la Chine et l'Afrique" image="/images/maison-bois.jpg" />

      <section className="wrap mt-16 grid gap-12 lg:mt-24 lg:grid-cols-12 lg:items-center lg:gap-20">
        <Reveal className="lg:col-span-5">
          <div className="relative aspect-square">
            <Image
              src="/brand/fondateur.jpg"
              alt="Le fondateur de Fagnon Distribution"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>
        <Reveal delay={0.08} className="lg:col-span-6 lg:col-start-7">
          <p className="display text-3xl leading-snug sm:text-4xl">
            Nous importons des matériaux de finition de Chine pour les professionnels du BTP et les particuliers en
            Afrique.
          </p>
          <p className="mt-8 text-base leading-7 text-muted-foreground">
            Portes, carrelage, sanitaires et décoration : nous trouvons les fournisseurs, contrôlons la marchandise en
            Chine et suivons la logistique jusqu'à la livraison.
          </p>
        </Reveal>
      </section>

      <CtaBand />
    </>
  );
}

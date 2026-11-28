import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { CtaBanner } from "@/components/cta-banner";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "À propos",
  description: "Fagnon Distribution, partenaire de vos projets BTP : import de matériaux de finition depuis la Chine vers l'Afrique.",
};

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
          <div className="space-y-4 text-base leading-7 text-muted-foreground">
            <p className="text-xl font-bold leading-snug text-foreground sm:text-2xl">
              Nous importons des matériaux de finition de Chine pour les professionnels du BTP et les particuliers en
              Afrique.
            </p>
            <p>
              Portes, carrelage, sanitaires et décoration : nous trouvons les fournisseurs, contrôlons la marchandise en
              Chine et suivons la logistique jusqu'à la livraison.
            </p>
          </div>
        </Reveal>
      </section>

      <CtaBanner />
    </>
  );
}

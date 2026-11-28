import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "À propos",
  description: "Fagnon Distribution, partenaire de vos projets BTP : import de matériaux de finition depuis la Chine vers le Bénin.",
};

export default function AProposPage() {
  return (
    <>
      <PageHero eyebrow="À propos" title="Un partenaire entre la Chine et le Bénin" />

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
          <div className="space-y-5 text-base leading-7 text-muted-foreground">
            <p className="text-xl font-bold leading-snug text-foreground sm:text-2xl">
              Fagnon Distribution accompagne les professionnels du BTP et les particuliers dans l'import de leurs
              matériaux de finition.
            </p>
            <p>
              Portes, carrelage, sanitaires, décoration : nous sourçons en Chine auprès de fournisseurs fiables,
              vérifions la qualité et suivons la logistique jusqu'à la livraison.
            </p>
            <p>
              Notre rôle est simple : vous éviter les mauvaises surprises d'un achat à distance et vous faire gagner du
              temps sur vos chantiers.
            </p>
            <Link
              href="/contact"
              className="inline-flex rounded-full bg-ink px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-ink/90"
            >
              Échanger avec nous
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}

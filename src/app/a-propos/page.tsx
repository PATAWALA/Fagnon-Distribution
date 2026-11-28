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
              Fagnon Distribution importe des matériaux de finition de Chine pour les professionnels du BTP et les
              particuliers au Bénin.
            </p>
            <p>
              Nous travaillons sur quatre familles de produits : portes, carrelage, sanitaires et décoration. Nous
              trouvons les fournisseurs en Chine, contrôlons la marchandise sur place et suivons la logistique jusqu'à
              la livraison.
            </p>
            <p>
              Acheter à distance comporte des risques : produit non conforme, colis incomplet, délais flous. Notre rôle
              est de les réduire en étant présents des deux côtés, au Bénin et en Chine.
            </p>
            <Link
              href="/contact"
              className="inline-flex rounded-full bg-ink px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-ink/90"
            >
              Nous contacter
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}

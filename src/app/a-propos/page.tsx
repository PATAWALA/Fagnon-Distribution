import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Fagnon Distribution est née d'une construction : un fondateur qui ne trouvait pas ses matériaux de finition en Afrique et est allé les chercher en Chine.",
};

const reperes = [
  { label: "Enregistrée en", value: String(site.founded) },
  { label: "RCCM", value: site.rccm },
  { label: "Livraison", value: "Afrique de l'Ouest et sous-région" },
];

export default function AProposPage() {
  return (
    <>
      <PageHero eyebrow="À propos" title="Née d'une maison à finir" image="/images/maison-bois.jpg" />

      <section className="wrap mt-16 grid gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-5">
          <div className="relative aspect-[4/5]">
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
          <p className="eyebrow">Le fondateur</p>
          <p className="display mt-5 text-3xl leading-snug sm:text-4xl">
            J'ai failli vendre ma maison. J'ai préféré aller chercher les matériaux moi-même, en Chine.
          </p>
          <div className="mt-8 space-y-5 text-base leading-7 text-muted-foreground">
            <p>
              En 2024, j'ai construit ma première maison. Pendant le gros œuvre, j'ai dû faire face à des maçons qui ne
              respectaient ni les matériaux ni les dosages.
            </p>
            <p>
              À la finition, la situation s'est encore compliquée : je ne trouvais ni le carrelage, ni les sanitaires, ni
              les détails que je voulais, alors que j'avais déjà imaginé le design de chaque pièce. Sur place, je n'avais
              le choix qu'entre les produits disponibles en Afrique.
            </p>
            <p>
              J'ai donc décidé de chercher directement en Chine les matériaux de finition qui manquaient. Fagnon
              Distribution, enregistrée dès 2021, en a fait son activité : l'import de matériaux de finition.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="wrap mt-24 lg:mt-36">
        <Reveal>
          <dl className="grid border-t border-ink sm:grid-cols-3">
            {reperes.map((r) => (
              <div key={r.label} className="border-b border-border py-7 sm:pr-8">
                <dt className="eyebrow">{r.label}</dt>
                <dd className="display mt-3 text-2xl sm:text-3xl">{r.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      <CtaBand />
    </>
  );
}

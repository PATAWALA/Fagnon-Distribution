import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { CtaBanner } from "@/components/cta-banner";
import { Reveal } from "@/components/reveal";
import { sourcingSteps } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sourcing Chine",
  description:
    "Agent de sourcing en Chine : négociation, contrôle qualité, regroupement de colis et suivi logistique jusqu'à destination en Afrique.",
};

const services = [
  "Négociation des prix avec les fournisseurs",
  "Vérification des produits avant l'expédition",
  "Mise en relation directe avec des fournisseurs",
  "Regroupement de vos colis en un seul envoi",
  "Groupage pour certaines petites quantités",
  "Suivi de la logistique jusqu'à la livraison",
];

export default function SourcingPage() {
  return (
    <>
      <PageHero eyebrow="Sourcing Chine" title="Votre agent sur place, en Chine">
        Vous achetez déjà sur des sites chinois ? Nous sommes sur place : nous vérifions la marchandise avant de
        l'envoyer en Afrique.
      </PageHero>

      <section className="mx-auto mt-12 grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <Reveal>
          <div className="relative min-h-72 overflow-hidden rounded-[2rem] lg:h-full">
            <Image
              src="/images/plans.jpg"
              alt="Plans d'architecte étudiés sur une table"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="rounded-[2rem] border border-border bg-card p-7 sm:p-10">
            <h2 className="text-2xl font-extrabold tracking-tight">Nos prestations</h2>
            <ul className="mt-6 space-y-4">
              {services.map((s) => (
                <li key={s} className="flex items-start gap-3 text-base leading-7">
                  <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Check className="size-3" aria-hidden="true" />
                  </span>
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto mt-20 max-w-3xl px-4 sm:px-6">
        <Reveal>
          <h2 className="text-center text-3xl font-extrabold tracking-tight sm:text-4xl">Le parcours de votre commande</h2>
        </Reveal>
        <ol className="relative mt-12 space-y-6">
          <span className="absolute left-[1.15rem] top-2 h-[calc(100%-1rem)] w-px bg-border" aria-hidden="true" />
          {sourcingSteps.map((s, i) => (
            <Reveal key={s.title}>
              <li className="relative flex gap-5">
                <span className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-extrabold text-primary-foreground">
                  {i + 1}
                </span>
                <div className="flex-1 rounded-2xl border border-border bg-card p-5">
                  <h3 className="font-bold">{s.title}</h3>
                  <p className="mt-1 text-base leading-7 text-muted-foreground">{s.text}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      <CtaBanner />
    </>
  );
}

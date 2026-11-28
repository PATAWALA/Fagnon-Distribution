import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { sourcingSteps } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sourcing Chine",
  description:
    "Agent de sourcing en Chine : négociation, contrôle qualité, regroupement de colis et suivi logistique jusqu'au Bénin.",
};

const services = [
  "Négocier les meilleurs prix",
  "Vérifier la qualité des produits",
  "Mise en relation directe avec des fournisseurs fiables",
  "Regrouper vos colis et constituer un pack avant l'expédition",
  "Services de groupage pour certaines petites quantités",
  "Suivi de la logistique jusqu'à la livraison chez vous",
];

export default function SourcingPage() {
  return (
    <>
      <PageHero eyebrow="Sourcing Chine" title="Votre agent sur place, en Chine">
        Vous achetez déjà sur des sites chinois ? Nous sommes sur place pour sécuriser vos achats : nous vérifions la
        qualité avant de vous envoyer la marchandise en Afrique.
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
            <h2 className="text-2xl font-extrabold tracking-tight">Ce que nous faisons pour vous</h2>
            <ul className="mt-6 space-y-4">
              {services.map((s) => (
                <li key={s} className="flex gap-3 text-sm leading-6">
                  <span className="mt-2 size-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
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
        <ol className="relative mt-12 space-y-8">
          <span className="absolute left-[1.15rem] top-2 h-[calc(100%-1rem)] w-px bg-border" aria-hidden="true" />
          {sourcingSteps.map((s, i) => (
            <Reveal key={s.title}>
              <li className="relative flex gap-5">
                <span className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-extrabold text-primary-foreground">
                  {i + 1}
                </span>
                <div className="rounded-2xl border border-border bg-card p-5">
                  <h3 className="font-bold">{s.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">{s.text}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
        <div className="mt-12 text-center">
          <Link
            href="/devis"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Lancer ma demande <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}

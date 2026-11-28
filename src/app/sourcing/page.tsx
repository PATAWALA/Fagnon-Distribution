import type { Metadata } from "next";
import Image from "next/image";
import { BadgeCheck, Boxes, ClipboardCheck, Handshake, PackageCheck, Truck } from "lucide-react";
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
  { icon: Handshake, title: "Négociation", text: "Discussion des prix avec les fournisseurs." },
  { icon: ClipboardCheck, title: "Vérification", text: "Contrôle des produits avant l'expédition." },
  { icon: BadgeCheck, title: "Mise en relation", text: "Contact direct avec des fournisseurs." },
  { icon: Boxes, title: "Regroupement", text: "Vos colis réunis en un seul envoi." },
  { icon: PackageCheck, title: "Groupage", text: "Possible pour certaines petites quantités." },
  { icon: Truck, title: "Suivi logistique", text: "Jusqu'à la livraison en Afrique." },
];

export default function SourcingPage() {
  return (
    <>
      <PageHero eyebrow="Sourcing Chine" title="Votre agent sur place, en Chine">
        Vous achetez déjà sur des sites chinois ? Nous sommes sur place : nous vérifions la marchandise avant de
        l'envoyer en Afrique.
      </PageHero>

      <section className="mx-auto mt-12 grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <Reveal>
          <div className="relative min-h-80 overflow-hidden rounded-[2rem] lg:h-full">
            <Image
              src="/images/plans.jpg"
              alt="Plans d'architecte étudiés sur une table"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2">
          {services.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.05}>
              <div className="h-full rounded-[1.75rem] border border-border bg-card p-7">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <h2 className="mt-5 text-xl font-bold">{title}</h2>
                <p className="mt-2 text-base leading-7 text-muted-foreground">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-3xl px-4 sm:px-6">
        <Reveal>
          <h2 className="text-center text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Le parcours de votre commande
          </h2>
        </Reveal>
        <ol className="relative mt-14 space-y-8">
          <span className="absolute left-[1.4rem] top-2 h-[calc(100%-1rem)] w-px bg-border" aria-hidden="true" />
          {sourcingSteps.map((s, i) => (
            <Reveal key={s.title}>
              <li className="relative flex gap-5">
                <span className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-base font-extrabold text-primary-foreground">
                  {i + 1}
                </span>
                <div className="flex-1 rounded-2xl border border-border bg-card p-6">
                  <h3 className="text-lg font-bold">{s.title}</h3>
                  <p className="mt-1.5 text-base leading-7 text-muted-foreground">{s.text}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      <CtaBanner title="Un achat à faire en Chine ?">
        Décrivez ce que vous cherchez : produits, quantités, budget et délai.
      </CtaBanner>
    </>
  );
}

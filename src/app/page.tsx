import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Boxes, ClipboardCheck, Truck } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { RangeGallery } from "@/components/range-gallery";
import { CtaBanner } from "@/components/cta-banner";
import { categories, projectTypes, sourcingSteps } from "@/lib/site";

const pillars = [
  { icon: BadgeCheck, title: "Contact direct avec les fournisseurs", text: "Nous vous mettons en relation avec des fabricants et négocions les prix pour vous." },
  { icon: ClipboardCheck, title: "Contrôle avant expédition", text: "La marchandise est vérifiée sur place, en Chine, avant de partir." },
  { icon: Boxes, title: "Colis regroupés", text: "Vos achats sont réunis en un seul envoi. Groupage possible pour les petites quantités." },
  { icon: Truck, title: "Suivi jusqu'à destination", text: "Nous suivons l'acheminement jusqu'à l'arrivée de la marchandise en Afrique." },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8 lg:pt-10">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-ink lg:rounded-[2.5rem]">
          <Image
            src="/images/maison-nuit.jpg"
            alt="Villa moderne éclairée au crépuscule"
            fill
            preload
            sizes="(min-width: 1280px) 1280px, 100vw"
            className="-z-10 object-cover opacity-70"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/80 to-ink/40 lg:via-ink/70 lg:to-transparent" />
          <div className="max-w-2xl px-6 py-16 sm:px-12 sm:py-24 lg:py-32">
            <p className="inline-flex rounded-full bg-white/10 px-4 py-1.5 text-base font-bold uppercase tracking-wider text-white backdrop-blur">
              Chine <span className="mx-2 text-primary">→</span> Afrique
            </p>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Matériaux de finition importés de Chine pour vos chantiers en Afrique.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/85 sm:text-lg">
              Portes, carrelage, sanitaires et décoration. Nous trouvons les fournisseurs, contrôlons la marchandise en
              Chine et suivons l'acheminement jusqu'à votre chantier.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/devis"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-bold text-primary-foreground shadow-lg transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
              >
                Demander un devis
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/produits"
                className="inline-flex items-center justify-center rounded-full border border-white/30 px-7 py-3.5 text-base font-bold text-white transition-colors hover:bg-white/10"
              >
                Voir les produits
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Catégories */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8 lg:pt-28">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-base font-bold uppercase tracking-wider text-primary">Notre gamme</p>
              <h2 className="mt-3 max-w-xl text-3xl font-extrabold tracking-tight sm:text-4xl">
                Portes, carrelage, sanitaires et décoration
              </h2>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-muted-foreground">
                De la porte d'entrée à la robinetterie : lavabos, WC, douches, grands formats de carrelage et
                luminaires, pour finir un chantier complet.
              </p>
            </div>
            <Link href="/produits" className="inline-flex items-center gap-2 text-base font-bold text-ink hover:text-primary">
              Tout le catalogue <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10">
          <Reveal>
            <RangeGallery categories={categories} />
          </Reveal>
        </div>
      </section>

      {/* Piliers */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8 lg:pt-28">
        <Reveal>
          <p className="text-base font-bold uppercase tracking-wider text-primary">Pourquoi Fagnon</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">
            Acheter en Chine sans être sur place
          </h2>
          <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">
            Beaucoup de nos clients commandent déjà sur des sites chinois. Nous intervenons sur place pour vérifier ce
            que vous achetez avant l'envoi.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.06}>
              <div className="h-full rounded-[1.75rem] border border-border bg-card p-6">
                <span className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-base leading-7 text-muted-foreground">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Processus */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8 lg:pt-28">
        <div className="grid gap-12 rounded-[2rem] bg-muted p-6 sm:p-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16 lg:p-14">
          <Reveal>
            <p className="text-base font-bold uppercase tracking-wider text-primary">Comment ça marche</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              De votre besoin à la livraison, en cinq étapes
            </h2>
            <Link
              href="/sourcing"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-base font-bold text-white transition-colors hover:bg-ink/90"
            >
              Découvrir le sourcing <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Reveal>
          <ol className="relative space-y-7">
            <span className="absolute left-[1.15rem] top-2 h-[calc(100%-1rem)] w-px bg-border" aria-hidden="true" />
            {sourcingSteps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.05}>
                <li className="relative flex gap-5">
                  <span className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-extrabold text-primary-foreground">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-bold">{s.title}</h3>
                    <p className="mt-1 text-base leading-7 text-muted-foreground">{s.text}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Projets */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8 lg:pt-28">
        <Reveal>
          <p className="text-base font-bold uppercase tracking-wider text-primary">Pour quels projets</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">
            Résidences, hôtels, salles de bain et cuisines
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {projectTypes.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.06}>
              <figure className="group overflow-hidden rounded-[1.75rem] border border-border bg-card">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <figcaption className="p-5">
                  <p className="font-bold">{p.name}</p>
                  <p className="mt-1 text-base text-muted-foreground">{p.detail}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}

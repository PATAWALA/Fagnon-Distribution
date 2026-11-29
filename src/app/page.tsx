import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { Reveal } from "@/components/reveal";
import { categories } from "@/lib/site";

const chantiers = [
  { src: "/images/hotel-piscine.jpg", alt: "Hôtel avec piscine", label: "Hôtels et résidences" },
  { src: "/images/sdb-blanche.jpg", alt: "Salle de bain blanche avec baignoire", label: "Salles de bain" },
  { src: "/images/cuisine-bois.jpg", alt: "Cuisine en bois et marbre", label: "Cuisines" },
];

export default function HomePage() {
  return (
    <>
      {/* Ouverture */}
      <section className="wrap grid gap-12 pt-12 lg:grid-cols-12 lg:items-end lg:gap-16 lg:pt-20">
        <div className="lg:col-span-5 lg:pb-6">
          <p className="eyebrow">Chine — Afrique</p>
          <h1 className="display mt-6 text-5xl sm:text-6xl lg:text-[4.5rem]">
            Les matériaux de finition de vos chantiers, importés de Chine.
          </h1>
          <p className="mt-8 max-w-md text-base leading-7 text-muted-foreground">
            Portes, carrelage, sanitaires et décoration. Nous choisissons les fournisseurs, contrôlons la marchandise
            sur place et suivons l'envoi jusqu'à destination.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/devis" className="btn">
              Demander un devis
            </Link>
            <Link href="/produits" className="btn-outline">
              Les produits
            </Link>
          </div>
        </div>
        <div className="relative aspect-[4/3] lg:col-span-7 lg:aspect-[5/4]">
          <Image
            src="/images/maison-nuit.jpg"
            alt="Villa moderne éclairée au crépuscule"
            fill
            preload
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* Gamme */}
      <section className="wrap mt-28 lg:mt-40">
        <Reveal>
          <div className="flex items-end justify-between gap-6 border-b border-ink pb-6">
            <h2 className="display text-4xl sm:text-5xl">La gamme</h2>
            <Link href="/produits" className="link-arrow shrink-0">
              Tous les produits
            </Link>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2">
          {categories.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 2) * 0.08}>
              <Link href={`/produits#${c.slug}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                  <Image
                    src={c.image}
                    alt=""
                    fill
                    sizes="(min-width: 640px) 48vw, 100vw"
                    className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-border pb-5">
                  <h3 className="display text-3xl transition-colors group-hover:text-primary">{c.name}</h3>
                  <p className="text-right text-sm text-muted-foreground">{c.short}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Sourcing */}
      <section className="wrap mt-28 grid gap-12 lg:mt-40 lg:grid-cols-12 lg:items-center lg:gap-20">
        <Reveal className="lg:col-span-6">
          <div className="relative aspect-[4/3]">
            <Image
              src="/images/plans.jpg"
              alt="Plans d'architecte étudiés sur une table"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>
        <Reveal delay={0.08} className="lg:col-span-5 lg:col-start-8">
          <p className="eyebrow">Sourcing</p>
          <h2 className="display mt-5 text-4xl sm:text-5xl">Un agent sur place, en Chine</h2>
          <p className="mt-7 text-base leading-7 text-muted-foreground">
            Vous achetez déjà sur des sites chinois ? Nous vérifions la marchandise avant l'envoi, regroupons vos colis
            et suivons le transport.
          </p>
          <Link href="/sourcing" className="link-arrow mt-9">
            Le détail du sourcing
          </Link>
        </Reveal>
      </section>

      {/* Chantiers */}
      <section className="wrap mt-28 lg:mt-40">
        <Reveal>
          <div className="flex items-end justify-between gap-6 border-b border-ink pb-6">
            <h2 className="display text-4xl sm:text-5xl">Chantiers équipés</h2>
            <Link href="/realisations" className="link-arrow shrink-0">
              Voir les univers
            </Link>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-8 sm:grid-cols-3">
          {chantiers.map((p, i) => (
            <Reveal key={p.src} delay={i * 0.08}>
              <figure>
                <div className="relative aspect-[3/4] overflow-hidden bg-muted">
                  <Image src={p.src} alt={p.alt} fill sizes="(min-width: 640px) 32vw, 100vw" className="object-cover" />
                </div>
                <figcaption className="mt-4 text-sm text-muted-foreground">{p.label}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}

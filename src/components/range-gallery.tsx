"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import type { Category } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Galerie « accordéon » de la gamme : sur grand écran, le panneau survolé (ou ciblé au clavier)
 * s'ouvre et dévoile sa description ; sur mobile et tablette, quatre cartes empilées.
 * Inspiré du motif « Hover Expand Gallery » de 21st.dev, réécrit pour ce projet.
 */
export function RangeGallery({ categories }: { categories: Category[] }) {
  const [active, setActive] = useState(0);

  return (
    <>
      {/* Mobile et tablette */}
      <ul className="grid gap-4 sm:grid-cols-2 lg:hidden">
        {categories.map((c) => (
          <li key={c.slug}>
            <Link
              href={`/produits#${c.slug}`}
              className="group relative flex h-[22rem] overflow-hidden rounded-[1.75rem] bg-ink"
            >
              <Image
                src={c.image}
                alt=""
                fill
                sizes="(min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
              <div className="relative mt-auto p-6 text-white">
                <h3 className="text-2xl font-extrabold">{c.name}</h3>
                <p className="mt-1.5 text-base leading-7 text-white/85">{c.short}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-[15px] font-bold">
                  Découvrir <ArrowRight className="size-4" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      {/* Grand écran */}
      <ul className="hidden h-[34rem] gap-3 lg:flex" onMouseLeave={() => setActive(0)}>
        {categories.map((c, i) => {
          const open = i === active;
          return (
            <li
              key={c.slug}
              className={cn(
                "relative min-w-0 overflow-hidden rounded-[1.75rem] bg-ink transition-[flex-grow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                open ? "grow-[5]" : "grow-[1]",
              )}
              style={{ flexBasis: 0 }}
              onMouseEnter={() => setActive(i)}
            >
              <Link
                href={`/produits#${c.slug}`}
                onFocus={() => setActive(i)}
                aria-label={`${c.name} : ${c.short}`}
                className="absolute inset-0 block"
              >
                <Image
                  src={c.image}
                  alt=""
                  fill
                  sizes={open ? "60vw" : "15vw"}
                  className={cn(
                    "object-cover transition-transform duration-700",
                    open ? "scale-100" : "scale-110",
                  )}
                />
                <div
                  className={cn(
                    "absolute inset-0 transition-opacity duration-500",
                    open
                      ? "bg-gradient-to-t from-ink/95 via-ink/40 to-transparent"
                      : "bg-ink/55",
                  )}
                />

                {/* Étiquette verticale quand le panneau est fermé */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute bottom-8 left-1/2 -translate-x-1/2 text-2xl font-extrabold tracking-tight text-white transition-opacity duration-300 [writing-mode:vertical-rl] rotate-180",
                    open ? "opacity-0" : "opacity-100 delay-200",
                  )}
                >
                  {c.name}
                </span>

                {/* Contenu quand le panneau est ouvert */}
                <div
                  className={cn(
                    "absolute inset-x-0 bottom-0 p-8 text-white transition-all duration-500",
                    open ? "translate-y-0 opacity-100 delay-150" : "pointer-events-none translate-y-4 opacity-0",
                  )}
                >
                  <h3 className="text-3xl font-extrabold tracking-tight">{c.name}</h3>
                  <p className="mt-3 max-w-xl text-base leading-7 text-white/90">{c.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {c.items.map((it) => (
                      <li
                        key={it}
                        className="rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-sm font-semibold backdrop-blur"
                      >
                        {it}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-6 inline-flex items-center gap-2 text-[15px] font-bold">
                    Voir {c.name.toLowerCase()} <ArrowRight className="size-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}

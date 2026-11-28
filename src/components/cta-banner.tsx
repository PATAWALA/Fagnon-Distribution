import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { whatsappLink } from "@/lib/site";

/** Bandeau de fin de page : dégradé sombre discret, accent rouge limité au bouton principal. */
export function CtaBanner({
  title = "Vous avez un chantier à équiper ?",
  children = "Indiquez les produits, les quantités et le délai. Nous vous répondons avec un chiffrage.",
}: {
  title?: string;
  children?: string;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8 lg:pt-28">
      <Reveal>
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#3a3a3e] via-ink to-[#151517] px-6 py-14 sm:px-12 lg:px-16 lg:py-20">
          <div
            className="absolute inset-0 -z-10 bg-[radial-gradient(60%_90%_at_100%_0%,rgba(200,16,26,0.28),transparent_70%)]"
            aria-hidden="true"
          />
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                {title}
              </h2>
              <p className="mt-5 text-lg leading-8 text-white/75">{children}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
              <Link
                href="/devis"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-bold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Demander un devis <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <a
                href={whatsappLink("Bonjour Fagnon Distribution, j'ai un projet.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-white/25 px-8 py-4 text-base font-bold text-white transition-colors hover:bg-white/10"
              >
                Écrire sur WhatsApp
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

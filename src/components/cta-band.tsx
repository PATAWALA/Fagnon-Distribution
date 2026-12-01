import Link from "next/link";
import { ExtLink } from "@/components/ext-link";
import { Reveal } from "@/components/reveal";
import { whatsappLink } from "@/lib/site";

export function CtaBand({
  title = "Un chantier à équiper ?",
  children = "Indiquez les produits, les quantités et le délai.",
}: {
  title?: string;
  children?: string;
}) {
  return (
    <section className="wrap mt-24 lg:mt-36">
      <Reveal>
        <div className="flex flex-col gap-10 border-t border-ink pt-12 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="display text-4xl sm:text-5xl">{title}</h2>
            <p className="mt-4 text-base text-muted-foreground">{children}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/contact#devis" className="btn">
              Demander un devis
            </Link>
            <ExtLink href={whatsappLink("Bonjour Fagnon Distribution, j'ai un projet.")} className="btn-outline">
              WhatsApp
            </ExtLink>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

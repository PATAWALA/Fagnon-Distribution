import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/page-hero";
import { QuoteForm } from "@/components/quote-form";

export const metadata: Metadata = {
  title: "Demander un devis",
  description: "Décrivez votre projet de finition et recevez une proposition de Fagnon Distribution.",
};

export default function DevisPage() {
  return (
    <>
      <PageHero eyebrow="Devis" title="Parlez-nous de votre projet">
        Quelques lignes suffisent. Nous vous répondons avec un chiffrage.
      </PageHero>
      <section className="wrap mt-16 lg:mt-24">
        <div className="max-w-2xl">
          <Suspense>
            <QuoteForm />
          </Suspense>
        </div>
      </section>
    </>
  );
}

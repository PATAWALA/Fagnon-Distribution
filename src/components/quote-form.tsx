"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { getCategory, getProduct } from "@/lib/catalogue";
import { categories } from "@/lib/site";

const field =
  "mt-2 w-full border border-border bg-card px-4 py-3.5 text-base outline-none transition-colors focus-visible:border-ink";
const label = "eyebrow block";

export function QuoteForm() {
  const [sent, setSent] = useState(false);
  const ref = getProduct(useSearchParams().get("produit") ?? "");
  const refCategory = ref ? getCategory(ref.category)?.name : undefined;

  if (sent) {
    return (
      <div role="status" className="border border-ink p-10">
        <h2 className="display text-3xl">Merci.</h2>
        <p className="mt-4 max-w-sm text-base leading-7 text-muted-foreground">
          Version de démonstration : la demande n'a pas été transmise.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="grid gap-6"
    >
      <div>
        <label htmlFor="produit" className={label}>
          Produits concernés
        </label>
        <select id="produit" name="produit" required defaultValue={refCategory ?? ""} className={field}>
          <option value="" disabled>
            Choisir
          </option>
          {categories.map((c) => (
            <option key={c.slug}>{c.name}</option>
          ))}
          <option>Plusieurs familles</option>
        </select>
      </div>

      <div>
        <label htmlFor="besoin" className={label}>
          Votre besoin
        </label>
        <textarea
          id="besoin"
          name="besoin"
          required
          rows={4}
          defaultValue={ref ? `Produit : ${ref.name}\n` : ""}
          placeholder="Quantités ou surface, délai souhaité, précisions"
          className={field}
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="nom" className={label}>
            Nom
          </label>
          <input id="nom" name="nom" required autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="tel" className={label}>
            WhatsApp ou téléphone
          </label>
          <input id="tel" name="tel" type="tel" required autoComplete="tel" className={field} />
        </div>
      </div>

      <div>
        <button type="submit" className="btn">
          Envoyer la demande
        </button>
      </div>
    </form>
  );
}

"use client";

import { MessageCircle } from "lucide-react";
import { MultiStepForm, type MultiStepStep } from "@/components/ui/multi-step-form";
import { whatsappLink } from "@/lib/site";

const steps: MultiStepStep[] = [
  {
    id: "besoin",
    title: "Votre besoin",
    description: "Dites-nous ce que vous cherchez à importer.",
    fields: [
      {
        id: "produit",
        label: "Type de produit",
        type: "choice",
        required: true,
        options: [
          { value: "Portes", label: "Portes", description: "Intérieures, d'entrée, sécurisées" },
          { value: "Carrelage", label: "Carrelage", description: "Sols et murs" },
          { value: "Sanitaires", label: "Sanitaires", description: "Lavabos, WC, douches" },
          { value: "Décoration", label: "Décoration", description: "Luminaires, miroirs, déco" },
          { value: "Pack complet", label: "Plusieurs produits", description: "Projet de finition complet" },
          { value: "Autre sourcing", label: "Autre produit", description: "Sourcing sur mesure" },
        ],
      },
      {
        id: "projet",
        label: "Type de projet",
        type: "select",
        required: true,
        placeholder: "Choisir un type de projet",
        options: [
          { value: "Villa ou résidence", label: "Villa ou résidence" },
          { value: "Hôtel ou résidence meublée", label: "Hôtel ou résidence meublée" },
          { value: "Immeuble ou bureaux", label: "Immeuble ou bureaux" },
          { value: "Revente / boutique", label: "Revente / boutique" },
        ],
      },
    ],
  },
  {
    id: "details",
    title: "Détails",
    description: "Quelques précisions pour chiffrer plus juste.",
    fields: [
      {
        id: "quantite",
        label: "Quantité ou surface estimée",
        type: "text",
        required: true,
        placeholder: "Ex. 120 m², 25 portes",
        helper: "Une estimation suffit.",
      },
      {
        id: "delai",
        label: "Délai souhaité",
        type: "select",
        placeholder: "Choisir un délai",
        options: [
          { value: "Moins de 2 mois", label: "Moins de 2 mois" },
          { value: "2 à 4 mois", label: "2 à 4 mois" },
          { value: "Plus de 4 mois", label: "Plus de 4 mois" },
        ],
      },
      {
        id: "message",
        label: "Précisions",
        type: "textarea",
        placeholder: "Style, couleurs, références, budget…",
      },
    ],
  },
  {
    id: "contact",
    title: "Vos coordonnées",
    description: "Pour vous répondre rapidement.",
    fields: [
      { id: "nom", label: "Nom complet", type: "text", required: true, autoComplete: "name" },
      {
        id: "whatsapp",
        label: "Numéro WhatsApp",
        type: "tel",
        required: true,
        autoComplete: "tel",
        placeholder: "+229 …",
      },
      { id: "email", label: "Email", type: "email", autoComplete: "email", placeholder: "vous@exemple.com" },
    ],
  },
];

function summary(v: Record<string, string>) {
  return [
    "Bonjour Fagnon Distribution, voici ma demande de devis :",
    `- Produit : ${v.produit ?? ""}`,
    `- Projet : ${v.projet ?? ""}`,
    `- Quantité : ${v.quantite ?? ""}`,
    v.delai ? `- Délai : ${v.delai}` : "",
    v.message ? `- Précisions : ${v.message}` : "",
    `- Nom : ${v.nom ?? ""}`,
    `- WhatsApp : ${v.whatsapp ?? ""}`,
  ]
    .filter(Boolean)
    .join("\n");
}

export function QuoteForm() {
  return (
    <MultiStepForm
      steps={steps}
      title="Demander un devis"
      description="Trois étapes. La demande est ensuite envoyée par WhatsApp."
      submitLabel="Envoyer ma demande"
      successTitle="Demande prête à envoyer"
      renderSuccess={(values) => (
        <div className="flex flex-col items-center gap-4 text-center">
          <h3 className="text-xl font-bold tracking-tight">Merci {values.nom?.split(" ")[0]}.</h3>
          <p className="max-w-sm text-base leading-7 text-muted-foreground">
            Votre demande n'est pas encore envoyée. Ouvrez WhatsApp ci-dessous : le message est déjà rédigé, il ne reste
            qu'à l'envoyer.
          </p>
          <a
            href={whatsappLink(summary(values))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#1fa855] px-6 py-3 text-[15px] font-bold text-white shadow-sm transition-transform hover:scale-[1.02]"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Envoyer sur WhatsApp
          </a>
        </div>
      )}
    />
  );
}

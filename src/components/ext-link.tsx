import type { ReactNode } from "react";
import { LIENS_ACTIFS } from "@/lib/site";

/**
 * Lien vers l'extérieur du site (WhatsApp, téléphone, email).
 * Tant que `LIENS_ACTIFS` est faux, il garde son apparence mais n'ouvre rien.
 */
export function ExtLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  if (!LIENS_ACTIFS) {
    return (
      <span aria-disabled="true" className={className}>
        {children}
      </span>
    );
  }
  const web = href.startsWith("http");
  return (
    <a href={href} className={className} {...(web ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
    </a>
  );
}

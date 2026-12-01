"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const icon = (children: ReactNode) => (
  <svg
    viewBox="0 0 24 24"
    width="22"
    height="22"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="square"
    strokeLinejoin="miter"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const tabs = [
  { href: "/", label: "Accueil", match: ["/"], exact: true, icon: icon(<path d="M3 11 12 4l9 7M5 10v10h14V10" />) },
  {
    href: "/catalogue",
    label: "Catalogue",
    match: ["/catalogue", "/produit"],
    icon: icon(<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" />),
  },
  {
    href: "/services",
    label: "Services",
    match: ["/services", "/accompagnement"],
    icon: icon(<path d="M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10" />),
  },
  {
    href: "/devis",
    label: "Devis",
    match: ["/devis"],
    icon: icon(<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7" />),
  },
  {
    href: "/contact",
    label: "Contact",
    match: ["/contact"],
    icon: icon(<path d="M4 5h16v12H9l-5 4zM8 10h8M8 13h5" />),
  },
];

/** Barre d'onglets fixe en bas de l'écran, mobile uniquement. */
export function MobileTabBar() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navigation rapide"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <ul className="grid grid-cols-5">
        {tabs.map((t) => {
          const active = t.exact ? pathname === "/" : t.match.some((m) => pathname.startsWith(m));
          return (
            <li key={t.href}>
              <Link
                href={t.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-16 flex-col items-center justify-center gap-1.5 border-t-2 -mt-px text-[0.6rem] font-semibold uppercase tracking-[0.1em] transition-colors",
                  active ? "border-ink text-ink" : "border-transparent text-ink/55",
                )}
              >
                {t.icon}
                {t.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

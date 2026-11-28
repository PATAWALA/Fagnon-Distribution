"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { Home, LayoutGrid, Ship, FileText, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { href: "/", label: "Accueil", icon: Home },
  { href: "/produits", label: "Produits", icon: LayoutGrid },
  { href: "/sourcing", label: "Sourcing", icon: Ship },
  { href: "/devis", label: "Devis", icon: FileText },
  { href: "/contact", label: "Contact", icon: Phone },
];

export function MobileTabBar() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navigation mobile"
      className="fixed inset-x-0 bottom-0 z-50 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden"
    >
      <ul className="mx-auto flex max-w-md items-center justify-between rounded-[1.75rem] border border-border bg-card/95 p-1.5 shadow-[0_8px_30px_rgb(0_0_0/0.12)] backdrop-blur-xl">
        {tabs.map(({ href, label, icon: Icon }) => {
          const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex h-14 flex-col items-center justify-center gap-0.5 rounded-[1.25rem] text-[11px] font-semibold transition-colors",
                  active ? "text-primary-foreground" : "text-ink/60",
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="tab-pill"
                    className="absolute inset-0 rounded-[1.25rem] bg-primary"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                ) : null}
                <Icon className="relative size-[1.35rem]" aria-hidden="true" />
                <span className="relative">{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

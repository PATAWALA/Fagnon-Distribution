"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="wrap flex h-20 items-center justify-between gap-8">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex items-center gap-3"
          aria-label="Fagnon Distribution, accueil"
        >
          <Image
            src="/brand/logo.jpg"
            alt=""
            width={44}
            height={44}
            className="size-11 object-cover mix-blend-multiply"
            preload
          />
          <span className="display text-xl uppercase tracking-[0.14em]">Fagnon Distribution</span>
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-9 lg:flex">
          {nav.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "border-b py-1 text-[0.72rem] font-semibold uppercase tracking-[0.16em] transition-colors",
                  active ? "border-primary text-ink" : "border-transparent text-ink/65 hover:text-ink",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/devis" className="btn hidden !px-6 !py-3 lg:inline-flex">
            Devis
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] lg:hidden"
          >
            {open ? "Fermer" : "Menu"}
          </button>
        </div>
      </div>

      {open ? (
        <nav id="menu-mobile" aria-label="Navigation mobile" className="border-t border-border bg-background lg:hidden">
          <ul className="wrap py-4">
            {[...nav, { href: "/devis", label: "Demander un devis" }].map((item) => (
              <li key={item.href} className="border-b border-border last:border-0">
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={pathname.startsWith(item.href) ? "page" : undefined}
                  className="display block py-4 text-3xl aria-[current=page]:text-primary"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}

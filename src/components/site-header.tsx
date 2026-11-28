"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { nav, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="Fagnon Distribution, accueil">
          <Image
            src="/brand/logo.jpg"
            alt=""
            width={44}
            height={44}
            className="size-11 rounded-xl object-cover mix-blend-multiply"
            preload
          />
          <span className="leading-tight">
            <span className="block text-base font-extrabold tracking-tight text-primary">Fagnon</span>
            <span className="block text-xs font-semibold tracking-wide text-ink">Distribution</span>
          </span>
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                  active ? "bg-ink text-white" : "text-ink/70 hover:bg-muted hover:text-ink",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={whatsappLink("Bonjour, je souhaite des informations sur vos matériaux de finition.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-card text-ink transition-colors hover:bg-muted sm:hidden"
            aria-label="Écrire sur WhatsApp"
          >
            <MessageCircle className="size-5" aria-hidden="true" />
          </a>
          <Link
            href="/devis"
            className="hidden rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:inline-flex"
          >
            Demander un devis
          </Link>
        </div>
      </div>
    </header>
  );
}

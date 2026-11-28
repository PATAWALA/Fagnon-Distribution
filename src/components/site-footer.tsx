import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { categories, nav, site, whatsappLink } from "@/lib/site";

export async function SiteFooter() {
  "use cache";
  return (
    <footer className="mt-24 bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <Image
              src="/brand/logo.jpg"
              alt=""
              width={48}
              height={48}
              className="size-12 rounded-xl bg-white object-cover"
            />
            <div className="leading-tight">
              <p className="text-lg font-extrabold">Fagnon Distribution</p>
              <p className="text-base text-white/60">{site.tagline}</p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-base leading-7 text-white/70">
            Import de matériaux de finition depuis la Chine : portes, carrelage, sanitaires et décoration. Sourcing,
            contrôle et suivi logistique vers l'Afrique.
          </p>
        </div>

        <div>
          <p className="text-[13px] font-bold uppercase tracking-wider text-white/60">Navigation</p>
          <ul className="mt-4 space-y-3 text-base">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-white/80 transition-colors hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[13px] font-bold uppercase tracking-wider text-white/50">Produits</p>
          <ul className="mt-4 space-y-3 text-base">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/produits#${c.slug}`} className="text-white/80 transition-colors hover:text-white">
                  {c.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/devis" className="font-semibold text-white">
                Demander un devis
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-[13px] font-bold uppercase tracking-wider text-white/50">Contact</p>
          <ul className="mt-4 space-y-3 text-base text-white/80">
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <span>
                <a href={`tel:${site.phones.benin.tel}`} className="hover:text-white">
                  {site.phones.benin.label}
                </a>
                <span className="text-white/60"> (Bénin)</span>
              </span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <span>
                <a href={`tel:${site.phones.chine.tel}`} className="hover:text-white">
                  {site.phones.chine.label}
                </a>
                <span className="text-white/60"> (Chine)</span>
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <a href={`mailto:${site.email}`} className="break-all hover:text-white">
                {site.email}
              </a>
            </li>
          </ul>
          <a
            href={whatsappLink("Bonjour Fagnon Distribution, j'ai un projet.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex rounded-full bg-white px-5 py-2.5 text-[15px] font-bold text-ink transition-colors hover:bg-white/90"
          >
            Écrire sur WhatsApp
          </a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-4 py-6 text-sm text-white/60 sm:px-6 lg:px-8">
          © {new Date().getFullYear()} Fagnon Distribution. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}

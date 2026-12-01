import Link from "next/link";
import { ExtLink } from "@/components/ext-link";
import { categories, nav, site } from "@/lib/site";

export async function SiteFooter() {
  "use cache";
  return (
    <footer className="mt-24 bg-ink text-white lg:mt-36">
      <div className="wrap grid gap-14 py-20 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <p className="display text-2xl uppercase tracking-[0.14em]">Fagnon Distribution</p>
          <p className="mt-5 max-w-xs text-sm leading-6 text-white/70">
            Import de matériaux de finition depuis la Chine : portes, portails, carrelage, sanitaires et décoration.
          </p>
        </div>

        <div>
          <p className="eyebrow !text-white/55">Navigation</p>
          <ul className="mt-5 space-y-3 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-white/85 transition-colors hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow !text-white/55">Produits</p>
          <ul className="mt-5 space-y-3 text-sm">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/catalogue/${c.slug}`} className="text-white/85 transition-colors hover:text-white">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow !text-white/55">Contact</p>
          <ul className="mt-5 space-y-3 text-sm text-white/85">
            <li>
              <ExtLink href={`tel:${site.phones.benin.tel}`}>{site.phones.benin.label}</ExtLink>
              <span className="text-white/50"> Bénin</span>
            </li>
            <li>
              <ExtLink href={`tel:${site.phones.chine.tel}`}>{site.phones.chine.label}</ExtLink>
              <span className="text-white/50"> Chine</span>
            </li>
            <li className="break-all">
              <ExtLink href={`mailto:${site.email}`}>{site.email}</ExtLink>
            </li>
            <li>
              <ExtLink href="https://www.tiktok.com/@fagnon.distribution">TikTok {site.tiktok}</ExtLink>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="wrap flex flex-col gap-2 py-6 text-xs text-white/55 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Fagnon Distribution · RCCM {site.rccm}</p>
          <p>Version de démonstration : contacts et envois désactivés.</p>
        </div>
      </div>
    </footer>
  );
}

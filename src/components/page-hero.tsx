import type { ReactNode } from "react";

export function PageHero({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <section className="wrap pt-16 lg:pt-24">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="display mt-5 max-w-4xl text-5xl sm:text-6xl lg:text-7xl">{title}</h1>
      {children ? <p className="mt-7 max-w-xl text-base leading-7 text-muted-foreground">{children}</p> : null}
    </section>
  );
}

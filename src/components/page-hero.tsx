import type { ReactNode } from "react";

export function PageHero({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8 lg:pt-20">
      <p className="text-[13px] font-bold uppercase tracking-wider text-primary">{eyebrow}</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">{title}</h1>
      {children ? <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">{children}</p> : null}
    </section>
  );
}

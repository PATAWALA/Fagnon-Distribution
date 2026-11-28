import type { ReactNode } from "react";

export function PageHero({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8 lg:pt-20">
      <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-wider text-primary">
        <span className="h-0.5 w-8 bg-primary" aria-hidden="true" />
        {eyebrow}
      </p>
      <h1 className="mt-5 max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
        {title}
      </h1>
      {children ? (
        <p className="mt-6 max-w-3xl text-lg leading-8 text-muted-foreground sm:text-xl sm:leading-9">{children}</p>
      ) : null}
    </section>
  );
}

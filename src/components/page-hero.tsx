import Image from "next/image";
import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  image,
  children,
}: {
  eyebrow: string;
  title: string;
  image?: string;
  children?: ReactNode;
}) {
  if (image) {
    return (
      <section className="relative isolate flex min-h-[26rem] items-end overflow-hidden bg-ink lg:min-h-[34rem]">
        <Image src={image} alt="" fill preload sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-ink/45" aria-hidden="true" />
        <div className="wrap pb-12 pt-28 text-white lg:pb-16">
          <p className="eyebrow !text-white/75">{eyebrow}</p>
          <h1 className="display mt-5 max-w-4xl text-5xl sm:text-6xl lg:text-7xl">{title}</h1>
          {children ? <p className="mt-6 max-w-xl text-base leading-7 text-white/85">{children}</p> : null}
        </div>
      </section>
    );
  }
  return (
    <section className="wrap pt-16 lg:pt-24">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="display mt-5 max-w-4xl text-5xl sm:text-6xl lg:text-7xl">{title}</h1>
      {children ? <p className="mt-7 max-w-xl text-base leading-7 text-muted-foreground">{children}</p> : null}
    </section>
  );
}

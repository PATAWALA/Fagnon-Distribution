import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/catalogue";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const href = `/produit/${product.slug}`;
  return (
    <li className="flex flex-col">
      <Link href={href} tabIndex={-1} aria-hidden="true" className="group relative block aspect-[4/5] overflow-hidden bg-muted">
        <Image
          src={product.images[0]}
          alt=""
          fill
          preload={priority}
          sizes="(min-width: 1024px) 24vw, (min-width: 640px) 32vw, 48vw"
          className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
        />
      </Link>
      <p className="eyebrow mt-4">{product.kind}</p>
      <h3 className="display mt-1.5 text-2xl leading-tight sm:text-[1.7rem]">{product.name}</h3>
      <Link href={href} className="btn-outline mt-4 w-full !px-2 !py-3 !tracking-[0.1em]">
        En savoir plus
      </Link>
    </li>
  );
}

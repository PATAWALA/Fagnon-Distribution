"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [current, setCurrent] = useState(0);

  return (
    <div>
      <div className="relative aspect-[4/5] overflow-hidden bg-muted">
        <Image
          key={images[current]}
          src={images[current]}
          alt={`${name}, vue ${current + 1}`}
          fill
          preload={current === 0}
          sizes="(min-width: 1024px) 52vw, 100vw"
          className="object-cover"
        />
      </div>
      {images.length > 1 ? (
        <ul className="mt-3 grid grid-cols-5 gap-3">
          {images.map((src, i) => (
            <li key={src}>
              <button
                type="button"
                onClick={() => setCurrent(i)}
                aria-label={`Voir la photo ${i + 1}`}
                aria-current={i === current}
                className={cn(
                  "relative block aspect-square w-full overflow-hidden bg-muted outline-offset-2",
                  i === current ? "outline outline-1 outline-ink" : "opacity-70 hover:opacity-100",
                )}
              >
                <Image src={src} alt="" fill sizes="12vw" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

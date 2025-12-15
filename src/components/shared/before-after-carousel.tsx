"use client";

import { useState } from "react";
import Image from "next/image";

const items = [
  {
    id: 1,
    before: "/images/before-1.svg",
    after: "/images/after-1.svg",
    alt: "Antes e depois de transplante de sobrancelhas",
  },
  {
    id: 2,
    before: "/images/before-2.svg",
    after: "/images/after-2.svg",
    alt: "Antes e depois com preenchimento de falhas nas sobrancelhas",
  },
];

export function BeforeAfterCarousel() {
  const [index, setIndex] = useState(0);

  const current = items[index];

  const goTo = (direction: "prev" | "next") => {
    setIndex((prev) => {
      if (direction === "prev") {
        return prev === 0 ? items.length - 1 : prev - 1;
      }
      return prev === items.length - 1 ? 0 : prev + 1;
    });
  };

  return (
    <section
      aria-label="Galeria de antes e depois"
      className="space-y-3"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <figure className="overflow-hidden rounded-2xl bg-brand-900/5">
          <Image
            src={current.before}
            alt={`${current.alt} - antes`}
            width={600}
            height={400}
            className="h-full w-full object-cover"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
          <figcaption className="px-4 py-2 text-xs text-neutral-600">
            Antes
          </figcaption>
        </figure>
        <figure className="overflow-hidden rounded-2xl bg-brand-900/5">
          <Image
            src={current.after}
            alt={`${current.alt} - depois`}
            width={600}
            height={400}
            className="h-full w-full object-cover"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
          <figcaption className="px-4 py-2 text-xs text-neutral-600">
            Depois
          </figcaption>
        </figure>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="flex gap-2" role="tablist" aria-label="Casos clínicos">
          {items.map((item, i) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={index === i}
              aria-label={`Caso ${i + 1}`}
              className={`h-2 w-6 rounded-full transition-colors ${
                index === i ? "bg-brand-900" : "bg-brand-900/20"
              }`}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => goTo("prev")}
            className="h-8 w-8 rounded-full border border-brand-900/20 text-sm text-brand-900 hover:bg-brand-900/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            aria-label="Ver caso anterior"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => goTo("next")}
            className="h-8 w-8 rounded-full border border-brand-900/20 text-sm text-brand-900 hover:bg-brand-900/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            aria-label="Ver próximo caso"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}



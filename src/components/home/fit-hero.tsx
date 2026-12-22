"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Photo } from "@/components/photo";
import type { Fit } from "@/data/products";
import type { Shot } from "@/lib/photos";

type Cut = {
  fit: Fit;
  label: string;
  shot: Shot;
  alt: string;
  colour: string;
  /** How much of the row the panel takes while it is open: a loose cut takes more room. */
  open: number;
  /** Font size, relative to the panel, that makes the word exactly fill it. */
  size: number;
};

const cuts: Cut[] = [
  {
    fit: "loose",
    label: "Loose",
    shot: { photo: "puffer2", y: 0.16 },
    alt: "Oversized ecru puffer jacket and a cap worn backwards",
    colour: "text-chalk md:text-oxblood",
    open: 2.7,
    size: 20,
  },
  {
    fit: "regular",
    label: "Regular",
    shot: { photo: "teeW1", y: 0.12 },
    alt: "White T-shirt in a regular cut with light jeans",
    colour: "text-oxblood",
    open: 2,
    size: 22.6,
  },
  {
    fit: "slim",
    label: "Slim",
    shot: { photo: "suitW2", y: 0.1 },
    alt: "Black suit cut close to the body",
    colour: "text-chalk",
    open: 1.45,
    size: 84,
  },
];

/**
 * Three panels, three cuts. The open panel, its word and its letterforms all
 * share one idea: how much room the garment leaves around you.
 */
export function FitHero() {
  const [active, setActive] = useState<Fit | null>(null);

  // The panels start equal and settle once, so the idea explains itself on load.
  useEffect(() => {
    const timer = setTimeout(() => setActive((current) => current ?? "loose"), 450);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section aria-label="Shop by cut" className="gutter pb-3">
      <h1 className="sr-only">Croi: clothes cut loose, regular and slim</h1>
      <div className="flex h-[165svh] flex-col gap-2 md:h-[calc(100svh-var(--header)-3.25rem)] md:min-h-[34rem] md:flex-row">
        {cuts.map(({ fit, label, shot, alt, colour, open, size }, index) => (
          <Link
            key={fit}
            href={`/shop/?fit=${fit}`}
            aria-label={`Shop ${label.toLowerCase()}`}
            onPointerEnter={(event) => event.pointerType === "mouse" && setActive(fit)}
            onFocus={() => setActive(fit)}
            style={{ "--grow": active === fit ? open : 1 } as React.CSSProperties}
            className="@container-size group/panel relative isolate min-h-0 min-w-0 grow basis-0 overflow-hidden md:grow-(--grow) transition-[flex-grow] duration-1000 ease-cut"
          >
            <span className="hero-panel absolute inset-0" style={{ animationDelay: `${index * 90}ms` }}>
              <Photo shot={shot} alt={alt} sizes="(min-width: 48rem) 55vw, 100vw" priority />
            </span>
            <span
              aria-hidden="true"
              style={{ "--size": size } as React.CSSProperties}
              className={`cut cut-${fit} hero-word absolute inset-x-0 bottom-0 text-center leading-[0.86] whitespace-nowrap ${colour}`}
            >
              {label}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

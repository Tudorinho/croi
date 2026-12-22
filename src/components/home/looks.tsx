"use client";

import Link from "next/link";
import { useState } from "react";
import { Photo } from "@/components/photo";
import { Price } from "@/components/price";
import { getProduct } from "@/lib/catalog";
import type { Shot } from "@/lib/photos";

type Look = { name: string; alt: string; shot: Shot; pins: { slug: string; x: number; y: number }[] };

/** Pin positions are percentages of the 4:5 crop. */
const looks: Look[] = [
  {
    name: "Varsity and a tie",
    alt: "Brown varsity jacket, white shirt, tie and chestnut trousers",
    shot: { photo: "varsity3", y: 0.55 },
    pins: [
      { slug: "homecoming-varsity", x: 66, y: 34 },
      { slug: "chestnut-suit-trousers", x: 60, y: 66 },
    ],
  },
  {
    name: "Shirt and pleats",
    alt: "White jacquard shirt tucked into wide black trousers",
    shot: { photo: "shirtW1", y: 0.5 },
    pins: [
      { slug: "dotted-white-shirt", x: 44, y: 27 },
      { slug: "wide-pleat-trousers", x: 56, y: 62 },
    ],
  },
  {
    name: "Open shirt, pale denim",
    alt: "Black short sleeve shirt with faded wide jeans",
    shot: { photo: "shirtM1", y: 0.5 },
    pins: [
      { slug: "black-camp-shirt", x: 66, y: 36 },
      { slug: "faded-wide-jeans", x: 40, y: 64 },
    ],
  },
];

export function Looks() {
  const [[index, previous], setIndexes] = useState([0, 0]);
  const [hovered, setHovered] = useState<string | null>(null);
  const look = looks[index];

  return (
    <section aria-labelledby="looks-title" className="bg-white">
      <div className="grid lg:grid-cols-2">
        <div className="relative aspect-4/5 overflow-hidden lg:aspect-auto lg:min-h-svh">
          {/* All looks stay mounted, so their photos are ready before anyone asks for them. */}
          {looks.map(({ name, shot, alt, pins }, position) => (
            <div
              key={name}
              inert={position !== index}
              className={`absolute inset-0 ${
                position === index
                  ? "look-in z-20"
                  : position === previous
                    ? "z-10 -translate-x-[12%] transition-transform duration-800 ease-cut"
                    : ""
              }`}
            >
              <Photo shot={shot} alt={alt} ratio="4:5" sizes="(min-width: 64rem) 50vw, 100vw" />
              {pins.map(({ slug, x, y }) => (
                <Link
                  key={slug}
                  href={`/product/${slug}/`}
                  aria-label={getProduct(slug)!.name}
                  onPointerEnter={() => setHovered(slug)}
                  onPointerLeave={() => setHovered(null)}
                  style={{ left: `${x}%`, top: `${y}%` }}
                  className="absolute grid size-11 -translate-1/2 place-items-center"
                >
                  <span
                    className={`size-5 rounded-full border-[6px] border-white bg-oxblood shadow-[0_0_0_1px_rgb(58_10_20/0.35)] transition-transform duration-300 ${
                      hovered === slug ? "scale-150" : ""
                    }`}
                  />
                </Link>
              ))}
            </div>
          ))}
        </div>

        <div className="flex flex-col justify-between gap-12 p-5 py-12 lg:p-14">
          <div>
            <h2 id="looks-title" className="cut text-[clamp(1.75rem,3.4vw,3rem)]">
              Wear it together
            </h2>
            <div role="group" aria-label="Looks" className="mt-6 flex flex-wrap gap-2">
              {looks.map(({ name }, position) => (
                <button
                  key={name}
                  type="button"
                  aria-pressed={position === index}
                  onClick={() => position !== index && setIndexes([position, index])}
                  className="h-11 rounded-full bg-studio px-5 font-medium transition-colors not-aria-pressed:hover:bg-chalk aria-pressed:bg-oxblood aria-pressed:text-white"
                >
                  {name}
                </button>
              ))}
            </div>
          </div>

          <ul className="space-y-2">
            {look.pins.map(({ slug }) => {
              const product = getProduct(slug)!;
              return (
                <li key={slug}>
                  <Link
                    href={`/product/${slug}/`}
                    onPointerEnter={() => setHovered(slug)}
                    onPointerLeave={() => setHovered(null)}
                    className={`flex items-center gap-5 p-3 transition-colors ${hovered === slug ? "bg-chalk" : "bg-studio"}`}
                  >
                    <span className="relative aspect-3/4 w-20 shrink-0 sm:w-28">
                      <Photo shot={product.shots[0]} ratio="3:4" sizes="112px" alt="" />
                    </span>
                    <span className="min-w-0">
                      <span className={`cut block text-lg leading-tight sm:text-2xl cut-${product.fit ?? "regular"}`}>
                        {product.name}
                      </span>
                      <Price product={product} className="mt-2" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

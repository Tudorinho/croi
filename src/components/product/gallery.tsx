"use client";

import { useState, ViewTransition, type MouseEvent, type Ref } from "react";
import { Photo } from "@/components/photo";
import type { Product } from "@/data/products";
import { recallPhoto } from "@/lib/photo-handoff";
import type { Shot } from "@/lib/photos";

/** A swipeable strip on small screens, a two-column wall on large ones. */
export function Gallery({ product, ref }: { product: Product; ref?: Ref<HTMLDivElement> }) {
  const { name, colour, shots } = product;

  return (
    <div ref={ref} className="min-w-0">
      <ul
        aria-label="Photos"
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-2 overflow-x-auto px-4 lg:mx-0 lg:grid lg:grid-cols-2 lg:overflow-visible lg:px-0"
      >
        {shots.map((shot, index) => {
          const photo = (
            <Zoomable
              shot={shot}
              alt={`${name} in ${colour.name.toLowerCase()}, photo ${index + 1} of ${shots.length}`}
              isLead={index === 0}
              preview={index === 0 ? recallPhoto(product.slug) : undefined}
            />
          );
          // An even number of photos leaves the lead alone on its row; with an odd one it spans both columns.
          const isWide = index === 0 && shots.length % 2 === 1;

          return (
            <li
              key={index}
              className={`w-[86vw] shrink-0 snap-center sm:w-[60vw] lg:w-auto ${isWide ? "lg:col-span-2" : ""}`}
            >
              {index === 0 ? (
                <ViewTransition name={`product-${product.slug}`} share="morph" default="none">
                  {photo}
                </ViewTransition>
              ) : (
                photo
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

type ZoomableProps = { shot: Shot; alt: string; isLead: boolean; preview?: string };

function Zoomable({ shot, alt, isLead, preview }: ZoomableProps) {
  const [origin, setOrigin] = useState<string | null>(null);

  const locate = (event: MouseEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    return `${((event.clientX - box.left) / box.width) * 100}% ${((event.clientY - box.top) / box.height) * 100}%`;
  };

  return (
    <button
      type="button"
      aria-label={`${origin ? "Zoom out of" : "Zoom into"} ${alt}`}
      aria-pressed={origin !== null}
      onClick={(event) => setOrigin(origin ? null : event.detail === 0 ? "50% 50%" : locate(event))}
      onMouseMove={(event) => origin && setOrigin(locate(event))}
      onMouseLeave={() => setOrigin(null)}
      className={`relative block aspect-3/4 w-full overflow-hidden ${origin ? "cursor-zoom-out!" : "cursor-zoom-in!"}`}
    >
      <Photo
        shot={shot}
        ratio="3:4"
        alt={alt}
        sizes="(min-width: 64rem) 58vw, 86vw"
        priority={isLead}
        className="transition-transform duration-500 ease-settle"
        style={{
          backgroundImage: preview && `url("${preview}")`,
          backgroundSize: "cover",
          transform: origin ? "scale(2)" : undefined,
          transformOrigin: origin ?? undefined,
        }}
      />
    </button>
  );
}

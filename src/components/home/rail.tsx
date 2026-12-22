"use client";

import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { ArrowIcon } from "@/components/icons";

type RailProps = { title: string; href?: string; linkLabel?: string; children: ReactNode };

/** A row that scrolls sideways: by touch, by trackpad, or one screen at a time with the buttons. */
export function Rail({ title, href, linkLabel, children }: RailProps) {
  const list = useRef<HTMLUListElement>(null);
  const move = (direction: 1 | -1) =>
    list.current?.scrollBy({ left: direction * list.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <section aria-label={title} className="py-16 lg:py-20">
      <div className="gutter mb-6 flex items-end justify-between gap-6">
        <h2 className="cut text-[clamp(1.75rem,3.4vw,3rem)]">{title}</h2>
        <div className="flex items-center gap-2">
          {href && (
            <Link href={href} className="mr-3 font-semibold underline underline-offset-4">
              {linkLabel}
            </Link>
          )}
          {([-1, 1] as const).map((direction) => (
            <button
              key={direction}
              type="button"
              onClick={() => move(direction)}
              aria-label={direction === 1 ? "Next products" : "Previous products"}
              className="hidden size-11 place-items-center rounded-full bg-white transition-colors hover:bg-chalk md:grid"
            >
              <ArrowIcon back={direction === -1} />
            </button>
          ))}
        </div>
      </div>
      <ul
        ref={list}
        className="gutter no-scrollbar flex snap-x snap-mandatory scroll-px-[clamp(1rem,2.6vw,2.75rem)] gap-2 overflow-x-auto overscroll-x-contain [&>li]:w-[68vw] [&>li]:shrink-0 [&>li]:snap-start sm:[&>li]:w-[38vw] lg:[&>li]:w-[23.5vw]"
      >
        {children}
      </ul>
    </section>
  );
}

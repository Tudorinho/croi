"use client";

import { motion, useScroll, useTransform, type MotionStyle } from "motion/react";
import { useRef } from "react";
import { ButtonLink } from "@/components/button";
import { Photo } from "@/components/photo";
import { getProduct } from "@/lib/catalog";
import { formatPrice } from "@/lib/pricing";
import type { Shot } from "@/lib/photos";

const product = getProduct("hangar-leather-bomber")!;
const opening: Shot = { photo: "bomber3", y: 0.24 };
const thirds: { shot: Shot; range: [number, number] }[] = [
  { shot: { photo: "bomber1", y: 0.2 }, range: [0.42, 0.62] },
  { shot: { photo: "bomber2", y: 0.2 }, range: [0.5, 0.7] },
  { shot: { photo: "bomber3", y: 0.6 }, range: [0.58, 0.78] },
];

/** One photo grows to fill the screen, then gets cut into three views of the same jacket. */
export function SplitBomber() {
  const section = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });

  // Driven through a variable, so the frame can start wider on a narrow screen.
  const closed = useTransform(scrollYProgress, [0, 0.36], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.36], [0.8, 1]);
  const wordX = useTransform(scrollYProgress, [0, 0.36], ["0%", "-12%"]);
  const cardY = useTransform(scrollYProgress, [0.74, 0.88], ["130%", "0%"]);

  return (
    <section ref={section} aria-labelledby="bomber-title" className="relative h-[340svh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <motion.p
          aria-hidden="true"
          style={{ x: wordX }}
          className="cut cut-loose absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-[17.5vw] whitespace-nowrap"
        >
          Hangar
        </motion.p>

        <motion.div
          style={{ "--closed": closed } as MotionStyle}
          className="absolute inset-0 [--side:18%] [clip-path:inset(calc(18%*var(--closed))_calc(var(--side)*var(--closed)))] md:[--side:36%]"
        >
          <motion.div style={{ scale }} className="absolute inset-0">
            <Photo shot={opening} alt="Leather bomber worn sitting down, with cuffed jeans" sizes="100vw" />
          </motion.div>
          <div className="absolute inset-0 grid grid-rows-2 md:grid-cols-3 md:grid-rows-1">
            {thirds.map(({ shot, range }) => (
              <Third key={shot.photo} shot={shot} range={range} progress={scrollYProgress} />
            ))}
          </div>
        </motion.div>

        <motion.div
          style={{ y: cardY }}
          className="absolute inset-x-4 bottom-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-10 bg-white p-5 md:inset-x-auto md:left-1/2 md:w-[42rem] md:-translate-x-1/2 md:p-6"
        >
          <div>
            <h2 id="bomber-title" className="cut cut-loose text-xl md:text-2xl">
              {product.name}
            </h2>
            <p className="mt-2 max-w-sm">{product.description}</p>
          </div>
          <ButtonLink href={`/product/${product.slug}/`} className="shrink-0">
            See it, {formatPrice(product.price)}
          </ButtonLink>
        </motion.div>
      </div>
    </section>
  );
}

type ThirdProps = {
  shot: Shot;
  range: [number, number];
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
};

function Third({ shot, range, progress }: ThirdProps) {
  const clipPath = useTransform(progress, range, ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)"]);

  return (
    <motion.div style={{ clipPath }} className="relative max-md:last:hidden">
      <Photo shot={shot} alt="" sizes="(min-width: 48rem) 34vw, 100vw" />
    </motion.div>
  );
}

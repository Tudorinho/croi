"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import Link from "next/link";
import { useState, type PointerEvent } from "react";
import { Photo } from "@/components/photo";
import type { Style } from "@/data/products";
import type { Shot } from "@/lib/photos";

const styles: { style: Style; label: string; note: string; shot: Shot }[] = [
  {
    style: "street",
    label: "Street",
    note: "Hoodies, puffers, wide denim",
    shot: { photo: "puffer1", y: 0.36, zoom: 1.2 },
  },
  { style: "casual", label: "Casual", note: "Knitwear, shirts, straight jeans", shot: { photo: "rust1", y: 0.5 } },
  { style: "tailored", label: "Tailored", note: "Suits, coats, pressed trousers", shot: { photo: "coat2", y: 0.5 } },
];

/** On desktop a photo follows the pointer from word to word; on touch every word has its own. */
export function StyleIndex() {
  const [active, setActive] = useState<Style | null>(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, { stiffness: 220, damping: 28 });
  const y = useSpring(pointerY, { stiffness: 220, damping: 28 });
  const current = styles.find(({ style }) => style === active);

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    pointerX.set(event.clientX - box.left);
    pointerY.set(event.clientY - box.top);
  };

  return (
    <section
      aria-label="Shop by style"
      onPointerMove={onPointerMove}
      onPointerLeave={() => setActive(null)}
      className="gutter relative overflow-hidden py-24 lg:py-36"
    >
      <ul className="space-y-8 md:space-y-2">
        {styles.map(({ style, label, note, shot }) => (
          <li key={style}>
            <Link
              href={`/shop/?style=${style}`}
              onPointerEnter={(event) => event.pointerType === "mouse" && setActive(style)}
              className="group/style flex flex-col gap-3 md:flex-row md:items-end md:justify-between"
            >
              <span className="relative aspect-4/3 overflow-hidden [@media(hover:hover)]:md:hidden">
                <Photo shot={shot} ratio="4:3" alt="" sizes="100vw" />
              </span>
              <span
                className={`cut text-[clamp(3.5rem,12.5vw,12rem)] transition-[font-stretch,opacity] ${
                  active === style ? "cut-regular" : "cut-slim"
                } ${active && active !== style ? "opacity-25" : ""}`}
              >
                {label}
              </span>
              <span className="text-lg md:pb-[1.6vw]">{note}</span>
            </Link>
          </li>
        ))}
      </ul>

      <motion.div
        aria-hidden="true"
        style={{ x, y }}
        className="pointer-events-none absolute top-0 left-0 hidden [@media(hover:hover)]:md:block"
      >
        <div className="relative aspect-3/4 w-[19vw] -translate-x-1/2 -translate-y-1/2">
          <AnimatePresence>
            {current && (
              <motion.div
                key={current.style}
                initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
                animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
                transition={{ duration: 0.55, ease: [0.76, 0, 0.18, 1] }}
                className="absolute inset-0"
              >
                <Photo shot={current.shot} ratio="3:4" alt="" sizes="19vw" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}

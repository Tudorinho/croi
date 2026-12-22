"use client";

import { motion } from "motion/react";
import Link from "next/link";
import type { Fit } from "@/data/products";

const notes: Record<Fit, string> = {
  loose: "Lots of room. Take your usual size for the full effect, or one down for less.",
  regular: "Follows the body without touching it. Take your usual size.",
  slim: "Close to the body. Between two sizes, take the larger one.",
};

/** Shows where the garment sits between loose and slim, in letters cut to match. */
export function FitScale({ fit }: { fit: Fit }) {
  return (
    <div className="mt-7 bg-white p-5">
      <p className="sr-only">Cut: {fit}</p>
      <ul className="flex items-baseline justify-between text-2xl sm:text-3xl">
        {(Object.keys(notes) as Fit[]).map((option) => (
          <li key={option} className="relative pb-2">
            <Link
              href={`/shop/?fit=${option}`}
              aria-label={`See everything cut ${option}`}
              className={`cut capitalize cut-${option} ${option === "slim" ? "text-[1.35em]" : ""} ${option === fit ? "" : "text-oxblood/65 hover:text-oxblood"}`}
            >
              {option}
            </Link>
            {option === fit && (
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.5, duration: 0.7, ease: [0.76, 0, 0.18, 1] }}
                className="absolute inset-x-0 bottom-0 h-1 origin-left bg-chalk"
              />
            )}
          </li>
        ))}
      </ul>
      <p className="mt-3">{notes[fit]}</p>
    </div>
  );
}

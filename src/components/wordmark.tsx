"use client";

import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "motion/react";
import type { PointerEvent } from "react";

const LETTERS = ["C", "r", "o", "i"];

/**
 * The name, set across the whole page. Letters open up near the pointer and the
 * others tighten to make room, so the word always keeps the same width.
 */
export function StretchWordmark() {
  const pointer = useMotionValue(0.5);
  const strength = useMotionValue(0);
  const x = useSpring(pointer, { stiffness: 120, damping: 20 });
  const pull = useSpring(strength, { stiffness: 120, damping: 20 });

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    pointer.set((event.clientX - box.left) / box.width);
    strength.set(1);
  };

  return (
    <div
      aria-hidden="true"
      onPointerMove={onPointerMove}
      onPointerLeave={() => strength.set(0)}
      className="cut flex justify-center overflow-hidden pt-[0.04em] text-[38vw] leading-[0.92] tracking-normal whitespace-nowrap select-none"
    >
      {LETTERS.map((letter, index) => (
        <Letter key={letter} letter={letter} index={index} x={x} pull={pull} />
      ))}
    </div>
  );
}

type LetterProps = { letter: string; index: number; x: MotionValue<number>; pull: MotionValue<number> };

function Letter({ letter, index, x, pull }: LetterProps) {
  const fontStretch = useTransform([x, pull], ([at, strength]: number[]) => {
    const weights = LETTERS.map((_, i) => Math.exp(-(((i + 0.5) / LETTERS.length - at) ** 2) / 0.05));
    const mean = weights.reduce((sum, weight) => sum + weight, 0) / weights.length;
    const width = 100 + (weights[index] - mean) * 75 * strength;
    return `${Math.min(150, Math.max(50, width)).toFixed(1)}%`;
  });

  return (
    <motion.span style={{ fontStretch }} className="transition-none">
      {letter}
    </motion.span>
  );
}

/** The small one in the header: tight at rest, wide on hover. */
export function Wordmark() {
  return (
    <span className="cut cut-regular text-[1.75rem] group-hover/logo:font-stretch-150% group-focus-visible/logo:font-stretch-150%">
      Croi
    </span>
  );
}

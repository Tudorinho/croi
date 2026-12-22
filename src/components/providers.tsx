"use client";

import { MotionConfig, useReducedMotion } from "motion/react";
import { ReactLenis, useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { useBag } from "@/store/bag";
import { useSaved } from "@/store/saved";
import { useUi } from "@/store/ui";

export function Providers({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    void useBag.persist.rehydrate();
    void useSaved.persist.rehydrate();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis root options={{ lerp: 0.14, anchors: true, smoothWheel: !reducedMotion }} />
      <ScrollGuard />
      {children}
      <LiveRegion />
    </MotionConfig>
  );
}

/** Pauses smooth scrolling behind an open panel and closes panels on navigation. */
function ScrollGuard() {
  const lenis = useLenis();
  const pathname = usePathname();
  const isOpen = useUi((state) => state.panel !== null);
  const close = useUi((state) => state.close);

  useEffect(() => {
    if (isOpen) lenis?.stop();
    else lenis?.start();
  }, [isOpen, lenis]);

  useEffect(() => close(), [pathname, close]);

  return null;
}

function LiveRegion() {
  const message = useUi((state) => state.message);
  return (
    <div role="status" className="sr-only">
      {message}
    </div>
  );
}

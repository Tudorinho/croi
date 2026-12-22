"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BagIcon, HeartIcon, MenuIcon, SearchIcon } from "@/components/icons";
import { Wordmark } from "@/components/wordmark";
import { countItems, useBag } from "@/store/bag";
import { useSaved } from "@/store/saved";
import { useUi } from "@/store/ui";

export const navigation = [
  { href: "/women/", label: "Women" },
  { href: "/men/", label: "Men" },
  { href: "/shoes-and-bags/", label: "Shoes and bags" },
  { href: "/new/", label: "New in" },
  { href: "/sale/", label: "Sale" },
];

export function Header() {
  const pathname = usePathname();
  const open = useUi((state) => state.open);
  const count = useBag((state) => countItems(state.lines));
  const savedCount = useSaved((state) => state.slugs.length);
  const [isHidden, setIsHidden] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const delta = y - (scrollY.getPrevious() ?? 0);
    if (y < 120) setIsHidden(false);
    else if (Math.abs(delta) > 4) setIsHidden(delta > 0);
  });

  // Something just landed in the bag: make sure the bag can be seen.
  const [lastCount, setLastCount] = useState(count);
  if (count !== lastCount) {
    setLastCount(count);
    setIsHidden(false);
  }

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const isTyping = (event.target as HTMLElement).closest("input, textarea, select");
      const isShortcut = event.key === "/" || (event.key === "k" && (event.metaKey || event.ctrlKey));
      if (!isShortcut || isTyping || useUi.getState().panel) return;
      event.preventDefault();
      open("search");
    };
    addEventListener("keydown", onKeyDown);
    return () => removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className={`sticky top-0 z-40 bg-studio transition-transform duration-500 ease-cut focus-within:translate-y-0 ${
        isHidden ? "-translate-y-full" : ""
      }`}
    >
      <div className="gutter grid h-(--header) grid-cols-[1fr_auto_1fr] items-center">
        <nav aria-label="Main" className="hidden gap-6 lg:flex">
          {navigation.map(({ href, label }) => {
            const isCurrent = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                aria-current={isCurrent ? "page" : undefined}
                className="group/nav relative py-2 font-medium"
              >
                {label}
                <span
                  className={`absolute inset-x-0 bottom-1 h-0.5 origin-left bg-current transition-transform duration-400 ease-cut group-hover/nav:scale-x-100 ${
                    isCurrent ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>
        <button type="button" onClick={() => open("menu")} aria-label="Open menu" className="-ml-2 w-fit p-2 lg:hidden">
          <MenuIcon />
        </button>

        <Link href="/" aria-label="Croi, home" className="group/logo flex w-32 justify-center">
          <Wordmark />
        </Link>

        <div className="-mr-2 flex justify-end">
          <button type="button" onClick={() => open("search")} aria-label="Search" className="p-2">
            <SearchIcon />
          </button>
          <Link
            href="/saved/"
            aria-label={`Saved, ${savedCount} ${savedCount === 1 ? "item" : "items"}`}
            className="hidden p-2 xs:block"
          >
            <HeartIcon filled={savedCount > 0} />
          </Link>
          <button
            type="button"
            onClick={() => open("bag")}
            aria-label={`Bag, ${count} ${count === 1 ? "item" : "items"}`}
            data-bag-target
            className="relative p-2"
          >
            <BagIcon />
            <AnimatePresence>
              {count > 0 && (
                <motion.span
                  key={count}
                  initial={{ scale: 0.3 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0, position: "absolute" }}
                  transition={{ type: "spring", stiffness: 500, damping: 16 }}
                  className="absolute top-0.5 right-0 grid h-[1.15rem] min-w-[1.15rem] place-items-center rounded-full bg-chalk px-1 text-xs font-bold tabular-nums"
                >
                  {count}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>
    </header>
  );
}

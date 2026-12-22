"use client";

import Link from "next/link";
import { navigation } from "@/components/header";
import { Sheet } from "@/components/sheet";
import { useUi } from "@/store/ui";

const cuts = ["cut-loose", "cut-regular", "cut-slim", "cut-regular", "cut-loose"];

export function Menu() {
  const { panel, close } = useUi();

  return (
    <Sheet open={panel === "menu"} onClose={close} title="Menu" side="left">
      <nav aria-label="Menu" className="flex flex-1 flex-col justify-between overflow-y-auto px-5 pt-4 pb-8">
        <ul className="space-y-4">
          {navigation.map(({ href, label }, index) => (
            <li key={href}>
              <Link href={href} onClick={close} className={`cut block text-[2.6rem] ${cuts[index]}`}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="space-y-1 text-lg font-medium">
          {[
            { href: "/saved/", label: "Saved" },
            { href: "/about/", label: "About this project" },
            { href: "/credits/", label: "Photo credits" },
          ].map(({ href, label }) => (
            <li key={href}>
              <Link href={href} onClick={close} className="block py-2">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </Sheet>
  );
}

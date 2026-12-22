import Link from "next/link";
import { Photo } from "@/components/photo";
import type { Shot } from "@/lib/photos";

const doors: { href: string; label: string; alt: string; shot: Shot }[] = [
  {
    href: "/women/",
    label: "Women",
    alt: "Two women in cropped jackets and flared trousers",
    shot: { photo: "pair", y: 0.4 },
  },
  { href: "/men/", label: "Men", alt: "Brown varsity jacket worn with a tie", shot: { photo: "varsity1", y: 0.4 } },
];

export function Doors() {
  return (
    <section className="gutter py-24 lg:py-36">
      <h2 className="cut max-w-5xl text-[clamp(2rem,5vw,4.75rem)] text-balance">
        The same wardrobe for the street, the week and the wedding.
      </h2>
      <div className="mt-12 grid gap-2 md:grid-cols-2">
        {doors.map(({ href, label, alt, shot }) => (
          <Link key={href} href={href} className="group/door block">
            <div className="reveal relative aspect-4/5 overflow-hidden">
              <Photo
                shot={shot}
                ratio="4:5"
                alt={alt}
                sizes="(min-width: 48rem) 50vw, 100vw"
                className="transition-transform duration-1000 ease-settle group-hover/door:scale-[1.04]"
              />
            </div>
            <span className="cut cut-slim mt-3 block text-[clamp(3rem,8vw,7.5rem)] group-hover/door:font-stretch-150% group-focus-visible/door:font-stretch-150%">
              {label}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

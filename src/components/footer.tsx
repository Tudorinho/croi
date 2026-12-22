import Link from "next/link";
import { StretchWordmark } from "@/components/wordmark";

const columns = [
  {
    title: "Shop",
    links: [
      { href: "/women/", label: "Women" },
      { href: "/men/", label: "Men" },
      { href: "/shoes-and-bags/", label: "Shoes and bags" },
      { href: "/new/", label: "New in" },
      { href: "/sale/", label: "Sale" },
    ],
  },
  {
    title: "By cut",
    links: [
      { href: "/shop/?fit=loose", label: "Loose" },
      { href: "/shop/?fit=regular", label: "Regular" },
      { href: "/shop/?fit=slim", label: "Slim" },
    ],
  },
  {
    title: "Project",
    links: [
      { href: "/about/", label: "About this project" },
      { href: "/credits/", label: "Photo credits" },
      { href: "https://github.com/Tudorinho", label: "GitHub" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="overflow-hidden bg-oxblood text-white">
      <div className="gutter grid gap-12 pt-16 pb-14 lg:grid-cols-2">
        <p className="cut max-w-md text-[clamp(1.6rem,3vw,2.6rem)] text-balance">
          Croi is Romanian for the cut of a garment.
        </p>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {columns.map(({ title, links }) => (
            <div key={title}>
              <h2 className="font-semibold text-chalk">{title}</h2>
              <ul className="mt-3 space-y-1">
                {links.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="inline-block py-1 decoration-chalk decoration-2 underline-offset-4 hover:underline"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <p className="gutter pb-10 text-white/75">
        A portfolio project by Dan Tudor. The brand is invented and nothing here is for sale.
      </p>
      <div className="text-chalk">
        <StretchWordmark />
      </div>
    </footer>
  );
}

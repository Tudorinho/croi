import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/button";
import { Page } from "@/components/page";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "About this project",
  description: "How the Croi demo store is built: Next.js, React, TypeScript and no database.",
};

const parts = [
  {
    title: "The idea",
    text: "“Croi” is Romanian for the cut of a garment. Every product is loose, regular or slim, and its name is set in a variable font stretched to the same cut. The width of the letters is information, not decoration.",
  },
  {
    title: "The build",
    text: "Next.js exports every page as static HTML, which GitHub Pages serves. React’s View Transitions grow a photo from the grid into the product page. Motion handles scroll-driven and layout animation, and Tailwind CSS the styling.",
  },
  {
    title: "The data",
    text: "There is no database and no server. Products live in one typed file, filters live in the address bar, and the bag and saved items stay in your browser. Details typed at checkout are never stored or sent.",
  },
  {
    title: "The details",
    text: "Everything works with a keyboard, and all motion switches off when your system asks for less of it. The store logic has unit tests, and a browser test buys a jacket from start to finish.",
  },
];

export default function AboutPage() {
  return (
    <Page className="gutter pt-8 pb-24 lg:pt-14">
      <h1 className="cut max-w-6xl text-[clamp(2.5rem,7.5vw,7.5rem)] leading-[0.88] text-balance">
        A clothing store that sells nothing
      </h1>
      <p className="mt-8 max-w-2xl text-xl">
        Croi is a portfolio project by Dan Tudor: a complete storefront with {products.length} products, search,
        filters, a bag and a checkout. The brand and the products are invented.
      </p>
      <div className="mt-16 grid gap-x-10 gap-y-12 md:grid-cols-2">
        {parts.map(({ title, text }) => (
          <section key={title}>
            <h2 className="cut text-2xl">{title}</h2>
            <p className="mt-3 max-w-prose text-lg">{text}</p>
          </section>
        ))}
      </div>
      <div className="mt-16 flex flex-wrap gap-2">
        <ButtonLink href="https://github.com/Tudorinho">See Dan’s GitHub</ButtonLink>
        <ButtonLink href="/shop/" variant="outline">
          Shop everything
        </ButtonLink>
      </div>
      <p className="mt-10">
        The photos come from Unsplash. Every photographer is listed in the{" "}
        <Link href="/credits/" className="underline underline-offset-4">
          photo credits
        </Link>
        .
      </p>
    </Page>
  );
}

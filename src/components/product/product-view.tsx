"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { Button } from "@/components/button";
import { CheckIcon, PlusIcon } from "@/components/icons";
import { Price } from "@/components/price";
import { FitScale } from "@/components/product/fit-scale";
import { Gallery } from "@/components/product/gallery";
import { SizeGuide } from "@/components/product/size-guide";
import { SaveButton } from "@/components/save-button";
import { useAddToBag } from "@/components/use-add-to-bag";
import type { Product } from "@/data/products";
import { creditUrl, photos } from "@/lib/photos";
import { FREE_DELIVERY_FROM, formatPrice } from "@/lib/pricing";
import { useUi } from "@/store/ui";

export function ProductView({ product }: { product: Product }) {
  const hasOneSize = product.sizes.length === 1;
  const gallery = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<string | null>(hasOneSize ? product.sizes[0] : null);
  const [needsSize, setNeedsSize] = useState(false);
  const [added, setAdded] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const addToBag = useAddToBag();
  const openPanel = useUi((state) => state.open);

  const submit = () => {
    if (added) return openPanel("bag");
    if (!size) return setNeedsSize(true);
    addToBag(product, size, gallery.current?.querySelector("li"));
    setAdded(true);
  };

  return (
    <div className="gutter grid gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(22rem,1fr)] xl:gap-x-16">
      <Gallery ref={gallery} product={product} />

      <div className="lg:sticky lg:top-20 lg:self-start lg:pb-10">
        <div className="flex items-start justify-between gap-4">
          <h1 className={`cut text-[clamp(2rem,3.6vw,3.5rem)] text-balance cut-${product.fit ?? "regular"}`}>
            {product.name}
          </h1>
          <SaveButton product={product} className="-mt-1 -mr-2 shrink-0" />
        </div>
        <Price product={product} className="mt-4 text-xl" />
        <p className="mt-5 max-w-prose text-lg">{product.description}</p>

        {product.fit && <FitScale fit={product.fit} />}

        <p className="mt-7 flex items-center gap-2">
          <span
            className="size-5 rounded-full ring-1 ring-oxblood/20"
            style={{ backgroundColor: product.colour.hex }}
          />
          <span className="font-semibold">Colour</span> {product.colour.name}
        </p>

        {!hasOneSize && (
          <fieldset className="mt-6" aria-describedby={needsSize ? "size-error" : undefined}>
            <legend className="sr-only">Size</legend>
            <div className="mb-3 flex justify-between">
              <span aria-hidden="true" className="font-semibold">
                Size
              </span>
              <button type="button" onClick={() => setIsGuideOpen(true)} className="underline underline-offset-4">
                Size guide
              </button>
            </div>
            <motion.div
              animate={needsSize ? { x: [0, -8, 8, -5, 5, 0] } : { x: 0 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-5 gap-1.5"
            >
              {product.sizes.map((option) => {
                const isSoldOut = product.soldOut?.includes(option);
                return (
                  <label
                    key={option}
                    className="relative grid h-12 place-items-center bg-white font-semibold transition-colors duration-300 hover:not-has-checked:bg-chalk has-checked:bg-oxblood has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-oxblood has-disabled:pointer-events-none has-disabled:bg-transparent has-disabled:font-normal has-disabled:text-oxblood-soft has-disabled:line-through"
                  >
                    <input
                      type="radio"
                      name="size"
                      value={option}
                      disabled={isSoldOut}
                      checked={size === option}
                      onChange={() => {
                        setSize(option);
                        setNeedsSize(false);
                        setAdded(false);
                      }}
                      className="absolute inset-0 appearance-none outline-none"
                    />
                    {option}
                    {isSoldOut && <span className="sr-only">, sold out</span>}
                  </label>
                );
              })}
            </motion.div>
            {needsSize && (
              <p id="size-error" role="alert" className="mt-3 font-semibold">
                Choose a size first.
              </p>
            )}
          </fieldset>
        )}

        <div className="sticky bottom-0 z-20 -mx-4 mt-6 bg-studio px-4 py-3 lg:static lg:mx-0 lg:p-0">
          <Button onClick={submit} className="h-14 w-full text-lg">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={String(added)}
                initial={{ y: "120%" }}
                animate={{ y: 0 }}
                exit={{ y: "-120%" }}
                transition={{ duration: 0.45, ease: [0.76, 0, 0.18, 1] }}
                className="flex items-center gap-2"
              >
                {added ? (
                  <>
                    <CheckIcon /> Added, view bag
                  </>
                ) : (
                  "Add to bag"
                )}
              </motion.span>
            </AnimatePresence>
          </Button>
        </div>

        <div className="mt-8">
          <Fold title="Details" open>
            <ul className="list-disc space-y-1 pl-5">
              {product.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </Fold>
          <Fold title="Care">{product.care}</Fold>
          <Fold title="Delivery and returns">
            Standard delivery takes 2 to 4 working days and is free from {formatPrice(FREE_DELIVERY_FROM)}. Returns are
            free for 30 days. This is a demo store, so nothing is actually shipped.
          </Fold>
        </div>
        <Credits product={product} />
      </div>

      {!hasOneSize && <SizeGuide open={isGuideOpen} onClose={() => setIsGuideOpen(false)} product={product} />}
    </div>
  );
}

function Fold({ title, open, children }: { title: string; open?: boolean; children: React.ReactNode }) {
  return (
    <details open={open} className="fold group/fold border-t border-oxblood/20 last:border-b">
      <summary className="flex list-none items-center justify-between py-4 font-semibold [&::-webkit-details-marker]:hidden">
        {title}
        <span className="transition-transform duration-400 ease-settle group-open/fold:rotate-45">
          <PlusIcon />
        </span>
      </summary>
      <div className="max-w-prose pb-5">{children}</div>
    </details>
  );
}

function Credits({ product }: { product: Product }) {
  const used = [...new Map(product.shots.map(({ photo }) => [photos[photo].photographer, photos[photo]])).values()];

  return (
    <p className="mt-5 text-sm text-oxblood-soft">
      Photos by{" "}
      {used.map(({ photographer, profile }, index) => (
        <span key={photographer}>
          {index > 0 && ", "}
          <a href={creditUrl(profile)} className="underline underline-offset-2">
            {photographer}
          </a>
        </span>
      ))}{" "}
      on{" "}
      <a href={creditUrl("https://unsplash.com/")} className="underline underline-offset-2">
        Unsplash
      </a>
    </p>
  );
}

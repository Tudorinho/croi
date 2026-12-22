"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { ButtonLink } from "@/components/button";
import { MinusIcon, PlusIcon } from "@/components/icons";
import { Photo } from "@/components/photo";
import { Sheet } from "@/components/sheet";
import { getProduct } from "@/lib/catalog";
import { formatPrice, FREE_DELIVERY_FROM, subtotal } from "@/lib/pricing";
import { countItems, MAX_QUANTITY, useBag, type BagLine } from "@/store/bag";
import { useUi } from "@/store/ui";

export function BagPanel() {
  const { panel, close } = useUi();
  const lines = useBag((state) => state.lines);
  const total = subtotal(lines);

  return (
    <Sheet
      open={panel === "bag"}
      onClose={close}
      title="Bag"
      aside={lines.length > 0 && <span className="ml-2 font-normal tabular-nums">{countItems(lines)}</span>}
    >
      {lines.length === 0 ? (
        <div className="flex flex-1 flex-col justify-end gap-6 p-5 pb-8">
          <p className="cut cut-loose text-4xl">Your bag is empty</p>
          <p className="max-w-xs">Pick a size on any product and it lands here.</p>
          <div className="flex flex-wrap gap-2">
            <ButtonLink href="/women/" onClick={close}>
              Shop women
            </ButtonLink>
            <ButtonLink href="/men/" onClick={close}>
              Shop men
            </ButtonLink>
          </div>
        </div>
      ) : (
        <>
          <DeliveryProgress total={total} />
          <ul className="flex-1 overflow-y-auto px-5">
            <AnimatePresence initial={false}>
              {lines.map((line) => (
                <Line key={`${line.slug}-${line.size}`} line={line} onNavigate={close} />
              ))}
            </AnimatePresence>
          </ul>
          <div className="space-y-4 bg-white p-5">
            <p className="flex justify-between text-lg font-semibold">
              Subtotal <span className="tabular-nums">{formatPrice(total)}</span>
            </p>
            <ButtonLink href="/checkout/" onClick={close} className="w-full">
              Go to checkout
            </ButtonLink>
          </div>
        </>
      )}
    </Sheet>
  );
}

function DeliveryProgress({ total }: { total: number }) {
  const missing = Math.max(0, FREE_DELIVERY_FROM - total);

  return (
    <div className="px-5 pb-5">
      <p>{missing > 0 ? `${formatPrice(missing)} more for free delivery` : "Your delivery is free"}</p>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white">
        <motion.div
          className="h-full origin-left bg-oxblood"
          initial={false}
          animate={{ scaleX: Math.min(1, total / FREE_DELIVERY_FROM) }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.18, 1] }}
        />
      </div>
    </div>
  );
}

function Line({ line, onNavigate }: { line: BagLine; onNavigate: () => void }) {
  const { setQuantity, remove } = useBag();
  const product = getProduct(line.slug);
  if (!product) return null;

  return (
    <motion.li
      layout
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0, x: 60 }}
      transition={{ duration: 0.4, ease: [0.76, 0, 0.18, 1] }}
      className="overflow-hidden"
    >
      <div className="flex gap-4 pb-5">
        <Link
          href={`/product/${product.slug}/`}
          onClick={onNavigate}
          tabIndex={-1}
          aria-hidden="true"
          className="relative aspect-3/4 w-24 shrink-0"
        >
          <Photo shot={product.shots[0]} ratio="3:4" sizes="96px" alt="" />
        </Link>
        <div className="flex flex-1 flex-col">
          <div className="flex justify-between gap-3">
            <Link href={`/product/${product.slug}/`} onClick={onNavigate} className="font-semibold">
              {product.name}
            </Link>
            <span className="tabular-nums">{formatPrice(product.price * line.quantity)}</span>
          </div>
          <p className="text-oxblood-soft">
            {product.colour.name}, {line.size}
          </p>
          <div className="mt-auto flex items-center justify-between">
            <div className="-ml-2 flex items-center">
              <button
                type="button"
                aria-label={`One less ${product.name}`}
                onClick={() => setQuantity(line.slug, line.size, line.quantity - 1)}
                className="p-2"
              >
                <MinusIcon />
              </button>
              <span className="w-6 text-center font-semibold tabular-nums">{line.quantity}</span>
              <button
                type="button"
                aria-label={`One more ${product.name}`}
                disabled={line.quantity >= MAX_QUANTITY}
                onClick={() => setQuantity(line.slug, line.size, line.quantity + 1)}
                className="p-2 disabled:opacity-40"
              >
                <PlusIcon />
              </button>
            </div>
            <button
              type="button"
              aria-label={`Remove ${product.name}, ${line.size}`}
              onClick={() => remove(line.slug, line.size)}
              className="py-2 underline underline-offset-4"
            >
              Remove
            </button>
          </div>
        </div>
      </div>
    </motion.li>
  );
}

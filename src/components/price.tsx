import type { Product } from "@/data/products";
import { formatPrice } from "@/lib/pricing";

export function Price({ product, className = "" }: { product: Product; className?: string }) {
  if (!product.was) return <p className={`tabular-nums ${className}`}>{formatPrice(product.price)}</p>;

  return (
    <p className={`flex items-center gap-2 tabular-nums ${className}`}>
      <span className="sr-only">Now</span>
      <span className="bg-chalk px-1.5 font-semibold">{formatPrice(product.price)}</span>
      <span className="sr-only">, was</span>
      <s className="text-oxblood-soft">{formatPrice(product.was)}</s>
    </p>
  );
}

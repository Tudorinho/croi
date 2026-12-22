import { Photo } from "@/components/photo";
import { getProduct } from "@/lib/catalog";
import { formatPrice } from "@/lib/pricing";
import type { BagLine } from "@/store/bag";

export function OrderLines({ lines }: { lines: BagLine[] }) {
  return (
    <ul className="space-y-4">
      {lines.map(({ slug, size, quantity }) => {
        const product = getProduct(slug);
        if (!product) return null;
        return (
          <li key={`${slug}-${size}`} className="flex gap-4">
            <span className="relative aspect-3/4 w-16 shrink-0">
              <Photo shot={product.shots[0]} ratio="3:4" sizes="64px" alt="" />
            </span>
            <span className="flex-1">
              <span className="block font-semibold">{product.name}</span>
              {size}, {quantity} {quantity === 1 ? "piece" : "pieces"}
            </span>
            <span className="tabular-nums">{formatPrice(product.price * quantity)}</span>
          </li>
        );
      })}
    </ul>
  );
}

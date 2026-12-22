import type { BagLine } from "@/store/bag";
import { getProduct } from "@/lib/catalog";

export const FREE_DELIVERY_FROM = 80;

export type DeliveryMethod = "standard" | "express";
export const deliveryMethods: { value: DeliveryMethod; label: string; detail: string; price: number }[] = [
  { value: "standard", label: "Standard", detail: "2 to 4 working days", price: 5 },
  { value: "express", label: "Express", detail: "Next working day", price: 12 },
];

const formatter = new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

export function formatPrice(amount: number): string {
  return formatter.format(amount);
}

export function subtotal(lines: BagLine[]): number {
  return lines.reduce((total, line) => total + (getProduct(line.slug)?.price ?? 0) * line.quantity, 0);
}

export function deliveryPrice(amount: number, method: DeliveryMethod): number {
  const price = deliveryMethods.find(({ value }) => value === method)?.price ?? 0;
  return method === "standard" && amount >= FREE_DELIVERY_FROM ? 0 : price;
}

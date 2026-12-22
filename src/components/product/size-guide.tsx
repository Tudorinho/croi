"use client";

import { Sheet } from "@/components/sheet";
import type { Product } from "@/data/products";

type Table = { head: string[]; rows: string[][] };

const women: Table = {
  head: ["Size", "Chest", "Waist", "Hips"],
  rows: [
    ["XS", "80", "62", "88"],
    ["S", "84", "66", "92"],
    ["M", "88", "70", "96"],
    ["L", "94", "76", "102"],
    ["XL", "100", "82", "108"],
  ],
};
const men: Table = {
  head: ["Size", "Chest", "Waist", "Hips"],
  rows: [
    ["S", "92", "76", "92"],
    ["M", "98", "82", "98"],
    ["L", "104", "88", "104"],
    ["XL", "110", "94", "110"],
    ["XXL", "116", "100", "116"],
  ],
};
const shoes: Table = {
  head: ["Size", "Foot length"],
  rows: ["24", "24.7", "25.3", "26", "26.7", "27.3", "28", "28.7"].map((length, index) => [String(38 + index), length]),
};

/** Trouser sizes are waist measurements in inches. */
function waistTable(sizes: string[]): Table {
  return { head: ["Size", "Waist"], rows: sizes.map((size) => [size, String(Math.round(Number(size) * 2.54))]) };
}

function tableFor(product: Product): Table {
  if (product.category === "Shoes") return shoes;
  if (/^\d+$/.test(product.sizes[0])) return waistTable(product.sizes);
  return product.department === "women" ? women : men;
}

export function SizeGuide({ open, onClose, product }: { open: boolean; onClose: () => void; product: Product }) {
  const { head, rows } = tableFor(product);

  return (
    <Sheet open={open} onClose={onClose} title="Size guide">
      <div className="overflow-y-auto px-5 pb-8">
        <p>Body measurements in centimetres.</p>
        <table className="mt-5 w-full text-left tabular-nums">
          <thead>
            <tr>
              {head.map((cell) => (
                <th key={cell} scope="col" className="pb-3 font-semibold">
                  {cell}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([size, ...cells]) => (
              <tr key={size} className="odd:bg-white">
                <th scope="row" className="p-3 font-semibold">
                  {size}
                </th>
                {cells.map((cell, index) => (
                  <td key={index} className="py-3">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Sheet>
  );
}

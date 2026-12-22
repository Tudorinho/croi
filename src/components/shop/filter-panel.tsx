"use client";

import type { ReactNode } from "react";
import { Button } from "@/components/button";
import { Sheet } from "@/components/sheet";
import type { ColourFamily } from "@/data/products";
import { SORTS, toggleFilter, type FilterKey, type FilterOptions, type Filters } from "@/lib/catalog";

const swatches: Record<ColourFamily, string> = {
  Black: "#1b1b1d",
  White: "#ffffff",
  Grey: "#a3a6ab",
  Brown: "#5b3d2e",
  Beige: "#cdb596",
  Blue: "#4d6f98",
  Green: "#5f7360",
  Pink: "#e386b4",
  Orange: "#c4622f",
};

type FilterPanelProps = {
  open: boolean;
  onClose: () => void;
  options: FilterOptions;
  filters: Filters;
  onChange: (filters: Filters) => void;
  onClear: () => void;
  total: number;
};

export function FilterPanel({ open, onClose, options, filters, onChange, onClear, total }: FilterPanelProps) {
  const toggle = (key: FilterKey, value: string) => onChange(toggleFilter(filters, key, value));

  return (
    <Sheet open={open} onClose={onClose} title="Filter and sort">
      <div className="flex-1 space-y-8 overflow-y-auto px-5 pb-8">
        <fieldset>
          <legend className="mb-3 font-semibold">Sort by</legend>
          {SORTS.map(({ value, label }) => (
            <label key={value} className="flex items-center gap-3 py-2">
              <input
                type="radio"
                name="sort"
                checked={filters.sort === value}
                onChange={() => onChange({ ...filters, sort: value })}
                className="size-5 accent-oxblood"
              />
              {label}
            </label>
          ))}
        </fieldset>

        {options.fit.length > 0 && (
          <Group title="Cut">
            {options.fit.map((fit) => (
              <Option key={fit} pressed={filters.fit.includes(fit)} onClick={() => toggle("fit", fit)}>
                <span className={`cut capitalize cut-${fit}`}>{fit}</span>
              </Option>
            ))}
          </Group>
        )}

        <Group title="Style">
          {options.style.map((style) => (
            <Option key={style} pressed={filters.style.includes(style)} onClick={() => toggle("style", style)}>
              <span className="capitalize">{style}</span>
            </Option>
          ))}
        </Group>

        <Group title="Colour">
          {options.colour.map((colour) => (
            <Option key={colour} pressed={filters.colour.includes(colour)} onClick={() => toggle("colour", colour)}>
              <span
                className="-ml-1 size-5 rounded-full ring-1 ring-oxblood/20"
                style={{ backgroundColor: swatches[colour] }}
              />
              {colour}
            </Option>
          ))}
        </Group>

        <Group title="Size">
          {options.size.map((size) => (
            <Option key={size} pressed={filters.size.includes(size)} onClick={() => toggle("size", size)}>
              {size}
            </Option>
          ))}
        </Group>
      </div>

      <div className="flex gap-2 bg-white p-5">
        <Button variant="outline" onClick={onClear}>
          Clear
        </Button>
        <Button onClick={onClose} className="flex-1">
          Show {total} {total === 1 ? "product" : "products"}
        </Button>
      </div>
    </Sheet>
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div role="group" aria-label={title}>
      <h3 className="mb-3 font-semibold">{title}</h3>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function Option({ pressed, onClick, children }: { pressed: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className="flex h-11 items-center gap-2 rounded-full bg-white px-4 font-medium transition-colors duration-300 not-aria-pressed:hover:bg-chalk aria-pressed:bg-oxblood aria-pressed:text-white"
    >
      {children}
    </button>
  );
}

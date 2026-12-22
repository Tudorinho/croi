import { products, type ColourFamily, type Fit, type Product, type Style } from "@/data/products";

export type Sort = "featured" | "price-asc" | "price-desc";

export type Filters = {
  category: string[];
  fit: string[];
  style: string[];
  colour: string[];
  size: string[];
  sort: Sort;
};

export type FilterKey = Exclude<keyof Filters, "sort">;

export const FILTER_KEYS: FilterKey[] = ["category", "fit", "style", "colour", "size"];
export const FITS: Fit[] = ["loose", "regular", "slim"];
export const STYLES: Style[] = ["street", "casual", "tailored"];
export const SORTS: { value: Sort; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price, low to high" },
  { value: "price-desc", label: "Price, high to low" },
];

export type Collection = { slug: string; title: string; intro: string; includes: (product: Product) => boolean };

export const collections: Collection[] = [
  {
    slug: "women",
    title: "Women",
    intro: "Jackets, denim and tailoring, from two sizes too big to just close enough.",
    includes: (product) => product.department === "women",
  },
  {
    slug: "men",
    title: "Men",
    intro: "Hoodies for the week, suits for the weekend, or the other way round.",
    includes: (product) => product.department === "men",
  },
  {
    slug: "shoes-and-bags",
    title: "Shoes and bags",
    intro: "Flat soles and small bags. Shoes come in unisex sizing.",
    includes: (product) => product.department === "accessories",
  },
  {
    slug: "new",
    title: "New in",
    intro: "The latest pieces across women, men, shoes and bags.",
    includes: (product) => Boolean(product.isNew),
  },
  {
    slug: "sale",
    title: "Sale",
    intro: "Last sizes at a lower price.",
    includes: (product) => product.was !== undefined,
  },
  { slug: "shop", title: "Everything", intro: "The whole collection in one place.", includes: () => true },
];

export function getCollection(slug: string): Collection | undefined {
  return collections.find((collection) => collection.slug === slug);
}

const bySlug = new Map(products.map((product) => [product.slug, product]));

export function getProduct(slug: string): Product | undefined {
  return bySlug.get(slug);
}

export function getProducts(slugs: string[]): Product[] {
  return slugs.flatMap((slug) => bySlug.get(slug) ?? []);
}

/** Reads filters from the address bar; unknown sort values fall back to the default order. */
export function parseFilters(params: URLSearchParams): Filters {
  const list = (key: FilterKey) => params.get(key)?.split(",").filter(Boolean) ?? [];
  const sort = SORTS.find(({ value }) => value === params.get("sort"))?.value ?? "featured";

  return {
    category: list("category"),
    fit: list("fit"),
    style: list("style"),
    colour: list("colour"),
    size: list("size"),
    sort,
  };
}

export function filtersToQuery(filters: Filters): string {
  const params = new URLSearchParams();
  for (const key of FILTER_KEYS) {
    if (filters[key].length > 0) params.set(key, filters[key].join(","));
  }
  if (filters.sort !== "featured") params.set("sort", filters.sort);
  const query = params.toString();
  return query ? `?${query}` : "";
}

export function countFilters(filters: Filters): number {
  return FILTER_KEYS.reduce((total, key) => total + filters[key].length, 0);
}

export function toggleFilter(filters: Filters, key: FilterKey, value: string): Filters {
  const current = filters[key];
  const next = current.includes(value) ? current.filter((entry) => entry !== value) : [...current, value];
  return { ...filters, [key]: next };
}

function availableSizes(product: Product): string[] {
  return product.sizes.filter((size) => !product.soldOut?.includes(size));
}

const matches: Record<FilterKey, (product: Product, values: string[]) => boolean> = {
  category: (product, values) => values.includes(product.category),
  fit: (product, values) => product.fit !== undefined && values.includes(product.fit),
  style: (product, values) => values.includes(product.style),
  colour: (product, values) => values.includes(product.colour.family),
  size: (product, values) => availableSizes(product).some((size) => values.includes(size)),
};

export function applyFilters(items: Product[], filters: Filters): Product[] {
  const active = FILTER_KEYS.filter((key) => filters[key].length > 0);
  const kept = items.filter((product) => active.every((key) => matches[key](product, filters[key])));

  if (filters.sort === "price-asc") return kept.sort((a, b) => a.price - b.price);
  if (filters.sort === "price-desc") return kept.sort((a, b) => b.price - a.price);
  return kept;
}

const LETTER_SIZES = ["One size", "XS", "S", "M", "L", "XL", "XXL"];

/** Letters first, then numbers in order. */
function sizeRank(size: string): number {
  const letter = LETTER_SIZES.indexOf(size);
  return letter === -1 ? LETTER_SIZES.length + Number(size) : letter;
}

export type FilterOptions = { category: string[]; colour: ColourFamily[]; size: string[]; fit: Fit[]; style: Style[] };

/** Only offers values that exist in the collection, so no filter leads straight to an empty page. */
export function getFilterOptions(items: Product[]): FilterOptions {
  const unique = <T>(values: T[]) => [...new Set(values)];

  return {
    category: unique(items.map((product) => product.category)),
    colour: unique(items.map((product) => product.colour.family)),
    size: unique(items.flatMap(availableSizes)).sort((a, b) => sizeRank(a) - sizeRank(b)),
    fit: FITS.filter((fit) => items.some((product) => product.fit === fit)),
    style: STYLES.filter((style) => items.some((product) => product.style === style)),
  };
}

export function searchProducts(query: string): Product[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];

  return products.filter((product) => {
    const text = [
      product.name,
      product.category,
      product.department,
      product.style,
      product.fit ?? "",
      product.colour.name,
      product.colour.family,
      ...product.details,
    ]
      .join(" ")
      .toLowerCase();
    return words.every((word) => new RegExp(`(^|[^a-z])${escapeRegExp(word)}`).test(text));
  });
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Same department first, then whatever shares the category or the style. */
export function relatedProducts(product: Product, exclude: string[], limit = 4): Product[] {
  const score = (other: Product) =>
    (other.category === product.category ? 3 : 0) +
    (other.style === product.style ? 1 : 0) +
    (other.fit === product.fit ? 1 : 0);

  return products
    .filter((other) => other.department === product.department && other.slug !== product.slug)
    .filter((other) => !exclude.includes(other.slug))
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit);
}

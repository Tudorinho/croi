import { describe, expect, it } from "vitest";
import { products } from "@/data/products";
import {
  applyFilters,
  collections,
  countFilters,
  filtersToQuery,
  getCollection,
  getFilterOptions,
  getProduct,
  parseFilters,
  relatedProducts,
  searchProducts,
  toggleFilter,
} from "@/lib/catalog";
import { photos } from "@/lib/photos";

const none = parseFilters(new URLSearchParams());

describe("catalogue data", () => {
  it("has unique slugs, real photos and working pairings", () => {
    expect(new Set(products.map(({ slug }) => slug)).size).toBe(products.length);
    for (const product of products) {
      expect(product.shots.length, product.slug).toBeGreaterThan(1);
      for (const shot of product.shots) expect(photos[shot.photo], product.slug).toBeDefined();
      for (const pair of product.pairs) expect(getProduct(pair), `${product.slug} -> ${pair}`).toBeDefined();
      expect(product.pairs).not.toContain(product.slug);
      for (const size of product.soldOut ?? []) expect(product.sizes).toContain(size);
      if (product.was) expect(product.was).toBeGreaterThan(product.price);
    }
  });

  it("fills every collection", () => {
    for (const collection of collections) {
      expect(products.filter(collection.includes).length, collection.slug).toBeGreaterThan(3);
    }
  });

  it("gives a cut to clothes only", () => {
    for (const product of products) expect(product.fit === undefined).toBe(product.department === "accessories");
  });
});

describe("filters", () => {
  it("survives a round trip through the address bar", () => {
    const filters = { ...none, fit: ["loose", "slim"], colour: ["Blue"], sort: "price-asc" as const };
    expect(parseFilters(new URLSearchParams(filtersToQuery(filters)))).toEqual(filters);
    expect(filtersToQuery(none)).toBe("");
  });

  it("ignores an unknown sort order", () => {
    expect(parseFilters(new URLSearchParams("sort=random")).sort).toBe("featured");
  });

  it("combines values inside a group with OR and groups with AND", () => {
    const result = applyFilters(products, { ...none, fit: ["loose", "slim"], style: ["street"] });
    expect(result.length).toBeGreaterThan(0);
    for (const product of result) {
      expect(["loose", "slim"]).toContain(product.fit);
      expect(product.style).toBe("street");
    }
  });

  it("does not match a size that is sold out", () => {
    const result = applyFilters(products, { ...none, size: ["XS"] });
    expect(result.map(({ slug }) => slug)).not.toContain("hangar-leather-bomber");
    expect(result.map(({ slug }) => slug)).toContain("plain-white-tee");
  });

  it("sorts by price without changing the source list", () => {
    const before = products.map(({ slug }) => slug);
    const prices = applyFilters(products, { ...none, sort: "price-desc" }).map(({ price }) => price);
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
    expect(products.map(({ slug }) => slug)).toEqual(before);
  });

  it("toggles and counts values", () => {
    const on = toggleFilter(none, "fit", "loose");
    expect(countFilters(on)).toBe(1);
    expect(countFilters(toggleFilter(on, "fit", "loose"))).toBe(0);
  });

  it("offers no cut for shoes and bags", () => {
    const items = products.filter(getCollection("shoes-and-bags")!.includes);
    expect(getFilterOptions(items).fit).toEqual([]);
  });
});

describe("search", () => {
  it("finds products by name, colour and detail, in any word order", () => {
    expect(searchProducts("leather bomber")[0].slug).toBe("hangar-leather-bomber");
    expect(searchProducts("bomber leather")[0].slug).toBe("hangar-leather-bomber");
    expect(searchProducts("cognac").map(({ slug }) => slug)).toEqual(["cap-toe-oxford"]);
  });

  it("matches the start of words, so men does not return women", () => {
    expect(searchProducts("men").every(({ department }) => department === "men")).toBe(true);
  });

  it("copes with empty and special characters", () => {
    expect(searchProducts("  ")).toEqual([]);
    expect(searchProducts("(((")).toEqual([]);
  });
});

it("lists sizes in the order people expect", () => {
  expect(getFilterOptions(products.filter(getCollection("women")!.includes)).size).toEqual([
    "XS",
    "S",
    "M",
    "L",
    "XL",
    "26",
    "27",
    "28",
    "29",
    "30",
    "31",
    "32",
  ]);
});

it("suggests related products without repeats", () => {
  const product = getProduct("navy-two-piece-suit")!;
  const related = relatedProducts(product, product.pairs);
  expect(related[0].category).toBe("Tailoring");
  expect(related.map(({ slug }) => slug)).not.toContain(product.slug);
  for (const { slug } of related) expect(product.pairs).not.toContain(slug);
});

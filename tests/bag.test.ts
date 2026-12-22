import { beforeEach, describe, expect, it } from "vitest";
import { deliveryPrice, formatPrice, subtotal } from "@/lib/pricing";
import { countItems, MAX_QUANTITY, useBag } from "@/store/bag";
import { useSaved } from "@/store/saved";

const bag = () => useBag.getState();

beforeEach(() => {
  localStorage.clear();
  bag().clear();
});

describe("bag", () => {
  it("adds up the same size and separates different ones", () => {
    bag().add("plain-white-tee", "M");
    bag().add("plain-white-tee", "M");
    bag().add("plain-white-tee", "L");
    expect(bag().lines).toEqual([
      { slug: "plain-white-tee", size: "L", quantity: 1 },
      { slug: "plain-white-tee", size: "M", quantity: 2 },
    ]);
    expect(countItems(bag().lines)).toBe(3);
    expect(subtotal(bag().lines)).toBe(45);
  });

  it("stops at the maximum and removes at zero", () => {
    bag().add("plain-white-tee", "M");
    bag().setQuantity("plain-white-tee", "M", 99);
    expect(bag().lines[0].quantity).toBe(MAX_QUANTITY);
    bag().add("plain-white-tee", "M");
    expect(bag().lines[0].quantity).toBe(MAX_QUANTITY);
    bag().setQuantity("plain-white-tee", "M", 0);
    expect(bag().lines).toEqual([]);
  });

  it("drops saved lines that no longer exist", async () => {
    const lines = [
      { slug: "gone", size: "M", quantity: 1 },
      { slug: "plain-white-tee", size: "XXXL", quantity: 1 },
      { slug: "plain-white-tee", size: "M", quantity: 1 },
    ];
    localStorage.setItem("croi-bag", JSON.stringify({ state: { lines }, version: 1 }));
    await useBag.persist.rehydrate();
    expect(bag().lines).toEqual([lines[2]]);
  });
});

it("charges delivery below the threshold only", () => {
  expect(deliveryPrice(79, "standard")).toBe(5);
  expect(deliveryPrice(80, "standard")).toBe(0);
  expect(deliveryPrice(500, "express")).toBe(12);
  expect(formatPrice(1249)).toBe("€1,249");
});

it("saves and unsaves", () => {
  useSaved.getState().toggle("plain-white-tee");
  expect(useSaved.getState().slugs).toEqual(["plain-white-tee"]);
  useSaved.getState().toggle("plain-white-tee");
  expect(useSaved.getState().slugs).toEqual([]);
});

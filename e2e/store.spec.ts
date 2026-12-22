import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

/** A tiny grey image stands in for every photo, so the tests need no network. */
const PIXEL = Buffer.from("R0lGODlhAQABAIAAAMzMzAAAACH5BAAAAAAALAAAAAABAAEAAAICRAEAOw==", "base64");

const problems: string[] = [];

test.beforeEach(async ({ page }) => {
  problems.length = 0;
  page.on("pageerror", (error) => problems.push(error.message));
  page.on("console", (message) => message.type() === "error" && problems.push(message.text()));
  await page.route(/images\.unsplash\.com|plus\.unsplash\.com/, (route) =>
    route.fulfill({ contentType: "image/gif", body: PIXEL }),
  );
});

test.afterEach(() => expect(problems).toEqual([]));

/** Static pages are visible before React has started, so wait until they also respond. */
const visit = (page: Page, path: string) => page.goto(path, { waitUntil: "networkidle" });
const bagButton = (page: Page) => page.getByRole("button", { name: /^Bag,/ });

test("buys a jacket from start to finish", async ({ page }) => {
  await visit(page, "men/");
  await page.getByRole("link", { name: "Homecoming varsity" }).last().click();
  await expect(page).toHaveURL(/product\/homecoming-varsity/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Homecoming varsity");

  await page.getByRole("button", { name: "Add to bag", exact: true }).click();
  await expect(page.getByText("Choose a size first.")).toBeVisible();
  await page.getByRole("radio", { name: "XL", exact: true }).check();
  await page.getByRole("button", { name: "Add to bag", exact: true }).click();
  await expect(bagButton(page)).toHaveAccessibleName("Bag, 1 item");

  await page.getByRole("button", { name: "Added, view bag" }).click();
  const bag = page.getByRole("dialog", { name: "Bag" });
  await bag.getByRole("button", { name: "One more Homecoming varsity" }).click();
  await expect(bag.getByText("€278")).toHaveCount(2);
  await bag.getByRole("link", { name: "Go to checkout" }).click();

  await page.getByRole("button", { name: "Place demo order" }).click();
  await expect(page.getByLabel("Email")).toBeFocused();
  await expect(page.getByText("Enter your email.")).toBeVisible();
  await page.getByRole("button", { name: "Fill in an example" }).click();
  await page.getByRole("radio", { name: /Express/ }).check();
  await page.getByRole("button", { name: "Place demo order" }).click();

  await expect(page.getByRole("heading", { level: 1 })).toHaveText("That’s a fit");
  await expect(page.getByText("€290")).toBeVisible();
  await expect(bagButton(page)).toHaveAccessibleName("Bag, 0 items");
});

test("filters through the address bar and survives a reload", async ({ page }) => {
  await visit(page, "women/");
  await expect(page.getByText("22 products", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Filter and sort" }).click();
  const panel = page.getByRole("dialog", { name: "Filter and sort" });
  await panel.getByRole("button", { name: "slim", exact: true }).click();
  await panel.getByRole("radio", { name: "Price, low to high" }).check();
  await panel.getByRole("button", { name: "Show 5 products" }).click();
  await expect(page).toHaveURL(/\/croi\/women\/\?fit=slim&sort=price-asc$/);

  await page.reload();
  await expect(page.getByText("5 products", { exact: true })).toBeVisible();
  await expect(page.locator("article h2").first()).toHaveText("Mint cropped tank");
});

test("offers a way out when nothing matches", async ({ page }) => {
  await visit(page, "women/?fit=slim&category=Coats");
  await expect(page.getByText("Nothing in that cut")).toBeVisible();
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(page.getByText("22 products", { exact: true })).toBeVisible();
});

test("follows a link from the home page with its filter applied", async ({ page }) => {
  await visit(page, "");
  await page.getByRole("link", { name: "Shop slim" }).click();
  await expect(page).toHaveURL(/shop\/\?fit=slim/);
  await expect(page.getByRole("button", { name: "Filter and sort (1)" })).toBeVisible();
});

test("adds from the grid and remembers the bag and saved items", async ({ page }) => {
  await visit(page, "men/");
  const card = page.locator("article").first();
  await card.hover();
  await card.getByRole("button", { name: "Choose a size for Glacier puffer" }).click();
  await card.getByRole("button", { name: "Add size M" }).click();
  await card.getByRole("button", { name: "Save Glacier puffer" }).click();
  await page.reload();
  await expect(bagButton(page)).toHaveAccessibleName("Bag, 1 item");
  await visit(page, "saved/");
  await expect(page.locator("article")).toHaveCount(1);
});

test("finds products with the keyboard", async ({ page, isMobile }) => {
  test.skip(isMobile, "Keyboard shortcut");
  await visit(page, "about/");
  await page.keyboard.press("/");
  await page.keyboard.type("oxford");
  const search = page.getByRole("dialog", { name: "Search" });
  await expect(search.getByText("1 product", { exact: true })).toBeVisible();
  await search.getByRole("link", { name: /Cap toe oxford/ }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Cap toe oxford");
  await expect(search).toBeHidden();
});

test("shows its own page for a wrong address", async ({ page }) => {
  const response = await visit(page, "nothing-here/");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Wrong size");
  problems.length = 0; // The browser reports the 404 itself as a console error.
});

for (const path of ["", "women/", "product/navy-two-piece-suit/", "saved/", "checkout/", "about/", "credits/"]) {
  test(`has no accessibility problems on /${path}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await visit(page, path);
    await page.waitForTimeout(700);
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map(({ id, nodes }) => `${id}: ${nodes[0].html.slice(0, 160)}`)).toEqual([]);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

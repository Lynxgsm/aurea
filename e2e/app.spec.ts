import { expect, type Page, test } from "@playwright/test";

const hex = (page: Page) => page.getByRole("textbox", { name: "Hexa" });

let problems: string[];

test.beforeEach(async ({ page }) => {
  problems = [];
  page.on("pageerror", (error) => problems.push(error.message));
  page.on("response", (response) => response.status() >= 400 && problems.push(response.url()));
  // Keeps the tests away from the clipboard of the machine that runs them.
  await page.addInitScript(() => {
    navigator.clipboard.writeText = async (text) => {
      document.documentElement.dataset.copied = text;
    };
  });
});

test.afterEach(() => expect(problems).toEqual([]));

test("loads its styles and font, without horizontal scroll", async ({ page }) => {
  await page.goto("");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect.poll(() => page.evaluate(() => [...document.fonts].some((font) => font.status === "loaded"))).toBe(true);
  for (const name of ["Festival", "Boutique", "Application", "Magazine"]) {
    await page.getByRole("button", { name, exact: true }).click();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  }
});

test("dragging on the wheel changes the color", async ({ page }) => {
  await page.goto("");
  const wheel = (await page.locator("#picker .wheel").boundingBox())!;
  const at = (x: number, y: number) => [wheel.x + wheel.width * x, wheel.y + wheel.height * y] as const;
  const saturation = page.locator("#picker").getByRole("slider", { name: "Saturation" });
  await page.mouse.move(...at(0.5, 0.5));
  await page.mouse.down();
  await expect(saturation).toHaveValue(/^[01]$/);
  await page.mouse.move(...at(0.75, 0.5));
  await expect(saturation).toHaveValue(/^(49|50|51)$/);
  await page.mouse.move(...at(1, 0.5));
  await expect(saturation).toHaveValue(/^(99|100)$/);
  await page.mouse.up();

  const dropped = await hex(page).inputValue();
  await page.mouse.move(...at(0.2, 0.2));
  await expect(hex(page)).toHaveValue(dropped);
});

test("the copied link opens the same palette", async ({ page }) => {
  await page.goto("");
  await hex(page).fill("#FF0000");
  await page.getByRole("button", { name: "Copier le lien" }).click();
  await expect(page.getByRole("button", { name: "Copié" })).toBeVisible();
  const link = await page.evaluate(() => document.documentElement.dataset.copied!);

  await page.goto(link);
  await expect(hex(page)).toHaveValue("#FF0000");
});

test("saved palettes survive a reload", async ({ page }) => {
  await page.goto("");
  await hex(page).fill("#FF0000");
  await page.getByRole("button", { name: "Enregistrer", exact: true }).click();
  await expect(page).toHaveURL(/color=FF0000/);
  await page.reload();
  await expect(page.getByRole("button", { name: "Enregistrée", exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Reprendre la palette #FF0000" })).toBeVisible();
});

test("the color stays within reach while scrolling", async ({ page, isMobile }) => {
  await page.goto("");
  await page.getByRole("heading", { name: "Lisibilité de votre palette" }).scrollIntoViewIfNeeded();
  if (isMobile) {
    await page.getByRole("link", { name: "Revenir à la roue chromatique" }).click();
  }
  await expect(page.locator("#picker .wheel")).toBeInViewport();
});

test("the theme button stays visible at any scroll position", async ({ page }) => {
  await page.goto("");
  const button = page.getByRole("button", { name: /^Passer en mode/ }).and(page.locator(":visible"));
  const height = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  for (let top = 0; top <= height; top += 150) {
    await page.evaluate((top) => scrollTo({ top, behavior: "instant" }), top);
    await expect
      .poll(async () => {
        for (const candidate of await button.all()) {
          const box = await candidate.boundingBox();
          if (box && box.y >= -3 && box.y + box.height <= page.viewportSize()!.height) return true;
        }
        return false;
      }, `at ${top}px`)
      .toBe(true);
  }
});

test.describe("with an English browser in dark mode", () => {
  test.use({ locale: "en-US", colorScheme: "dark" });
  const background = (page: Page) =>
    page.evaluate(() => getComputedStyle(document.querySelector(".bg-paper")!).backgroundColor);

  test("starts in English and dark, and remembers other choices", async ({ page }) => {
    await page.goto("");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    const dark = await background(page);

    await page.getByRole("button", { name: "Switch to light mode" }).click();
    await page.getByRole("button", { name: "Français" }).click();
    await expect(page.getByRole("button", { name: "Passer en mode sombre" }).first()).toBeVisible();
    await expect.poll(() => background(page)).not.toBe(dark);

    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("lang", "fr");
    await expect(page.getByRole("button", { name: "Passer en mode sombre" }).first()).toBeVisible();
    expect(await background(page)).not.toBe(dark);
  });
});

test("every demo site changes with the theme", async ({ page }) => {
  await page.goto("");
  const demo = page.locator(".\\@container");
  const colors = () =>
    demo.evaluate((element) =>
      [...element.querySelectorAll("*")].map((child) => getComputedStyle(child).backgroundColor).join(),
    );
  for (const name of ["Festival", "Boutique", "Application", "Magazine"]) {
    await page.getByRole("button", { name, exact: true }).click();
    await page.emulateMedia({ colorScheme: "light" });
    const light = await colors();
    await page.emulateMedia({ colorScheme: "dark" });
    await expect.poll(colors, name).not.toBe(light);
  }
});

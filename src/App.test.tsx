import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { App } from "./App";
import { setLocale } from "./paraglide/runtime";

const field = (name: string) => screen.getByRole<HTMLInputElement>("textbox", { name });
const score = () =>
  Number(
    screen
      .getByRole("link", { name: /^Lisibilité/ })
      .textContent!.match(/[\d,]+/)![0]
      .replace(",", "."),
  );

async function type(name: string, text: string) {
  const user = userEvent.setup();
  await user.clear(field(name));
  await user.type(field(name), text);
  await user.tab();
}

beforeEach(() => {
  localStorage.clear();
  setLocale("fr", { reload: false });
  history.replaceState(null, "", "/");
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

test("a typed color updates the other field, the palette and the score", async () => {
  render(<App />);
  await type("Hexa", "#FF0000");

  expect(field("RGBA").value).toBe("rgba(255, 0, 0, 1)");
  for (const name of ["principale #FF0000", "accent #0047F2", "claire #CF8080", "sombre #610000"]) {
    expect(screen.getByRole("button", { name: `Copier la couleur ${name}` })).toBeDefined();
  }
  expect(score()).toBeLessThan(7.5);
});

test("an invalid color shows the expected format and keeps the palette", async () => {
  render(<App />);
  await type("Hexa", "zz");

  expect(screen.getByRole("alert").textContent).toContain("Format attendu");
  expect(screen.getByRole("button", { name: /couleur principale #7639B3/ })).toBeDefined();
});

test("a slider changes the color", () => {
  render(<App />);
  fireEvent.change(screen.getByRole("slider", { name: /^Saturation/ }), { target: { value: "0" } });

  expect(field("Hexa").value).toBe("#B3B3B3");
});

test("opens the color of a shared link", () => {
  history.replaceState(null, "", "/?color=FF0000");
  render(<App />);

  expect(field("Hexa").value).toBe("#FF0000");
});

test("still opens links shared with the old French address", async () => {
  history.replaceState(null, "", "/?couleur=FF0000");
  render(<App />);

  expect(field("Hexa").value).toBe("#FF0000");
  await vi.waitFor(() => expect(location.search).toBe("?color=FF0000"), 2000);
});

test("saves a palette, picks it again, then removes it", async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getByRole("button", { name: "Enregistrer" }));
  await type("Hexa", "#FF0000");
  await user.click(screen.getByRole("button", { name: "Reprendre la palette #7639B3" }));
  expect(field("Hexa").value).toBe("#7639B3");

  await user.click(screen.getByRole("button", { name: "Enregistrée" }));
  expect(JSON.parse(localStorage.getItem("palettes-enregistrees")!)).toEqual([]);
});

test("ignores damaged saved palettes", () => {
  localStorage.setItem("palettes-enregistrees", '["#FF0000", "oops", 3]');
  localStorage.setItem("palettes-recentes", "{");
  render(<App />);

  const saved = within(screen.getByRole("region", { name: "Vos palettes" })).getAllByRole("button");
  expect(saved.map((button) => button.title)).toEqual(["#FF0000"]);
});

test("copies a color, the Tailwind theme and the link", async () => {
  const user = userEvent.setup();
  render(<App />);

  await user.click(screen.getByRole("button", { name: /Copier la couleur accent/ }));
  expect(await navigator.clipboard.readText()).toBe("#4EF270");
  await user.click(screen.getByRole("button", { name: "Copier pour Tailwind" }));
  expect(await navigator.clipboard.readText()).toContain("--primary: oklch(");
  await user.click(screen.getByRole("button", { name: "Copier le lien" }));
  expect(await navigator.clipboard.readText()).toContain("?color=7639B3");
  expect(screen.getByRole("status").textContent).toBe("Copié");
});

test("says when the copy fails", async () => {
  const user = userEvent.setup();
  render(<App />);
  vi.spyOn(navigator.clipboard, "writeText").mockRejectedValue(new Error("denied"));
  await user.click(screen.getByRole("button", { name: "Copier le lien" }));

  expect(screen.getByRole("status").textContent).toBe("Échec");
});

test("improves a color that is hard to read, then hides the button", async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getByRole("button", { name: "Améliorer ma couleur" }));

  expect(score()).toBeGreaterThanOrEqual(8);
  expect(screen.queryByRole("button", { name: "Améliorer ma couleur" })).toBeNull();
});

test("the random button picks a readable color", async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getByRole("button", { name: "Couleur aléatoire bien lisible" }));

  expect(field("Hexa").value).not.toBe("#7639B3");
  expect(score()).toBeGreaterThanOrEqual(7);
});

test("switches between the demo sites", async () => {
  const user = userEvent.setup();
  render(<App />);
  for (const name of ["Boutique", "Application", "Magazine", "Festival"]) {
    await user.click(screen.getByRole("button", { name }));
    expect(screen.getByRole("button", { name, pressed: true })).toBeDefined();
  }
});

test("switching the language translates the page and keeps the color", async () => {
  const user = userEvent.setup();
  render(<App />);
  await type("Hexa", "#FF0000");
  await user.click(screen.getByRole("button", { name: "English" }));

  expect(field("Hex").value).toBe("#FF0000");
  expect(screen.getByRole("button", { name: "Copy the accent color #0047F2" })).toBeDefined();
  expect(screen.getByText("137.5°")).toBeDefined();
  expect(document.documentElement.lang).toBe("en");
  expect(document.title).toBe("Golden ratio palette");
});

test("the theme button overrides the system, then follows it again", async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getByRole("button", { name: "Passer en mode sombre" }));
  expect(document.documentElement.dataset.theme).toBe("dark");
  expect(localStorage.getItem("theme")).toBe("dark");

  await user.click(screen.getByRole("button", { name: "Passer en mode clair" }));
  expect(document.documentElement.dataset.theme).toBeUndefined();
  expect(localStorage.getItem("theme")).toBeNull();
});

import { expect, test } from "vitest";
import en from "../messages/en.json";
import fr from "../messages/fr.json";

test("every message exists in French and English", () => {
  expect(Object.keys(en).sort()).toEqual(Object.keys(fr).sort());
});

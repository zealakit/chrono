import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { announce } from "../dist/foundation/index.js";

beforeEach(() => {
  document.body.replaceChildren();
});

const region = () =>
  document.querySelector("[data-zealakit-announcer=polite]") as HTMLElement | null;

/** The engine writes on the next frame; without a test rAF it uses setTimeout(0). */
const frame = () => new Promise((resolve) => setTimeout(resolve, 0));

test("uses the engine's shared polite live region lazily", async () => {
  assert.equal(region(), null);
  announce("hello");
  assert.equal(region()?.textContent, "");
  await frame();

  assert.equal(region()?.textContent, "hello");
  assert.equal(region()?.getAttribute("aria-live"), "polite");
  assert.equal(region()?.getAttribute("aria-atomic"), "true");
  assert.equal(region()?.getAttribute("role"), null);

  announce("world");
  await frame();
  assert.equal(region()?.textContent, "world");
  assert.equal(document.querySelectorAll("[data-zealakit-announcer]").length, 1);
});

test("uses an app-provided element", () => {
  const element = document.createElement("div");
  announce("custom", element);
  assert.equal(element.textContent, "custom");
  assert.equal(document.querySelectorAll("[data-zealakit-announcer]").length, 0);
});

test("announce(false) is a no-op", () => {
  announce("nothing", false);
  assert.equal(document.querySelectorAll("[data-zealakit-announcer]").length, 0);
});

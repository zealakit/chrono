import { createRequire, registerHooks } from "node:module";
import { pathToFileURL } from "node:url";
import { Window } from "happy-dom";

/**
 * Register a DOM before React and the adapter are imported. `--import` runs
 * this file ahead of every test module.
 *
 * The Overlay pilot is a `link:` dependency (X3), so its React build resolves
 * React from the Overlay workspace and would otherwise load a second React
 * instance. Pin every bare React import (the picker's, Overlay's and the test
 * library's) to the one installed here; an app has exactly one React.
 */
const here = createRequire(import.meta.url);
const reactPackages: Record<string, string> = {};
for (const name of [
  "react",
  "react-dom",
  "react/jsx-runtime",
  "react/jsx-dev-runtime",
  "react-dom/client",
]) {
  reactPackages[name] = pathToFileURL(here.resolve(name)).href;
}
registerHooks({
  resolve(specifier, context, nextResolve) {
    const target = reactPackages[specifier];
    if (target && context.parentURL?.includes("/overlay/")) {
      return { url: target, shortCircuit: true };
    }
    return nextResolve(specifier, context);
  },
});
const window = new Window({ url: "http://localhost/" });

const values: Record<string, unknown> = {
  window,
  document: window.document,
  navigator: window.navigator,
  location: window.location,
  Element: window.Element,
  HTMLElement: window.HTMLElement,
  Node: window.Node,
  Document: window.Document,
  Event: window.Event,
  CustomEvent: window.CustomEvent,
  KeyboardEvent: window.KeyboardEvent,
  MouseEvent: window.MouseEvent,
  PointerEvent: window.PointerEvent,
  FocusEvent: window.FocusEvent,
  MutationObserver: window.MutationObserver,
  ResizeObserver: window.ResizeObserver,
  getComputedStyle: window.getComputedStyle.bind(window),
  requestAnimationFrame: window.requestAnimationFrame.bind(window),
  cancelAnimationFrame: window.cancelAnimationFrame.bind(window),
};

for (const [key, value] of Object.entries(values)) {
  try {
    Object.defineProperty(globalThis, key, {
      configurable: true,
      writable: true,
      value,
    });
  } catch {
    // Some Node globals (for example `navigator`) may be non-configurable.
  }
}

(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

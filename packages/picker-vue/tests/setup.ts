import { createRequire, registerHooks } from "node:module";
import { pathToFileURL } from "node:url";
import { Window } from "happy-dom";

// The Overlay pilot is a `link:` dependency (X3): its Vue build would load the
// Overlay workspace's Vue copy. Pin Vue imports from the pilot to the one
// installed here so a picker app has one Vue instance.
const requireFromHere = createRequire(import.meta.url);
const vueUrl = pathToFileURL(requireFromHere.resolve("vue")).href;
registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === "vue" && context.parentURL?.includes("/overlay/")) {
      return { url: vueUrl, shortCircuit: true };
    }
    return nextResolve(specifier, context);
  },
});

/**
 * Register a DOM before Vue and the adapter are imported. `--import` runs this
 * file ahead of every test module.
 */
const window = new Window({ url: "http://localhost/" });

const values: Record<string, unknown> = {
  window,
  document: window.document,
  navigator: window.navigator,
  location: window.location,
  Element: window.Element,
  HTMLElement: window.HTMLElement,
  SVGElement: window.SVGElement,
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
    // Some Node globals may be non-configurable.
  }
}

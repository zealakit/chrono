/** Server-render the picker fixture several times and print the ids it used (one JSON line). */
import { render } from "svelte/server";
import Fixture from "./ssr-ids-fixture.svelte";

const ids = (body: string): string[] =>
  [...body.matchAll(/ (?:id|aria-controls)="([^"]+)"/g)].map((match) => match[1] ?? "");
console.log(JSON.stringify([1, 2, 3].map(() => ids(render(Fixture).body))));

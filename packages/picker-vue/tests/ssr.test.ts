import assert from "node:assert/strict";
import { test } from "node:test";
import { createApp, createSSRApp, defineComponent, h } from "vue";
import { renderToString } from "vue/server-renderer";
import { DatePicker } from "../dist/index.js";

const base = { locale: "en-US", timeZone: "UTC", now: Date.UTC(2026, 10, 17, 12) };

const App = defineComponent({
  setup: () => () =>
    h(DatePicker.Root, base, () => [
      h(DatePicker.Input, { "data-testid": "input" }),
      h(DatePicker.Trigger, { "data-testid": "trigger" }, () => "Open"),
      h(DatePicker.Content, { "data-testid": "content" }, () => h(DatePicker.Panel)),
    ]),
});

test("[NQ11] Vue picker server-renders without a DOM and ids match the client", async () => {
  const html = await renderToString(createSSRApp(App));
  assert.match(html, /data-testid="trigger"/);
  const serverTrigger = /id="([^"]+)-trigger"/.exec(html)?.[1];
  assert.ok(serverTrigger, "the trigger has a server id");

  const container = document.createElement("div");
  document.body.append(container);
  createApp(App).mount(container);
  const trigger = container.querySelector('[data-testid="trigger"]');
  assert.ok(
    trigger?.id.startsWith(`${serverTrigger}`),
    `client id ${trigger?.id} vs ${serverTrigger}`,
  );
  assert.equal(trigger?.id, `${serverTrigger}-trigger`);
});

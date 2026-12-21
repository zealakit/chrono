# Zealakit Chrono

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

[English](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.en-US.md) · [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.vi-VN.md) · [中文](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.zh-CN.md) · [Русский](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.ru-RU.md) · [Español](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.es-ES.md) · [日本語](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.ja-JP.md) · [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.lo-LA.md) · [Français](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.fr-FR.md) · [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.de-DE.md)

Headless calendar and date/time components for building fully customizable scheduling and date selection experiences in Vanilla TypeScript, React, Vue, and Svelte.

Status: **`1.0.0` — beta release.**

> **Note**
> Chrono is a focused, headless set of Calendar views and Date, Time and DateTime components. It ships no CSS and renders no styled markup, so you keep full control of the visuals. Release `1.0.0` includes recurring events as an opt-in pack (RFC 5545 rules, exceptions, overrides and this/following/all apply helpers), resource views, drag-to-edit, and `@zealakit/ui-engine@^1.0.0` alignment. One availability model (opening hours, lunch breaks, holidays, lead time) shades the calendar and blocks the same times in every picker.
>
> Chrono is not a full UI library or design system: `@zealakit/chrono` and the framework adapters ship no popup, overlay, or positioning code. Put their panels inside your own popup when you need one, or use the optional `@zealakit/chrono-picker-*` packages built on `@zealakit/ui-engine`.

## Highlights

- **Independent domains**: Calendar, Date, Time, and DateTime — each usable on its own via root or subpath exports.
- **Calendar, events & editing**: Month, week, work week, day, agenda, multi-month, resource views, drag/drop/resize, and opt-in RFC 5545 recurring events.
- **Inputs, panels & availability**: Segmented/text `Date`, `Time`, and `DateTime` inputs and panels sharing one `open`/`blocked` availability model, plus optional overlay pickers.

## Quick Install

```bash
# Headless core only
pnpm add @zealakit/chrono @zealakit/ui-engine

# Framework adapters (core + adapter + engine)
pnpm add @zealakit/chrono @zealakit/chrono-vanilla @zealakit/ui-engine
pnpm add @zealakit/chrono @zealakit/chrono-react @zealakit/ui-engine
pnpm add @zealakit/chrono @zealakit/chrono-vue @zealakit/ui-engine
pnpm add @zealakit/chrono @zealakit/chrono-svelte @zealakit/ui-engine
```

## Packages

- [`@zealakit/chrono`](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.en-US.md) — Framework-independent headless date/time kernel.
- [`@zealakit/chrono-vanilla`](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.en-US.md) — Vanilla JS / TS calendar views, events, and date/time components.
- [`@zealakit/chrono-react`](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.en-US.md) — React 18 / 19 calendar views, events, and date/time components.
- [`@zealakit/chrono-vue`](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.en-US.md) — Vue 3.5+ calendar views, events, and date/time components.
- [`@zealakit/chrono-svelte`](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.en-US.md) — Svelte 5.20+ calendar views, events, and date/time components.
- [`@zealakit/chrono-picker-vanilla`](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.en-US.md) — Optional Vanilla date, time, and date-time overlay pickers.
- [`@zealakit/chrono-picker-react`](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.en-US.md) — Optional React date, time, and date-time overlay pickers.
- [`@zealakit/chrono-picker-vue`](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.en-US.md) — Optional Vue date, time, and date-time overlay pickers.
- [`@zealakit/chrono-picker-svelte`](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.en-US.md) — Optional Svelte date, time, and date-time overlay pickers.

## Agent Skills

- [Chrono React](https://github.com/zealakit/chrono/blob/main/skills/chrono-react.md) — Components, controlled state, styling hooks, and Server Components.
- [Chrono Vue](https://github.com/zealakit/chrono/blob/main/skills/chrono-vue.md) — Components, `v-model` state, and Nuxt notes.
- [Chrono Svelte](https://github.com/zealakit/chrono/blob/main/skills/chrono-svelte.md) — Components, snippets, bound state, and SvelteKit notes.
- [Chrono Vanilla](https://github.com/zealakit/chrono/blob/main/skills/chrono-vanilla.md) — Controllers, delegated listeners, and lifecycle.

---

### 👉 [Read full documentation](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.en-US.md)

---

## License

MIT. See [LICENSE](https://github.com/zealakit/chrono/blob/main/LICENSE).

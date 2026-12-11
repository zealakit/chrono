# Zealakit Chrono

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Headless calendar and date/time components for building fully customizable scheduling and date selection experiences in Vanilla TypeScript, React, Vue, and Svelte.

Status: **`1.0.0-beta.4` — beta release.**

> **Note**
> Chrono is a focused, headless set of Calendar views and Date, Time and DateTime components. It ships no CSS and renders no styled markup, so you keep full control of the visuals. Release 1.0.0-beta.4 adds recurring events as an opt-in pack (RFC 5545 rules, exceptions, overrides and this/following/all apply helpers), resource views and drag-to-edit. One availability model (opening hours, lunch breaks, holidays, lead time) shades the calendar and blocks the same times in every picker. The new `/date` entry adds date inputs and panels; the `/time` entry adds time inputs and panels; the `/datetime` entry composes them.
>
> Chrono is not a full UI library or design system: `@zealakit/chrono` and the framework adapters ship no popup, overlay, or positioning code. Put their panels inside your own popup when you need one, or use the optional `@zealakit/chrono-picker-*` packages built on `@zealakit/ui-engine`.

## Installation

```bash
# Headless core only
pnpm add @zealakit/chrono @zealakit/ui-engine

# Framework adapters (3-piece install: core + adapter + engine)
pnpm add @zealakit/chrono @zealakit/chrono-vanilla @zealakit/ui-engine
pnpm add @zealakit/chrono @zealakit/chrono-react @zealakit/ui-engine
pnpm add @zealakit/chrono @zealakit/chrono-vue @zealakit/ui-engine
pnpm add @zealakit/chrono @zealakit/chrono-svelte @zealakit/ui-engine

# Optional overlay pickers (peer-depend on @zealakit/ui-engine directly)
pnpm add @zealakit/chrono @zealakit/chrono-vanilla @zealakit/chrono-picker-vanilla @zealakit/ui-engine
pnpm add @zealakit/chrono @zealakit/chrono-react @zealakit/chrono-picker-react @zealakit/ui-engine
pnpm add @zealakit/chrono @zealakit/chrono-vue @zealakit/chrono-picker-vue @zealakit/ui-engine
pnpm add @zealakit/chrono @zealakit/chrono-svelte @zealakit/chrono-picker-svelte @zealakit/ui-engine
```

## Documentation

- **Full Overview:**
  - [English](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.en-US.md)
  - [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.vi-VN.md)
  - [中文](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.zh-CN.md)
  - [Русский](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.ru-RU.md)
  - [Español](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.es-ES.md)
  - [日本語](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.ja-JP.md)
  - [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.lo-LA.md)
  - [Français](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.fr-FR.md)
  - [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.de-DE.md)
- **Core (`@zealakit/chrono`):**
  - [English](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.en-US.md)
  - [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.vi-VN.md)
  - [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.zh-CN.md)
  - [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.ru-RU.md)
  - [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.es-ES.md)
  - [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.ja-JP.md)
  - [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.lo-LA.md)
  - [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.fr-FR.md)
  - [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.de-DE.md)
- **Vanilla (`@zealakit/chrono-vanilla`):**
  - [English](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.en-US.md)
  - [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.vi-VN.md)
  - [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.zh-CN.md)
  - [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.ru-RU.md)
  - [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.es-ES.md)
  - [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.ja-JP.md)
  - [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.lo-LA.md)
  - [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.fr-FR.md)
  - [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.de-DE.md)
- **React (`@zealakit/chrono-react`):**
  - [English](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.en-US.md)
  - [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.vi-VN.md)
  - [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.zh-CN.md)
  - [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.ru-RU.md)
  - [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.es-ES.md)
  - [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.ja-JP.md)
  - [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.lo-LA.md)
  - [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.fr-FR.md)
  - [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.de-DE.md)
- **Vue (`@zealakit/chrono-vue`):**
  - [English](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.en-US.md)
  - [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.vi-VN.md)
  - [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.zh-CN.md)
  - [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.ru-RU.md)
  - [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.es-ES.md)
  - [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.ja-JP.md)
  - [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.lo-LA.md)
  - [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.fr-FR.md)
  - [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.de-DE.md)
- **Svelte (`@zealakit/chrono-svelte`):**
  - [English](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.en-US.md)
  - [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.vi-VN.md)
  - [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.zh-CN.md)
  - [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.ru-RU.md)
  - [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.es-ES.md)
  - [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.ja-JP.md)
  - [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.lo-LA.md)
  - [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.fr-FR.md)
  - [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.de-DE.md)
- **Picker Vanilla (`@zealakit/chrono-picker-vanilla`):**
  - [English](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.en-US.md)
  - [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.vi-VN.md)
  - [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.zh-CN.md)
  - [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.ru-RU.md)
  - [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.es-ES.md)
  - [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.ja-JP.md)
  - [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.lo-LA.md)
  - [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.fr-FR.md)
  - [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.de-DE.md)
- **Picker React (`@zealakit/chrono-picker-react`):**
  - [English](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.en-US.md)
  - [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.vi-VN.md)
  - [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.zh-CN.md)
  - [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.ru-RU.md)
  - [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.es-ES.md)
  - [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.ja-JP.md)
  - [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.lo-LA.md)
  - [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.fr-FR.md)
  - [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.de-DE.md)
- **Picker Vue (`@zealakit/chrono-picker-vue`):**
  - [English](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.en-US.md)
  - [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.vi-VN.md)
  - [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.zh-CN.md)
  - [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.ru-RU.md)
  - [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.es-ES.md)
  - [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.ja-JP.md)
  - [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.lo-LA.md)
  - [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.fr-FR.md)
  - [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.de-DE.md)
- **Picker Svelte (`@zealakit/chrono-picker-svelte`):**
  - [English](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.en-US.md)
  - [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.vi-VN.md)
  - [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.zh-CN.md)
  - [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.ru-RU.md)
  - [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.es-ES.md)
  - [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.ja-JP.md)
  - [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.lo-LA.md)
  - [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.fr-FR.md)
  - [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.de-DE.md)

## License

MIT © Zealakit

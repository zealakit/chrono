# @zealakit/chrono

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Framework-independent headless calendar and date/time kernel for Zealakit Chrono. Install it on its own for headless use, or alongside a framework adapter (`@zealakit/chrono-react`, `@zealakit/chrono-vue`, `@zealakit/chrono-svelte`, `@zealakit/chrono-vanilla`).

Core renders nothing, ships no CSS, and has no runtime dependencies.

> **Note**
> Chrono is a focused, headless set of Calendar views and, in later releases, Date, Time and DateTime components. It ships no CSS and renders no styled markup, so you keep full control of the visuals. Release 0.2.0 has the Calendar views and the Mini Calendar. Events, date and time inputs and panels are not implemented yet.
>
> Chrono is not a full UI library or design system, and it ships no popup, overlay, or positioning code. Put its panels inside your own popup when you need one.

## Install

```bash
pnpm add @zealakit/chrono @zealakit/ui-engine
```

Core peer-depends on `@zealakit/ui-engine` (`^1.0.0-beta.2`).

## Public API

Core exposes the `.` entry (a re-export of every domain), `./foundation` and `./calendar`. The Calendar domain imports only the foundation. Adapters import the matching subpaths.

| Module | Folder | Contents |
| --- | --- | --- |
| `values` | `foundation/values/` | `PlainDate`, `PlainTime`, `PlainDateTime`, `ZonedDateTime`; epoch-day math, arithmetic, boundaries, compare, ISO 8601, `Date` conversion, `today()` and `nowZoned()`. |
| `locale` | `foundation/locale/` | `Intl` wrappers: week info with a CLDR fallback table, month and weekday names, hour cycle, text direction, formatting, date part order. |
| `constraints` | `foundation/constraints/` | `getDateStatus`, `getTimeStatus`, `snapTime`, `checkDateRange`, `checkTimeRange`, `createAvailability`. |
| `ranges` | `foundation/ranges/` | Inclusive date ranges, half-open intervals, `splitIntervalByDay`. |
| `grid` | `foundation/grid/` | `getMonthGrid`, `getMonths`, `getYearGrid`, `getDecadeGrid`, `getWeekdayHeaders`, `getTimeAxis`. |
| `a11y` | `foundation/a11y/` | Pure `nextFocusedDate`, date and time labels, default English messages. |
| `store` | `foundation/store/` | `createStore`, `createControllable`, `getGlobalState`, `isBrowser`. |
| `calendar` | `calendar/` | View definitions, range, navigation and title functions, month, time-grid, list and Mini Calendar layouts, `createCalendarController`, `createMiniCalendarController`. |

## Conventions

- Months are 1-based and Monday is 1. Week rules come from `Intl` with a built-in fallback.
- Values are frozen plain objects handled by free functions. There are no classes.
- Date ranges are inclusive. Date-time intervals are half-open.
- No function in `values/` uses the host time zone. Pass `timeZone`, `now` and `locale` explicitly, especially for SSR.
- Only English state words ship (`today`, `selected`, ...). Apps translate by passing `messages`.
- `pnpm check:domains` enforces which folder may import which. The core suite runs once per time zone and needs full ICU.

## License

MIT © Zealakit

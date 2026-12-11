# @zealakit/chrono

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Framework-unabhängiger Headless-Kalender- und Datums-/Zeitkern für Zealakit Chrono. Installiere ihn eigenständig für die Headless-Nutzung oder zusammen mit einem Framework-Adapter (`@zealakit/chrono-react`, `@zealakit/chrono-vue`, `@zealakit/chrono-svelte`, `@zealakit/chrono-vanilla`).

Core rendert nichts, enthält kein CSS und hat keine Laufzeitabhängigkeiten.

> **Note**
> Chrono ist ein fokussiertes, headless Set aus Calendar-Ansichten und, in späteren Releases, Date-, Time- und DateTime-Komponenten. Es enthält kein CSS und rendert kein gestyltes Markup, sodass du die volle Kontrolle über das Design behältst. Release 0.2.0 enthält die Calendar-Ansichten und den Mini Calendar. Ereignisse sowie Datums- und Zeiteingaben und -panels sind noch nicht implementiert.
>
> Chrono ist keine vollständige UI-Bibliothek und kein Designsystem und enthält keinen Code für Popups, Overlays oder Positionierung. Platziere seine Panels bei Bedarf in deinem eigenen Popup.

## Install

```bash
pnpm add @zealakit/chrono @zealakit/ui-engine
```

Core hat eine Peer-Dependency auf `@zealakit/ui-engine` (`^1.0.0-beta.2`).

## Public API

Core stellt den `.`-Einstiegspunkt (ein Re-Export jeder Domäne), `./foundation` und `./calendar` bereit. Die Calendar-Domäne importiert nur foundation. Adapter importieren die passenden Subpfade.

| Module | Folder | Contents |
| --- | --- | --- |
| `values` | `foundation/values/` | `PlainDate`, `PlainTime`, `PlainDateTime`, `ZonedDateTime`; Epoch-Day-Mathematik, Arithmetik, Grenzen, Vergleich, ISO 8601, `Date`-Konvertierung, `today()` und `nowZoned()`. |
| `locale` | `foundation/locale/` | `Intl`-Wrapper: Wocheninformationen mit CLDR-Fallback-Tabelle, Monats- und Wochentagsnamen, Stundenzyklus, Textrichtung, Formatierung, Reihenfolge der Datumsteile. |
| `constraints` | `foundation/constraints/` | `getDateStatus`, `getTimeStatus`, `snapTime`, `checkDateRange`, `checkTimeRange`, `createAvailability`. |
| `ranges` | `foundation/ranges/` | Inklusive Datumsbereiche, halboffene Intervalle, `splitIntervalByDay`. |
| `grid` | `foundation/grid/` | `getMonthGrid`, `getMonths`, `getYearGrid`, `getDecadeGrid`, `getWeekdayHeaders`, `getTimeAxis`. |
| `a11y` | `foundation/a11y/` | Reine `nextFocusedDate`, Datums- und Zeitlabels, englische Standardmeldungen. |
| `store` | `foundation/store/` | `createStore`, `createControllable`, `getGlobalState`, `isBrowser`. |
| `calendar` | `calendar/` | Ansichtsdefinitionen, Bereichs-, Navigations- und Titelfunktionen, Monats-, Zeitraster-, Listen- und Mini-Calendar-Layouts, `createCalendarController`, `createMiniCalendarController`. |

## Conventions

- Monate sind 1-basiert und Montag ist 1. Wochenregeln stammen aus `Intl` mit integriertem Fallback.
- Werte sind eingefrorene einfache Objekte, die von freien Funktionen verarbeitet werden. Es gibt keine Klassen.
- Datumsbereiche sind inklusiv. Datums-/Zeitintervalle sind halboffen.
- Keine Funktion in `values/` verwendet die Host-Zeitzone. Übergib `timeZone`, `now` und `locale` explizit, besonders für SSR.
- Es werden nur englische Statuswörter mitgeliefert (`today`, `selected`, ...). Apps übersetzen durch Übergabe von `messages`.
- `pnpm check:domains` erzwingt, welcher Ordner welchen importieren darf. Die Core-Suite läuft einmal pro Zeitzone und benötigt vollständiges ICU.

## License

MIT © Zealakit

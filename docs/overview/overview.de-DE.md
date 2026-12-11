# Zealakit Chrono

[English](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Headless-Kalender- und Datums-/Zeitkomponenten zum Erstellen vollständig anpassbarer Terminplanungs- und Datumsauswahl-Oberflächen in Vanilla TypeScript, React, Vue und Svelte.

- **Unabhängige Domänen** — Calendar, Date, Time und DateTime, jeweils eigenständig nutzbar.
- **Core (`@zealakit/chrono`)** — framework-unabhängiger gemeinsamer Kern für Datums-/Zeitlogik, auf npm veröffentlicht und direkt headless nutzbar.
- **Adapter** — ein Paket pro Framework, jeweils mit einem Root-Entry und einem Subpfad pro Domäne.

Chrono ist UI-Infrastruktur. Es schlägt Änderungen wie einen ausgewählten Bereich oder ein verschobenes Ereignis vor; es speichert, lädt oder erzwingt niemals Geschäftsregeln und liefert weder Styles noch Themes mit.

> **Note**
> Chrono ist ein fokussiertes, headless Set aus Calendar-Ansichten sowie Date-, Time- und DateTime-Komponenten. Es enthält kein CSS und rendert kein gestyltes Markup, sodass du die volle Kontrolle über das Design behältst. Release 1.0.0-beta.4 ergänzt wiederkehrende Ereignisse als Opt-in-Paket (RFC-5545-Regeln, Ausnahmen, Überschreibungen und this/following/all-Helfer), Ressourcenansichten und Drag-to-Edit. Ein einheitliches Verfügbarkeitsmodell (Öffnungszeiten, Mittagspausen, Feiertage, Vorlaufzeit) schattiert den Kalender und blockiert dieselben Zeiten in jedem Picker. Der neue `/date`-Einstiegspunkt ergänzt Datumsfelder und -panels; `/time` ergänzt Zeitfelder und -panels; `/datetime` kombiniert beide.
>
> Chrono ist keine vollständige UI-Bibliothek und kein Designsystem: `@zealakit/chrono` und die Framework-Adapter enthalten keinen Code für Popups, Overlays oder Positionierung. Platziere ihre Panels bei Bedarf in deinem eigenen Popup oder nutze die optionalen Pakete `@zealakit/chrono-picker-*` auf Basis von `@zealakit/ui-engine`.

## Packages

| Package | Framework/Runtime | Documentation |
| --- | --- | --- |
| `@zealakit/chrono` | Framework-unabhängig — 1.0.0-beta.4 — Headless-Datums-/Zeitkern | [Übersicht](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.de-DE.md) |
| `@zealakit/chrono-vanilla` | Vanilla JS / TS — 1.0.0-beta.4 — Kalenderansichten und Ereignisse | [Übersicht](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.de-DE.md) |
| `@zealakit/chrono-react` | React 18 / 19 — 1.0.0-beta.4 — Kalenderansichten und Ereignisse | [Übersicht](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.de-DE.md) |
| `@zealakit/chrono-vue` | Vue 3.5+ — 1.0.0-beta.4 — Kalenderansichten und Ereignisse | [Übersicht](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.de-DE.md) |
| `@zealakit/chrono-svelte` | Svelte 5.20+ — 1.0.0-beta.4 — Kalenderansichten und Ereignisse | [Übersicht](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.de-DE.md) |
| `@zealakit/chrono-picker-vanilla` | Vanilla JS / TS — 1.0.0-beta.4 — Datums-, Zeit- und Datums-/Zeit-Picker (optional, benötigt @zealakit/ui-engine) | [Übersicht](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.de-DE.md) |
| `@zealakit/chrono-picker-react` | React 18 / 19 — 1.0.0-beta.4 — Datums-, Zeit- und Datums-/Zeit-Picker (optional, benötigt @zealakit/ui-engine) | [Übersicht](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.de-DE.md) |
| `@zealakit/chrono-picker-vue` | Vue 3.5+ — 1.0.0-beta.4 — Datums-, Zeit- und Datums-/Zeit-Picker (optional, benötigt @zealakit/ui-engine) | [Übersicht](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.de-DE.md) |
| `@zealakit/chrono-picker-svelte` | Svelte 5.20+ — 1.0.0-beta.4 — Datums-, Zeit- und Datums-/Zeit-Picker (optional, benötigt @zealakit/ui-engine) | [Übersicht](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.de-DE.md) |

Installiere `@zealakit/chrono`, den Adapter für dein Framework und `@zealakit/ui-engine` (oder nur `@zealakit/chrono` und `@zealakit/ui-engine` für die Headless-Nutzung). Die API kann sich bis 1.0 zwischen Minor-Versionen ändern.

## Installation

```bash
# Headless core only
pnpm add @zealakit/chrono @zealakit/ui-engine

# With a framework adapter
pnpm add @zealakit/chrono @zealakit/chrono-vanilla @zealakit/ui-engine
pnpm add @zealakit/chrono @zealakit/chrono-react @zealakit/ui-engine
pnpm add @zealakit/chrono @zealakit/chrono-vue @zealakit/ui-engine
pnpm add @zealakit/chrono @zealakit/chrono-svelte @zealakit/ui-engine

# or npm, yarn, ...
```

Jeder Adapter hat eine Peer-Dependency auf `@zealakit/ui-engine`. Die optionalen Picker-Pakete haben ebenfalls eine direkte Peer-Dependency auf `@zealakit/ui-engine` (kein `@zealakit/overlay` nötig); installiere die Engine einmalig.

## Available now

- **Kalenderansichten** — Monat, Woche, Arbeitswoche, Tag, Agenda, Mehrmonat und benutzerdefinierte Ansichten mit Navigation, Kopfzeilen, Kalenderwochen und Tastaturunterstützung.
- **Mini Calendar** — ein Monatskalender, der sich mit dem Hauptkalender synchronisiert und gewählte Tage markiert.
- **Ereignisse** — Layout in jeder Ansicht (Monatsspuren, Zeitrasterspalten, Ganztageszeile und Agenda), „+N more“-Überlauf, Jetzt-Indikator, Tastaturfokus auf Ereignissen und Bereichserstellung.
- **Bearbeitung** — Drag-and-Drop und Größenänderung in Monatsansicht, Zeitraster und Ganztageszeile; Chrono schlägt die Änderung vor und deine App speichert sie.
- **Ressourcenansichten** — das optionale `resourceViews`-Paket: Ressourcen-Zeitraster und -Timelines, Gruppen, Einklappen und Zoom.
- **Wiederkehrende Ereignisse** — das optionale `recurrence`-Paket: ein RFC-5545-Teilmenge, EXDATE/RDATE, Überschreibungen, bereichsbezogene Apply-Helfer und serverseitige Expansion.
- **Datumsfelder und -panels** — segmentierte oder textbasierte `DateInput` und `DateRangeInput`, `DatePanel`, `DateRangePanel` und `MultiDatePanel`, Bereichsvorgaben, versteckte Formularwerte und Tastaturunterstützung, ohne eigenes Popup.
- **Zeitfelder und -panels** — segmentierte oder textbasierte `TimeInput` und `TimeRangeInput`, Spalten- oder Slot-Listen-`TimePanel` und `TimeRangePanel`, 12/24-Stunden-Format, Minutenschritte, Nachtbereiche und versteckte Formularwerte, ohne Datum und ohne Popup.
- **Datums-/Zeitfelder und -panels** — `DateTimeInput` und `DateTimeRangeInput`, `DateTimePanel` und `DateTimeRangePanel`, die Date- und Time-Teile kombinieren, mit Zeitzonen, Sommerzeitbehandlung, `disablePast` und einer einheitlichen Commit-Regel.
- **Verfügbarkeit** — ein `open`/`blocked`-Regelmodell mit Regeln pro Ressource, Zeitzonen, Vorlaufzeit, Annahmeschlusszeiten und Buchungsfenstern, gemeinsam genutzt von Kalenderhintergründen, Auswahlblockierung und jedem Picker.

Noch nicht enthalten: UI zur Bearbeitung von Wiederholungen, natürlichsprachliche Wiederholungsbeschreibungen, Verschieben von Ereignissen zwischen Ressourcen und das Treegrid-Tastaturmodell. Sie folgen in späteren Releases.

## Examples

Der Ordner [`examples/`](https://github.com/zealakit/chrono/blob/main/examples) enthält Integrationsprojekte für Vanilla, React, Vue, Svelte und Next.js: eine Outlook-ähnliche Oberfläche mit reinem CSS. Sie importieren die kompilierten Workspace-Pakete, baue daher zuerst. Die Beispiele für Vanilla, React, Vue und Svelte zeigen außerdem die Datums- und Datumsbereichs-Picker aus `@zealakit/chrono-picker-<fw>`.

```bash
pnpm install
pnpm build
pnpm dev:vanilla   # or dev:react, dev:vue, dev:svelte, dev:nextjs
```

## Compatibility

**Öffentliche API** (ab 1.0) umfasst jeden Export eines Adapter-Einstiegspunkts, Komponenten-Props und -Events, dokumentierte `data-*`-Attribute und ARIA-Rollen, jede `--chrono-*`-Custom-Property, das dokumentierte Tastaturverhalten sowie die Werttypen. Breaking Changes erscheinen nur in Major-Versionen, und das Umbenennen oder Entfernen eines `data-*`-Attributs oder einer Custom Property gilt als Breaking Change. Eine Deprecation wird in einer Minor-Version mit Entwicklungswarnung und README-Hinweis angekündigt und frühestens in der nächsten Major-Version entfernt. Core-Interna, `src/shared/`, die Dateistruktur in `dist` und der genaue Wortlaut von Entwicklungswarnungen gehören nicht zur öffentlichen API.

**Unterstützte Umgebungen:** die letzten beiden Versionen von Chrome, Edge, Firefox und Safari sowie aktuelles iOS Safari und Android Chrome. React 18 und 19, Vue 3.5 und neuer, Svelte 5.

## Agent Skills

Füge den Integrations-Skill für dein Framework zum Skills-Verzeichnis deines Agents hinzu:

- [Chrono React](https://github.com/zealakit/chrono/blob/main/skills/chrono-react.md) — Komponenten, kontrollierter Zustand, Styling-Hooks und Server Components.
- [Chrono Vue](https://github.com/zealakit/chrono/blob/main/skills/chrono-vue.md) — Komponenten, v-model-Zustand und Nuxt-Hinweise.
- [Chrono Svelte](https://github.com/zealakit/chrono/blob/main/skills/chrono-svelte.md) — Komponenten, Snippets, gebundener Zustand und SvelteKit-Hinweise.
- [Chrono Vanilla](https://github.com/zealakit/chrono/blob/main/skills/chrono-vanilla.md) — Controller, delegierte Listener und Lebenszyklus.

## License

MIT © Zealakit

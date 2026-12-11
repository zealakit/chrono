# @zealakit/chrono-picker-svelte

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Fertige Datums-, Zeit- und Datum-Zeit-Picker (mit Bereichsvarianten) für Svelte: ein Chrono-Eingabefeld, ein Overlay-Popover und ein Chrono-Panel, für dich zusammengesetzt. Das visuelle Styling liegt vollständig bei dir.

Der Picker liefert kein CSS mit und setzt keine visuellen Stile. Die Teile rendern deine eigenen Elemente und Klassen; der Zustand wird über `data-*`- und ARIA-Attribute bereitgestellt. Er basiert ausschließlich auf öffentlichen Chrono- und Overlay-APIs, sodass du dasselbe jederzeit auch selbst zusammensetzen kannst.

Vor 1.0: Die API kann sich zwischen Minor-Versionen ändern.

> **Note**
> Dieses Paket ist optional. Es kombiniert `@zealakit/chrono-svelte` mit dem Floating-Primitiv der Engine; keine andere Chrono-Komponente ist erforderlich.
>
> Chrono ist keine vollständige UI-Bibliothek und kein Design-System. Für eine andere Popup-Bibliothek setze ein Chrono-Eingabefeld und ein Panel selbst zusammen.

## Install

```bash
pnpm add @zealakit/chrono @zealakit/chrono-svelte @zealakit/chrono-picker-svelte @zealakit/ui-engine
```

Peer dependencies: `@zealakit/chrono-svelte`, `@zealakit/ui-engine`, `svelte`. Die Peers sind erforderlich; die Anwendung wählt ihre Versionen. Generierte IDs verwenden das `createId`-Format der Engine (`zealakit-picker-N`).

Die Adapter und Overlay haben eine Peer-Abhängigkeit zu `@zealakit/ui-engine`; eine Picker-App installiert es einmal in einer Version, die beide erfüllt (Overlays Engine-Release oder neuer).

## Picker

### Quick start

Platziere ein Eingabefeld, einen Auslöser und das Popup in einem Root. Der Root verwaltet den Wert und den Öffnungszustand; die Teile lesen sie.

```svelte
<script lang="ts">
  import {
    DatePickerContent,
    DatePickerInput,
    DatePickerRoot,
    DatePickerTrigger,
  } from "@zealakit/chrono-picker-svelte";
  let value = $state(null);
</script>

<DatePickerRoot bind:value>
  <DatePickerInput />
  <DatePickerTrigger>Open</DatePickerTrigger>
  <DatePickerContent />
</DatePickerRoot>
```

### Parts

Jeder Picker besteht aus denselben fünf Teilen mit denselben Props wie der Teil, den sie umschließen. Datum, Zeit und Datum-Zeit haben jeweils einen Einzel- und einen Bereichs-Picker.

| Part | Umschließt | Hinweise |
| --- | --- | --- |
| `Root` | state | Wert und Öffnungszustand sowie gemeinsame Optionen für Feld und Panel (`locale`, `timeZone`, `min`, `max`, `disabled`, `readOnly`, `now`). |
| `Input` | Chrono-Eingabefeld | Das Feld. `Alt+ArrowDown` öffnet das Popup; Tippen öffnet es nie. |
| `Trigger` | Overlay-Auslöser | Ein Button mit `aria-haspopup="dialog"` und `aria-expanded`. |
| `Content` | Overlay-Popup | `role="dialog"` mit barrierefreiem Namen; enthält das Panel. |
| `Panel` | Chrono-Panel | Übernimmt beim Öffnen den Fokus; eine Auswahl bestätigt und schließt. |

Die Teile sind benannte Exporte (`DatePickerRoot`, `DatePickerInput`, ...). Popover-Props (`placement`, `offset`, `portal`, `animation`) werden am Root angegeben und erreichen Overlay, das relativ zum Auslöser positioniert.

### Components

`DatePicker`, `DateRangePicker`, `TimePicker`, `TimeRangePicker`, `DateTimePicker` und `DateTimeRangePicker`.

### Root options

Wert-Optionen werden unverändert an Chrono durchgereicht; Öffnungs-Optionen werden an Overlay durchgereicht.

| Option | Typ | Beschreibung |
| --- | --- | --- |
| `value`, `defaultValue` | der Chrono-Wert | Kontrolliert oder unkontrolliert; `null` ist ein echter Wert. |
| `onValueChange` | `(value) => void` | Jede Änderung, einschließlich eines unvollständigen Bereichs. |
| `onValueCommit` | `(value) => void` | Eine Auswahl ist abgeschlossen; das Popup schließt direkt danach. |
| `open`, `defaultOpen` | `boolean` | Kontrollierte oder unkontrollierte Sichtbarkeit. |
| `onOpenChange` | `(open, reason) => void` | `reason` ist `trigger`, `input-key`, `outside-press`, `escape` oder `commit`. |

### Behavior

Beim Öffnen wechselt der Fokus in das Panel. Das Schließen nach einer Auswahl oder Escape gibt den Fokus an das Element zurück, das das Popup geöffnet hat (den Auslöser oder das Feld nach `Alt+ArrowDown`). Der Fokus wird nicht gefangen, und ein Klick auf das Feld schließt das Popup nie. In einem Bereich bricht das erste Escape die Vorschau ab und das nächste schließt das Popup. Der Outside-Press-Handler von Overlay weiß nicht, dass das Feld Teil des Pickers ist, daher entscheidet der Picker dies selbst.

## Agent Skill

Der [Chrono Svelte Skill](https://github.com/zealakit/chrono/blob/main/skills/chrono-svelte.md) beschreibt Integrationsschritte für Agents.

## License

MIT © Zealakit

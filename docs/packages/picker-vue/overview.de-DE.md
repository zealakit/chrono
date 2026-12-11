# @zealakit/chrono-picker-vue

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Gebrauchsfertige Datums-, Zeit- und Datum-Zeit-Picker (mit Bereichsvarianten) für Vue: ein Chrono-Eingabefeld, ein Overlay-Popover und ein Chrono-Panel, fertig für dich zusammengestellt. Das visuelle Styling übernimmst du selbst.

Der Picker liefert kein CSS mit und setzt keine visuellen Stile. Die Teile rendern deine eigenen Elemente und Klassen; der Zustand wird über `data-*`- und ARIA-Attribute bereitgestellt. Er baut ausschließlich auf öffentlichen Chrono- und Overlay-APIs auf, sodass du dasselbe jederzeit auch selbst zusammenstellen kannst.

Vor 1.0: Die API kann sich zwischen Minor-Versionen ändern.

> **Note**
> Dieses Paket ist optional. Es kombiniert `@zealakit/chrono-vue` mit dem Floating-Primitive der Engine; es werden keine weiteren Chrono-Komponenten benötigt.
>
> Chrono ist keine vollständige UI-Bibliothek und kein Designsystem. Für eine andere Popup-Bibliothek kombiniere Eingabefeld und Panel von Chrono selbst.

## Install

```bash
pnpm add @zealakit/chrono @zealakit/chrono-vue @zealakit/chrono-picker-vue @zealakit/ui-engine
```

Peer-Abhängigkeiten: `@zealakit/chrono-vue`, `@zealakit/ui-engine`, `vue`. Die Peer-Abhängigkeiten sind erforderlich; die App wählt deren Versionen. Generierte IDs verwenden das `createId`-Format der Engine (`zealakit-picker-N`).

Die Adapter und Overlay haben `@zealakit/ui-engine` als Peer-Abhängigkeit; eine Picker-App installiert es einmal in einer Version, die beide Anforderungen erfüllt (Overlay-Engine-Release oder neuer).

## Picker

### Quick start

Platziere ein Eingabefeld, einen Auslöser und das Popup in einem gemeinsamen Root. Das Root verwaltet den Wert und den Öffnungszustand; die Teile lesen sie.

```vue
<script setup lang="ts">
import { DatePicker } from "@zealakit/chrono-picker-vue";
</script>

<template>
  <DatePicker.Root v-model:value="value">
    <DatePicker.Input />
    <DatePicker.Trigger>Open</DatePicker.Trigger>
    <DatePicker.Content />
  </DatePicker.Root>
</template>
```

### Parts

Jeder Picker hat dieselben fünf Teile mit denselben Props wie der jeweils umschlossene Teil. Datum, Zeit und Datum-Zeit haben jeweils einen Einzel- und einen Bereichs-Picker.

| Part | Umschließt | Hinweise |
| --- | --- | --- |
| `Root` | state | Wert und Öffnungszustand sowie gemeinsame Optionen für Eingabefeld und Panel (`locale`, `timeZone`, `min`, `max`, `disabled`, `readOnly`, `now`). |
| `Input` | Chrono-Eingabe | Das Eingabefeld. `Alt+ArrowDown` öffnet das Popup; Tippen öffnet es nie. |
| `Trigger` | Overlay-Auslöser | Ein Button mit `aria-haspopup="dialog"` und `aria-expanded`. |
| `Content` | Overlay-Popup | `role="dialog"` mit barrierefreiem Namen; enthält das Panel. |
| `Panel` | Chrono-Panel | Übernimmt beim Öffnen den Fokus; eine Auswahl bestätigt und schließt. |

In React und Vue ist jeder Teil auch ein benannter Export (`DatePickerRoot`, `DatePickerInput`, ...). Positionierungs-Props (`placement`, `offset`, `portal`, `animation`) werden auf `Root` gesetzt und erreichen das Popover von Overlay, das relativ zum Auslöser positioniert wird.

### Components

`DatePicker`, `DateRangePicker`, `TimePicker`, `TimeRangePicker`, `DateTimePicker` und `DateTimeRangePicker`.

### Root options

Wertoptionen werden unverändert an Chrono durchgereicht; Öffnungsoptionen werden an Overlay durchgereicht.

| Option | Typ | Beschreibung |
| --- | --- | --- |
| `value`, `defaultValue` | der Chrono-Wert | Kontrolliert oder unkontrolliert; `null` ist ein echter Wert. |
| `onValueChange` | `(value) => void` | Jede Änderung, einschließlich eines unvollständigen Bereichs. |
| `onValueCommit` | `(value) => void` | Eine Auswahl ist abgeschlossen; das Popup schließt sich direkt danach. |
| `open`, `defaultOpen` | `boolean` | Kontrollierte oder unkontrollierte Sichtbarkeit. |
| `onOpenChange` | `(open, reason) => void` | `reason` ist `trigger`, `input-key`, `outside-press`, `escape` oder `commit`. |

### Behavior

Beim Öffnen wechselt der Fokus in das Panel. Beim Schließen nach einer Auswahl oder Escape kehrt der Fokus zu dem Element zurück, das das Popup geöffnet hat (dem Auslöser oder dem Eingabefeld nach `Alt+ArrowDown`). Der Fokus wird nicht gefangen, und ein Klick auf das Eingabefeld schließt das Popup nie. Bei einem Bereich bricht das erste Escape die Vorschau ab und das nächste schließt das Popup. Die Outside-Press-Erkennung von Overlay weiß nicht, dass das Eingabefeld zum Picker gehört, daher entscheidet der Picker dies selbst.

## Agent Skill

Der [Chrono Vue skill](https://github.com/zealakit/chrono/blob/main/skills/chrono-vue.md) beschreibt die Integrationsschritte für Agenten.

## License

MIT © Zealakit

# @zealakit/chrono-picker-react

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Fertige Datums-, Zeit- und Datums-/Zeit-Picker (mit Bereichsvarianten) für React: ein Chrono-Eingabefeld, ein Overlay-Popover und ein Chrono-Panel, für dich zusammengesetzt. Das visuelle Styling liegt vollständig bei dir.

Der Picker liefert kein CSS mit und setzt keine visuellen Stile. Teile rendern deine eigenen Elemente und Klassen; der Zustand wird über `data-*`- und ARIA-Attribute bereitgestellt. Er baut ausschließlich auf öffentlichen Chrono- und Overlay-APIs auf, sodass du dasselbe jederzeit selbst zusammensetzen kannst.

Vor 1.0: Die API kann sich zwischen Minor-Versionen ändern.

> **Note**
> Dieses Paket ist optional. Es kombiniert `@zealakit/chrono-react` mit dem Floating-Primitiv der Engine; keine andere Chrono-Komponente ist erforderlich.
>
> Chrono ist keine vollständige UI-Bibliothek und kein Designsystem. Für eine andere Popup-Bibliothek setze Eingabefeld und Panel von Chrono selbst zusammen.

## Install

```bash
pnpm add @zealakit/chrono @zealakit/chrono-react @zealakit/chrono-picker-react @zealakit/ui-engine
```

Peer-Dependencies: `@zealakit/chrono-react`, `@zealakit/ui-engine`, `react` und `react-dom`. Die Peers sind erforderlich; die App wählt ihre Versionen. Generierte IDs verwenden das `createId`-Format der Engine (`zealakit-picker-N`).

Die Adapter und Overlay haben eine Peer-Dependency auf `@zealakit/ui-engine`; eine Picker-App installiert es einmal in einer Version, die beide Anforderungen erfüllt (Overlays Engine-Release oder neuer).

## Picker

### Quick start

Platziere ein Feld, einen Trigger und das Popup in einem Root. Der Root besitzt den Wert und den Öffnungszustand; die Teile lesen sie.

```tsx
import { DatePicker } from "@zealakit/chrono-picker-react";

export function CheckIn() {
  const [value, setValue] = useState<DateValue>(null);
  return (
    <DatePicker.Root value={value} onValueChange={setValue}>
      <DatePicker.Input />
      <DatePicker.Trigger>Open</DatePicker.Trigger>
      <DatePicker.Content />
    </DatePicker.Root>
  );
}
```

### Parts

Jeder Picker hat dieselben fünf Teile mit denselben Props wie der Teil, den er umschließt. Datum, Zeit und Datum-Zeit haben jeweils einen Einzel- und einen Bereichs-Picker.

| Part | Wraps | Notes |
| --- | --- | --- |
| `Root` | state | Wert und Öffnungszustand sowie gemeinsame Optionen von Feld und Panel (`locale`, `timeZone`, `min`, `max`, `disabled`, `readOnly`, `now`). |
| `Input` | Chrono-Eingabe | Das Feld. `Alt+ArrowDown` öffnet das Popup; Tippen öffnet es nie. |
| `Trigger` | Overlay-Trigger | Ein Button mit `aria-haspopup="dialog"` und `aria-expanded`. |
| `Content` | Overlay-Popup | `role="dialog"` mit barrierefreiem Namen; enthält das Panel. |
| `Panel` | Chrono-Panel | Übernimmt beim Öffnen den Fokus; eine Auswahl übernimmt den Wert und schließt. |

In React und Vue ist jeder Teil auch ein benannter Export (`DatePickerRoot`, `DatePickerInput`, ...). `Content` übernimmt Overlays Positionierungs-Props (`side`, `align`, `sideOffset`, `portal`, `animation`) und verankert sich am Feld.

### Components

`DatePicker`, `DateRangePicker`, `TimePicker`, `TimeRangePicker`, `DateTimePicker` und `DateTimeRangePicker`.

### Root options

Wert-Optionen werden unverändert an Chrono durchgereicht; Öffnungs-Optionen werden an Overlay durchgereicht.

| Option | Type | Description |
| --- | --- | --- |
| `value`, `defaultValue` | der Chrono-Wert | Kontrolliert oder unkontrolliert; `null` ist ein echter Wert. |
| `onValueChange` | `(value) => void` | Jede Änderung, einschließlich eines Teilbereichs. |
| `onValueCommit` | `(value) => void` | Eine Auswahl ist abgeschlossen; das Popup schließt direkt danach. |
| `open`, `defaultOpen` | `boolean` | Kontrollierte oder unkontrollierte Sichtbarkeit. |
| `onOpenChange` | `(open, reason) => void` | `reason` ist `trigger`, `input-key`, `outside-press`, `escape` oder `commit`. |

### Behavior

Beim Öffnen wandert der Fokus in das Panel. Das Schließen nach einer Auswahl oder Escape gibt den Fokus an das Element zurück, das das Popup geöffnet hat (den Trigger, oder das Feld nach `Alt+ArrowDown`). Der Fokus wird nicht gefangen, und ein Klick auf das Feld schließt das Popup nie. Bei einem Bereich bricht das erste Escape die Vorschau ab und das nächste schließt das Popup. Overlays Outside-Press weiß nicht, dass das Feld Teil des Pickers ist, daher entscheidet der Picker selbst darüber.

## Agent Skill

Der [Chrono-React-Skill](https://github.com/zealakit/chrono/blob/main/skills/chrono-react.md) beschreibt die Integrationsschritte für Agents.

## License

MIT © Zealakit

# @zealakit/chrono-react

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Headless-Calendar-Komponenten für React: Monats-, Wochen-, Arbeitswochen-, Tages-, Agenda-, Mehrmonats- und benutzerdefinierte Ansichten, Navigation sowie ein Mini Calendar. Das visuelle Styling liegt vollständig bei Ihnen.

Chrono liefert kein CSS mit und setzt keine visuellen Stile. Die Teile rendern Ihre eigenen Elemente und Klassen; der Zustand wird über `data-*`- und ARIA-Attribute bereitgestellt, sodass Ihr CSS jedes Aussehen bestimmt.

Vor 1.0: Die API kann sich zwischen Minor-Versionen ändern.

> **Note**
> Chrono ist ein fokussiertes, headless Set aus Calendar-Ansichten sowie Date-, Time- und DateTime-Komponenten. Es liefert kein CSS mit und rendert kein gestyltes Markup, sodass Sie die volle Kontrolle über das Erscheinungsbild behalten. Release 0.8.0 ergänzt wiederkehrende Ereignisse als opt-in-Paket. Der neue Einstiegspunkt `/date` ergänzt Datumseingaben und -panels; `/time` ergänzt Zeiteingaben und -panels; `/datetime` kombiniert beide.
>
> Chrono ist keine vollständige UI-Bibliothek oder ein Design-System und enthält keinen Code für Popups, Overlays oder Positionierung. Platzieren Sie die Panels bei Bedarf in Ihrem eigenen Popup.

## Install

```bash
pnpm add @zealakit/chrono @zealakit/chrono-react @zealakit/ui-engine
```

Peer-Abhängigkeiten: `react` `^18.0.0 || ^19.0.0`, `react-dom` `^18.0.0 || ^19.0.0`.

## Calendar

### Quick start

Erstellen Sie einen Kalender und setzen Sie seine Teile zusammen. Jeder Teil ist optional; rendern Sie nur das, was Sie brauchen.

```tsx
import {
  Calendar,
  CalendarMonthGrid,
  CalendarNextButton,
  CalendarPrevButton,
  CalendarTitle,
} from "@zealakit/chrono-react";

export function Planner() {
  return (
    <Calendar locale="en-US" weekStartsOn={1}>
      <CalendarPrevButton>Prev</CalendarPrevButton>
      <CalendarTitle />
      <CalendarNextButton>Next</CalendarNextButton>
      <CalendarMonthGrid className="month" />
    </Calendar>
  );
}
```

### Import styles

Jede Domäne ist sowohl über den Root-Einstiegspunkt als auch über ihren eigenen Subpfad erreichbar. Beide liefern dieselben Bindungen, sodass Sie sie frei mischen können.

```ts
// Domain subpath
import { Calendar, CalendarMonthGrid } from "@zealakit/chrono-react/calendar";

// Root entry: re-exports every domain, same bindings
import { Calendar, getCalendarTitle } from "@zealakit/chrono-react";
```

Der Root-Einstiegspunkt re-exportiert auch dieselben Hilfsfunktionen, sodass ein Server Component oder eine Server Action sie aufrufen kann, ohne Komponenten-Code zu laden.

### Parts

| Part | Renders | Purpose |
| --- | --- | --- |
| `Calendar` | `div` | Erstellt den Kalender. Nimmt die untenstehenden Optionen entgegen. |
| `CalendarTitle` | `h2` | Der Titeltext. Wird bei Änderungen höflich angekündigt. |
| `CalendarPrevButton`, `CalendarNextButton`, `CalendarTodayButton` | `button` | Navigation. Der Zurück- und Weiter-Button erhalten `aria-disabled` bei `min` und `max`. |
| `CalendarViewButton` | `button` | Wechselt zu seiner `view`. `aria-pressed` markiert die aktive Ansicht. |
| `CalendarMonthGrid` | `table` | Wochentagsköpfe, optionale Wochennummern und eine Zelle pro Tag. `month` wählt das Raster einer Mehrmonatsansicht. |
| `CalendarWeekdayHeader`, `CalendarWeekNumber`, `CalendarCell` | `th`, `th`, `td` | Die Bestandteile eines Monatsrasters. Nutzen Sie sie für Ihr eigenes Raster. |
| `CalendarTimeGrid` | `div` | Tagesspalten und Zeitfenster, noch ohne Ereignisse. |
| `CalendarTimeGridColumnHeader` | `div` | Der fokussierbare Tageskopf eines Zeitrasters. |
| `CalendarTimeGridSlot` | `div` | Ein Zeitfenster eines Tages. Noch nicht fokussierbar. |
| `CalendarAgenda`, `CalendarAgendaDay` | `ul`, `li` | Die Agendaliste und ihre Tage. |
| `MiniCalendar` | `div` | Ein Monatskalender, optional mit dem Hauptkalender synchronisiert. |
| `MiniCalendarTitle`, `MiniCalendarPrevButton`, `MiniCalendarNextButton` | `h2`, `button`, `button` | Titel und Blättern des Mini Calendar. |
| `MiniCalendarGrid`, `MiniCalendarWeekdayHeader`, `MiniCalendarCell` | `table`, `th`, `td` | Das Raster des Mini Calendar und seine Bestandteile. |

### Calendar options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `view` | `string` | — | Gesteuerte Ansichts-ID: `month`, `week`, `workWeek`, `day`, `agenda`, `multiMonth` oder eine eigene Ansicht. |
| `defaultView` | `string` | `"month"` | Anfangsansicht im ungesteuerten Modus. |
| `date` | `DateInput` | — | Gesteuertes Datum, um das der Bereich aufgebaut wird. |
| `defaultDate` | `DateInput` | today | Anfangsdatum im ungesteuerten Modus. |
| `onViewChange` | `(view) => void` | — | Die Ansicht hat sich geändert. |
| `onDateChange` | `(date) => void` | — | Das Datum, um das der Bereich aufgebaut wird, hat sich geändert. |
| `onVisibleRangeChange` | `(range, { view }) => void` | — | Wird einmal nach dem Mounten und bei jeder Änderung des sichtbaren Bereichs ausgelöst. Laden Sie Ereignisse für diesen Bereich. |
| `onDateActivate` | `(date, { view, source }) => void` | — | Ein Tag wurde angeklickt oder Enter gedrückt. Calendar tut sonst nichts; Sie entscheiden, was es bedeutet. |
| `views` | `Record<string, ViewDefinition>` | — | Benutzerdefinierte Ansichten, die über die eingebauten gemergt werden. |
| `locale` | `string` | runtime locale | BCP-47-Tag. Für Server-Rendering übergeben. |
| `weekStartsOn` | `1`–`7` | locale | Erster Wochentag, 1 = Montag. |
| `hiddenDays` | `DayOfWeek[]` | `[]` | Blendet Wochentage in jedem Layout aus. |
| `timeZone` | `string` | runtime zone | IANA-Zeitzone zur Bestimmung des heutigen Tages. |
| `now` | `number` | `Date.now()` | Epoch-Millisekunden als aktueller Zeitpunkt. Für Server-Rendering übergeben. |
| `min`, `max` | `DateInput` | — | Begrenzt die Navigation. Tage außerhalb werden mit `data-disabled` markiert. |
| `timeGrid` | `{ start, end, step, workingHours }` | 30-minute slots | Zeitachse des Zeitrasters. `step` in Minuten; `workingHours` ist `{ start, end, days }`. |
| `weekNumbers` | `"iso" \| "locale" \| false` | `false` | Zeigt Wochennummern in Monatsrastern an. |
| `messages` | `Partial<Messages>` | English | Barrierefreie Namen und Zustandswörter. Nur Englisch wird mitgeliefert; übergeben Sie eigene zum Übersetzen. |
| `selectedDate` | `DateInput` | — | Markiert einen Tag mit `data-selected`. Calendar ändert ihn nie selbst; Sie setzen ihn, z. B. aus `onDateActivate`. |
| `highlightedDates` | `DateInput[] \| (date) => boolean` | — | Markiert Tage mit `data-highlighted`. |

### Views

Eine Ansicht ist Datenstruktur: ein Layout, eine Länge und eine Ausrichtung. Fügen Sie eigene über `views` hinzu.

| View | Layout | Range |
| --- | --- | --- |
| `month` | month | Ein Monat mit angrenzenden Tagen, 6 Zeilen. |
| `week` | time grid | Eine Woche. |
| `workWeek` | time grid | Eine Woche ohne das Wochenende der Locale. |
| `day` | time grid | Ein Tag. |
| `agenda` | list | Sieben Tage ab dem Datum. |
| `multiMonth` | month | Drei Monate. |

```tsx
<Calendar
  views={{ threeDay: { layout: "time-grid", length: { days: 3 }, align: "day" } }}
  defaultView="threeDay"
/>
```

### Controlled usage

Lassen Sie `view` und `date` für ungesteuerte Nutzung ungesetzt oder steuern Sie sie selbst. Calendar meldet nur Änderungen und speichert nie etwas.

```tsx
const [view, setView] = useState("month");
const [date, setDate] = useState(toPlainDate("2026-11-17"));

<Calendar view={view} onViewChange={setView} date={date} onDateChange={setDate} />
```

### Mini Calendar

Der Mini Calendar hat seinen eigenen Monat. Übergeben Sie `syncWith`, und er folgt dem Hauptkalender, wenn das Hauptdatum seinen Monat verlässt; Benutzer können ihn weiterhin unabhängig blättern.

```tsx
<MiniCalendar
  syncWith={range ? { date, visibleRange: range } : undefined}
  isMarked={(day) => hasEvents(day)}
  onNavigate={setDate}
>
  <MiniCalendarPrevButton />
  <MiniCalendarTitle />
  <MiniCalendarNextButton />
  <MiniCalendarGrid />
</MiniCalendar>
```

`MiniCalendar` akzeptiert `month` / `defaultMonth` / `onMonthChange`, `syncWith` (`{ date, visibleRange }` des Hauptkalenders), `isMarked` (`(date) => boolean`, z. B. Tage mit Ereignissen), `onNavigate` (`(date) => void`) sowie die gemeinsamen Optionen `locale`, `weekStartsOn`, `timeZone`, `now`, `min`, `max`, `weekNumbers`, `messages`, `selectedDate` und `highlightedDates`.

### Keyboard

| Key | Action |
| --- | --- |
| `←` `→` | Vorheriger oder nächster Tag. In Rechts-nach-links-Locales vertauscht. |
| `↑` `↓` | Vorherige oder nächste Woche im Monatsraster; vorheriger oder nächster Tag in der Agenda. |
| `Home` `End` | Anfang oder Ende der Woche bzw. erster oder letzter Tag eines Zeitrasters oder einer Agenda. |
| `PageUp` `PageDown` | Vorheriger oder nächster Bereich (Monat, Woche, ...). Im Monatsraster springt `Shift` um ein Jahr. |
| `Enter` | Aktiviert den fokussierten Tag (`onDateActivate`). |

### Server rendering

Übergeben Sie `now` und `locale` (sowie `timeZone`), damit Server und Client dasselbe Markup rendern. Ohne diese liest Chrono die Laufzeituhr und -Locale, die sich zwischen Server und Browser unterscheiden.

```tsx
<Calendar now={now} locale="en-US" timeZone="UTC" />
```

## React Server Components

Komponenten und Hooks sind Client-Komponenten. Die Hilfsfunktionen (`getCalendarTitle`, `getRange`, `getVisibleRange`, `toPlainDate`, `toIsoString`, `isSameDay`) tragen keine Direktive, sodass Server Components und Server Actions sie über beide Einstiegspunkte aufrufen können.

```ts
// A Server Component: no "use client" needed for utilities.
import { getCalendarTitle, getRange } from "@zealakit/chrono-react/calendar";
```

## Events

Übergeben Sie `events` und rendern Sie die Segmente jeder Zelle mit `CalendarEvents` und `CalendarEvent`; Chrono berechnet Bahnen, Spalten, Überlauf und Fortsetzungs-Flags, und Sie rendern den Inhalt. Übergeben Sie `eventLimit="auto"`, um die sichtbare Zelle zu messen, und lauschen Sie auf `onSelectRange` zum Erstellen per Ziehen.

```tsx
<Calendar events={events} eventLimit="auto" onSelectRange={create}>
  <CalendarMonthGrid>
    {(day) => (
      <CalendarEvents day={day}>
        {(segments) =>
          segments.map((segment) => (
            <CalendarEvent key={segment.key} segment={segment} />
          ))
        }
      </CalendarEvents>
    )}
  </CalendarMonthGrid>
</Calendar>
```

| Part | Renders | Purpose |
| --- | --- | --- |
| `CalendarEvents` | `div` | Die Ereignisliste einer Zelle; ihre Render-Prop erhält die Segmente dieser Zelle. |
| `CalendarEvent` | `div` | Ein Segment, mit `segment.event` als Ihrem Originalobjekt. |
| `CalendarMoreButton` | `button` | Das „+N more“-Steuerelement; es löst `onMoreActivate` aus. |
| `CalendarAllDayRow` | `div` | Die Ganztageszeile des Zeitrasters; ihre Render-Prop erhält `{ days, segments }`. |
| `CalendarNowIndicator` | `div` | Die aktuelle Zeitlinie, wird nur gerendert, wenn sie innerhalb der Achse liegt. |
| `CalendarSelectionPreview` | `div` | Ein Auswahlvorschau-Element pro abgedecktem Tag. |

Ereignispositionen sind einheitenlose Zahlen in den benutzerdefinierten Eigenschaften `--chrono-event-*`, sodass Ihr CSS die Einheiten und die Layoutmethode bestimmt. `Enter` oder `F2` betritt die Ereignisse einer Zelle, `Space` wählt aus, `Enter` aktiviert und `Escape` kehrt zum Tag zurück.

### Recurring events

Wiederkehrende Ereignisse sind ein **Opt-in-Paket**: Importieren Sie `recurrence` und übergeben Sie es als Option `recurrence`. Apps, die es nicht importieren, behalten die Basisgröße und sehen nur das erste Vorkommen jeder Serie.

```tsx
import { Calendar, CalendarEvent, CalendarEvents, CalendarMonthGrid, recurrence } from "@zealakit/chrono-react";

<Calendar recurrence={recurrence} events={events}>
  <CalendarMonthGrid>
    {(day) => (
      <CalendarEvents day={day}>
        {(segments) =>
          segments.map((segment) => (
            <CalendarEvent key={segment.key} segment={segment} />
          ))
        }
      </CalendarEvents>
    )}
  </CalendarMonthGrid>
</Calendar>
```

Geben Sie einer Serie ein `rrule` (einen RFC-5545-Wert oder eine geparste Regel) und optional `exdates` und `rdates`. Chrono unterstützt `FREQ` DAILY, WEEKLY, MONTHLY und YEARLY mit `INTERVAL`, `COUNT`, `UNTIL`, `BYDAY` (einschließlich Ordinalzahlen wie `-1FR`), `BYMONTHDAY`, `BYMONTH` und `WKST`. Alles außerhalb dieser Teilmenge fällt auf das erste Vorkommen zurück und ruft `onRecurrenceError(event, error)` einmal pro Serie und Fehlercode auf.

- Vorkommen behalten die Wanduhrzeit der Serie in der Anzeige-`timeZone` bei, sodass ein Stand-up um 09:00 auch über die Sommerzeit hinweg um 09:00 bleibt.
- `COUNT` zählt erzeugte Vorkommen vor `exdates`; `UNTIL` ist inklusiv. Ungültige Daten (31. Februar) werden übersprungen.
- Eine Überschreibung (Override) ist ein Ereignis mit `recurringId` (der Serien-ID) und `recurrenceId` (dem ursprünglichen Beginn des Vorkommens). Sie ersetzt dieses Vorkommen.
- `segment.recurrence` enthält `{ recurringId, occurrenceStart, isOverride, series }`; Vorkommens-Keys lauten `${seriesId}:${occurrenceStart}`.
- Das Bearbeiten bleibt ein Vorschlag: `onEventChange` erhält ebenfalls `change.recurrence`. Fragen Sie den Benutzer, ob nur dieses, dieses und folgende oder alle Vorkommen geändert werden sollen, rufen Sie dann `applyRecurrenceChange` oder `applyRecurrenceDelete` auf und speichern Sie die zurückgegebenen Ereignisse selbst. Chrono schreibt niemals in `events`.
- `expandRecurrence`, `parseRRule` und `stringifyRRule` sind reine Funktionen, sodass dieselben Regeln auf dem Server expandiert werden können.

### Move and resize

Setzen Sie `editable`, damit Benutzer Ereignisse verschieben und in der Größe ändern können. Chrono **schlägt** eine Änderung nur vor: `onEventChange(proposal)` erhält `{ kind, event, from, to, source }` und Ihre App entscheidet. Geben Sie `false` (oder ein Promise, das zu `false` auflöst) zurück, um sie abzulehnen; alles andere akzeptiert sie, und das Ereignis bleibt im Zustand `data-pending`, bis Ihre `events` die neuen Zeiten enthalten (oder `pendingTimeout`, standardmäßig 10 s, abläuft). Chrono ändert `events` niemals selbst, persistiert nicht und synchronisiert nicht.

```tsx
<Calendar
  editable
  events={events}
  onEventChange={async (change) => (await save(change)).ok}
>
  <CalendarMonthGrid>
    {(day) => (
      <>
        <CalendarEvents day={day}>
          {(segments) =>
            segments.map((segment) => (
              <CalendarEvent key={segment.key} segment={segment}>
                <CalendarEventResizeHandle segment={segment} edge="end" />
              </CalendarEvent>
            ))
          }
        </CalendarEvents>
        <CalendarEventDragPreview day={day} />
      </>
    )}
  </CalendarMonthGrid>
</Calendar>
```

| Option | Purpose |
| --- | --- |
| `editable`, `isEventEditable` | Aktiviert die Bearbeitung für den Kalender oder pro Ereignis. Ein Ereignis kann auch `editable`, `movable` oder `resizable` auf `false` setzen. |
| `snapDuration`, `defaultTimedDuration` | Minuten zum Einrasten (Standard: Slot-Dauer) und die Dauer eines Ganztagesereignisses beim Ablegen im Zeitraster (Standard 60). |
| `allowAllDayConversion` | Erlaubt das Ziehen zwischen Ganztageszeile und Zeitraster (Standard `true`). |
| `validateEventChange` | Geben Sie `false` zurück, um das Ziel als `data-invalid` zu markieren und das Ablegen zu blockieren. |
| `autoScroll`, `scrollContainer` | Scrollt den Container, wenn der Zeiger nahe am Rand ist. |
| `keyboardShortcuts` | `M` verschiebt, `R` ändert das Ende, `Shift+R` den Anfang; `false` schaltet sie aus. Pfeiltasten bewegen schrittweise, `Enter` legt ab, `Escape` bricht ab. |

`CalendarEventResizeHandle` rendert einen Griff innerhalb eines Ereignisses, und `CalendarEventDragPreview` rendert ein `aria-hidden`-Vorschauelement pro abgedeckter Zelle während des Ziehens. Chrono schreibt nur `data-*`-Zustände und `--chrono-*`-Zahlen: Geben Sie Ereignissen und Griffen `touch-action: none` in Ihrem CSS und stylen Sie `[data-dragging]`, `[data-pending]` und `[data-invalid]` selbst. Ein Ziehen erfordert 4 px Bewegung (Touch erfordert 400 ms Halten), sodass ein Klick weiterhin auswählt.

### Resources

Ressourcenansichten sind ein **Opt-in-Ansichtspaket**: Importieren Sie `resourceViews` und übergeben Sie es als `views`, sodass Apps ohne Ressourcen den Code nicht ausliefern. Übergeben Sie `resources` (eine flache Liste; `parentId` bildet einen Baum) und geben Sie Ereignissen eine `resourceId` (eine ID oder ein Array, um ein Ereignis in mehreren Ressourcen anzuzeigen). Chrono ordnet Spalten, Zeilen und Ereignisse an; Ihre App besitzt Ressourcen, Berechtigungen und Regeln.

```tsx
import { Calendar, CalendarTimeline, CalendarTimelineRow, CalendarTimelineRowHeader, CalendarResourceEvent, resourceViews } from "@zealakit/chrono-react/calendar";

<Calendar views={resourceViews} defaultView="timelineWeek" resources={rooms} events={bookings}>
  <CalendarTimeline>
    {(layout) =>
      layout.rows.map((row) => (
        <CalendarTimelineRow key={row.key} row={row}>
          <CalendarTimelineRowHeader row={row} />
          {layout.pieces
            .filter((piece) => piece.rowKey === row.key)
            .map((piece) => <CalendarResourceEvent key={piece.key} piece={piece} />)}
        </CalendarTimelineRow>
      ))
    }
  </CalendarTimeline>
</Calendar>
```

| View | Layout |
| --- | --- |
| `resourceDay`, `resourceWeek` | Spalten sind Tage × Ressourcen (`resourceGrouping`: `"resource-first"` oder `"date-first"`), jeweils wie ein normaler Zeitraster-Tag angeordnet. |
| `timelineDay`, `timelineWeek`, `timelineMonth` | Eine Zeile pro Ressource auf einer horizontalen Achse. Eine Definition setzt `slot` (`{ minutes }`, `{ days }` oder `{ weeks }`) und `headerRows` (z. B. `["day", "hour"]`). |

Teile: `CalendarResourceGrid`, `CalendarResourceHeader`, `CalendarResourceGroupHeader`, `CalendarTimeline`, `CalendarTimelineHeaderCell`, `CalendarTimelineRow`, `CalendarTimelineRowHeader`, `CalendarTimelineCell` und `CalendarResourceEvent`.

Ereignisse tragen `--chrono-event-left` und `--chrono-event-width` (Bruchteile der Achse) in einer Timeline, und jede Zeile trägt `--chrono-row-lanes`, sodass Ihr CSS die Größen bestimmt. Gruppierte Ressourcen nutzen das `treegrid`-Muster (`aria-level`, `aria-expanded`); `collapsedResourceIds` (oder `toggleResource`) klappt eine Gruppe ein. `zoomLevels` listet Ansichts-IDs von fein nach grob für `zoomIn()` und `zoomOut()`. `resourceWindow` und `slotWindow` (halboffen) ordnen nur ein Fenster an und legen die Gesamtzahlen offen, sodass ein App-Virtualizer sie steuern kann; Chrono liefert keinen Virtualizer mit. Ereignisse ohne `resourceId` werden in Ressourcenansichten nicht angezeigt. Noch nicht verfügbar: Ziehen zwischen Ressourcen, ressourcenspezifische Arbeitszeiten, `scrollToTime` und Treegrid-Pfeiltastennavigation.

## Date

Fünf unabhängige, ungestylte Komponenten: `DateInput`, `DatePanel`, `DateRangeInput`, `DateRangePanel` und `MultiDatePanel`. Sie funktionieren allein, gemeinsam über einen geteilten Wert und in jedem Popup Ihrer Wahl. Chrono hat kein Popup: Öffnen, Positionieren und Schließen gehören Ihrer App.

### Date quick start

Teilen Sie einen Wert zwischen einem Eingabefeld und einem Panel. Tippen bewegt das Panel; das Auswählen eines Tages füllt das Feld.

```tsx
import { useState } from "react";
import { DateInput, DatePanel } from "@zealakit/chrono-react/date";
import type { DateValue } from "@zealakit/chrono-react/date";

export function Booking() {
  const [value, setValue] = useState<DateValue>(null);
  return (
    <>
      <DateInput value={value} onValueChange={setValue} name="check-in" />
      <DatePanel value={value} onValueChange={setValue} />
    </>
  );
}
```

### Date parts

Jeder Teil ist optional. Ein Panel oder Eingabefeld ohne Kinder zeichnet ein Standardlayout; setzen Sie die Teile für Ihr eigenes zusammen.

| Part | Default element | Notes |
| --- | --- | --- |
| `DateInput` | `div` | Gruppe von Segmenten oder ein Textfeld mit `mode="text"` |
| `DateInputSegment, DateInputLiteral` | `span` | Ein Teil (Spinbutton) und ein Trennzeichen |
| `DateInputTextField, DateInputClearButton` | `input, button` | Textmodus-Feld und Löschen-Button |
| `DateRangeInput, DateRangeInputStart, DateRangeInputEnd` | `div` | Zwei Felder in einer Gruppe |
| `DatePanel, DateRangePanel, MultiDatePanel` | `div` | Die drei Panel-Wurzeln; Bereich zeigt zwei Monate |
| `DatePanelTitle, DatePanelLevelButton` | `h2, button` | Titel und der Titel als Ebenenumschalter |
| `DatePanelPrevButton, DatePanelNextButton, DatePanelTodayButton` | `button` | Blättern und Heute |
| `DatePanelGrid, DatePanelWeekdayHeader, DatePanelWeekNumber, DatePanelCell` | `table, th, td` | Das Raster der aktuellen Ebene |

### Change and commit

`onValueChange` wird bei jeder Änderung ausgelöst, einschließlich eines unvollständigen Bereichs. `onValueCommit` wird ausgelöst, wenn eine Auswahl vollständig ist: Ein Tag wurde gewählt, ein Bereich hat beide Enden oder ein eingegebener Wert ist bei Blur oder Enter gültig. Schließen Sie Ihr Popup beim Commit. Eine Mehrfachauswahl committet niemals von selbst; rufen Sie `commit()` auf.

### Date keyboard

Pfeiltasten, Home/End und PageUp/PageDown bewegen den Fokus. Enter oder Space wählt aus (schaltet in einem Multi-Panel um; Shift+Enter fügt die Spanne ab dem letzten Tag hinzu). Ctrl oder Cmd mit ArrowUp geht eine Ebene höher (Tag, Monat, Jahr). Escape bricht einen Bereichsentwurf ab und wird ansonsten durchgelassen, damit sich Ihr Popup schließen kann. In einem Eingabefeld werden Ziffern getippt und springen weiter, ArrowUp und ArrowDown schalten mit Umbruch, Backspace löscht einen Teil und ArrowLeft sowie ArrowRight wechseln zwischen den Teilen (in Rechts-nach-links-Sprachen vertauscht).

### Forms and validity

Setzen Sie `name`, und die Wurzel rendert ein verstecktes Input mit dem ISO-Wert (`2026-11-17`). Ein Bereich verwendet `name-start` und `name-end` (oder `startName` und `endName`); ein Multi-Panel ist kein Feld. Ein Formular-Reset stellt `defaultValue` wieder her. Ungültige Eingaben behalten das Getippte bei und melden `validity` (`empty`, `incomplete`, `invalid-date`, `before-min`, `after-max`, `disabled`, `unavailable`, `valid`) als `aria-invalid` und `data-invalid`; der Fehlertext stammt von Ihnen.

### Range presets

`getPresetRange(preset, { today, weekStartsOn, fiscalYearStartMonth })` liefert den inklusiven Bereich für `today`, `yesterday`, `last7Days`, `last30Days`, `thisWeek`, `lastWeek`, `thisMonth`, `lastMonth`, `thisQuarter`, `lastQuarter`, `yearToDate`, `thisYear`, `lastYear` oder ein eigenes `{ unit, amount, align }`. `matchPreset` zeigt an, welches Preset dem aktuellen Wert entspricht, für `aria-pressed` auf Ihren eigenen Buttons. Presets sind reine Hilfsfunktionen: Die Buttons gehören Ihnen.

### Popup recipes

Platzieren Sie ein Panel in jeder Popup-Bibliothek: Setzen Sie `autoFocus`, damit der Fokus ins Panel wandert (standardmäßig aus, damit ein Inline-Panel nie den Fokus stiehlt), schließen Sie bei `onValueCommit` und lassen Sie das Popup den Fokus wiederherstellen. Das Panel stoppt Escape niemals, außer es hat gerade einen Bereichsentwurf abgebrochen. Der Foundation-Typ `DateInput` wird von den Adaptern als `DateInputValue` exportiert, da `DateInput` jetzt eine Komponente ist.

## Time

Vier unabhängige, ungestylte Komponenten ohne Datum und ohne Zeitzone: `TimeInput`, `TimePanel`, `TimeRangeInput` und `TimeRangePanel`. Sie eignen sich für Öffnungszeiten, Arbeitszeiten, Tagespläne und Terminslots. Wie die Date-Komponenten haben sie kein eigenes Popup.

### Time quick start

Teilen Sie einen Wert zwischen einem segmentierten Feld und einem Panel. Tippen bewegt das Panel; das Auswählen einer Option füllt das Feld.

```tsx
import { useState } from "react";
import { TimeInput, TimePanel } from "@zealakit/chrono-react/time";
import type { TimeValue } from "@zealakit/chrono-react/time";

export function Opening() {
  const [value, setValue] = useState<TimeValue>(null);
  return (
    <>
      <TimeInput value={value} onValueChange={setValue} name="opens" />
      <TimePanel value={value} onValueChange={setValue} step={{ minutes: 15 }} />
    </>
  );
}
```

### Time parts

Jeder Teil ist optional. Ein Panel ohne Kinder zeichnet sein Standardlayout.

| Part | Default element | Notes |
| --- | --- | --- |
| `TimeInput` | `div` | Gruppe von Segmenten oder ein Textfeld mit `mode="text"` |
| `TimeInputSegment, TimeInputLiteral` | `span` | Ein Teil (Spinbutton) und ein Trennzeichen |
| `TimeInputTextField, TimeInputClearButton` | `input, button` | Textmodus-Feld und Löschen-Button |
| `TimeRangeInput, TimeRangeInputStart, TimeRangeInputEnd` | `div` | Zwei Felder in einer Gruppe |
| `TimePanel, TimeRangePanel` | `div` | Beide Layouts; eine Bereichsliste ist Standard |
| `TimePanelColumn` | `div` | Spaltenlayout: eine Listbox pro Teil |
| `TimePanelList, TimePanelGroup, TimePanelGroupLabel` | `div` | Listenlayout und seine Gruppen |
| `TimePanelOption` | `div` | Eine Zeit oder ein Slot; eigener Inhalt kann `slot.data` lesen |
| `TimeRangePanelStart, TimeRangePanelEnd` | `div` | Spaltenlayout eines Bereichs: je ein Spaltensatz |

### Layouts and slots

`layout="columns"` zeigt eine Listbox pro Teil (Stunde, Minute, Sekunde, Tageszeit). `layout="list"` zeigt eine Listbox mit Zeiten alle `step` oder mit Slots über `slotDuration` bzw. ein explizites `slots`-Array (`{ start, end?, available?, data? }`). Das `data` eines Slots gehört Ihnen: Lesen Sie es im Optionsinhalt. `groupBy` akzeptiert `"hour"`, `"dayPeriod"` (Labels aus `Intl`) oder Ihre eigene Funktion. `granularity` ist `hour`, `minute` oder `second`, `hourCycle` ist `h12` oder `h23` (Standard aus der Locale) und `step` setzt das Minuten- oder Sekundenintervall. Nicht erlaubte Stunden oder Optionen bleiben fokussierbar, können aber nicht gewählt werden.

### Overnight ranges

Ein Zeitbereich ist halboffen `[start, end)`. Mit `allowOvernight` bedeutet ein `end` vor `start` den nächsten Tag (`23:00` bis `02:00`, `duration` 180 Minuten, `crossesMidnight` true). `09:00` bis `09:00` ist immer `end-before-start`. `minDuration` und `maxDuration` (Minuten) markieren Optionen, die sie verletzen würden, mit `data-range-blocked`. In einer Liste bilden zwei Auswahlen einen Bereich: Mit `slotDuration` ist das Ende das Ende des gewählten Slots.

### Time keyboard

Ein Panel ist ein Tab-Stopp. In Spalten wechseln Links- und Rechtspfeil die Spalte, Hoch- und Runterpfeil bewegen darin, Home und End springen an die Enden, PageUp und PageDown bewegen um 3 Stunden oder 15 Minuten, Ziffern suchen beim Tippen (`1` dann `5` fokussiert 15) und Enter oder Space wählt aus. In einer Liste bewegen Hoch- und Runterpfeil, Home, End, PageUp und PageDown, und Ziffern suchen beim Tippen. Escape bricht nur einen Bereichsentwurf ab. In einem Eingabefeld werden Ziffern getippt und springen weiter, ArrowUp und ArrowDown schalten um `step` mit Umbruch, und das Tippen von `a` oder `p` (den Anfangsbuchstaben der lokalisierten Labels) setzt die Tageszeit.

### Time forms and validity

Setzen Sie `name`, und die Wurzel rendert ein verstecktes Input mit `09:30` (`09:30:15` bei `granularity="second"`); ein Bereich verwendet `name-start` und `name-end`. Eingegebene Werte werden nie umgeschrieben: Einer, der nicht auf `step` liegt, wird behalten und als `validity: "off-step"` gemeldet (`snapTime` ist vorhanden, falls Sie bei Blur einrasten möchten). Die übrigen Zustände sind `empty`, `incomplete`, `before-min`, `after-max`, `disabled`, `unavailable`, `valid`, sowie `end-before-start`, `too-short` und `too-long` für Bereiche. Im Textmodus werden `9`, `930`, `9:30`, `9.30`, `9h30`, `21:30`, `9:30 pm` und `9 PM` alle geparst.

### Time popup recipes

Platzieren Sie ein Panel wie ein Date-Panel in jeder Popup-Bibliothek: Setzen Sie `autoFocus` im Popup, schließen Sie bei `onValueCommit` (die letzte Spalte des End-Sets bei einem Bereich in Spalten) und lassen Sie das Popup den Fokus wiederherstellen. Der Foundation-Typ `TimeInput` wird von den Adaptern als `TimeInputValue` exportiert, weil `TimeInput` jetzt eine Komponente ist. `BookingSlot` ist der Slot-Typ (der Foundation-Typ `TimeSlot` ist der Zeitachsen-Slot des Calendar).

## DateTime

Vier Komponenten, die Date und Time kombinieren: `DateTimeInput`, `DateTimePanel`, `DateTimeRangeInput` und `DateTimeRangePanel`. Sie verwenden die Controller und Teile von Date und Time wieder und fügen nur das hinzu, was beide braucht: teilübergreifende Grenzen, Zeitzonen und Sommerzeit. Es gibt kein Popup und keinen Zeitzonen-Picker; die Wahl einer Zone ist Ihre UI.

### DateTime quick start

Ein Feld und ein Panel teilen einen Wert. Zeitzonen machen den Wert zu einem `ZonedDateTime`; ohne eine ist es eine einfache Wanduhrzeit `PlainDateTime`.

```tsx
import { useState } from "react";
import { DateTimeInput, DateTimePanel } from "@zealakit/chrono-react/datetime";
import type { DateTimeValue } from "@zealakit/chrono-react/datetime";

export function Meeting() {
  const [value, setValue] = useState<DateTimeValue>(null);
  return (
    <>
      <DateTimeInput value={value} onValueChange={setValue} timeZone="Asia/Ho_Chi_Minh" valueTimeZone="UTC" name="at" />
      <DateTimePanel value={value} onValueChange={setValue} timeZone="Asia/Ho_Chi_Minh" valueTimeZone="UTC" disablePast defaultTime="09:00" />
    </>
  );
}
```

### DateTime parts

Die Container stellen die Date- und Time-Kontexte bereit; Raster, Zellen, Spalten und Optionen darin sind die Teile, die Sie aus `/date` und `/time` importieren. Ein leeres `DateTimePanel` zeichnet ein Standardlayout.

| Part | Default element | Notes |
| --- | --- | --- |
| `DateTimeInput` | `div` | Eine Segmentgruppe oder ein Datums- und ein Zeitfeld |
| `DateTimeInputSegment, DateTimeInputLiteral, DateTimeInputClearButton` | `span, span, button` | Jeder Datums- oder Zeitteil und Löschen |
| `DateTimeInputDateField, DateTimeInputTimeField` | `input, input` | Textmodus: die beiden Felder |
| `DateTimeInputTimeZone` | `span` | Die Anzeigezone als Text |
| `DateTimeRangeInput, DateTimeRangeInputStart, DateTimeRangeInputEnd` | `div` | Zwei Felder in einer Gruppe |
| `DateTimePanel, DateTimePanelDate, DateTimePanelTime` | `div` | Container und die beiden Kontexte |
| `DateTimeRangePanel, DateTimeRangePanelDate` | `div` | Container und der Datumsbereichs-Kontext |
| `DateTimeRangePanelStartTime, DateTimeRangePanelEndTime` | `div` | Die beiden Zeitkontexte eines Bereichs |

### Time zones and daylight saving time

`timeZone` ist die Zone, die der Benutzer sieht und bearbeitet. `valueTimeZone` (z. B. `"UTC"`) ist die Zone des ausgegebenen Werts: derselbe Zeitpunkt, auf Ihre Weise gespeichert. `disambiguation` (`compatible`, `earlier`, `later`, `reject`) entscheidet über eine Wanduhrzeit, die in eine Sommerzeitlücke oder -überlappung fällt. Eine Zeit in einer Lücke behält die getippte Wanduhrzeit auf dem Bildschirm und setzt `data-adjusted`; mit `reject` ist der Zustand `nonexistent-time`. `getDayInstants` listet die realen Zeitpunkte eines Tages auf (eine wiederholte Stunde erscheint zweimal mit ihrem Offset), und `resolveWall` zeigt, wie eine Wanduhrzeit aufgelöst wird.

### Limits, default time and commit

`min` und `max` akzeptieren Date-Times: Tage außerhalb werden deaktiviert und am Grenztag die Zeiten vor `min` oder nach `max`. `disablePast` setzt `min` auf jetzt in `timeZone` (`now` ist injizierbar). `isTimeDisabled(time, date)` erhält das gewählte Datum. `defaultTime` füllt die Zeit, wenn zuerst ein Datum gewählt wird, sodass der Wert sofort vollständig ist. Das Wählen eines neuen Datums behält die Zeit bei; wird sie deaktiviert, geht der Wert auf `null` und die Option wird markiert. `onValueCommit` wird ausgelöst, wenn der Zeitteil committet, niemals beim Wählen eines Datums. Ein Bereich committet, wenn die Endzeit committet; `minDuration` und `maxDuration` (Minuten) deaktivieren Endzeiten, die sie verletzen würden.

### DateTime forms and text mode

Setzen Sie `name`, und die Wurzel rendert ein verstecktes Input: ein ISO-Wert mit Offset für einen Wert mit Zeitzone (`2026-11-17T09:30:00+07:00`), sonst `2026-11-17T09:30`. `formValue(value)` ersetzt es (z. B. um UTC zu senden). Ein Bereich verwendet `name-start` und `name-end`. Im segmentierten Modus sind Datums- und Zeitteile ein Tab-Stopp; im Textmodus gibt es zwei beschriftete native Felder, jedes für sich geparst, und das Einfügen eines vollständigen Date-Time wie `2026-11-17T09:30` oder `17/11/2026 9:30` füllt beide.

### Which component do I need?

Wählen Sie die kleinste Komponente, die Ihren Wert hält. `DateTimeInputValue` ist der Foundation-Typ `DateTimeInput` (eine Komponente trägt jetzt diesen Namen).

| I need | Use |
| --- | --- |
| Einen Tag | `DateInput`, `DatePanel` (`/date`) |
| Einen Tagesbereich oder mehrere Tage | `DateRangeInput`, `DateRangePanel`, `MultiDatePanel` (`/date`) |
| Eine Tageszeit oder einen Slot | `TimeInput`, `TimePanel` (`/time`) |
| Öffnungszeiten oder eine Schicht | `TimeRangeInput`, `TimeRangePanel` (`/time`) |
| Einen Zeitpunkt mit Zeitzone | `DateTimeInput`, `DateTimePanel` (`/datetime`) |
| Eine Buchung von einem Zeitpunkt zum anderen | `DateTimeRangeInput`, `DateTimeRangePanel` (`/datetime`) |
| Tagesansichten mit Ereignissen | `Calendar`, `MiniCalendar` (`/calendar`) |

## Availability

Beschreiben Sie die Verfügbarkeit einmal und übergeben Sie sie als `availability`; Chrono schattiert geschlossene Zeiten im Kalender und blockiert dieselben Zeiten in jedem Picker. `blocked` schlägt `open`, Regeln laufen in der `timeZone` der Spezifikation, und `leadTime`, `cutoffTime` sowie `bookingWindow` begrenzen, wie bald und wie weit voraus eine Auswahl landen darf.

```tsx
import { CalendarBackground, useCalendarState } from "@zealakit/chrono-react/calendar";

function Backgrounds() {
  const { backgrounds } = useCalendarState();
  return backgrounds.map((piece) => (
    <CalendarBackground key={piece.key} piece={piece} />
  ));
}

<Calendar availability={{ blocked: [{ type: "daily", start: "18:00", end: "08:00" }] }}>
  <CalendarTimeGrid>{() => <Backgrounds />}</CalendarTimeGrid>
</Calendar>
```

| Option | Where | Purpose |
| --- | --- | --- |
| `availability` | Calendar und jeder Date-, Time- und DateTime-Teil | Eine Spezifikation, ein kompiliertes Modell oder eine Funktion des Drag-Kontexts. |
| `backgrounds` | Calendar | `"unavailable"` (Standard), `"available"`, `"both"` oder `false`. |
| `availabilityBlocksInteraction` | Calendar | Standard `true`; Auswahlen und Verschiebungen über geschlossene Zeit sind ungültig. |
| `getResourceAvailability` | Calendar | Ressourcenspezifische Zeiten für Ressourcenansichten. |
| `getAvailabilityLabel` | Calendar | Der Text für eine blockierte Regel (standardmäßig das `reason` der ersten Regel). |

Chrono schlägt vor; die App entscheidet. Echte Verfügbarkeit (Räume, Personal, Bestand) bleibt in Ihrer Datenschicht. Monatszellen erhalten `data-unavailable` und `data-partially-available`; Hintergrundstücke sind `aria-hidden` und tragen `data-status`, `data-rule-id` sowie `--chrono-background-*`-Positionen.

## Messages

Jeder barrierefreie Name und jedes Zustandswort ist eine Nachricht. Übergeben Sie `messages` mit beliebigen dieser Schlüssel, um sie zu überschreiben (die übrigen Schlüssel behalten ihren englischen Standard). Werte mit `{name}`-Platzhaltern behalten diese bei.

| Key | Default |
| --- | --- |
| `today` | `today` |
| `selected` | `selected` |
| `unavailable` | `unavailable` |
| `partiallyAvailable` | `partially available` |
| `disabled` | `disabled` |
| `rangeStart` | `range start` |
| `rangeEnd` | `range end` |
| `inRange` | `in range` |
| `previous` | `Previous` |
| `next` | `Next` |
| `goToToday` | `Today` |
| `calendar` | `Calendar` |
| `weekNumber` | `Week {number}` |
| `hasEvents` | `has events` |
| `events` | `events` |
| `moreEvents` | `{count} more events` |
| `allDay` | `All day` |
| `cellEvents` | `{count} events` |
| `selectionCreated` | `Selected {range}` |
| `selectionCancelled` | `Selection cancelled` |
| `eventSelected` | `Event selected` |
| `recurring` | `recurring event` |
| `editInstructions` | `Press M to move, R to resize` |
| `moving` | `Moving {event}, {range}` |
| `resizing` | `Resizing {event}, {range}` |
| `movedTo` | `Moved to {range}` |
| `resizedTo` | `Resized to {range}` |
| `changeCancelled` | `Change cancelled` |
| `notAllowedHere` | `Not allowed here` |
| `chooseMonth` | `Choose month` |
| `chooseYear` | `Choose year` |
| `clear` | `Clear` |
| `startDate` | `Start date` |
| `endDate` | `End date` |
| `selectedCount` | `{count} dates selected` |
| `placeholderDay` | `dd` |
| `placeholderMonth` | `mm` |
| `placeholderYear` | `yyyy` |
| `day` | `Day` |
| `month` | `Month` |
| `year` | `Year` |
| `empty` | `Empty` |
| `placeholderHour` | `hh` |
| `placeholderMinute` | `mm` |
| `placeholderSecond` | `ss` |
| `placeholderDayPeriod` | `--` |
| `hour` | `Hour` |
| `minute` | `Minute` |
| `second` | `Second` |
| `dayPeriod` | `AM/PM` |
| `startTime` | `Start time` |
| `endTime` | `End time` |
| `time` | `Time` |
| `date` | `Date` |
| `adjustedTime` | `adjusted for daylight saving time` |
| `timeZone` | `Time zone` |
| `startDateTime` | `Start date and time` |
| `endDateTime` | `End date and time` |

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-chrono-calendar` | root | Markiert die Kalenderwurzel. `data-view` und `data-layout` tragen die aktive Ansicht und das Layout. |
| `data-today` | cells, headers | Der Tag ist heute. `aria-current="date"` wird ebenfalls gesetzt. |
| `data-selected`, `data-highlighted` | cells, headers | Gesetzt über `selectedDate` und `highlightedDates`. |
| `data-outside-month`, `data-weekend`, `data-hidden` | cells | Der Tag liegt außerhalb des angezeigten Monats, an einem Wochenende oder ist über `hiddenDays` ausgeblendet. |
| `data-focused` | cells, headers | Der Tag mit Roving-Tabindex. Stylen Sie `:focus-visible` für den Tastatur-Fokusring. |
| `data-disabled` | cells, nav buttons | Außerhalb von `min` und `max`, oder die Navigation kann nicht weitergehen. `aria-disabled` wird ebenfalls gesetzt. |
| `data-marked`, `data-in-range` | Mini Calendar cells | Aus `isMarked` und innerhalb des synchronisierten sichtbaren Bereichs. |
| `data-slot-start`, `data-working-hours` | time grid slots | Die Startzeit des Slots und ob er innerhalb der Arbeitszeiten liegt. |
| `data-chrono-key` | cells, headers | Das ISO-Datum der Zelle. Nützlich für Tests und delegierte Listener. |

## Compatibility

**Öffentliche API** (ab 1.0) ist jeder Export eines Adapter-Einstiegspunkts, Komponenten-Props und -Events, die dokumentierten `data-*`-Attribute und ARIA-Rollen, jede benutzerdefinierte Eigenschaft `--chrono-*`, das dokumentierte Tastaturverhalten und die Werttypen. Breaking Changes erscheinen nur in Major-Versionen, und das Umbenennen oder Entfernen eines `data-*`-Attributs oder einer benutzerdefinierten Eigenschaft gilt als Breaking Change. Eine Deprecation wird in einer Minor-Version mit einer Entwicklungswarnung und einem Hinweis im README angekündigt und frühestens in der nächsten Major-Version entfernt. Core-Interna, `src/shared/`, das Dateilayout in `dist` und der genaue Wortlaut von Entwicklungswarnungen sind nicht öffentlich.

**Unterstützte Umgebungen:** die letzten beiden Versionen von Chrome, Edge, Firefox und Safari sowie aktuelle Versionen von iOS Safari und Android Chrome. React 18 und 19, Vue 3.5 und neuer, Svelte 5.

## Agent Skill

Der [Chrono-React-Skill](https://github.com/zealakit/chrono/blob/main/skills/chrono-react.md) beschreibt Integrationsschritte für Agenten.

## License

MIT © Zealakit

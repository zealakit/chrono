# @zealakit/chrono-vue

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Headless-Calendar-Komponenten für Vue: Monats-, Wochen-, Arbeitswochen-, Tages-, Agenda-, Mehrmonats- und benutzerdefinierte Ansichten, Navigation sowie ein Mini Calendar. Das visuelle Styling liegt vollständig bei Ihnen.

Chrono liefert kein CSS mit und setzt keine visuellen Stile. Die Teile rendern Ihre eigenen Elemente und Klassen; der Zustand wird über `data-*`- und ARIA-Attribute bereitgestellt, sodass Ihr CSS jedes Aussehen bestimmt.

Vor 1.0: Die API kann sich zwischen Minor-Versionen ändern.

> **Note**
> Chrono ist ein fokussierter, headless Satz aus Calendar-Ansichten sowie Date-, Time- und DateTime-Komponenten. Es liefert kein CSS mit und rendert kein gestyltes Markup, sodass Sie die volle Kontrolle über die Optik behalten. Release 0.8.0 ergänzt wiederkehrende Ereignisse als opt-in Pack. Der neue Einstiegspunkt `/date` ergänzt Datumsfelder und -panels; `/time` ergänzt Zeitfelder und -panels; `/datetime` setzt beide zusammen.
>
> Chrono ist keine vollständige UI-Bibliothek und kein Designsystem und enthält keinen Code für Popups, Overlays oder Positionierung. Platzieren Sie die Panels bei Bedarf in Ihrem eigenen Popup.

## Install

```bash
pnpm add @zealakit/chrono @zealakit/chrono-vue @zealakit/ui-engine
```

Peer-Abhängigkeiten: `vue` `^3.5.0`.

## Calendar

### Quick start

Erstellen Sie einen Kalender und setzen Sie seine Teile zusammen. Jedes Teil ist optional; rendern Sie nur das, was Sie benötigen.

```vue
<script setup lang="ts">
import {
  Calendar,
  CalendarMonthGrid,
  CalendarNextButton,
  CalendarPrevButton,
  CalendarTitle,
} from "@zealakit/chrono-vue";
</script>

<template>
  <Calendar locale="en-US" :week-starts-on="1">
    <CalendarPrevButton>Prev</CalendarPrevButton>
    <CalendarTitle />
    <CalendarNextButton>Next</CalendarNextButton>
    <CalendarMonthGrid class="month" />
  </Calendar>
</template>
```

### Import styles

Jede Domäne ist sowohl über den Root-Einstiegspunkt als auch über ihren eigenen Subpath erreichbar. Beide liefern dieselben Bindungen, sodass Sie sie frei mischen können.

```ts
// Domain subpath
import { Calendar, CalendarMonthGrid } from "@zealakit/chrono-vue/calendar";

// Root entry: re-exports every domain, same bindings
import { Calendar, getCalendarTitle } from "@zealakit/chrono-vue";
```

Der Root-Einstiegspunkt re-exportiert auch dieselben Hilfsfunktionen, sodass ein Server Component oder eine Server-Action sie aufrufen kann, ohne Komponenten-Code zu laden.

### Parts

| Part | Renders | Purpose |
| --- | --- | --- |
| `Calendar` | `div` | Erstellt den Kalender. Akzeptiert die untenstehenden Optionen. |
| `CalendarTitle` | `h2` | Der Titeltext. Wird bei Änderungen höflich angekündigt. |
| `CalendarPrevButton`, `CalendarNextButton`, `CalendarTodayButton` | `button` | Navigation. Der Zurück- und der Weiter-Button erhalten `aria-disabled` bei `min` und `max`. |
| `CalendarViewButton` | `button` | Wechselt zu seiner `view`. `aria-pressed` markiert die aktive Ansicht. |
| `CalendarMonthGrid` | `table` | Wochentagsköpfe, optionale Kalenderwochen und eine Zelle pro Tag. `month` wählt das Raster einer Mehrmonatsansicht. |
| `CalendarWeekdayHeader`, `CalendarWeekNumber`, `CalendarCell` | `th`, `th`, `td` | Die Bausteine eines Monatsrasters. Nutzen Sie sie für Ihr eigenes Raster. |
| `CalendarTimeGrid` | `div` | Tagesspalten und Zeitfenster, noch ohne Ereignisse. |
| `CalendarTimeGridColumnHeader` | `div` | Die fokussierbare Tagesüberschrift eines Zeitrasters. |
| `CalendarTimeGridSlot` | `div` | Ein Zeitfenster eines Tages. Noch nicht fokussierbar. |
| `CalendarAgenda`, `CalendarAgendaDay` | `ul`, `li` | Die Agenda-Liste und ihre Tage. |
| `MiniCalendar` | `div` | Ein Monatskalender, optional mit dem Hauptkalender synchronisiert. |
| `MiniCalendarTitle`, `MiniCalendarPrevButton`, `MiniCalendarNextButton` | `h2`, `button`, `button` | Titel und Blättern des Mini Calendar. |
| `MiniCalendarGrid`, `MiniCalendarWeekdayHeader`, `MiniCalendarCell` | `table`, `th`, `td` | Das Raster des Mini Calendar und seine Bausteine. |

### Calendar options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `view` | `string` | — | Gesteuerte Ansichts-ID: `month`, `week`, `workWeek`, `day`, `agenda`, `multiMonth` oder eine benutzerdefinierte. |
| `defaultView` | `string` | `"month"` | Anfangsansicht im ungesteuerten Modus. |
| `date` | `DateInput` | — | Gesteuertes Datum, um das der Bereich aufgebaut wird. |
| `defaultDate` | `DateInput` | today | Anfangsdatum im ungesteuerten Modus. |
| `onViewChange` | `(view) => void` | — | Die Ansicht hat sich geändert. |
| `onDateChange` | `(date) => void` | — | Das Datum, um das der Bereich aufgebaut wird, hat sich geändert. |
| `onVisibleRangeChange` | `(range, { view }) => void` | — | Wird einmal nach dem Mounten und immer dann ausgelöst, wenn sich der sichtbare Bereich ändert. Laden Sie Ereignisse für diesen Bereich. |
| `onDateActivate` | `(date, { view, source }) => void` | — | Ein Tag wurde angeklickt oder Enter gedrückt. Calendar tut nichts weiter; Sie entscheiden, was es bedeutet. |
| `views` | `Record<string, ViewDefinition>` | — | Benutzerdefinierte Ansichten, über die eingebauten zusammengeführt. |
| `locale` | `string` | runtime locale | BCP-47-Tag. Für Server-Rendering übergeben. |
| `weekStartsOn` | `1`–`7` | locale | Erster Wochentag, 1 = Montag. |
| `hiddenDays` | `DayOfWeek[]` | `[]` | Blendet Wochentage in jedem Layout aus. |
| `timeZone` | `string` | runtime zone | IANA-Zeitzone zur Bestimmung, welcher Tag heute ist. |
| `now` | `number` | `Date.now()` | Epoch-Millisekunden als aktueller Zeitpunkt. Für Server-Rendering übergeben. |
| `min`, `max` | `DateInput` | — | Begrenzen die Navigation. Tage außerhalb werden mit `data-disabled` markiert. |
| `timeGrid` | `{ start, end, step, workingHours }` | 30-minute slots | Zeitachse des Zeitrasters. `step` ist in Minuten; `workingHours` ist `{ start, end, days }`. |
| `weekNumbers` | `"iso" \| "locale" \| false` | `false` | Zeigt Kalenderwochen in Monatsrastern an. |
| `messages` | `Partial<Messages>` | English | Barrierefreie Namen und Statuswörter. Nur Englisch wird mitgeliefert; übergeben Sie eigene zum Übersetzen. |
| `selectedDate` | `DateInput` | — | Markiert einen Tag mit `data-selected`. Calendar ändert es nie; Sie setzen es, z. B. aus `onDateActivate`. |
| `highlightedDates` | `DateInput[] \| (date) => boolean` | — | Markiert Tage mit `data-highlighted`. |

### Views

Eine Ansicht besteht aus Daten: einem Layout, einer Länge und einer Ausrichtung. Fügen Sie eigene über `views` hinzu.

| View | Layout | Range |
| --- | --- | --- |
| `month` | month | Ein Monat mit angrenzenden Tagen, 6 Zeilen. |
| `week` | time grid | Eine Woche. |
| `workWeek` | time grid | Eine Woche ohne das Wochenende der Locale. |
| `day` | time grid | Ein Tag. |
| `agenda` | list | Sieben Tage ab dem Datum. |
| `multiMonth` | month | Drei Monate. |

```vue
<Calendar
  :views="{ threeDay: { layout: 'time-grid', length: { days: 3 }, align: 'day' } }"
  default-view="threeDay"
/>
```

### Controlled usage

Lassen Sie `view` und `date` für ungesteuerte Nutzung ungesetzt oder steuern Sie sie selbst. Calendar meldet nur Änderungen und speichert niemals etwas.

```vue
<script setup lang="ts">
const view = ref("month");
const date = ref(toPlainDate("2026-11-17"));
</script>

<template>
  <Calendar v-model:view="view" v-model:date="date" />
</template>
```

### Mini Calendar

Der Mini Calendar hat seinen eigenen Monat. Übergeben Sie `syncWith`, und er folgt dem Hauptkalender, wenn das Hauptdatum seinen Monat verlässt; der Benutzer kann ihn weiterhin unabhängig blättern.

```vue
<MiniCalendar
  :sync-with="range ? { date, visibleRange: range } : undefined"
  :is-marked="hasEvents"
  @navigate="(next) => (date = next)"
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
| `Home` `End` | Wochenanfang oder -ende bzw. erster oder letzter Tag eines Zeitrasters oder einer Agenda. |
| `PageUp` `PageDown` | Vorheriger oder nächster Bereich (Monat, Woche, ...). Im Monatsraster bewegt `Shift` um ein Jahr. |
| `Enter` | Aktiviert den fokussierten Tag (`onDateActivate`). |

### Server rendering

Übergeben Sie `now` und `locale` (sowie `timeZone`), damit Server und Client dasselbe Markup rendern. Ohne sie liest Chrono die Laufzeituhr und -Locale, die sich zwischen Server und Browser unterscheiden.

```vue
<Calendar :now="now" locale="en-US" time-zone="UTC" />
```

## Nuxt

Während des Renderings greift nichts auf das DOM zu. Rendern Sie den Kalender in Nuxt wie gewohnt und übergeben Sie `now` und `locale` vom Server.

```ts
// Utilities have no browser dependency and run on the server.
import { getCalendarTitle, getRange } from "@zealakit/chrono-vue/calendar";
```

## Events

Übergeben Sie `events` und rendern Sie die Segmente jeder Zelle mit `CalendarEvents` und `CalendarEvent`; Chrono berechnet Bahnen, Spalten, Überlauf und Fortsetzungs-Flags und Sie rendern den Inhalt. Übergeben Sie `event-limit="auto"`, um die sichtbare Zelle zu messen, und hören Sie auf `select-range` für Drag-to-Create.

```vue
<Calendar :events="events" event-limit="auto" @select-range="create">
  <CalendarMonthGrid>
    <template #default="{ day }">
      <CalendarEvents :day="day">
        <template #default="{ segments }">
          <CalendarEvent v-for="segment in segments" :key="segment.key" :segment="segment" />
        </template>
      </CalendarEvents>
    </template>
  </CalendarMonthGrid>
</Calendar>
```

| Part | Renders | Purpose |
| --- | --- | --- |
| `CalendarEvents` | `div` | Die Ereignisliste einer Zelle; ihr Scoped Slot erhält die Segmente dieser Zelle. |
| `CalendarEvent` | `div` | Ein Segment, mit `segment.event` als Ihrem Originalobjekt. |
| `CalendarMoreButton` | `button` | Das Steuerelement „+N more“; es emittiert `moreActivate`. |
| `CalendarAllDayRow` | `div` | Die Ganztageszeile des Zeitrasters; ihr Scoped Slot erhält `{ days, segments }`. |
| `CalendarNowIndicator` | `div` | Die Linie für die aktuelle Zeit, nur gerendert, wenn sie innerhalb der Achse liegt. |
| `CalendarSelectionPreview` | `div` | Ein Auswahlvorschau-Stück pro abgedecktem Tag. |

Ereignispositionen sind einheitenlose Zahlen in `--chrono-event-*`-Custom-Properties, sodass Ihr CSS die Einheiten und die Layoutmethode bestimmt. `Enter` oder `F2` betritt die Ereignisse einer Zelle, `Space` wählt aus, `Enter` aktiviert und `Escape` kehrt zum Tag zurück.

### Recurring events

Wiederkehrende Ereignisse sind ein **opt-in Pack**: Importieren Sie `recurrence` und übergeben Sie es als Option `recurrence`. Apps, die es nicht importieren, behalten die Basisgröße und sehen nur das erste Vorkommen jeder Serie.

```vue
<script setup lang="ts">
import { Calendar, CalendarEvent, CalendarEvents, CalendarMonthGrid, recurrence } from "@zealakit/chrono-vue";
</script>

<template>
  <Calendar :recurrence="recurrence" :events="events">
    <CalendarMonthGrid>
      <template #default="{ day }">
        <CalendarEvents :day="day">
          <template #default="{ segments }">
            <CalendarEvent v-for="segment in segments" :key="segment.key" :segment="segment" />
          </template>
        </CalendarEvents>
      </template>
    </CalendarMonthGrid>
  </Calendar>
</template>
```

Geben Sie einer Serie eine `rrule` (einen RFC-5545-Wert oder eine geparste Regel) sowie optional `exdates` und `rdates`. Chrono unterstützt `FREQ` DAILY, WEEKLY, MONTHLY und YEARLY mit `INTERVAL`, `COUNT`, `UNTIL`, `BYDAY` (einschließlich Ordinalzahlen wie `-1FR`), `BYMONTHDAY`, `BYMONTH` und `WKST`. Alles außerhalb dieser Teilmenge fällt auf das erste Vorkommen zurück und ruft `onRecurrenceError(event, error)` einmal pro Serie und Fehlercode auf.

- Vorkommen behalten die Wanduhrzeit der Serie in der Anzeige-`timeZone`, sodass ein Stand-up um 09:00 über die Sommerzeitumstellung hinweg bei 09:00 bleibt.
- `COUNT` zählt erzeugte Vorkommen vor `exdates`; `UNTIL` ist inklusiv. Ungültige Daten (31. Februar) werden übersprungen.
- Eine Überschreibung ist ein Ereignis mit `recurringId` (der Serien-ID) und `recurrenceId` (dem ursprünglichen Vorkommensbeginn). Es ersetzt dieses Vorkommen.
- `segment.recurrence` trägt `{ recurringId, occurrenceStart, isOverride, series }`; Vorkommensschlüssel sind `${seriesId}:${occurrenceStart}`.
- Bearbeiten bleibt ein Vorschlag: `onEventChange` erhält auch `change.recurrence`. Fragen Sie den Benutzer, ob dieses, dieses und folgende oder alle Vorkommen geändert werden sollen, rufen Sie dann `applyRecurrenceChange` oder `applyRecurrenceDelete` auf und persistieren Sie die zurückgegebenen Ereignisse selbst. Chrono schreibt niemals in `events`.
- `expandRecurrence`, `parseRRule` und `stringifyRRule` sind reine Funktionen, sodass dieselben Regeln auf dem Server expandiert werden können.

### Move and resize

Setzen Sie `editable`, damit Ereignisse verschoben und in der Größe geändert werden können. Chrono **schlägt** eine Änderung nur **vor**: `onEventChange(proposal)` erhält `{ kind, event, from, to, source }` und Ihre App entscheidet. Geben Sie `false` (oder ein Promise, das zu `false` auflöst) zurück, um abzulehnen; alles andere akzeptiert sie, und das Ereignis bleibt im Zustand `data-pending`, bis Ihre `events` die neuen Zeiten enthalten (oder `pendingTimeout`, standardmäßig 10 s, abläuft). Chrono ändert `events` niemals selbst, persistiert nicht und synchronisiert nicht.

```vue
<Calendar editable :events="events" :on-event-change="(change) => save(change)">
  <CalendarMonthGrid>
    <template #default="{ day }">
      <CalendarEvents :day="day">
        <template #default="{ segments }">
          <CalendarEvent v-for="segment in segments" :key="segment.key" :segment="segment">
            <CalendarEventResizeHandle :segment="segment" edge="end" />
          </CalendarEvent>
        </template>
      </CalendarEvents>
      <CalendarEventDragPreview :day="day" />
    </template>
  </CalendarMonthGrid>
</Calendar>
```

In Vue ist `onEventChange` eine Prop und kein emittiertes Event, sodass ihr Rückgabewert Chrono erreicht.

| Option | Purpose |
| --- | --- |
| `editable`, `isEventEditable` | Aktiviert die Bearbeitung für den Kalender oder pro Ereignis. Ein Ereignis kann auch `editable`, `movable` oder `resizable` auf `false` setzen. |
| `snapDuration`, `defaultTimedDuration` | Einrast-Minuten (Standard: die Slot-Dauer) und die Dauer eines Ganztagesereignisses beim Ablegen ins Zeitraster (Standard 60). |
| `allowAllDayConversion` | Erlaubt das Ziehen zwischen der Ganztageszeile und dem Zeitraster (Standard `true`). |
| `validateEventChange` | Geben Sie `false` zurück, um das Ziel mit `data-invalid` zu markieren und das Ablegen zu blockieren. |
| `autoScroll`, `scrollContainer` | Scrollt den Container, wenn der Zeiger nahe am Rand ist. |
| `keyboardShortcuts` | `M` verschiebt, `R` ändert das Ende, `Shift+R` den Anfang; `false` schaltet sie aus. Pfeiltasten bewegen schrittweise, `Enter` legt ab, `Escape` bricht ab. |

`CalendarEventResizeHandle` rendert einen Anfasser innerhalb eines Ereignisses, und `CalendarEventDragPreview` rendert während des Ziehens ein `aria-hidden`-Vorschaustück pro abgedeckter Zelle. Chrono schreibt nur `data-*`-Zustände und `--chrono-*`-Zahlen: Geben Sie Ereignissen und Anfassern in Ihrem CSS `touch-action: none` und stylen Sie `[data-dragging]`, `[data-pending]` und `[data-invalid]` selbst. Ein Ziehen erfordert 4 px Bewegung (bei Touch 400 ms Halten), sodass ein Klick weiterhin auswählt.

### Resources

Ressourcenansichten sind ein **opt-in Ansichtspaket**: Importieren Sie `resourceViews` und übergeben Sie es als `views`, damit Apps ohne Ressourcen diesen Code nicht ausliefern. Übergeben Sie `resources` (eine flache Liste; `parentId` bildet einen Baum) und geben Sie Ereignissen eine `resourceId` (eine ID oder ein Array, um ein Ereignis in mehreren Ressourcen anzuzeigen). Chrono legt Spalten, Zeilen und Ereignisse aus; Ihre App verwaltet Ressourcen, Berechtigungen und Regeln.

```vue
<Calendar :views="resourceViews" default-view="timelineWeek" :resources="rooms" :events="bookings">
  <CalendarTimeline v-slot="{ layout }">
    <CalendarTimelineRow v-for="row in layout.rows" :key="row.key" :row="row">
      <CalendarTimelineRowHeader :row="row" />
      <CalendarResourceEvent
        v-for="piece in layout.pieces.filter((p) => p.rowKey === row.key)"
        :key="piece.key"
        :piece="piece"
      />
    </CalendarTimelineRow>
  </CalendarTimeline>
</Calendar>
```

Der Einklappzustand ist `v-model:collapsed-resource-ids`.

| View | Layout |
| --- | --- |
| `resourceDay`, `resourceWeek` | Spalten sind Tage × Ressourcen (`resourceGrouping`: `"resource-first"` oder `"date-first"`), jeweils wie ein normaler Zeitraster-Tag ausgelegt. |
| `timelineDay`, `timelineWeek`, `timelineMonth` | Eine Zeile pro Ressource auf einer horizontalen Achse. Eine Definition setzt `slot` (`{ minutes }`, `{ days }` oder `{ weeks }`) und `headerRows` (z. B. `["day", "hour"]`). |

Teile: `CalendarResourceGrid`, `CalendarResourceHeader`, `CalendarResourceGroupHeader`, `CalendarTimeline`, `CalendarTimelineHeaderCell`, `CalendarTimelineRow`, `CalendarTimelineRowHeader`, `CalendarTimelineCell` und `CalendarResourceEvent`.

Ereignisse tragen in einer Zeitleiste `--chrono-event-left` und `--chrono-event-width` (Bruchteile der Achse) und jede Zeile trägt `--chrono-row-lanes`, sodass Ihr CSS die Größen bestimmt. Gruppierte Ressourcen nutzen das `treegrid`-Muster (`aria-level`, `aria-expanded`); `collapsedResourceIds` (oder `toggleResource`) klappt eine Gruppe ein. `zoomLevels` listet Ansichts-IDs von der feinsten zur gröbsten für `zoomIn()` und `zoomOut()`. `resourceWindow` und `slotWindow` (halboffen) legen nur ein Fenster aus und geben die Gesamtzahlen preis, sodass ein App-Virtualizer sie steuern kann; Chrono liefert keinen Virtualizer. Ereignisse ohne `resourceId` werden in Ressourcenansichten nicht angezeigt. Noch nicht enthalten: Ziehen zwischen Ressourcen, Arbeitszeiten pro Ressource, `scrollToTime` und Treegrid-Pfeiltastennavigation.

## Date

Fünf unabhängige, ungestylte Komponenten: `DateInput`, `DatePanel`, `DateRangeInput`, `DateRangePanel` und `MultiDatePanel`. Sie funktionieren einzeln, gemeinsam über einen geteilten Wert und in jedem Popup Ihrer Wahl. Chrono hat kein Popup: Öffnen, Positionieren und Schließen gehören Ihrer App.

### Date quick start

Teilen Sie einen Wert zwischen einem Eingabefeld und einem Panel. Tippen bewegt das Panel; das Auswählen eines Tages füllt das Feld.

```vue
<script setup lang="ts">
import { ref } from "vue";
import { DateInput, DatePanel } from "@zealakit/chrono-vue/date";
import type { DateValue } from "@zealakit/chrono-vue/date";

const value = ref<DateValue>(null);
</script>

<template>
  <DateInput v-model:value="value" name="check-in" />
  <DatePanel v-model:value="value" />
</template>
```

### Date parts

Jedes Teil ist optional. Ein Panel oder Eingabefeld ohne Kinder zeichnet ein Standardlayout; setzen Sie die Teile für Ihr eigenes zusammen.

| Part | Default element | Notes |
| --- | --- | --- |
| `DateInput` | `div` | Gruppe von Segmenten oder ein Textfeld mit `mode="text"` |
| `DateInputSegment, DateInputLiteral` | `span` | Ein Teil (Spinbutton) und ein Trennzeichen |
| `DateInputTextField, DateInputClearButton` | `input, button` | Textmodus-Feld und Löschen |
| `DateRangeInput, DateRangeInputStart, DateRangeInputEnd` | `div` | Zwei Felder in einer Gruppe |
| `DatePanel, DateRangePanel, MultiDatePanel` | `div` | Die drei Panel-Wurzeln; Bereich zeigt zwei Monate |
| `DatePanelTitle, DatePanelLevelButton` | `h2, button` | Titel und der Titel als Ebenenschalter |
| `DatePanelPrevButton, DatePanelNextButton, DatePanelTodayButton` | `button` | Blättern und Heute |
| `DatePanelGrid, DatePanelWeekdayHeader, DatePanelWeekNumber, DatePanelCell` | `table, th, td` | Das Raster der aktuellen Ebene |

### Change and commit

`onValueChange` wird bei jeder Änderung ausgelöst, einschließlich eines unvollständigen Bereichs. `onValueCommit` wird ausgelöst, wenn eine Auswahl vollständig ist: Ein Tag wird gewählt, ein Bereich hat beide Enden, oder ein getippter Wert ist beim Verlassen oder Enter gültig. Schließen Sie Ihr Popup beim Commit. Eine Mehrfachauswahl committet niemals von selbst; rufen Sie `commit()` auf.

### Date keyboard

Pfeiltasten, Home/End und PageUp/PageDown bewegen den Fokus. Enter oder Space wählt aus (schaltet in einem Multi-Panel um; Shift+Enter fügt die Spanne ab dem letzten Tag hinzu). Ctrl oder Cmd mit ArrowUp geht eine Ebene höher (Tag, Monat, Jahr). Escape bricht einen Bereichsentwurf ab und bleibt ansonsten unberührt, damit Ihr Popup schließen kann. In einem Eingabefeld werden Ziffern getippt und rücken vor, ArrowUp und ArrowDown schalten zyklisch weiter, Backspace löscht ein Teil und ArrowLeft sowie ArrowRight wechseln zwischen den Teilen (in Rechts-nach-links-Sprachen vertauscht).

### Forms and validity

Setzen Sie `name` und die Wurzel rendert ein verstecktes Input mit dem ISO-Wert (`2026-11-17`). Ein Bereich verwendet `name-start` und `name-end` (oder `startName` und `endName`); ein Multi-Panel ist kein Feld. Ein Formular-Reset stellt `defaultValue` wieder her. Ungültige Eingaben behalten das Getippte bei und melden `validity` (`empty`, `incomplete`, `invalid-date`, `before-min`, `after-max`, `disabled`, `unavailable`, `valid`) als `aria-invalid` und `data-invalid`; der Fehlertext stammt von Ihnen.

### Range presets

`getPresetRange(preset, { today, weekStartsOn, fiscalYearStartMonth })` gibt den inklusiven Bereich für `today`, `yesterday`, `last7Days`, `last30Days`, `thisWeek`, `lastWeek`, `thisMonth`, `lastMonth`, `thisQuarter`, `lastQuarter`, `yearToDate`, `thisYear`, `lastYear` oder ein benutzerdefiniertes `{ unit, amount, align }` zurück. `matchPreset` teilt mit, welche Voreinstellung dem aktuellen Wert entspricht, für `aria-pressed` auf Ihren eigenen Buttons. Voreinstellungen sind reine Hilfsfunktionen: die Buttons gehören Ihnen.

### Popup recipes

Platzieren Sie ein Panel in einer beliebigen Popup-Bibliothek: Setzen Sie `autoFocus`, damit der Fokus in das Panel wandert (standardmäßig aus, damit ein Inline-Panel nie den Fokus stiehlt), schließen Sie bei `onValueCommit` und lassen Sie das Popup den Fokus wiederherstellen. Das Panel stoppt Escape niemals, außer es hat gerade einen Bereichsentwurf abgebrochen. Der Basistyp `DateInput` wird von den Adaptern als `DateInputValue` exportiert, da `DateInput` jetzt eine Komponente ist.

## Time

Vier unabhängige, ungestylte Komponenten ohne Datum und ohne Zeitzone: `TimeInput`, `TimePanel`, `TimeRangeInput` und `TimeRangePanel`. Sie eignen sich für Öffnungszeiten, Arbeitszeiten, Tagespläne und Terminslots. Wie die Date-Komponenten haben sie kein eigenes Popup.

### Time quick start

Teilen Sie einen Wert zwischen einem segmentierten Feld und einem Panel. Tippen bewegt das Panel; das Auswählen einer Option füllt das Feld.

```vue
<script setup lang="ts">
import { ref } from "vue";
import { TimeInput, TimePanel } from "@zealakit/chrono-vue/time";
import type { TimeValue } from "@zealakit/chrono-vue/time";

const value = ref<TimeValue>(null);
</script>

<template>
  <TimeInput v-model:value="value" name="opens" />
  <TimePanel v-model:value="value" :step="{ minutes: 15 }" />
</template>
```

### Time parts

Jedes Teil ist optional. Ein Panel ohne Kinder zeichnet sein Standardlayout.

| Part | Default element | Notes |
| --- | --- | --- |
| `TimeInput` | `div` | Gruppe von Segmenten oder ein Textfeld mit `mode="text"` |
| `TimeInputSegment, TimeInputLiteral` | `span` | Ein Teil (Spinbutton) und ein Trennzeichen |
| `TimeInputTextField, TimeInputClearButton` | `input, button` | Textmodus-Feld und Löschen |
| `TimeRangeInput, TimeRangeInputStart, TimeRangeInputEnd` | `div` | Zwei Felder in einer Gruppe |
| `TimePanel, TimeRangePanel` | `div` | Beide Layouts; für einen Bereich ist eine Liste Standard |
| `TimePanelColumn` | `div` | Spaltenlayout: eine Listbox pro Teil |
| `TimePanelList, TimePanelGroup, TimePanelGroupLabel` | `div` | Listenlayout und seine Gruppen |
| `TimePanelOption` | `div` | Eine Uhrzeit oder ein Slot; benutzerdefinierter Inhalt kann `slot.data` lesen |
| `TimeRangePanelStart, TimeRangePanelEnd` | `div` | Spaltenlayout eines Bereichs: je ein Spaltensatz |

### Layouts and slots

`layout="columns"` zeigt eine Listbox pro Teil (Stunde, Minute, Sekunde, Tageszeit). `layout="list"` zeigt eine Listbox von Zeiten alle `step`, oder von Slots mit `slotDuration` oder einem expliziten `slots`-Array (`{ start, end?, available?, data? }`). Die `data` eines Slots gehören Ihnen: lesen Sie sie aus dem Optionsinhalt. `groupBy` akzeptiert `"hour"`, `"dayPeriod"` (Labels aus `Intl`) oder Ihre eigene Funktion. `granularity` ist `hour`, `minute` oder `second`, `hourCycle` ist `h12` oder `h23` (Standard aus der Locale) und `step` legt das Minuten- oder Sekundenintervall fest. Nicht erlaubte Stunden oder Optionen bleiben fokussierbar, können aber nicht gewählt werden.

### Overnight ranges

Ein Zeitbereich ist halboffen `[start, end)`. Mit `allowOvernight` bedeutet ein `end` vor `start` den nächsten Tag (`23:00` bis `02:00`, `duration` 180 Minuten, `crossesMidnight` true). `09:00` bis `09:00` ist immer `end-before-start`. `minDuration` und `maxDuration` (Minuten) markieren Optionen, die sie verletzen würden, mit `data-range-blocked`. In einer Liste bilden zwei Auswahlen einen Bereich: mit `slotDuration` ist das Ende das Ende des gewählten Slots.

### Time keyboard

Ein Panel ist ein Tab-Stopp. In Spalten wechseln Links- und Rechtspfeil die Spalte, Auf- und Abpfeil bewegen darin, Home und End springen an die Enden, PageUp und PageDown bewegen um 3 Stunden oder 15 Minuten, Ziffern tippen voraus (`1` dann `5` fokussiert 15) und Enter oder Space wählt aus. In einer Liste bewegen Auf- und Abpfeil, Home, End, PageUp und PageDown und Ziffern tippen voraus. Escape bricht nur einen Bereichsentwurf ab. In einem Eingabefeld werden Ziffern getippt und rücken vor, ArrowUp und ArrowDown schalten um `step` zyklisch weiter, und das Tippen von `a` oder `p` (den ersten Buchstaben der lokalisierten Labels) setzt die Tageszeit.

### Time forms and validity

Setzen Sie `name` und die Wurzel rendert ein verstecktes Input mit `09:30` (`09:30:15` bei `granularity="second"`); ein Bereich nutzt `name-start` und `name-end`. Getippte Werte werden nie umgeschrieben: ein Wert, der nicht auf `step` liegt, wird beibehalten und als `validity: "off-step"` gemeldet (`snapTime` ist vorhanden, wenn Sie beim Verlassen einrasten lassen möchten). Die anderen Zustände sind `empty`, `incomplete`, `before-min`, `after-max`, `disabled`, `unavailable`, `valid`, plus `end-before-start`, `too-short` und `too-long` für Bereiche. Im Textmodus werden `9`, `930`, `9:30`, `9.30`, `9h30`, `21:30`, `9:30 pm` und `9 PM` alle geparst.

### Time popup recipes

Platzieren Sie ein Panel in einer beliebigen Popup-Bibliothek wie ein Date-Panel: setzen Sie `autoFocus` im Popup, schließen Sie bei `onValueCommit` (die letzte Spalte des Endsatzes für einen Bereich in Spalten) und lassen Sie das Popup den Fokus wiederherstellen. Der Basistyp `TimeInput` wird von den Adaptern als `TimeInputValue` exportiert, da `TimeInput` jetzt eine Komponente ist. `BookingSlot` ist der Slot-Typ (der Basis-`TimeSlot` ist der Zeitachsen-Slot des Calendar).

## DateTime

Vier Komponenten, die Date und Time zusammensetzen: `DateTimeInput`, `DateTimePanel`, `DateTimeRangeInput` und `DateTimeRangePanel`. Sie verwenden die Controller und Teile von Date und Time wieder und fügen nur hinzu, was beide erfordert: bereichsübergreifende Grenzen, Zeitzonen und Sommerzeit. Es gibt kein Popup und keinen Zeitzonenwähler; die Wahl einer Zone ist Ihre UI.

### DateTime quick start

Ein Feld und ein Panel teilen einen Wert. Zeitzonen machen den Wert zu einem `ZonedDateTime`; ohne eine ist es eine einfache Wanduhr-`PlainDateTime`.

```vue
<script setup lang="ts">
import { ref } from "vue";
import { DateTimeInput, DateTimePanel } from "@zealakit/chrono-vue/datetime";
import type { DateTimeValue } from "@zealakit/chrono-vue/datetime";

const value = ref<DateTimeValue>(null);
</script>

<template>
  <DateTimeInput v-model:value="value" time-zone="Asia/Ho_Chi_Minh" value-time-zone="UTC" name="at" />
  <DateTimePanel v-model:value="value" time-zone="Asia/Ho_Chi_Minh" value-time-zone="UTC" disable-past default-time="09:00" />
</template>
```

### DateTime parts

Die Container stellen die Date- und Time-Kontexte bereit; das Raster, die Zellen, Spalten und Optionen darin sind die Teile, die Sie aus `/date` und `/time` importieren. Ein reines `DateTimePanel` zeichnet ein Standardlayout.

| Part | Default element | Notes |
| --- | --- | --- |
| `DateTimeInput` | `div` | Eine Segmentgruppe oder ein Datumsfeld und ein Zeitfeld |
| `DateTimeInputSegment, DateTimeInputLiteral, DateTimeInputClearButton` | `span, span, button` | Jedes Datums- oder Zeitteil und Löschen |
| `DateTimeInputDateField, DateTimeInputTimeField` | `input, input` | Textmodus: die beiden Felder |
| `DateTimeInputTimeZone` | `span` | Die angezeigte Zone als Text |
| `DateTimeRangeInput, DateTimeRangeInputStart, DateTimeRangeInputEnd` | `div` | Zwei Felder in einer Gruppe |
| `DateTimePanel, DateTimePanelDate, DateTimePanelTime` | `div` | Container und die beiden Kontexte |
| `DateTimeRangePanel, DateTimeRangePanelDate` | `div` | Container und der Datumsbereichskontext |
| `DateTimeRangePanelStartTime, DateTimeRangePanelEndTime` | `div` | Die beiden Zeitkontexte eines Bereichs |

### Time zones and daylight saving time

`timeZone` ist die Zone, die der Benutzer sieht und bearbeitet. `valueTimeZone` (z. B. `"UTC"`) ist die Zone des ausgegebenen Werts: derselbe Zeitpunkt, auf Ihre Weise gespeichert. `disambiguation` (`compatible`, `earlier`, `later`, `reject`) entscheidet über eine Wanduhrzeit, die in eine Sommerzeit-Lücke oder -Überlappung fällt. Eine Zeit in einer Lücke behält die getippte Wanduhrzeit auf dem Bildschirm und setzt `data-adjusted`; mit `reject` ist der Zustand `nonexistent-time`. `getDayInstants` listet die realen Zeitpunkte eines Tages auf (eine wiederholte Stunde erscheint zweimal mit ihrem Offset), und `resolveWall` zeigt, wie eine Wanduhrzeit aufgelöst wird.

### Limits, default time and commit

`min` und `max` akzeptieren Date-Times: Tage außerhalb werden deaktiviert und am Grenztag die Zeiten vor `min` oder nach `max`. `disablePast` setzt `min` auf jetzt in `timeZone` (`now` ist injizierbar). `isTimeDisabled(time, date)` erhält das gewählte Datum. `defaultTime` füllt die Zeit, wenn zuerst ein Datum gewählt wird, sodass der Wert sofort vollständig ist. Das Wählen eines neuen Datums behält die Zeit bei; wird sie deaktiviert, wird der Wert `null` und die Option markiert. `onValueCommit` wird ausgelöst, wenn der Zeitteil committet, niemals beim Wählen eines Datums. Ein Bereich committet, wenn die Endzeit committet; `minDuration` und `maxDuration` (Minuten) deaktivieren Endzeiten, die sie verletzen würden.

### DateTime forms and text mode

Setzen Sie `name` und die Wurzel rendert ein verstecktes Input: ein ISO-Wert mit Offset für einen Wert mit Zeitzone (`2026-11-17T09:30:00+07:00`), sonst `2026-11-17T09:30`. `formValue(value)` ersetzt ihn (z. B. um UTC zu senden). Ein Bereich nutzt `name-start` und `name-end`. Im segmentierten Modus sind die Datums- und Zeitteile ein Tab-Stopp; im Textmodus gibt es zwei beschriftete native Felder, die jeweils einzeln geparst werden, und das Einfügen eines vollständigen Date-Times wie `2026-11-17T09:30` oder `17/11/2026 9:30` füllt beide.

### Which component do I need?

Wählen Sie die kleinste Komponente, die Ihren Wert fasst. `DateTimeInputValue` ist der Basistyp `DateTimeInput` (eine Komponente trägt jetzt diesen Namen).

| I need | Use |
| --- | --- |
| Einen Tag | `DateInput`, `DatePanel` (`/date`) |
| Einen Tagesbereich oder viele Tage | `DateRangeInput`, `DateRangePanel`, `MultiDatePanel` (`/date`) |
| Eine Tageszeit oder einen Slot | `TimeInput`, `TimePanel` (`/time`) |
| Öffnungszeiten oder eine Schicht | `TimeRangeInput`, `TimeRangePanel` (`/time`) |
| Einen Zeitpunkt, mit Zeitzone | `DateTimeInput`, `DateTimePanel` (`/datetime`) |
| Eine Buchung von Zeitpunkt zu Zeitpunkt | `DateTimeRangeInput`, `DateTimeRangePanel` (`/datetime`) |
| Ansichten von Tagen mit Ereignissen | `Calendar`, `MiniCalendar` (`/calendar`) |

## Availability

Beschreiben Sie die Verfügbarkeit einmal und übergeben Sie sie als `availability`; Chrono schattiert geschlossene Zeiten im Kalender und blockiert dieselben Zeiten in jedem Picker. `blocked` schlägt `open`, Regeln laufen in der `timeZone` der Spec, und `leadTime`, `cutoffTime` und `bookingWindow` begrenzen, wie bald und wie weit im Voraus eine Auswahl landen darf.

```vue
<script setup lang="ts">
import { CalendarBackground, useCalendarState } from "@zealakit/chrono-vue/calendar";
const state = useCalendarState();
</script>

<template>
  <Calendar :availability="{ blocked: [{ type: 'daily', start: '18:00', end: '08:00' }] }">
    <CalendarTimeGrid>
      <template #default>
        <CalendarBackground
          v-for="piece in state.value.backgrounds"
          :key="piece.key"
          :piece="piece"
        />
      </template>
    </CalendarTimeGrid>
  </Calendar>
</template>
```

| Option | Where | Purpose |
| --- | --- | --- |
| `availability` | Calendar und jedes date-, time- und datetime-Teil | Eine Spec, ein kompiliertes Modell oder eine Funktion des Drag-Kontexts. |
| `backgrounds` | Calendar | `"unavailable"` (Standard), `"available"`, `"both"` oder `false`. |
| `availabilityBlocksInteraction` | Calendar | Standard `true`; Auswahlen und Verschiebungen über geschlossene Zeit sind ungültig. |
| `getResourceAvailability` | Calendar | Ressourcenbezogene Stunden, für Ressourcenansichten. |
| `getAvailabilityLabel` | Calendar | Der Text für eine blockierte Regel (standardmäßig die `reason` der ersten Regel). |

Chrono schlägt vor; die App entscheidet. Echte Verfügbarkeit (Räume, Personal, Bestand) bleibt in Ihrer Datenschicht. Monatszellen erhalten `data-unavailable` und `data-partially-available`; Hintergrundstücke sind `aria-hidden` und tragen `data-status`, `data-rule-id` und `--chrono-background-*`-Positionen.

## Messages

Jeder barrierefreie Name und jedes Statuswort ist eine Nachricht. Übergeben Sie `messages` mit beliebigen dieser Schlüssel, um sie zu überschreiben (die übrigen Schlüssel behalten ihren englischen Standard). Werte mit `{name}`-Platzhaltern behalten diese bei.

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
| `data-chrono-calendar` | root | Markiert die Kalender-Wurzel. `data-view` und `data-layout` tragen die aktive Ansicht und das Layout. |
| `data-today` | cells, headers | Der Tag ist heute. `aria-current="date"` wird ebenfalls gesetzt. |
| `data-selected`, `data-highlighted` | cells, headers | Gesetzt aus `selectedDate` und `highlightedDates`. |
| `data-outside-month`, `data-weekend`, `data-hidden` | cells | Der Tag liegt außerhalb des angezeigten Monats, an einem Wochenende oder ist über `hiddenDays` ausgeblendet. |
| `data-focused` | cells, headers | Der Roving-Tabindex-Tag. Stylen Sie `:focus-visible` für den Tastatur-Fokusring. |
| `data-disabled` | cells, nav buttons | Außerhalb von `min` und `max`, oder die Navigation kann nicht weitergehen. `aria-disabled` wird ebenfalls gesetzt. |
| `data-marked`, `data-in-range` | Mini Calendar cells | Aus `isMarked` und innerhalb des synchronisierten sichtbaren Bereichs. |
| `data-slot-start`, `data-working-hours` | time grid slots | Die Startzeit des Slots und ob er innerhalb der Arbeitszeiten liegt. |
| `data-chrono-key` | cells, headers | Das ISO-Datum der Zelle. Nützlich für Tests und delegierte Listener. |

## Compatibility

**Öffentliche API** (ab 1.0) ist jeder Export eines Adapter-Einstiegspunkts, Komponenten-Props und -Events, die dokumentierten `data-*`-Attribute und ARIA-Rollen, jede `--chrono-*`-Custom-Property, das dokumentierte Tastaturverhalten und die Werttypen. Breaking Changes erscheinen nur in Major-Versionen, und das Umbenennen oder Entfernen eines `data-*`-Attributs oder einer Custom Property zählt als Breaking Change. Eine Deprecation wird in einer Minor-Version mit einer Entwicklungswarnung und einem Hinweis in der README angekündigt und frühestens in der nächsten Major-Version entfernt. Core-Interna, `src/shared/`, das Dateilayout in `dist` und der genaue Wortlaut von Entwicklungswarnungen sind nicht öffentlich.

**Unterstützte Umgebungen:** die letzten beiden Versionen von Chrome, Edge, Firefox und Safari sowie aktuelles iOS Safari und Android Chrome. React 18 und 19, Vue 3.5 und neuer, Svelte 5.

## Agent Skill

Der [Chrono-Vue-Skill](https://github.com/zealakit/chrono/blob/main/skills/chrono-vue.md) beschreibt die Integrationsschritte für Agents.

## License

MIT © Zealakit

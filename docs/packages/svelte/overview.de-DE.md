# @zealakit/chrono-svelte

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Headless Calendar-Komponenten für Svelte: Monats-, Wochen-, Arbeitswochen-, Tages-, Agenda-, Mehrmonats- und benutzerdefinierte Ansichten, Navigation sowie ein Mini Calendar. Das visuelle Styling liegt vollständig bei Ihnen.

Chrono liefert kein CSS mit und setzt keine visuellen Stile. Teile rendern Ihre eigenen Elemente und Klassen; der Zustand wird über `data-*`- und ARIA-Attribute bereitgestellt, sodass Ihr CSS jedes Aussehen bestimmt.

Vor 1.0: Die API kann sich zwischen Minor-Versionen ändern.

> **Note**
> Chrono ist ein fokussierter, headless Satz von Calendar-Ansichten sowie Date-, Time- und DateTime-Komponenten. Es liefert kein CSS mit und rendert kein gestyltes Markup, sodass Sie die volle Kontrolle über die Optik behalten. Version 0.8.0 ergänzt wiederkehrende Ereignisse als Opt-in-Paket. Der neue Einstiegspunkt `/date` ergänzt Datumsfelder und -panels; `/time` ergänzt Zeitfelder und -panels; `/datetime` kombiniert beide.
>
> Chrono ist keine vollständige UI-Bibliothek oder ein Designsystem und enthält keinen Code für Popups, Overlays oder Positionierung. Platzieren Sie die Panels bei Bedarf in Ihrem eigenen Popup.

## Install

```bash
pnpm add @zealakit/chrono @zealakit/chrono-svelte @zealakit/ui-engine
```

Peer-Abhängigkeiten: `svelte` `^5.20.0`.

## Calendar

### Quick start

Erstellen Sie einen Kalender und setzen Sie anschließend seine Teile zusammen. Jeder Teil ist optional; rendern Sie nur, was Sie benötigen.

```svelte
<script lang="ts">
  import {
    Calendar,
    CalendarMonthGrid,
    CalendarNextButton,
    CalendarPrevButton,
    CalendarTitle,
  } from "@zealakit/chrono-svelte";
</script>

<Calendar locale="en-US" weekStartsOn={1}>
  <CalendarPrevButton>Prev</CalendarPrevButton>
  <CalendarTitle />
  <CalendarNextButton>Next</CalendarNextButton>
  <CalendarMonthGrid class="month" />
</Calendar>
```

### Import styles

Jede Domäne ist sowohl über den Root-Einstiegspunkt als auch über ihren eigenen Unterpfad erreichbar. Beide liefern dieselben Bindings, sodass Sie sie frei mischen können.

```ts
// Domain subpath
import { Calendar, CalendarMonthGrid } from "@zealakit/chrono-svelte/calendar";

// Root entry: re-exports every domain, same bindings
import { Calendar, getCalendarTitle } from "@zealakit/chrono-svelte";
```

Der Root-Einstiegspunkt re-exportiert ebenfalls dieselben Hilfsfunktionen, sodass ein Server Component oder eine Server-Action sie aufrufen kann, ohne Komponenten-Code zu laden.

### Parts

| Part | Renders | Purpose |
| --- | --- | --- |
| `Calendar` | `div` | Erstellt den Kalender. Akzeptiert die folgenden Optionen. |
| `CalendarTitle` | `h2` | Der Titeltext. Wird bei Änderungen höflich angekündigt. |
| `CalendarPrevButton`, `CalendarNextButton`, `CalendarTodayButton` | `button` | Navigation. Die Zurück- und Weiter-Schaltflächen erhalten `aria-disabled` bei `min` und `max`. |
| `CalendarViewButton` | `button` | Wechselt zu seiner `view`. `aria-pressed` markiert die aktive Ansicht. |
| `CalendarMonthGrid` | `table` | Wochentagsköpfe, optionale Kalenderwochen und eine Zelle pro Tag. `month` wählt das Raster einer Mehrmonatsansicht. |
| `CalendarWeekdayHeader`, `CalendarWeekNumber`, `CalendarCell` | `th`, `th`, `td` | Die Bausteine eines Monatsrasters. Nutzen Sie sie für Ihr eigenes Raster. |
| `CalendarTimeGrid` | `div` | Tagesspalten und Zeitfenster, noch ohne Ereignisse. |
| `CalendarTimeGridColumnHeader` | `div` | Die fokussierbare Tagesüberschrift eines Zeitrasters. |
| `CalendarTimeGridSlot` | `div` | Ein Zeitfenster eines Tages. Noch nicht fokussierbar. |
| `CalendarAgenda`, `CalendarAgendaDay` | `ul`, `li` | Die Agendaliste und ihre Tage. |
| `MiniCalendar` | `div` | Ein Monatskalender, optional mit dem Hauptkalender synchronisiert. |
| `MiniCalendarTitle`, `MiniCalendarPrevButton`, `MiniCalendarNextButton` | `h2`, `button`, `button` | Titel und Blättern des Mini Calendar. |
| `MiniCalendarGrid`, `MiniCalendarWeekdayHeader`, `MiniCalendarCell` | `table`, `th`, `td` | Das Raster des Mini Calendar und seine Bausteine. |

### Calendar options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `view` | `string` | — | Kontrollierte Ansichts-ID: `month`, `week`, `workWeek`, `day`, `agenda`, `multiMonth` oder eine eigene. |
| `defaultView` | `string` | `"month"` | Anfangsansicht im unkontrollierten Modus. |
| `date` | `DateInput` | — | Kontrolliertes Datum, um das der Bereich aufgebaut wird. |
| `defaultDate` | `DateInput` | today | Anfangsdatum im unkontrollierten Modus. |
| `onViewChange` | `(view) => void` | — | Die Ansicht wurde geändert. |
| `onDateChange` | `(date) => void` | — | Das Datum, um das der Bereich aufgebaut wird, hat sich geändert. |
| `onVisibleRangeChange` | `(range, { view }) => void` | — | Wird einmal nach dem Mounten und bei jeder Änderung des sichtbaren Bereichs ausgelöst. Laden Sie Ereignisse für diesen Bereich. |
| `onDateActivate` | `(date, { view, source }) => void` | — | Ein Tag wurde angeklickt oder mit Enter aktiviert. Calendar tut sonst nichts; Sie bestimmen die Bedeutung. |
| `views` | `Record<string, ViewDefinition>` | — | Benutzerdefinierte Ansichten, über die eingebauten Ansichten zusammengeführt. |
| `locale` | `string` | runtime locale | BCP-47-Tag. Für Server-Rendering übergeben. |
| `weekStartsOn` | `1`–`7` | locale | Erster Wochentag, 1 = Montag. |
| `hiddenDays` | `DayOfWeek[]` | `[]` | Blendet Wochentage in jedem Layout aus. |
| `timeZone` | `string` | runtime zone | IANA-Zeitzone zur Bestimmung des heutigen Tages. |
| `now` | `number` | `Date.now()` | Epoch-Millisekunden als aktueller Zeitpunkt. Für Server-Rendering übergeben. |
| `min`, `max` | `DateInput` | — | Begrenzt die Navigation. Tage außerhalb erhalten `data-disabled`. |
| `timeGrid` | `{ start, end, step, workingHours }` | 30-minute slots | Zeitachse des Zeitrasters. `step` ist in Minuten; `workingHours` ist `{ start, end, days }`. |
| `weekNumbers` | `"iso" \| "locale" \| false` | `false` | Zeigt Kalenderwochen in Monatsrastern an. |
| `messages` | `Partial<Messages>` | English | Barrierefreie Namen und Statuswörter. Nur Englisch wird mitgeliefert; übergeben Sie eigene Texte zur Übersetzung. |
| `selectedDate` | `DateInput` | — | Markiert einen Tag mit `data-selected`. Calendar ändert dies nie selbst; Sie setzen es, z. B. aus `onDateActivate`. |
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

```svelte
<Calendar
  views={{ threeDay: { layout: "time-grid", length: { days: 3 }, align: "day" } }}
  defaultView="threeDay"
/>
```

### Controlled usage

Lassen Sie `view` und `date` für unkontrollierte Nutzung ungesetzt oder steuern Sie sie selbst. Calendar meldet nur Änderungen und speichert niemals etwas.

```svelte
<script lang="ts">
  let view = $state("month");
  let date = $state(toPlainDate("2026-11-17"));
</script>

<Calendar bind:view {date} onDateChange={(next) => (date = next)} />
```

### Mini Calendar

Der Mini Calendar besitzt seinen eigenen Monat. Übergeben Sie `syncWith`, damit er dem Hauptkalender folgt, wenn das Hauptdatum seinen Monat verlässt; der Benutzer kann ihn weiterhin unabhängig blättern.

```svelte
<MiniCalendar
  syncWith={range ? { date, visibleRange: range } : undefined}
  isMarked={hasEvents}
  onNavigate={(next) => (date = next)}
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
| `PageUp` `PageDown` | Vorheriger oder nächster Bereich (Monat, Woche, ...). Im Monatsraster springt `Shift` um ein Jahr. |
| `Enter` | Aktiviert den fokussierten Tag (`onDateActivate`). |

### Server rendering

Übergeben Sie `now` und `locale` (sowie `timeZone`), damit Server und Client dasselbe Markup rendern. Ohne sie liest Chrono die Laufzeituhr und -locale aus, die sich zwischen Server und Browser unterscheiden.

```svelte
<Calendar {now} locale="en-US" timeZone="UTC" />
```

## SvelteKit

Während des Renderns greift nichts auf das DOM zu. Rendern Sie den Kalender in SvelteKit wie gewohnt und übergeben Sie `now` und `locale` vom Server.

```ts
// Utilities have no browser dependency and run on the server.
import { getCalendarTitle, getRange } from "@zealakit/chrono-svelte/calendar";
```

## Events

Übergeben Sie `events` und rendern Sie die Segmente jeder Zelle mit `CalendarEvents` und `CalendarEvent`; Chrono berechnet Bahnen, Spalten, Überlauf und Fortsetzungsflags, und Sie rendern den Inhalt. Übergeben Sie `eventLimit="auto"`, um die sichtbare Zelle zu messen, und hören Sie auf `onSelectRange` für Ziehen-zum-Erstellen.

```svelte
<Calendar {events} eventLimit="auto" onSelectRange={create}>
  <CalendarMonthGrid>
    {#snippet children(day)}
      <CalendarEvents {day}>
        {#snippet children(segments)}
          {#each segments as segment (segment.key)}<CalendarEvent {segment} />{/each}
        {/snippet}
      </CalendarEvents>
    {/snippet}
  </CalendarMonthGrid>
</Calendar>
```

| Part | Renders | Purpose |
| --- | --- | --- |
| `CalendarEvents` | `div` | Die Ereignisliste einer Zelle; sein Snippet erhält die Segmente dieser Zelle. |
| `CalendarEvent` | `div` | Ein Segment, mit `segment.event` als Ihrem Originalobjekt. |
| `CalendarMoreButton` | `button` | Das „+N more“-Steuerelement; ruft `onMoreActivate` auf. |
| `CalendarAllDayRow` | `div` | Die Ganztageszeile des Zeitrasters; sein Snippet erhält `{ days, segments }`. |
| `CalendarNowIndicator` | `div` | Die aktuelle Zeitlinie, wird nur gerendert, wenn sie innerhalb der Achse liegt. |
| `CalendarSelectionPreview` | `div` | Ein Auswahlvorschau-Element pro abgedecktem Tag. |

Ereignispositionen sind einheitenlose Zahlen in `--chrono-event-*`-Custom-Properties, sodass Ihr CSS die Einheiten und die Layoutmethode bestimmt. `Enter` oder `F2` betritt die Ereignisse einer Zelle, `Space` wählt aus, `Enter` aktiviert und `Escape` kehrt zum Tag zurück.

### Recurring events

Wiederkehrende Ereignisse sind ein **Opt-in-Paket**: Importieren Sie `recurrence` und übergeben Sie es als Option `recurrence`. Apps, die es nicht importieren, behalten die Basisgröße und sehen nur das erste Vorkommen jeder Serie.

```svelte
<script>
  import { Calendar, CalendarEvent, CalendarEvents, CalendarMonthGrid, recurrence } from "@zealakit/chrono-svelte";
</script>

<Calendar {recurrence} {events}>
  <CalendarMonthGrid>
    {#snippet children(day)}
      <CalendarEvents {day}>
        {#snippet children(segments)}
          {#each segments as segment (segment.key)}<CalendarEvent {segment} />{/each}
        {/snippet}
      </CalendarEvents>
    {/snippet}
  </CalendarMonthGrid>
</Calendar>
```

Geben Sie einer Serie ein `rrule` (einen RFC-5545-Wert oder eine geparste Regel) sowie optional `exdates` und `rdates`. Chrono unterstützt `FREQ` DAILY, WEEKLY, MONTHLY und YEARLY mit `INTERVAL`, `COUNT`, `UNTIL`, `BYDAY` (einschließlich Ordinalzahlen wie `-1FR`), `BYMONTHDAY`, `BYMONTH` und `WKST`. Alles außerhalb dieser Teilmenge fällt auf das erste Vorkommen zurück und ruft `onRecurrenceError(event, error)` einmal pro Serie und Fehlercode auf.

- Vorkommen behalten die Ortszeit der Serie in der angezeigten `timeZone`, sodass ein Stand-up um 09:00 Uhr auch über die Sommerzeitumstellung hinweg um 09:00 Uhr bleibt.
- `COUNT` zählt erzeugte Vorkommen vor `exdates`; `UNTIL` ist inklusiv. Ungültige Daten (31. Februar) werden übersprungen.
- Eine Überschreibung ist ein Ereignis mit `recurringId` (der Serien-ID) und `recurrenceId` (dem ursprünglichen Vorkommensbeginn). Es ersetzt dieses Vorkommen.
- `segment.recurrence` enthält `{ recurringId, occurrenceStart, isOverride, series }`; Vorkommensschlüssel lauten `${seriesId}:${occurrenceStart}`.
- Bearbeiten bleibt ein Vorschlag: `onEventChange` erhält ebenfalls `change.recurrence`. Fragen Sie den Benutzer, ob dieses, dieses und folgende oder alle Vorkommen geändert werden sollen, rufen Sie dann `applyRecurrenceChange` oder `applyRecurrenceDelete` auf und persistieren Sie die zurückgegebenen Ereignisse selbst. Chrono schreibt niemals in `events`.
- `expandRecurrence`, `parseRRule` und `stringifyRRule` sind reine Funktionen, sodass dieselben Regeln auf dem Server expandiert werden können.

### Move and resize

Setzen Sie `editable`, damit Ereignisse verschoben und in der Größe geändert werden können. Chrono **schlägt** eine Änderung nur **vor**: `onEventChange(proposal)` erhält `{ kind, event, from, to, source }` und Ihre App entscheidet. Geben Sie `false` (oder ein Promise, das zu `false` auflöst) zurück, um abzulehnen; alles andere akzeptiert die Änderung und das Ereignis bleibt im Zustand `data-pending`, bis Ihre `events` die neuen Zeiten enthalten (oder `pendingTimeout`, standardmäßig 10 s, abläuft). Chrono ändert `events` niemals selbst, persistiert nicht und synchronisiert nicht.

```svelte
<Calendar editable {events} onEventChange={(change) => save(change)}>
  <CalendarMonthGrid>
    {#snippet children(day)}
      <CalendarEvents {day}>
        {#snippet children(segments)}
          {#each segments as segment (segment.key)}
            <CalendarEvent {segment}>
              <CalendarEventResizeHandle {segment} edge="end" />
            </CalendarEvent>
          {/each}
        {/snippet}
      </CalendarEvents>
      <CalendarEventDragPreview {day} />
    {/snippet}
  </CalendarMonthGrid>
</Calendar>
```

| Option | Purpose |
| --- | --- |
| `editable`, `isEventEditable` | Aktiviert die Bearbeitung für den Kalender oder pro Ereignis. Ein Ereignis kann auch `editable`, `movable` oder `resizable` auf `false` setzen. |
| `snapDuration`, `defaultTimedDuration` | Einrastschritt in Minuten (Standard: die Slot-Dauer) und die Dauer eines Ganztagesereignisses beim Ablegen im Zeitraster (Standard 60). |
| `allowAllDayConversion` | Erlaubt das Ziehen zwischen Ganztageszeile und Zeitraster (Standard `true`). |
| `validateEventChange` | Geben Sie `false` zurück, um das Ziel als `data-invalid` zu markieren und das Ablegen zu blockieren. |
| `autoScroll`, `scrollContainer` | Scrollt den Container, wenn der Zeiger nahe am Rand ist. |
| `keyboardShortcuts` | `M` verschiebt, `R` ändert das Ende, `Shift+R` den Anfang; `false` schaltet sie aus. Pfeile bewegen schrittweise, `Enter` legt ab, `Escape` bricht ab. |

`CalendarEventResizeHandle` rendert einen Anfasser innerhalb eines Ereignisses, und `CalendarEventDragPreview` rendert während eines Ziehvorgangs ein `aria-hidden`-Vorschauelement pro abgedeckter Zelle. Chrono schreibt nur `data-*`-Zustände und `--chrono-*`-Zahlen: Geben Sie Ereignissen und Anfassern in Ihrem CSS `touch-action: none` und stylen Sie `[data-dragging]`, `[data-pending]` und `[data-invalid]` selbst. Ein Ziehvorgang erfordert eine Bewegung von 4 px (bei Touch 400 ms Halten), sodass ein Klick weiterhin auswählt.

### Resources

Ressourcenansichten sind ein **Opt-in-Ansichtspaket**: Importieren Sie `resourceViews` und übergeben Sie es als `views`, damit Apps ohne Ressourcen diesen Code nicht ausliefern. Übergeben Sie `resources` (eine flache Liste; `parentId` bildet einen Baum) und geben Sie Ereignissen eine `resourceId` (eine ID oder ein Array, um ein Ereignis in mehreren Ressourcen anzuzeigen). Chrono ordnet Spalten, Zeilen und Ereignisse an; Ihre App verwaltet Ressourcen, Berechtigungen und Regeln.

```svelte
<Calendar views={resourceViews} defaultView="timelineWeek" resources={rooms} events={bookings}>
  <CalendarTimeline>
    {#snippet children(layout)}
      {#each layout.rows as row (row.key)}
        <CalendarTimelineRow {row}>
          <CalendarTimelineRowHeader {row} />
          {#each layout.pieces.filter((p) => p.rowKey === row.key) as piece (piece.key)}
            <CalendarResourceEvent {piece} />
          {/each}
        </CalendarTimelineRow>
      {/each}
    {/snippet}
  </CalendarTimeline>
</Calendar>
```

Der Einklappzustand ist `bind:collapsedResourceIds`.

| View | Layout |
| --- | --- |
| `resourceDay`, `resourceWeek` | Spalten sind Tage × Ressourcen (`resourceGrouping`: `"resource-first"` oder `"date-first"`), jeweils wie ein normaler Zeitrastertag aufgebaut. |
| `timelineDay`, `timelineWeek`, `timelineMonth` | Eine Zeile pro Ressource auf einer horizontalen Achse. Eine Definition setzt `slot` (`{ minutes }`, `{ days }` oder `{ weeks }`) und `headerRows` (z. B. `["day", "hour"]`). |

Teile: `CalendarResourceGrid`, `CalendarResourceHeader`, `CalendarResourceGroupHeader`, `CalendarTimeline`, `CalendarTimelineHeaderCell`, `CalendarTimelineRow`, `CalendarTimelineRowHeader`, `CalendarTimelineCell` und `CalendarResourceEvent`.

Ereignisse tragen `--chrono-event-left` und `--chrono-event-width` (Bruchteile der Achse) in einer Zeitleiste, und jede Zeile trägt `--chrono-row-lanes`, sodass Ihr CSS die Größen festlegt. Gruppierte Ressourcen verwenden das `treegrid`-Muster (`aria-level`, `aria-expanded`); `collapsedResourceIds` (oder `toggleResource`) klappt eine Gruppe ein. `zoomLevels` listet Ansichts-IDs von der feinsten zur gröbsten für `zoomIn()` und `zoomOut()`. `resourceWindow` und `slotWindow` (halboffen) ordnen nur ein Fenster an und legen die Gesamtzahlen offen, sodass ein App-Virtualisierer sie steuern kann; Chrono liefert keinen Virtualisierer mit. Ereignisse ohne `resourceId` werden in Ressourcenansichten nicht angezeigt. Noch nicht unterstützt: Ziehen zwischen Ressourcen, ressourcenspezifische Arbeitszeiten, `scrollToTime` und Pfeiltastennavigation im Treegrid.

## Date

Fünf unabhängige, ungestylte Komponenten: `DateInput`, `DatePanel`, `DateRangeInput`, `DateRangePanel` und `MultiDatePanel`. Sie funktionieren allein, gemeinsam über einen geteilten Wert und in jedem von Ihnen gewählten Popup. Chrono hat kein Popup: Öffnen, Positionieren und Schließen gehören zu Ihrer App.

### Date quick start

Teilen Sie einen Wert zwischen einem Eingabefeld und einem Panel. Tippen bewegt das Panel; das Auswählen eines Tages füllt das Feld.

```svelte
<script lang="ts">
import { DateInput, DatePanel } from "@zealakit/chrono-svelte/date";
import type { DateValue } from "@zealakit/chrono-svelte/date";

let value = $state<DateValue>(null);
</script>

<DateInput bind:value name="check-in" />
<DatePanel bind:value />
```

### Date parts

Jeder Teil ist optional. Ein Panel oder Eingabefeld ohne Kinder zeichnet ein Standardlayout; setzen Sie die Teile für Ihr eigenes Layout zusammen.

| Part | Default element | Notes |
| --- | --- | --- |
| `DateInput` | `div` | Gruppe von Segmenten oder ein Textfeld mit `mode="text"` |
| `DateInputSegment, DateInputLiteral` | `span` | Ein Teil (Spinbutton) und ein Trennzeichen |
| `DateInputTextField, DateInputClearButton` | `input, button` | Textmodus-Feld und Löschen |
| `DateRangeInput, DateRangeInputStart, DateRangeInputEnd` | `div` | Zwei Felder in einer Gruppe |
| `DatePanel, DateRangePanel, MultiDatePanel` | `div` | Die drei Panel-Wurzeln; Bereich zeigt zwei Monate |
| `DatePanelTitle, DatePanelLevelButton` | `h2, button` | Titel und der Titel als Ebenenumschalter |
| `DatePanelPrevButton, DatePanelNextButton, DatePanelTodayButton` | `button` | Blättern und Heute |
| `DatePanelGrid, DatePanelWeekdayHeader, DatePanelWeekNumber, DatePanelCell` | `table, th, td` | Das Raster der aktuellen Ebene |

### Change and commit

`onValueChange` wird bei jeder Änderung ausgelöst, einschließlich eines unvollständigen Bereichs. `onValueCommit` wird ausgelöst, wenn eine Auswahl abgeschlossen ist: Ein Tag wurde gewählt, ein Bereich hat beide Enden oder ein eingegebener Wert ist beim Verlassen des Fokus oder Drücken von Enter gültig. Schließen Sie Ihr Popup beim Commit. Eine Mehrfachauswahl committet niemals von selbst; rufen Sie `commit()` auf.

### Date keyboard

Pfeiltasten, Home/End und PageUp/PageDown bewegen den Fokus. Enter oder Leertaste wählt aus (schaltet in einem Mehrfachpanel um; Shift+Enter fügt die Spanne ab dem letzten Tag hinzu). Ctrl oder Cmd mit ArrowUp wechselt eine Ebene höher (Tag, Monat, Jahr). Escape bricht einen Bereichsentwurf ab und bleibt ansonsten unberührt, damit sich Ihr Popup schließen kann. In einem Eingabefeld schreiben Ziffern und rücken vor, ArrowUp und ArrowDown schalten mit Umbruch, Backspace löscht einen Teil und ArrowLeft sowie ArrowRight wechseln zwischen Teilen (in Rechts-nach-links-Sprachen vertauscht).

### Forms and validity

Setzen Sie `name` und die Wurzel rendert ein verstecktes Input-Feld mit dem ISO-Wert (`2026-11-17`). Ein Bereich verwendet `name-start` und `name-end` (oder `startName` und `endName`); ein Mehrfachpanel ist kein Formularfeld. Ein Zurücksetzen des Formulars stellt `defaultValue` wieder her. Ungültige Eingaben behalten das Eingegebene bei und melden `validity` (`empty`, `incomplete`, `invalid-date`, `before-min`, `after-max`, `disabled`, `unavailable`, `valid`) als `aria-invalid` und `data-invalid`; der Fehlertext liegt bei Ihnen.

### Range presets

`getPresetRange(preset, { today, weekStartsOn, fiscalYearStartMonth })` gibt den inklusiven Bereich von `today`, `yesterday`, `last7Days`, `last30Days`, `thisWeek`, `lastWeek`, `thisMonth`, `lastMonth`, `thisQuarter`, `lastQuarter`, `yearToDate`, `thisYear`, `lastYear` oder einem benutzerdefinierten `{ unit, amount, align }` zurück. `matchPreset` zeigt an, welches Preset dem aktuellen Wert entspricht, für `aria-pressed` auf Ihren eigenen Schaltflächen. Presets sind reine Hilfsfunktionen: Die Schaltflächen gehören Ihnen.

### Popup recipes

Platzieren Sie ein Panel in einer beliebigen Popup-Bibliothek: Setzen Sie `autoFocus`, damit der Fokus in das Panel wandert (standardmäßig aus, damit ein Inline-Panel niemals Fokus stiehlt), schließen Sie bei `onValueCommit` und lassen Sie das Popup den Fokus wiederherstellen. Das Panel stoppt Escape niemals, außer es hat gerade einen Bereichsentwurf abgebrochen. Der Foundation-Typ `DateInput` wird von den Adaptern als `DateInputValue` exportiert, weil `DateInput` jetzt eine Komponente ist.

## Time

Vier unabhängige, ungestylte Komponenten ohne Datum und ohne Zeitzone: `TimeInput`, `TimePanel`, `TimeRangeInput` und `TimeRangePanel`. Sie eignen sich für Öffnungszeiten, Arbeitszeiten, Tagespläne und Terminslots. Wie die Date-Komponenten besitzen sie kein eigenes Popup.

### Time quick start

Teilen Sie einen Wert zwischen einem segmentierten Feld und einem Panel. Tippen aktualisiert das Panel; das Auswählen einer Option füllt das Feld.

```svelte
<script lang="ts">
import { TimeInput, TimePanel } from "@zealakit/chrono-svelte/time";
import type { TimeValue } from "@zealakit/chrono-svelte/time";

let value = $state<TimeValue>(null);
</script>

<TimeInput bind:value name="opens" />
<TimePanel bind:value step={{ minutes: 15 }} />
```

### Time parts

Jeder Teil ist optional. Ein Panel ohne Kinder zeichnet sein Standardlayout.

| Part | Default element | Notes |
| --- | --- | --- |
| `TimeInput` | `div` | Gruppe von Segmenten oder ein Textfeld mit `mode="text"` |
| `TimeInputSegment, TimeInputLiteral` | `span` | Ein Teil (Spinbutton) und ein Trennzeichen |
| `TimeInputTextField, TimeInputClearButton` | `input, button` | Textmodus-Feld und Löschen |
| `TimeRangeInput, TimeRangeInputStart, TimeRangeInputEnd` | `div` | Zwei Felder in einer Gruppe |
| `TimePanel, TimeRangePanel` | `div` | Beide Layouts; eine Bereichsliste ist Standard |
| `TimePanelColumn` | `div` | Spaltenlayout: eine Listbox pro Teil |
| `TimePanelList, TimePanelGroup, TimePanelGroupLabel` | `div` | Listenlayout und seine Gruppen |
| `TimePanelOption` | `div` | Eine Zeit oder ein Slot; eigener Inhalt kann `slot.data` lesen |
| `TimeRangePanelStart, TimeRangePanelEnd` | `div` | Spaltenlayout eines Bereichs: je ein Spaltensatz |

### Layouts and slots

`layout="columns"` zeigt eine Listbox pro Teil (Stunde, Minute, Sekunde, Tageszeit). `layout="list"` zeigt eine Listbox von Zeiten alle `step` oder von Slots mit `slotDuration` bzw. einem expliziten `slots`-Array (`{ start, end?, available?, data? }`). Das `data`-Feld eines Slots gehört Ihnen: Lesen Sie es im Optionsinhalt. `groupBy` akzeptiert `"hour"`, `"dayPeriod"` (Labels aus `Intl`) oder Ihre eigene Funktion. `granularity` ist `hour`, `minute` oder `second`, `hourCycle` ist `h12` oder `h23` (Standard aus der Locale) und `step` bestimmt das Minuten- oder Sekundenintervall. Nicht erlaubte Stunden oder Optionen bleiben fokussierbar, können aber nicht gewählt werden.

### Overnight ranges

Ein Zeitbereich ist halboffen `[start, end)`. Mit `allowOvernight` bedeutet ein `end` vor `start` den nächsten Tag (`23:00` bis `02:00`, `duration` 180 Minuten, `crossesMidnight` true). `09:00` bis `09:00` ist immer `end-before-start`. `minDuration` und `maxDuration` (Minuten) markieren Optionen, die sie verletzen würden, mit `data-range-blocked`. In einer Liste bilden zwei Auswahlen einen Bereich: Mit `slotDuration` ist das Ende das Ende des gewählten Slots.

### Time keyboard

Ein Panel ist ein Tab-Stopp. In Spalten wechseln Links- und Rechtspfeil die Spalte, Hoch und Runter bewegen darin, Home und End springen an die Enden, PageUp und PageDown bewegen um 3 Stunden oder 15 Minuten, Ziffern suchen beim Tippen (`1` dann `5` fokussiert 15) und Enter oder Leertaste wählt aus. In einer Liste bewegen Hoch- und Runterpfeil, Home, End, PageUp und PageDown den Fokus, und Ziffern suchen beim Tippen. Escape bricht nur einen Bereichsentwurf ab. In einem Eingabefeld schreiben Ziffern und rücken vor, ArrowUp und ArrowDown schalten in `step`-Schritten mit Umbruch, und das Tippen von `a` oder `p` (die Anfangsbuchstaben der lokalisierten Labels) setzt die Tageszeit.

### Time forms and validity

Setzen Sie `name` und die Wurzel rendert ein verstecktes Input-Feld mit `09:30` (`09:30:15` bei `granularity="second"`); ein Bereich verwendet `name-start` und `name-end`. Eingegebene Werte werden niemals umgeschrieben: Ein Wert außerhalb von `step` bleibt erhalten und wird als `validity: "off-step"` gemeldet (`snapTime` steht bereit, falls Sie beim Blur einrasten möchten). Die übrigen Zustände sind `empty`, `incomplete`, `before-min`, `after-max`, `disabled`, `unavailable`, `valid` sowie `end-before-start`, `too-short` und `too-long` für Bereiche. Im Textmodus werden `9`, `930`, `9:30`, `9.30`, `9h30`, `21:30`, `9:30 pm` und `9 PM` alle geparst.

### Time popup recipes

Platzieren Sie ein Panel wie ein Date-Panel in einer beliebigen Popup-Bibliothek: Setzen Sie `autoFocus` im Popup, schließen Sie bei `onValueCommit` (die letzte Spalte des Endsatzes bei einem Bereich in Spalten) und lassen Sie das Popup den Fokus wiederherstellen. Der Foundation-Typ `TimeInput` wird von den Adaptern als `TimeInputValue` exportiert, weil `TimeInput` jetzt eine Komponente ist. `BookingSlot` ist der Slot-Typ (der Foundation-`TimeSlot` ist der Zeitachsen-Slot des Calendar).

## DateTime

Vier Komponenten, die Date und Time zusammensetzen: `DateTimeInput`, `DateTimePanel`, `DateTimeRangeInput` und `DateTimeRangePanel`. Sie verwenden die Controller und Teile von Date und Time wieder und ergänzen nur, was beide erfordert: übergreifende Grenzen, Zeitzonen und Sommerzeit. Es gibt kein Popup und keinen Zeitzonenwähler; die Auswahl einer Zone ist Ihre UI.

### DateTime quick start

Ein Feld und ein Panel teilen sich einen Wert. Zeitzonen machen den Wert zu einem `ZonedDateTime`; ohne eine solche ist es eine einfache Wanduhrzeit `PlainDateTime`.

```svelte
<script lang="ts">
import { DateTimeInput, DateTimePanel } from "@zealakit/chrono-svelte/datetime";
import type { DateTimeValue } from "@zealakit/chrono-svelte/datetime";

let value = $state<DateTimeValue>(null);
</script>

<DateTimeInput bind:value timeZone="Asia/Ho_Chi_Minh" valueTimeZone="UTC" name="at" />
<DateTimePanel bind:value timeZone="Asia/Ho_Chi_Minh" valueTimeZone="UTC" disablePast defaultTime="09:00" />
```

### DateTime parts

Die Container stellen die Date- und Time-Kontexte bereit; Raster, Zellen, Spalten und Optionen darin sind die Teile, die Sie aus `/date` und `/time` importieren. Ein leeres `DateTimePanel` zeichnet ein Standardlayout.

| Part | Default element | Notes |
| --- | --- | --- |
| `DateTimeInput` | `div` | Eine Segmentgruppe oder ein Datumsfeld und ein Zeitfeld |
| `DateTimeInputSegment, DateTimeInputLiteral, DateTimeInputClearButton` | `span, span, button` | Jeder Datums- oder Zeitteil und Löschen |
| `DateTimeInputDateField, DateTimeInputTimeField` | `input, input` | Textmodus: die beiden Felder |
| `DateTimeInputTimeZone` | `span` | Die angezeigte Zone als Text |
| `DateTimeRangeInput, DateTimeRangeInputStart, DateTimeRangeInputEnd` | `div` | Zwei Felder in einer Gruppe |
| `DateTimePanel, DateTimePanelDate, DateTimePanelTime` | `div` | Container und die beiden Kontexte |
| `DateTimeRangePanel, DateTimeRangePanelDate` | `div` | Container und der Datumsbereich-Kontext |
| `DateTimeRangePanelStartTime, DateTimeRangePanelEndTime` | `div` | Die beiden Zeitkontexte eines Bereichs |

### Time zones and daylight saving time

`timeZone` ist die Zone, die der Benutzer sieht und bearbeitet. `valueTimeZone` (z. B. `"UTC"`) ist die Zone des ausgegebenen Werts: derselbe Zeitpunkt, auf Ihre Weise gespeichert. `disambiguation` (`compatible`, `earlier`, `later`, `reject`) entscheidet über eine Wanduhrzeit, die in eine Sommerzeit-Lücke oder -Überlappung fällt. Eine Zeit in einer Lücke behält die eingegebene Wanduhrzeit auf dem Bildschirm und setzt `data-adjusted`; bei `reject` ist der Zustand `nonexistent-time`. `getDayInstants` listet die realen Zeitpunkte eines Tages auf (eine wiederholte Stunde erscheint zweimal mit ihrem Offset), und `resolveWall` zeigt, wie eine Wanduhrzeit aufgelöst wird.

### Limits, default time and commit

`min` und `max` akzeptieren Datum-Zeit-Werte: Tage außerhalb sind deaktiviert und am Grenztag die Zeiten vor `min` oder nach `max`. `disablePast` setzt `min` auf jetzt in `timeZone` (`now` ist injizierbar). `isTimeDisabled(time, date)` erhält das gewählte Datum. `defaultTime` füllt die Zeit, wenn zuerst ein Datum gewählt wird, sodass der Wert sofort vollständig ist. Das Wählen eines neuen Datums behält die Zeit bei; wird sie dadurch deaktiviert, wird der Wert `null` und die Option markiert. `onValueCommit` wird ausgelöst, wenn der Zeitteil committet, niemals beim Wählen eines Datums. Ein Bereich committet, wenn die Endzeit committet; `minDuration` und `maxDuration` (Minuten) deaktivieren Endzeiten, die sie verletzen würden.

### DateTime forms and text mode

Setzen Sie `name` und die Wurzel rendert ein verstecktes Input-Feld: einen ISO-Wert mit Offset für einen Wert mit Zeitzone (`2026-11-17T09:30:00+07:00`), sonst `2026-11-17T09:30`. `formValue(value)` ersetzt ihn (z. B. um UTC zu senden). Ein Bereich verwendet `name-start` und `name-end`. Im segmentierten Modus bilden Datums- und Zeitteile einen Tab-Stopp; im Textmodus gibt es zwei beschriftete native Felder, die jeweils einzeln geparst werden, und das Einfügen eines vollständigen Datum-Zeit-Werts wie `2026-11-17T09:30` oder `17/11/2026 9:30` füllt beide.

### Which component do I need?

Wählen Sie die kleinste Komponente, die Ihren Wert hält. `DateTimeInputValue` ist der Foundation-Typ `DateTimeInput` (eine Komponente trägt jetzt diesen Namen).

| I need | Use |
| --- | --- |
| Ein Tag | `DateInput`, `DatePanel` (`/date`) |
| Ein Tagesbereich oder mehrere Tage | `DateRangeInput`, `DateRangePanel`, `MultiDatePanel` (`/date`) |
| Eine Tageszeit oder ein Slot | `TimeInput`, `TimePanel` (`/time`) |
| Öffnungszeiten oder eine Schicht | `TimeRangeInput`, `TimeRangePanel` (`/time`) |
| Ein Zeitpunkt, mit einer Zeitzone | `DateTimeInput`, `DateTimePanel` (`/datetime`) |
| Eine Buchung von einem Zeitpunkt zu einem Zeitpunkt | `DateTimeRangeInput`, `DateTimeRangePanel` (`/datetime`) |
| Tagesansichten mit Ereignissen | `Calendar`, `MiniCalendar` (`/calendar`) |

## Availability

Beschreiben Sie die Verfügbarkeit einmal und übergeben Sie sie als `availability`; Chrono schattiert geschlossene Zeiten im Kalender und blockiert dieselben Zeiten in jedem Picker. `blocked` schlägt `open`, Regeln laufen in der `timeZone` der Spezifikation, und `leadTime`, `cutoffTime` sowie `bookingWindow` begrenzen, wie früh und wie weit im Voraus eine Auswahl liegen darf.

```svelte
<script lang="ts">
  import { CalendarBackground, useCalendarState } from "@zealakit/chrono-svelte/calendar";
  const state = useCalendarState();
</script>

<Calendar availability={{ blocked: [{ type: "daily", start: "18:00", end: "08:00" }] }}>
  <CalendarTimeGrid>
    {#snippet children()}
      {#each $state.backgrounds as piece (piece.key)}
        <CalendarBackground {piece} />
      {/each}
    {/snippet}
  </CalendarTimeGrid>
</Calendar>
```

| Option | Where | Purpose |
| --- | --- | --- |
| `availability` | Calendar und jeder Date-, Time- und DateTime-Teil | Eine Spezifikation, ein kompiliertes Modell oder eine Funktion des Ziehkontexts. |
| `backgrounds` | Calendar | `"unavailable"` (Standard), `"available"`, `"both"` oder `false`. |
| `availabilityBlocksInteraction` | Calendar | Standard `true`; Auswahlen und Verschiebungen über geschlossene Zeiten sind ungültig. |
| `getResourceAvailability` | Calendar | Ressourcenspezifische Zeiten für Ressourcenansichten. |
| `getAvailabilityLabel` | Calendar | Der Text für eine blockierte Regel (standardmäßig `reason` der ersten Regel). |

Chrono schlägt vor; die App entscheidet. Echte Verfügbarkeit (Räume, Personal, Bestand) bleibt in Ihrer Datenschicht. Monatszellen erhalten `data-unavailable` und `data-partially-available`; Hintergrundelemente sind `aria-hidden` und tragen `data-status`, `data-rule-id` und `--chrono-background-*`-Positionen.

## Messages

Jeder barrierefreie Name und jedes Statuswort ist eine Nachricht. Übergeben Sie `messages` mit beliebigen dieser Schlüssel, um sie zu überschreiben (die übrigen Schlüssel behalten ihren englischen Standardwert). Werte mit `{name}`-Platzhaltern müssen diese behalten.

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
| `data-selected`, `data-highlighted` | cells, headers | Gesetzt aus `selectedDate` und `highlightedDates`. |
| `data-outside-month`, `data-weekend`, `data-hidden` | cells | Der Tag liegt außerhalb des gezeigten Monats, an einem Wochenende oder ist über `hiddenDays` ausgeblendet. |
| `data-focused` | cells, headers | Der Tag mit Roving Tabindex. Stylen Sie `:focus-visible` für den Tastatur-Fokusring. |
| `data-disabled` | cells, nav buttons | Außerhalb von `min` und `max`, oder die Navigation kann nicht weitergehen. `aria-disabled` wird ebenfalls gesetzt. |
| `data-marked`, `data-in-range` | Mini Calendar cells | Aus `isMarked` und innerhalb des synchronisierten sichtbaren Bereichs. |
| `data-slot-start`, `data-working-hours` | time grid slots | Die Startzeit des Slots und ob er innerhalb der Arbeitszeiten liegt. |
| `data-chrono-key` | cells, headers | Das ISO-Datum der Zelle. Nützlich für Tests und delegierte Listener. |

## Compatibility

**Öffentliche API** (ab 1.0) ist jeder Export eines Adapter-Einstiegspunkts, Komponenten-Props und -Events, die dokumentierten `data-*`-Attribute und ARIA-Rollen, jede `--chrono-*`-Custom-Property, das dokumentierte Tastaturverhalten und die Werttypen. Breaking Changes erscheinen nur in Major-Versionen, und das Umbenennen oder Entfernen eines `data-*`-Attributs oder einer Custom-Property gilt als Breaking Change. Eine Deprecation wird in einer Minor-Version mit einer Entwicklungswarnung und einem README-Hinweis angekündigt und frühestens in der nächsten Major-Version entfernt. Core-Interna, `src/shared/`, das Dateilayout innerhalb von `dist` und der genaue Wortlaut von Entwicklungswarnungen sind nicht öffentlich.

**Unterstützte Umgebungen:** die letzten beiden Versionen von Chrome, Edge, Firefox und Safari sowie aktuelle Versionen von iOS Safari und Android Chrome. React 18 und 19, Vue 3.5 und neuer, Svelte 5.

## Agent Skill

Der [Chrono Svelte Skill](https://github.com/zealakit/chrono/blob/main/skills/chrono-svelte.md) beschreibt die Integrationsschritte für Agenten.

## License

MIT © Zealakit

# @zealakit/chrono-vanilla

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Headless Calendar-Controller für reines DOM: Monats-, Wochen-, Arbeitswochen-, Tages-, Agenda-, Mehrmonats- und benutzerdefinierte Ansichten, Navigation sowie ein Mini Calendar. Du renderst das Markup und kontrollierst das visuelle Styling vollständig selbst.

Chrono liefert kein CSS mit und setzt keine visuellen Stile. Teile rendern deine eigenen Elemente und Klassen; der Zustand wird über `data-*`- und ARIA-Attribute bereitgestellt, sodass dein CSS jedes Aussehen bestimmt.

Vor 1.0: Die API kann sich zwischen Minor-Versionen ändern.

> **Note**
> Chrono ist ein fokussiertes, headless Set aus Calendar-Ansichten sowie Date-, Time- und DateTime-Komponenten. Es liefert kein CSS mit und rendert kein gestyltes Markup, sodass du volle Kontrolle über das Erscheinungsbild behältst. Release 0.8.0 fügt wiederkehrende Ereignisse als Opt-in-Paket hinzu. Der neue Einstiegspunkt `/date` ergänzt Datumsfelder und -Panels; `/time` ergänzt Zeitfelder und -Panels; `/datetime` kombiniert beide.
>
> Chrono ist keine vollständige UI-Bibliothek und kein Design-System und enthält keinen Code für Popups, Overlays oder Positionierung. Platziere seine Panels bei Bedarf in deinem eigenen Popup.

## Install

```bash
pnpm add @zealakit/chrono @zealakit/chrono-vanilla @zealakit/ui-engine
```

Keine Peer-Abhängigkeiten.

## Public API

| Export | Zweck |
| --- | --- |
| `createCalendar(root, options)` | Delegierte Listener und ein Controller für den Hauptkalender. Gibt `controller`, `getState`, `subscribe`, `setOptions`, `syncFocus` und `destroy` zurück. |
| `createMiniCalendar(root, options)` | Dasselbe für den Mini Calendar. |
| `applyAttributes(element, attributes)` | Überträgt einen Attribut-Datensatz des Controllers auf ein Element und entfernt veraltete Attribute. |
| `getCalendarTitle`, `getRange`, `getVisibleRange` | Reine Hilfsfunktionen für Titel und Bereiche einer Ansicht. |
| `toPlainDate`, `toIsoString`, `isSameDay` | Aus core re-exportierte Wert-Hilfsfunktionen. |

Der `controller` besitzt dieselben Zustands- und Attribut-Getter wie die anderen Adapter. Ihre Datensätze sind unter Styling hooks beschrieben.

## Markup

Du schreibst das Markup selbst. Übertrage jeden Datensatz von `calendar.controller` mit `applyAttributes` und gib Aktionsschaltflächen ein `data-chrono-action`-Attribut; die delegierten Listener übernehmen den Rest.

## Usage

### Quick start

Erstelle einen Kalender und setze seine Teile zusammen. Jeder Teil ist optional; rendere nur, was du brauchst.

```ts
import { applyAttributes, createCalendar } from "@zealakit/chrono-vanilla";

const root = document.getElementById("calendar") as HTMLElement;
const calendar = createCalendar(root, { locale: "en-US", weekStartsOn: 1 });

function render() {
  const { controller } = calendar;
  const state = calendar.getState();
  applyAttributes(root, controller.getRootAttributes());
  // Build the markup with any templating, then stamp the records:
  //   applyAttributes(titleEl, controller.getTitleAttributes());
  //   applyAttributes(cellEl, controller.getCellAttributes(day));
  root.replaceChildren(/* ... */);
  calendar.syncFocus();
}

calendar.subscribe(render);
render();
```

### Import styles

Jede Domäne ist über den Root-Einstiegspunkt und über ihren eigenen Subpfad erreichbar. Beide liefern dieselben Bindings, sodass du sie frei mischen kannst.

```ts
// Domain subpath
import { applyAttributes, createCalendar } from "@zealakit/chrono-vanilla/calendar";

// Root entry: re-exports every domain, same bindings
import { createCalendar, getCalendarTitle } from "@zealakit/chrono-vanilla";
```

Der Root-Einstiegspunkt re-exportiert dieselben Hilfsfunktionen, sodass eine Server Component oder Server Action sie aufrufen kann, ohne Komponentencode zu laden.

### Views

Eine Ansicht sind Daten: ein Layout, eine Länge und eine Ausrichtung. Füge eigene über `views` hinzu.

| Ansicht | Layout | Bereich |
| --- | --- | --- |
| `month` | month | Ein Monat mit angrenzenden Tagen, 6 Zeilen. |
| `week` | time grid | Eine Woche. |
| `workWeek` | time grid | Eine Woche ohne das Wochenende der Locale. |
| `day` | time grid | Ein Tag. |
| `agenda` | list | Sieben Tage ab dem Datum. |
| `multiMonth` | month | Drei Monate. |

```ts
createCalendar(root, {
  views: { threeDay: { layout: "time-grid", length: { days: 3 }, align: "day" } },
  defaultView: "threeDay",
});
```

### Controlled usage

Lasse `view` und `date` für unkontrollierte Nutzung ungesetzt oder steuere sie selbst. Calendar meldet nur Änderungen und speichert niemals etwas.

```ts
const calendar = createCalendar(root, { view: "month", date: "2026-11-17" });
// You own the value: report it with onViewChange / onDateChange, apply it with setOptions.
calendar.setOptions({ view: "week" });
```

### Calendar options

| Option | Typ | Standard | Beschreibung |
| --- | --- | --- | --- |
| `view` | `string` | — | Kontrollierte Ansichts-ID: `month`, `week`, `workWeek`, `day`, `agenda`, `multiMonth` oder eine benutzerdefinierte. |
| `defaultView` | `string` | `"month"` | Anfangsansicht im unkontrollierten Modus. |
| `date` | `DateInput` | — | Kontrolliertes Datum, um das der Bereich aufgebaut wird. |
| `defaultDate` | `DateInput` | today | Anfangsdatum im unkontrollierten Modus. |
| `onViewChange` | `(view) => void` | — | Die Ansicht hat sich geändert. |
| `onDateChange` | `(date) => void` | — | Das Datum, um das der Bereich aufgebaut wird, hat sich geändert. |
| `onVisibleRangeChange` | `(range, { view }) => void` | — | Wird einmal nach dem Mounten und bei jeder Änderung des sichtbaren Bereichs ausgelöst. Lade Ereignisse für diesen Bereich. |
| `onDateActivate` | `(date, { view, source }) => void` | — | Ein Tag wurde angeklickt oder Enter gedrückt. Calendar tut nichts weiter; du entscheidest, was das bedeutet. |
| `views` | `Record<string, ViewDefinition>` | — | Benutzerdefinierte Ansichten, die über die eingebauten zusammengeführt werden. |
| `locale` | `string` | runtime locale | BCP-47-Tag. Für Server-Rendering übergeben. |
| `weekStartsOn` | `1`–`7` | locale | Erster Wochentag, 1 = Montag. |
| `hiddenDays` | `DayOfWeek[]` | `[]` | Blendet Wochentage in jedem Layout aus. |
| `timeZone` | `string` | runtime zone | IANA-Zeitzone zur Bestimmung des heutigen Tages. |
| `now` | `number` | `Date.now()` | Epoch-Millisekunden als aktueller Zeitpunkt. Für Server-Rendering übergeben. |
| `min`, `max` | `DateInput` | — | Begrenzt die Navigation. Tage außerhalb werden mit `data-disabled` markiert. |
| `timeGrid` | `{ start, end, step, workingHours }` | 30-minute slots | Zeitachse des Zeitrasters. `step` ist in Minuten; `workingHours` ist `{ start, end, days }`. |
| `weekNumbers` | `"iso" \| "locale" \| false` | `false` | Zeigt Wochennummern in Monatsrastern an. |
| `messages` | `Partial<Messages>` | English | Barrierefreie Namen und Statuswörter. Nur Englisch wird mitgeliefert; übergib eigene zum Übersetzen. |
| `selectedDate` | `DateInput` | — | Markiert einen Tag mit `data-selected`. Calendar ändert dies nie; du setzt es, z. B. über `onDateActivate`. |
| `highlightedDates` | `DateInput[] \| (date) => boolean` | — | Markiert Tage mit `data-highlighted`. |

### Mini Calendar

Der Mini Calendar hat seinen eigenen Monat. Übergib `syncWith`, und er folgt dem Hauptkalender, wenn das Hauptdatum seinen Monat verlässt; der Benutzer kann ihn weiterhin unabhängig blättern.

```ts
const mini = createMiniCalendar(miniRoot, {
  isMarked: (day) => hasEvents(day),
  onNavigate: (day) => calendar.controller.goTo(day),
});
calendar.subscribe((state) => mini.setOptions({ syncWith: { date: state.date, visibleRange: state.visibleRange } }));
```

`MiniCalendar` akzeptiert `month` / `defaultMonth` / `onMonthChange`, `syncWith` (`{ date, visibleRange }` des Hauptkalenders), `isMarked` (`(date) => boolean`, z. B. Tage mit Ereignissen), `onNavigate` (`(date) => void`) sowie die gemeinsamen Optionen `locale`, `weekStartsOn`, `timeZone`, `now`, `min`, `max`, `weekNumbers`, `messages`, `selectedDate` und `highlightedDates`.

### Keyboard

| Taste | Aktion |
| --- | --- |
| `←` `→` | Vorheriger oder nächster Tag. In Rechts-nach-links-Locales vertauscht. |
| `↑` `↓` | Vorherige oder nächste Woche im Monatsraster; vorheriger oder nächster Tag in der Agenda. |
| `Home` `End` | Anfang oder Ende der Woche bzw. erster oder letzter Tag eines Zeitrasters oder einer Agenda. |
| `PageUp` `PageDown` | Vorheriger oder nächster Bereich (Monat, Woche, ...). Im Monatsraster bewegt `Shift` um ein Jahr. |
| `Enter` | Aktiviert den fokussierten Tag (`onDateActivate`). |

### Server rendering

Übergib `now` und `locale` (sowie `timeZone`), damit Server und Client dasselbe Markup rendern. Ohne sie liest Chrono die Laufzeituhr und -Locale, die sich zwischen Server und Browser unterscheiden.

```ts
createCalendar(root, { now, locale: "en-US", timeZone: "UTC" });
```

## Lifecycle

`createCalendar` fügt delegierte `click`-, `keydown`- und `keyup`-Listener auf `root` hinzu. Rufe `syncFocus()` nach jedem Rendern auf, damit der wandernde `tabindex` und der Tastaturfokus Neu-Renderings überstehen, und `destroy()`, um die Listener zu entfernen.

## Events

Übergib `events` an `createCalendar`, rendere die Segmente einer Zelle über `getCellEventSegments(day)` und versehe jedes mit `getEventAttributes(segment)`. Chrono berechnet Bahnen, Spalten, Überlauf und Fortsetzungs-Flags; dein Template bestimmt das Markup. Listener sind delegiert: Klicks auf `[data-chrono-event-key]` wählen aus, Doppelklick aktiviert und `[data-overflow]` löst `onMoreActivate` aus.

```ts
for (const segment of calendar.controller.getCellEventSegments(day)) {
  const element = document.createElement("div");
  applyAttributes(element, calendar.controller.getEventAttributes(segment));
  cell.append(element);
}
```

| Methode | Gibt zurück | Zweck |
| --- | --- | --- |
| `getCellEventSegments(day)` | segments | Die Segmente, die eine Tageszelle enthält. |
| `getEventAttributes(segment)` | attributes | Ereignisattribute und `--chrono-event-*`-Positionen. |
| `getMoreAttributes(day)` | attributes | Die Schaltfläche „+N more“; `activateMore(day.key)` löst sie aus. |
| `getAllDayCellAttributes(day)` | attributes | Die Ganztageszelle eines Tages. |
| `getSelectionPreviewAttributes(day)` | attributes | Ein Auswahlvorschau-Stück für einen Tag. |
| `getNowIndicatorAttributes()` | attributes | Die aktuelle Zeitlinie, leer wenn außerhalb der Ansicht. |

Ereignispositionen sind einheitenlose Zahlen in `--chrono-event-*`-Custom-Properties, sodass dein CSS die Einheiten und Layout-Methode festlegt. `applyAttributes` schreibt sie in das `style`-Attribut des Elements. Die Bereichserstellung beginnt auf dem Kalender-Root, solange `selectable` gesetzt ist.

### Recurring events

Wiederkehrende Ereignisse sind ein **Opt-in-Paket**: importiere `recurrence` und übergib es als Option `recurrence`. Apps, die es nicht importieren, behalten die Basisgröße und sehen nur das erste Vorkommen jeder Serie.

```ts
import { createCalendar, recurrence } from "@zealakit/chrono-vanilla";

const calendar = createCalendar(root, { recurrence, events });
// Your template renders state.layout and each segment.
```

Gib einer Serie eine `rrule` (einen RFC-5545-Wert oder eine geparste Regel) sowie optional `exdates` und `rdates`. Chrono unterstützt `FREQ` DAILY, WEEKLY, MONTHLY und YEARLY mit `INTERVAL`, `COUNT`, `UNTIL`, `BYDAY` (einschließlich Ordinalzahlen wie `-1FR`), `BYMONTHDAY`, `BYMONTH` und `WKST`. Alles außerhalb dieser Teilmenge fällt auf das erste Vorkommen zurück und ruft `onRecurrenceError(event, error)` einmal pro Serie und Fehlercode auf.

- Vorkommen behalten die Wanduhrzeit der Serie in der Anzeige-`timeZone`, sodass ein Stand-up um 09:00 auch über die Sommerzeit hinweg um 09:00 bleibt.
- `COUNT` zählt erzeugte Vorkommen vor `exdates`; `UNTIL` ist inklusiv. Ungültige Daten (31. Februar) werden übersprungen.
- Eine Überschreibung ist ein Ereignis mit `recurringId` (der Serien-ID) und `recurrenceId` (dem ursprünglichen Vorkommensbeginn). Es ersetzt dieses Vorkommen.
- `segment.recurrence` enthält `{ recurringId, occurrenceStart, isOverride, series }`; Vorkommensschlüssel lauten `${seriesId}:${occurrenceStart}`.
- Das Bearbeiten bleibt ein Vorschlag: `onEventChange` erhält ebenfalls `change.recurrence`. Frage den Benutzer, ob dieses, dieses und folgende oder alle Vorkommen geändert werden sollen, rufe dann `applyRecurrenceChange` oder `applyRecurrenceDelete` auf und speichere die zurückgegebenen Ereignisse selbst. Chrono schreibt niemals in `events`.
- `expandRecurrence`, `parseRRule` und `stringifyRRule` sind reine Funktionen, sodass dieselben Regeln auf dem Server expandiert werden können.

### Move and resize

Setze `editable`, damit Benutzer Ereignisse verschieben und in der Größe ändern können. Chrono **schlägt** Änderungen nur vor: `onEventChange(proposal)` erhält `{ kind, event, from, to, source }` und deine App entscheidet. Gib `false` (oder ein Promise, das zu `false` auflöst) zurück, um abzulehnen; alles andere akzeptiert, und das Ereignis bleibt im Zustand `data-pending`, bis deine `events` die neuen Zeiten enthalten (oder `pendingTimeout`, standardmäßig 10 s, abläuft). Chrono ändert `events` niemals selbst, speichert nicht und synchronisiert nicht.

```ts
const calendar = createCalendar(root, {
  editable: true,
  events,
  onEventChange: (change) => save(change),
});
// Per cell, next to the event segments:
const { controller } = calendar;
for (const segment of controller.getCellEventSegments(day)) {
  const element = document.createElement("div");
  applyAttributes(element, controller.getEventAttributes(segment));
  const handle = document.createElement("div");
  applyAttributes(handle, controller.getResizeHandleAttributes(segment, "end"));
  element.append(handle);
}
for (const piece of controller.getCellDragPreviewSegments(day)) {
  const ghost = document.createElement("div");
  applyAttributes(ghost, controller.getDragPreviewAttributes(piece));
}
```

Rendere über `calendar.subscribe` neu; die Zeiger- und Tastaturbehandlung ist bereits auf `root` verdrahtet.

| Option | Zweck |
| --- | --- |
| `editable`, `isEventEditable` | Aktiviert die Bearbeitung für den Kalender oder pro Ereignis. Ein Ereignis kann auch `editable`, `movable` oder `resizable` auf `false` setzen. |
| `snapDuration`, `defaultTimedDuration` | Einrastminuten (Standard: Slot-Dauer) und die Dauer eines Ganztagesereignisses beim Ablegen ins Zeitraster (Standard 60). |
| `allowAllDayConversion` | Erlaubt das Ziehen zwischen der Ganztageszeile und dem Zeitraster (Standard `true`). |
| `validateEventChange` | Gib `false` zurück, um das Ziel als `data-invalid` zu markieren und das Ablegen zu blockieren. |
| `autoScroll`, `scrollContainer` | Scrollt den Container, während der Zeiger nahe am Rand ist. |
| `keyboardShortcuts` | `M` verschiebt, `R` ändert das Ende, `Shift+R` den Anfang; `false` schaltet sie aus. Pfeile bewegen schrittweise, `Enter` legt ab, `Escape` bricht ab. |

`getResizeHandleAttributes` versieht einen Anfasser innerhalb eines Ereignisses mit Attributen, und `getCellDragPreviewSegments` liefert während des Ziehens ein `aria-hidden`-Vorschaustück pro überdeckter Zelle. Chrono schreibt nur `data-*`-Zustände und `--chrono-*`-Zahlen: gib Ereignissen und Anfassern `touch-action: none` in deinem CSS und style `[data-dragging]`, `[data-pending]` und `[data-invalid]` selbst. Ein Ziehen erfordert eine Bewegung von 4 px (bei Touch ein Halten von 400 ms), sodass ein Klick weiterhin auswählt.

### Resources

Ressourcenansichten sind ein **Opt-in-Ansichtspaket**: importiere `resourceViews` und übergib es als `views`, damit Apps ohne Ressourcen den Code nicht ausliefern. Übergib `resources` (eine flache Liste; `parentId` bildet einen Baum) und gib Ereignissen eine `resourceId` (eine ID oder ein Array, um ein Ereignis in mehreren Ressourcen anzuzeigen). Chrono ordnet Spalten, Zeilen und Ereignisse an; deine App verwaltet die Ressourcen, Berechtigungen und Regeln.

```ts
import { applyAttributes, createCalendar, resourceViews } from "@zealakit/chrono-vanilla/calendar";

const calendar = createCalendar(root, { views: resourceViews, defaultView: "timelineWeek", resources: rooms, events: bookings });
const { controller } = calendar;
const layout = calendar.getState().resources; // { kind: "timeline", axis, rows, pieces, window }
for (const row of layout.rows) {
  const element = document.createElement("div");
  applyAttributes(element, controller.getTimelineRowAttributes(row));
  // header: getTimelineRowHeaderAttributes(row); pieces: getResourcePieceAttributes(piece)
}
```

Ein Klick auf eine Gruppenzeilen-Kopfzeile (`[role=rowheader][data-resource-group]`) schaltet sie über den delegierten Listener um.

| Ansicht | Layout |
| --- | --- |
| `resourceDay`, `resourceWeek` | Spalten sind Tage × Ressourcen (`resourceGrouping`: `"resource-first"` oder `"date-first"`), jeweils wie ein normaler Zeitrasters-Tag aufgebaut. |
| `timelineDay`, `timelineWeek`, `timelineMonth` | Eine Zeile pro Ressource auf einer horizontalen Achse. Eine Definition setzt `slot` (`{ minutes }`, `{ days }` oder `{ weeks }`) und `headerRows` (z. B. `["day", "hour"]`). |

Getter: `getResourceHeaderAttributes`, `getResourceGroupHeaderAttributes`, `getTimelineAttributes`, `getTimelineHeaderCellAttributes`, `getTimelineRowAttributes`, `getTimelineRowHeaderAttributes`, `getTimelineCellAttributes` und `getResourcePieceAttributes`.

Ereignisse tragen in einer Timeline `--chrono-event-left` und `--chrono-event-width` (Anteile der Achse) und jede Zeile trägt `--chrono-row-lanes`, sodass dein CSS die Größen bestimmt. Gruppierte Ressourcen nutzen das `treegrid`-Muster (`aria-level`, `aria-expanded`); `collapsedResourceIds` (oder `toggleResource`) klappt eine Gruppe ein. `zoomLevels` listet Ansichts-IDs von fein nach grob für `zoomIn()` und `zoomOut()`. `resourceWindow` und `slotWindow` (halboffen) berechnen nur ein Fenster und stellen die Gesamtzahlen bereit, sodass ein App-Virtualizer sie steuern kann; Chrono liefert keinen Virtualizer mit. Ereignisse ohne `resourceId` werden in Ressourcenansichten nicht angezeigt. Noch nicht unterstützt: Ziehen zwischen Ressourcen, Arbeitszeiten pro Ressource, `scrollToTime` und Pfeiltasten-Navigation im Treegrid.

## Date

Fünf unabhängige, ungestylte Komponenten: `DateInput`, `DatePanel`, `DateRangeInput`, `DateRangePanel` und `MultiDatePanel`. Sie funktionieren einzeln, gemeinsam über einen geteilten Wert und in jedem Popup deiner Wahl. Chrono hat kein Popup: Öffnen, Positionieren und Schließen gehören zu deiner App.

### Date quick start

Teile einen Wert zwischen einem Eingabefeld und einem Panel. Tippen bewegt das Panel; das Wählen eines Tages füllt das Feld.

```html
<div id="check-in" data-chrono-date-input data-name="check-in"></div>
<div data-chrono-date-panel data-chrono-for="check-in"></div>

<script type="module">
  import { initDateElements } from "@zealakit/chrono-vanilla/date";

  const stop = initDateElements(document);
  document.addEventListener("chrono:valuecommit", (event) => {
    console.log(event.detail.value); // "2026-11-17"
  });
</script>
```

### API

Jeder Teil ist optional. Ein Panel oder Feld ohne Kinder zeichnet ein Standardlayout; setze die Teile nach deinen Vorstellungen zusammen.

| API | Zweck | Hinweise |
| --- | --- | --- |
| `initDateElements(root)` | Deklaratives Setup | Liest `data-*`-Optionen, rendert ungestyltes Markup, gibt eine Bereinigungsfunktion zurück |
| `createDateInput`, `createDateRangeInput` | Reine Controller-Felder | Delegierte Listener; du renderst und rufst `applyAttributes` auf |
| `createDatePanel`, `createDateRangePanel`, `createMultiDatePanel` | Reine Controller-Panels | Klick, Taste und Hover auf `[data-chrono-key]`; `syncFocus()` nach dem Rendern |

### Change and commit

`onValueChange` wird bei jeder Änderung ausgelöst, einschließlich eines unvollständigen Bereichs. `onValueCommit` wird ausgelöst, wenn eine Auswahl vollständig ist: ein Tag wurde gewählt, ein Bereich hat beide Enden oder ein getippter Wert ist bei Blur oder Enter gültig. Schließe dein Popup beim Commit. Eine Mehrfachauswahl committet niemals von selbst; rufe `commit()` auf.

### Date keyboard

Pfeiltasten, Home/End und PageUp/PageDown bewegen den Fokus. Enter oder Leertaste wählen aus (schalten im Multi-Panel um; Shift+Enter fügt die Spanne ab dem letzten Tag hinzu). Ctrl oder Cmd mit ArrowUp geht eine Ebene höher (Tag, Monat, Jahr). Escape bricht einen Bereichsentwurf ab und bleibt ansonsten unberührt, damit sich dein Popup schließen kann. In einem Eingabefeld werden Ziffern getippt und rücken weiter, ArrowUp und ArrowDown schalten mit Umbruch, Backspace löscht einen Teil und ArrowLeft und ArrowRight wechseln zwischen Teilen (in Rechts-nach-links-Sprachen vertauscht).

### Forms and validity

Setze `name`, und das Root-Element rendert ein verstecktes Eingabefeld mit dem ISO-Wert (`2026-11-17`). Ein Bereich verwendet `name-start` und `name-end` (oder `startName` und `endName`); ein Multi-Panel ist kein Feld. Ein Formular-Reset stellt `defaultValue` wieder her. Ungültige Eingaben behalten das Getippte bei und melden `validity` (`empty`, `incomplete`, `invalid-date`, `before-min`, `after-max`, `disabled`, `unavailable`, `valid`) als `aria-invalid` und `data-invalid`; der Fehlertext stammt von dir.

### Range presets

`getPresetRange(preset, { today, weekStartsOn, fiscalYearStartMonth })` gibt den inklusiven Bereich für `today`, `yesterday`, `last7Days`, `last30Days`, `thisWeek`, `lastWeek`, `thisMonth`, `lastMonth`, `thisQuarter`, `lastQuarter`, `yearToDate`, `thisYear`, `lastYear` oder ein benutzerdefiniertes `{ unit, amount, align }` zurück. `matchPreset` teilt mit, welches Preset dem aktuellen Wert entspricht, für `aria-pressed` auf deinen eigenen Schaltflächen. Presets sind reine Hilfsfunktionen: die Schaltflächen gehören dir.

### Popup recipes

Platziere ein Panel in einer beliebigen Popup-Bibliothek: setze `autoFocus`, damit der Fokus ins Panel wandert (standardmäßig aus, damit ein Inline-Panel niemals Fokus stiehlt), schließe bei `onValueCommit` und lass das Popup den Fokus wiederherstellen. Das Panel stoppt Escape niemals, außer es hat gerade einen Bereichsentwurf abgebrochen. Der Basistyp `DateInput` wird von den Adaptern als `DateInputValue` exportiert, weil `DateInput` jetzt eine Komponente ist.

## Time

Vier unabhängige, ungestylte Komponenten ohne Datum und ohne Zeitzone: `TimeInput`, `TimePanel`, `TimeRangeInput` und `TimeRangePanel`. Sie eignen sich für Öffnungszeiten, Arbeitszeiten, Tagespläne und Terminslots. Wie die Date-Komponenten haben sie kein eigenes Popup.

### Time quick start

Teile einen Wert zwischen einem segmentierten Feld und einem Panel. Tippen bewegt das Panel; das Wählen einer Option füllt das Feld.

```html
<div id="opens" data-chrono-time-input data-name="opens"></div>
<div data-chrono-time-panel data-chrono-for="opens" data-step="15"></div>

<script type="module">
  import { initTimeElements } from "@zealakit/chrono-vanilla/time";

  const stop = initTimeElements(document);
  document.addEventListener("chrono:valuecommit", (event) => {
    console.log(event.detail.value); // "21:30"
  });
</script>
```

### Time API

Jeder Teil ist optional. Ein Panel ohne Kinder zeichnet sein Standardlayout.

| API | Zweck | Hinweise |
| --- | --- | --- |
| `initTimeElements(root)` | Deklaratives Setup | Liest `data-*`-Optionen, rendert ungestyltes Markup, gibt eine Bereinigungsfunktion zurück |
| `createTimeInput`, `createTimeRangeInput` | Reine Controller-Felder | Delegierte Listener; du renderst und rufst `applyAttributes` auf |
| `createTimePanel`, `createTimeRangePanel` | Reine Controller-Panels | Klick, Taste und Hover auf `[role="option"]`; `syncFocus()` nach dem Rendern |

### Layouts and slots

`layout="columns"` zeigt eine Listbox pro Teil (Stunde, Minute, Sekunde, Tageszeit). `layout="list"` zeigt eine Listbox mit Zeiten alle `step`, oder mit Slots über `slotDuration` bzw. ein explizites `slots`-Array (`{ start, end?, available?, data? }`). Die `data` eines Slots gehören dir: lies sie aus dem Optionsinhalt. `groupBy` akzeptiert `"hour"`, `"dayPeriod"` (Beschriftungen aus `Intl`) oder deine eigene Funktion. `granularity` ist `hour`, `minute` oder `second`, `hourCycle` ist `h12` oder `h23` (Standard aus der Locale) und `step` legt das Minuten- oder Sekundenintervall fest. Nicht erlaubte Stunden oder Optionen bleiben fokussierbar, können aber nicht gewählt werden.

### Overnight ranges

Ein Zeitbereich ist halboffen `[start, end)`. Mit `allowOvernight` bedeutet ein `end` vor `start` den nächsten Tag (`23:00` bis `02:00`, `duration` 180 Minuten, `crossesMidnight` wahr). `09:00` bis `09:00` ist immer `end-before-start`. `minDuration` und `maxDuration` (Minuten) markieren Optionen, die sie verletzen würden, mit `data-range-blocked`. In einer Liste bilden zwei Auswahlen einen Bereich: mit `slotDuration` ist das Ende das Ende des gewählten Slots.

### Time keyboard

Ein Panel ist ein einziger Tab-Stopp. In Spalten wechseln Links- und Rechtspfeil die Spalte, Auf- und Abpfeil bewegen darin, Home und End springen an die Enden, PageUp und PageDown bewegen um 3 Stunden oder 15 Minuten, Ziffern springen voraus (`1` dann `5` fokussiert 15) und Enter oder Leertaste wählen aus. In einer Liste bewegen Auf- und Abpfeil, Home, End, PageUp und PageDown und Ziffern springen voraus. Escape bricht nur einen Bereichsentwurf ab. In einem Eingabefeld werden Ziffern getippt und rücken weiter, ArrowUp und ArrowDown schalten um `step` mit Umbruch, und das Tippen von `a` oder `p` (den Anfangsbuchstaben der lokalisierten Beschriftungen) setzt die Tageszeit.

### Time forms and validity

Setze `name`, und das Root-Element rendert ein verstecktes Eingabefeld mit `09:30` (`09:30:15` bei `granularity="second"`); ein Bereich verwendet `name-start` und `name-end`. Getippte Werte werden niemals umgeschrieben: ein Wert außerhalb von `step` bleibt erhalten und wird als `validity: "off-step"` gemeldet (`snapTime` steht bereit, falls du beim Blur einrasten möchtest). Die übrigen Zustände sind `empty`, `incomplete`, `before-min`, `after-max`, `disabled`, `unavailable`, `valid`, sowie `end-before-start`, `too-short` und `too-long` für Bereiche. Im Textmodus werden `9`, `930`, `9:30`, `9.30`, `9h30`, `21:30`, `9:30 pm` und `9 PM` alle geparst.

### Time popup recipes

Platziere ein Panel in einer beliebigen Popup-Bibliothek wie ein Date-Panel: setze `autoFocus` im Popup, schließe bei `onValueCommit` (die letzte Spalte des End-Sets bei einem Bereich in Spalten) und lass das Popup den Fokus wiederherstellen. Der Basistyp `TimeInput` wird von den Adaptern als `TimeInputValue` exportiert, weil `TimeInput` jetzt eine Komponente ist. `BookingSlot` ist der Slot-Typ (der Basis-`TimeSlot` ist der Zeitachsen-Slot des Calendar).

## DateTime

Vier Komponenten, die Date und Time zusammensetzen: `DateTimeInput`, `DateTimePanel`, `DateTimeRangeInput` und `DateTimeRangePanel`. Sie verwenden die Date- und Time-Controller und -Teile wieder und fügen nur hinzu, was beide braucht: teilübergreifende Grenzen, Zeitzonen und Sommerzeit. Es gibt kein Popup und keine Zeitzonenauswahl; die Wahl einer Zone ist deine UI.

### DateTime quick start

Ein Feld und ein Panel teilen einen Wert. Zeitzonen machen den Wert zu einem `ZonedDateTime`; ohne Zeitzone ist es eine einfache Wanduhrzeit `PlainDateTime`.

```html
<div id="at" data-chrono-datetime-input data-time-zone="Asia/Ho_Chi_Minh" data-name="at"></div>
<div data-chrono-datetime-panel data-chrono-for="at" data-time-zone="Asia/Ho_Chi_Minh" data-disable-past data-default-time="09:00"></div>

<script type="module">
  import { initDateTimeElements } from "@zealakit/chrono-vanilla/datetime";

  const stop = initDateTimeElements(document);
  document.addEventListener("chrono:valuecommit", (event) => {
    console.log(event.detail.value); // "2026-11-17T09:30:00+07:00[Asia/Ho_Chi_Minh]"
  });
</script>
```

### DateTime API

Die Container stellen die Date- und Time-Kontexte bereit; Raster, Zellen, Spalten und Optionen darin sind die Teile, die du aus `/date` und `/time` importierst. Ein leeres `DateTimePanel` zeichnet ein Standardlayout.

| API | Zweck | Hinweise |
| --- | --- | --- |
| `initDateTimeElements(root)` | Deklaratives Setup | Liest `data-*`-Optionen, rendert das Datums- und Zeit-Markup, gibt eine Bereinigungsfunktion zurück |
| `createDateTimeInput`, `createDateTimeRangeInput` | Reine Controller-Felder | Delegierte Listener; du renderst und rufst `applyAttributes` auf |
| `createDateTimePanel`, `createDateTimeRangePanel` | Reine Controller-Panels | Datums- und Zeit-Hosts: `[data-chrono-datetime-date]`, `[data-chrono-datetime-time]` |

### Time zones and daylight saving time

`timeZone` ist die Zone, die der Benutzer sieht und bearbeitet. `valueTimeZone` (z. B. `"UTC"`) ist die Zone des ausgegebenen Werts: derselbe Zeitpunkt, auf deine Weise gespeichert. `disambiguation` (`compatible`, `earlier`, `later`, `reject`) entscheidet über eine Wanduhrzeit, die in eine Sommerzeit-Lücke oder -Überlappung fällt. Eine Zeit in einer Lücke behält die getippte Wanduhrzeit auf dem Bildschirm und setzt `data-adjusted`; bei `reject` ist der Zustand `nonexistent-time`. `getDayInstants` listet die realen Zeitpunkte eines Tages auf (eine wiederholte Stunde erscheint zweimal mit ihrem Offset), und `resolveWall` zeigt, wie eine Wanduhrzeit aufgelöst wird.

### Limits, default time and commit

`min` und `max` akzeptieren Datums-Zeit-Werte: Tage außerhalb werden deaktiviert und am Grenztag die Zeiten vor `min` oder nach `max`. `disablePast` setzt `min` auf jetzt in `timeZone` (`now` ist injizierbar). `isTimeDisabled(time, date)` erhält das gewählte Datum. `defaultTime` füllt die Zeit, wenn zuerst ein Datum gewählt wird, sodass der Wert sofort vollständig ist. Die Wahl eines neuen Datums behält die Zeit; wird sie dadurch deaktiviert, wird der Wert `null` und die Option markiert. `onValueCommit` wird ausgelöst, wenn der Zeitteil committet, niemals beim Wählen eines Datums. Ein Bereich committet, wenn die Endzeit committet; `minDuration` und `maxDuration` (Minuten) deaktivieren Endzeiten, die sie verletzen würden.

### DateTime forms and text mode

Setze `name`, und das Root-Element rendert ein verstecktes Eingabefeld: einen ISO-Wert mit Offset für einen Wert mit Zeitzone (`2026-11-17T09:30:00+07:00`), sonst `2026-11-17T09:30`. `formValue(value)` ersetzt ihn (z. B. um UTC zu senden). Ein Bereich verwendet `name-start` und `name-end`. Im segmentierten Modus sind Datums- und Zeitteile ein Tab-Stopp; im Textmodus gibt es zwei beschriftete native Felder, die jeweils einzeln geparst werden, und das Einfügen eines vollständigen Datums-Zeit-Werts wie `2026-11-17T09:30` oder `17/11/2026 9:30` füllt beide.

### Which component do I need?

Wähle die kleinste Komponente, die deinen Wert hält. `DateTimeInputValue` ist der Basistyp `DateTimeInput` (eine Komponente trägt jetzt diesen Namen).

| Ich brauche | Verwende |
| --- | --- |
| Einen Tag | `DateInput`, `DatePanel` (`/date`) |
| Einen Tagesbereich oder viele Tage | `DateRangeInput`, `DateRangePanel`, `MultiDatePanel` (`/date`) |
| Eine Tageszeit oder einen Slot | `TimeInput`, `TimePanel` (`/time`) |
| Öffnungszeiten oder eine Schicht | `TimeRangeInput`, `TimeRangePanel` (`/time`) |
| Einen Zeitpunkt mit Zeitzone | `DateTimeInput`, `DateTimePanel` (`/datetime`) |
| Eine Buchung von einem Zeitpunkt zu einem anderen | `DateTimeRangeInput`, `DateTimeRangePanel` (`/datetime`) |
| Tagesansichten mit Ereignissen | `Calendar`, `MiniCalendar` (`/calendar`) |

## Availability

Beschreibe die Verfügbarkeit einmal und übergib sie als `availability`; Chrono schattiert geschlossene Zeiten im Kalender und blockiert dieselben Zeiten in jedem Picker. `blocked` schlägt `open`, Regeln laufen in der `timeZone` der Spezifikation, und `leadTime`, `cutoffTime` und `bookingWindow` begrenzen, wie früh und wie weit im Voraus eine Auswahl liegen darf.

```ts
const calendar = createCalendar(root, {
  availability: { blocked: [{ type: "daily", start: "18:00", end: "08:00" }] },
});
for (const piece of calendar.getState().backgrounds) {
  const element = document.createElement("div");
  applyAttributes(element, calendar.getBackgroundAttributes(piece));
  overlay.append(element);
}
```

| Option | Wo | Zweck |
| --- | --- | --- |
| `availability` | Calendar und jedes Date-, Time- und DateTime-Teil | Eine Spezifikation, ein kompiliertes Modell oder eine Funktion des Drag-Kontexts. |
| `backgrounds` | Calendar | `"unavailable"` (Standard), `"available"`, `"both"` oder `false`. |
| `availabilityBlocksInteraction` | Calendar | Standard `true`; Auswahlen und Verschiebungen über geschlossene Zeiten sind ungültig. |
| `getResourceAvailability` | Calendar | Zeiten pro Ressource, für Ressourcenansichten. |
| `getAvailabilityLabel` | Calendar | Der Text für eine blockierte Regel (standardmäßig das `reason` der ersten Regel). |

Chrono schlägt vor; die App entscheidet. Echte Verfügbarkeit (Räume, Personal, Bestand) bleibt in deiner Datenschicht. Monatszellen erhalten `data-unavailable` und `data-partially-available`; Hintergrundstücke sind `aria-hidden` und tragen `data-status`, `data-rule-id` und `--chrono-background-*`-Positionen.

## Messages

Jeder barrierefreie Name und jedes Statuswort ist eine Nachricht. Übergib `messages` mit beliebigen dieser Schlüssel, um sie zu überschreiben (die übrigen Schlüssel behalten ihren englischen Standardwert). Werte mit `{name}`-Platzhaltern behalten diese bei.

| Schlüssel | Standard |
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

| Attribut | Wo | Zweck |
| --- | --- | --- |
| `data-chrono-calendar` | root | Markiert das Kalender-Root. `data-view` und `data-layout` tragen die aktive Ansicht und das Layout. |
| `data-today` | cells, headers | Der Tag ist heute. `aria-current="date"` wird ebenfalls gesetzt. |
| `data-selected`, `data-highlighted` | cells, headers | Gesetzt über `selectedDate` und `highlightedDates`. |
| `data-outside-month`, `data-weekend`, `data-hidden` | cells | Der Tag liegt außerhalb des angezeigten Monats, an einem Wochenende oder ist über `hiddenDays` ausgeblendet. |
| `data-focused` | cells, headers | Der Tag mit wanderndem tabindex. Style `:focus-visible` für den Tastatur-Fokusring. |
| `data-disabled` | cells, nav buttons | Außerhalb von `min` und `max`, oder die Navigation kann nicht weitergehen. `aria-disabled` wird ebenfalls gesetzt. |
| `data-marked`, `data-in-range` | Mini Calendar cells | Aus `isMarked` und innerhalb des synchronisierten sichtbaren Bereichs. |
| `data-slot-start`, `data-working-hours` | time grid slots | Die Startzeit des Slots und ob er innerhalb der Arbeitszeiten liegt. |
| `data-chrono-key` | cells, headers | Das ISO-Datum der Zelle. Nützlich für Tests und delegierte Listener. |

## Compatibility

**Öffentliche API** (ab 1.0) ist jeder Export eines Adapter-Einstiegspunkts, Komponenten-Props und -Events, die dokumentierten `data-*`-Attribute und ARIA-Rollen, jede `--chrono-*`-Custom-Property, das dokumentierte Tastaturverhalten und die Werttypen. Breaking Changes erscheinen nur in Major-Versionen, und das Umbenennen oder Entfernen eines `data-*`-Attributs oder einer Custom Property gilt als Breaking Change. Eine Deprecation wird in einer Minor-Version mit einer Entwicklungswarnung und einem Hinweis im README angekündigt und frühestens in der nächsten Major-Version entfernt. Core-Interna, `src/shared/`, die Dateistruktur in `dist` und der genaue Wortlaut von Entwicklungswarnungen sind nicht öffentlich.

**Unterstützte Umgebungen:** die letzten beiden Versionen von Chrome, Edge, Firefox und Safari sowie aktuelles iOS Safari und Android Chrome. React 18 und 19, Vue 3.5 und neuer, Svelte 5.

## Agent Skill

Der [Chrono-Vanilla-Skill](https://github.com/zealakit/chrono/blob/main/skills/chrono-vanilla.md) beschreibt Integrationsschritte für Agents.

## License

MIT © Zealakit

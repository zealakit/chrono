# @zealakit/chrono-react

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Composants Calendar headless pour React : vues mois, semaine, semaine ouvrée, jour, agenda, multi-mois et personnalisées, navigation et un Mini Calendar. Vous maîtrisez entièrement le style visuel.

Chrono ne fournit aucun CSS et ne définit aucun style visuel. Les parties rendent vos propres éléments et classes ; l'état est exposé via des attributs `data-*` et ARIA, afin que votre CSS contrôle chaque apparence.

Pré-1.0 : l'API peut évoluer entre les versions mineures.

> **Note**
> Chrono est un ensemble ciblé et headless de vues Calendar et de composants Date, Time et DateTime. Il ne fournit aucun CSS et ne rend aucun balisage stylisé, vous gardez donc le contrôle total du rendu visuel. La version 0.8.0 ajoute les événements récurrents sous forme de pack optionnel. La nouvelle entrée `/date` ajoute des champs et panneaux de date ; l'entrée `/time` ajoute des champs et panneaux d'heure ; l'entrée `/datetime` les compose.
>
> Chrono n'est pas une bibliothèque UI complète ni un design system, et il ne contient aucun code de popup, d'overlay ou de positionnement. Placez ses panneaux dans votre propre popup lorsque vous en avez besoin.

## Install

```bash
pnpm add @zealakit/chrono @zealakit/chrono-react @zealakit/ui-engine
```

Dépendances peer : `react` `^18.0.0 || ^19.0.0`, `react-dom` `^18.0.0 || ^19.0.0`.

## Calendar

### Quick start

Créez un calendrier, puis composez ses parties. Chaque partie est optionnelle ; ne rendez que ce dont vous avez besoin.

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

Chaque domaine est accessible depuis l'entrée racine et depuis son propre sous-chemin. Les deux fournissent les mêmes exports, vous pouvez donc les mélanger librement.

```ts
// Domain subpath
import { Calendar, CalendarMonthGrid } from "@zealakit/chrono-react/calendar";

// Root entry: re-exports every domain, same bindings
import { Calendar, getCalendarTitle } from "@zealakit/chrono-react";
```

La racine réexporte également les mêmes utilitaires, afin qu'un Server Component ou une server action puisse les appeler sans charger de code de composant.

### Parts

| Part | Renders | Purpose |
| --- | --- | --- |
| `Calendar` | `div` | Crée le calendrier. Accepte les options ci-dessous. |
| `CalendarTitle` | `h2` | Le texte du titre. Il est annoncé poliment lorsqu'il change. |
| `CalendarPrevButton`, `CalendarNextButton`, `CalendarTodayButton` | `button` | Navigation. Les boutons précédent et suivant reçoivent `aria-disabled` aux bornes `min` et `max`. |
| `CalendarViewButton` | `button` | Bascule vers sa `view`. `aria-pressed` indique le bouton actif. |
| `CalendarMonthGrid` | `table` | En-têtes de jours de la semaine, numéros de semaine optionnels et une cellule par jour. `month` choisit la grille d'une vue multi-mois. |
| `CalendarWeekdayHeader`, `CalendarWeekNumber`, `CalendarCell` | `th`, `th`, `td` | Les éléments d'une grille mensuelle. Utilisez-les pour construire votre propre grille. |
| `CalendarTimeGrid` | `div` | Colonnes de jours et créneaux horaires, sans événements pour l'instant. |
| `CalendarTimeGridColumnHeader` | `div` | L'en-tête de jour focalisable d'une grille horaire. |
| `CalendarTimeGridSlot` | `div` | Un créneau d'un jour. Il n'est pas encore focalisable. |
| `CalendarAgenda`, `CalendarAgendaDay` | `ul`, `li` | La liste d'agenda et ses jours. |
| `MiniCalendar` | `div` | Un calendrier mensuel, éventuellement synchronisé avec le calendrier principal. |
| `MiniCalendarTitle`, `MiniCalendarPrevButton`, `MiniCalendarNextButton` | `h2`, `button`, `button` | Titre et pagination du Mini Calendar. |
| `MiniCalendarGrid`, `MiniCalendarWeekdayHeader`, `MiniCalendarCell` | `table`, `th`, `td` | La grille du Mini Calendar et ses éléments. |

### Calendar options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `view` | `string` | — | Identifiant de vue contrôlé : `month`, `week`, `workWeek`, `day`, `agenda`, `multiMonth` ou une vue personnalisée. |
| `defaultView` | `string` | `"month"` | Vue initiale en mode non contrôlé. |
| `date` | `DateInput` | — | Date contrôlée autour de laquelle la plage est construite. |
| `defaultDate` | `DateInput` | today | Date initiale en mode non contrôlé. |
| `onViewChange` | `(view) => void` | — | La vue a changé. |
| `onDateChange` | `(date) => void` | — | La date autour de laquelle la plage est construite a changé. |
| `onVisibleRangeChange` | `(range, { view }) => void` | — | Se déclenche une fois après le montage et à chaque changement de plage visible. Chargez les événements pour cette plage. |
| `onDateActivate` | `(date, { view, source }) => void` | — | Un jour a été cliqué ou Entrée a été pressée. Calendar ne fait rien d'autre ; vous décidez de ce que cela signifie. |
| `views` | `Record<string, ViewDefinition>` | — | Vues personnalisées, fusionnées par-dessus les vues intégrées. |
| `locale` | `string` | runtime locale | Balise BCP 47. Passez-la pour le rendu côté serveur. |
| `weekStartsOn` | `1`–`7` | locale | Premier jour de la semaine, 1 = lundi. |
| `hiddenDays` | `DayOfWeek[]` | `[]` | Masque des jours de la semaine dans toutes les mises en page. |
| `timeZone` | `string` | runtime zone | Fuseau IANA utilisé pour déterminer quel jour est aujourd'hui. |
| `now` | `number` | `Date.now()` | Millisecondes epoch utilisées comme instant présent. Passez-le pour le rendu côté serveur. |
| `min`, `max` | `DateInput` | — | Limite la navigation. Les jours hors plage reçoivent `data-disabled`. |
| `timeGrid` | `{ start, end, step, workingHours }` | 30-minute slots | Axe temporel de la grille horaire. `step` est en minutes ; `workingHours` est `{ start, end, days }`. |
| `weekNumbers` | `"iso" \| "locale" \| false` | `false` | Affiche les numéros de semaine dans les grilles mensuelles. |
| `messages` | `Partial<Messages>` | English | Noms accessibles et mots d'état. Seul l'anglais est fourni ; passez les vôtres pour traduire. |
| `selectedDate` | `DateInput` | — | Marque un jour avec `data-selected`. Calendar ne le modifie jamais ; vous le définissez, par exemple depuis `onDateActivate`. |
| `highlightedDates` | `DateInput[] \| (date) => boolean` | — | Marque des jours avec `data-highlighted`. |

### Views

Une vue est une donnée : une mise en page, une durée et un alignement. Ajoutez les vôtres via `views`.

| View | Layout | Range |
| --- | --- | --- |
| `month` | month | Un mois avec les jours adjacents, 6 lignes. |
| `week` | time grid | Une semaine. |
| `workWeek` | time grid | Une semaine sans le week-end de la locale. |
| `day` | time grid | Un jour. |
| `agenda` | list | Sept jours à partir de la date. |
| `multiMonth` | month | Trois mois. |

```tsx
<Calendar
  views={{ threeDay: { layout: "time-grid", length: { days: 3 }, align: "day" } }}
  defaultView="threeDay"
/>
```

### Controlled usage

Laissez `view` et `date` non définis pour un usage non contrôlé, ou contrôlez-les vous-même. Calendar signale uniquement les changements et ne persiste jamais rien.

```tsx
const [view, setView] = useState("month");
const [date, setDate] = useState(toPlainDate("2026-11-17"));

<Calendar view={view} onViewChange={setView} date={date} onDateChange={setDate} />
```

### Mini Calendar

Le Mini Calendar possède son propre mois. Passez `syncWith` et il suivra le calendrier principal lorsque la date principale quitte son mois ; l'utilisateur peut toujours le paginer indépendamment.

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

`MiniCalendar` accepte `month` / `defaultMonth` / `onMonthChange`, `syncWith` (`{ date, visibleRange }` du calendrier principal), `isMarked` (`(date) => boolean`, par exemple les jours avec événements), `onNavigate` (`(date) => void`) et les options partagées `locale`, `weekStartsOn`, `timeZone`, `now`, `min`, `max`, `weekNumbers`, `messages`, `selectedDate` et `highlightedDates`.

### Keyboard

| Key | Action |
| --- | --- |
| `←` `→` | Jour précédent ou suivant. Inversés dans les locales de droite à gauche. |
| `↑` `↓` | Semaine précédente ou suivante dans une grille mensuelle ; jour précédent ou suivant dans l'agenda. |
| `Home` `End` | Début ou fin de la semaine, ou premier ou dernier jour d'une grille horaire ou d'un agenda. |
| `PageUp` `PageDown` | Plage précédente ou suivante (mois, semaine, ...). Dans une grille mensuelle, `Shift` avance ou recule d'un an. |
| `Enter` | Active le jour focalisé (`onDateActivate`). |

### Server rendering

Passez `now` et `locale` (et `timeZone`) afin que le serveur et le client rendent le même balisage. Sans eux, Chrono lit l'horloge et la locale d'exécution, qui diffèrent entre le serveur et le navigateur.

```tsx
<Calendar now={now} locale="en-US" timeZone="UTC" />
```

## React Server Components

Les composants et les hooks sont des composants client. Les utilitaires (`getCalendarTitle`, `getRange`, `getVisibleRange`, `toPlainDate`, `toIsoString`, `isSameDay`) ne portent aucune directive, de sorte que les Server Components et les server actions peuvent les appeler depuis l'une ou l'autre entrée.

```ts
// A Server Component: no "use client" needed for utilities.
import { getCalendarTitle, getRange } from "@zealakit/chrono-react/calendar";
```

## Events

Passez `events` et rendez les segments de chaque cellule avec `CalendarEvents` et `CalendarEvent` ; Chrono calcule les couloirs, colonnes, débordements et indicateurs de continuation et vous rendez le contenu. Passez `eventLimit="auto"` pour mesurer la cellule visible et écoutez `onSelectRange` pour la création par glisser.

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
| `CalendarEvents` | `div` | La liste d'événements d'une cellule ; sa render prop reçoit les segments de cette cellule. |
| `CalendarEvent` | `div` | Un segment, avec `segment.event` comme objet d'origine. |
| `CalendarMoreButton` | `button` | Le contrôle « +N more » ; il déclenche `onMoreActivate`. |
| `CalendarAllDayRow` | `div` | La ligne toute la journée de la grille horaire ; sa render prop reçoit `{ days, segments }`. |
| `CalendarNowIndicator` | `div` | La ligne de l'heure actuelle, rendue uniquement lorsqu'elle se trouve dans l'axe. |
| `CalendarSelectionPreview` | `div` | Un élément d'aperçu de sélection par jour couvert. |

Les positions des événements sont des nombres sans unité dans les propriétés personnalisées `--chrono-event-*`, donc votre CSS contrôle les unités et la méthode de mise en page. `Enter` ou `F2` entre dans les événements d'une cellule, `Space` sélectionne, `Enter` active et `Escape` revient au jour.

### Recurring events

Les événements récurrents sont un **pack optionnel** : importez `recurrence` et passez-le via l'option `recurrence`. Les applications qui ne l'importent pas conservent la taille de base et ne voient que la première occurrence de chaque série.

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

Donnez à une série un `rrule` (une valeur RFC 5545 ou une règle analysée), et optionnellement `exdates` et `rdates`. Chrono prend en charge `FREQ` DAILY, WEEKLY, MONTHLY et YEARLY avec `INTERVAL`, `COUNT`, `UNTIL`, `BYDAY` (y compris les ordinaux tels que `-1FR`), `BYMONTHDAY`, `BYMONTH` et `WKST`. Tout ce qui sort de ce sous-ensemble revient à la première occurrence et appelle `onRecurrenceError(event, error)` une fois par série et code d'erreur.

- Les occurrences conservent l'heure murale de la série dans le `timeZone` d'affichage, de sorte qu'un point quotidien à 09:00 reste à 09:00 lors du passage à l'heure d'été.
- `COUNT` compte les occurrences générées avant `exdates` ; `UNTIL` est inclusif. Les dates invalides (31 février) sont ignorées.
- Une exception (override) est un événement avec `recurringId` (l'id de la série) et `recurrenceId` (le début initial de l'occurrence). Elle remplace cette occurrence.
- `segment.recurrence` transporte `{ recurringId, occurrenceStart, isOverride, series }` ; les clés d'occurrence sont `${seriesId}:${occurrenceStart}`.
- L'édition reste une proposition : `onEventChange` reçoit aussi `change.recurrence`. Demandez à l'utilisateur s'il souhaite modifier cette occurrence, celle-ci et les suivantes, ou toutes les occurrences, puis appelez `applyRecurrenceChange` ou `applyRecurrenceDelete` et enregistrez vous-même les événements retournés. Chrono n'écrit jamais dans `events`.
- `expandRecurrence`, `parseRRule` et `stringifyRRule` sont des fonctions pures, de sorte que les mêmes règles peuvent être étendues côté serveur.

### Move and resize

Activez `editable` pour permettre de déplacer et redimensionner des événements. Chrono ne fait que **proposer** une modification : `onEventChange(proposal)` reçoit `{ kind, event, from, to, source }` et votre application décide. Retournez `false` (ou une promesse qui se résout en `false`) pour la rejeter ; toute autre valeur l'accepte, et l'événement reste dans un état `data-pending` jusqu'à ce que vos `events` contiennent les nouveaux horaires (ou que `pendingTimeout`, par défaut 10 s, expire). Chrono ne modifie jamais `events` lui-même, ne persiste ni ne synchronise.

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
| `editable`, `isEventEditable` | Active l'édition pour le calendrier ou par événement. Un événement peut aussi définir `editable`, `movable` ou `resizable` à `false`. |
| `snapDuration`, `defaultTimedDuration` | Minutes d'aimantation (par défaut : la durée du créneau) et durée d'un événement toute la journée déposé dans la grille horaire (par défaut 60). |
| `allowAllDayConversion` | Autorise le glisser entre la ligne toute la journée et la grille horaire (par défaut `true`). |
| `validateEventChange` | Retournez `false` pour marquer la cible `data-invalid` et bloquer le dépôt. |
| `autoScroll`, `scrollContainer` | Fait défiler le conteneur lorsque le pointeur est près de son bord. |
| `keyboardShortcuts` | `M` déplace, `R` redimensionne la fin, `Shift+R` le début ; `false` les désactive. Les flèches déplacent par pas, `Enter` dépose, `Escape` annule. |

`CalendarEventResizeHandle` rend une poignée à l'intérieur d'un événement, et `CalendarEventDragPreview` rend un élément d'aperçu `aria-hidden` par cellule couverte pendant un glisser. Chrono n'écrit que l'état `data-*` et les nombres `--chrono-*` : appliquez `touch-action: none` aux événements et aux poignées dans votre CSS et stylisez `[data-dragging]`, `[data-pending]` et `[data-invalid]` vous-même. Un glisser nécessite un mouvement de 4 px (un appui tactile nécessite 400 ms), donc un clic sélectionne toujours.

### Resources

Les vues de ressources sont un **pack de vues optionnel** : importez `resourceViews` et passez-le comme `views`, afin que les applications sans ressources n'embarquent pas ce code. Passez `resources` (une liste plate ; `parentId` crée un arbre) et donnez aux événements un `resourceId` (un id, ou un tableau pour afficher un événement dans plusieurs ressources). Chrono dispose les colonnes, les lignes et les événements ; votre application gère les ressources, les permissions et les règles.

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
| `resourceDay`, `resourceWeek` | Les colonnes sont jours × ressources (`resourceGrouping` : `"resource-first"` ou `"date-first"`), chacune disposée comme un jour de grille horaire normal. |
| `timelineDay`, `timelineWeek`, `timelineMonth` | Une ligne par ressource sur un axe horizontal. Une définition définit `slot` (`{ minutes }`, `{ days }` ou `{ weeks }`) et `headerRows` (par exemple `["day", "hour"]`). |

Parties : `CalendarResourceGrid`, `CalendarResourceHeader`, `CalendarResourceGroupHeader`, `CalendarTimeline`, `CalendarTimelineHeaderCell`, `CalendarTimelineRow`, `CalendarTimelineRowHeader`, `CalendarTimelineCell` et `CalendarResourceEvent`.

Les événements portent `--chrono-event-left` et `--chrono-event-width` (fractions de l'axe) dans une timeline, et chaque ligne porte `--chrono-row-lanes`, donc votre CSS contrôle les dimensions. Les ressources groupées utilisent le motif `treegrid` (`aria-level`, `aria-expanded`) ; `collapsedResourceIds` (ou `toggleResource`) replie un groupe. `zoomLevels` liste les identifiants de vue du plus fin au plus large pour `zoomIn()` et `zoomOut()`. `resourceWindow` et `slotWindow` (semi-ouverts) ne disposent qu'une fenêtre et exposent les totaux complets, afin qu'un virtualiseur applicatif puisse les piloter ; Chrono ne fournit aucun virtualiseur. Les événements sans `resourceId` ne sont pas affichés dans les vues de ressources. Pas encore disponible : glisser entre ressources, horaires de travail par ressource, `scrollToTime` et navigation au clavier dans le treegrid.

## Date

Cinq composants indépendants et sans style : `DateInput`, `DatePanel`, `DateRangeInput`, `DateRangePanel` et `MultiDatePanel`. Ils fonctionnent seuls, ensemble via une valeur partagée et dans n'importe quel popup de votre choix. Chrono n'a pas de popup : l'ouverture, le positionnement et la fermeture appartiennent à votre application.

### Date quick start

Partagez une même valeur entre un champ saisi et un panneau. La saisie déplace le panneau ; choisir un jour remplit le champ.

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

Chaque partie est optionnelle. Un panneau ou un champ rendu sans enfants dessine une mise en page par défaut ; composez les parties pour la vôtre.

| Part | Default element | Notes |
| --- | --- | --- |
| `DateInput` | `div` | Groupe de segments, ou un champ texte avec `mode="text"` |
| `DateInputSegment, DateInputLiteral` | `span` | Une partie (spinbutton) et un séparateur |
| `DateInputTextField, DateInputClearButton` | `input, button` | Champ en mode texte et bouton d'effacement |
| `DateRangeInput, DateRangeInputStart, DateRangeInputEnd` | `div` | Deux champs dans un groupe |
| `DatePanel, DateRangePanel, MultiDatePanel` | `div` | Les trois racines de panneau ; la plage affiche deux mois |
| `DatePanelTitle, DatePanelLevelButton` | `h2, button` | Titre, et le titre comme sélecteur de niveau |
| `DatePanelPrevButton, DatePanelNextButton, DatePanelTodayButton` | `button` | Pagination et aujourd'hui |
| `DatePanelGrid, DatePanelWeekdayHeader, DatePanelWeekNumber, DatePanelCell` | `table, th, td` | La grille du niveau actuel |

### Change and commit

`onValueChange` se déclenche à chaque modification, y compris une plage partielle. `onValueCommit` se déclenche lorsqu'un choix est complet : un jour est sélectionné, une plage possède ses deux extrémités, ou une valeur saisie est valide à la perte de focus ou sur Entrée. Fermez votre popup lors de la validation. Une sélection multiple ne se valide jamais d'elle-même ; appelez `commit()`.

### Date keyboard

Les touches fléchées, Home/End et PageUp/PageDown déplacent le focus. Entrée ou Espace sélectionne (bascule dans un panneau multiple ; Shift+Entrée ajoute l'intervalle depuis le dernier jour). Ctrl ou Cmd avec ArrowUp remonte d'un niveau (jour, mois, année). Échap annule un brouillon de plage et est sinon laissé libre afin que votre popup puisse se fermer. Dans un champ, les chiffres sont saisis et avancent, ArrowUp et ArrowDown incrémentent en boucle, Backspace efface une partie et ArrowLeft et ArrowRight déplacent entre les parties (inversées dans les langues de droite à gauche).

### Forms and validity

Définissez `name` et la racine rendra un champ caché avec la valeur ISO (`2026-11-17`). Une plage utilise `name-start` et `name-end` (ou `startName` et `endName`) ; un panneau multiple n'est pas un champ. Une réinitialisation de formulaire restaure `defaultValue`. Une saisie invalide conserve ce qui a été tapé et signale `validity` (`empty`, `incomplete`, `invalid-date`, `before-min`, `after-max`, `disabled`, `unavailable`, `valid`) via `aria-invalid` et `data-invalid` ; le texte d'erreur vous appartient.

### Range presets

`getPresetRange(preset, { today, weekStartsOn, fiscalYearStartMonth })` retourne la plage inclusive de `today`, `yesterday`, `last7Days`, `last30Days`, `thisWeek`, `lastWeek`, `thisMonth`, `lastMonth`, `thisQuarter`, `lastQuarter`, `yearToDate`, `thisYear`, `lastYear` ou un `{ unit, amount, align }` personnalisé. `matchPreset` indique quel préréglage correspond à la valeur actuelle, pour `aria-pressed` sur vos propres boutons. Les préréglages sont des assistants purs : les boutons vous appartiennent.

### Popup recipes

Placez un panneau dans n'importe quelle bibliothèque de popups : activez `autoFocus` pour que le focus entre dans le panneau (il est désactivé par défaut afin qu'un panneau en ligne ne vole jamais le focus), fermez sur `onValueCommit` et laissez le popup restaurer le focus. Le panneau n'intercepte jamais Échap sauf s'il vient d'annuler un brouillon de plage. Le type de base `DateInput` est exporté par les adaptateurs sous le nom `DateInputValue`, car `DateInput` est désormais un composant.

## Time

Quatre composants indépendants et sans style, sans date et sans fuseau horaire : `TimeInput`, `TimePanel`, `TimeRangeInput` et `TimeRangePanel`. Ils conviennent aux horaires d'ouverture, horaires de travail, plannings quotidiens et créneaux de rendez-vous. Comme les composants Date, ils n'ont pas de popup propre.

### Time quick start

Partagez une valeur entre un champ segmenté et un panneau. La saisie déplace le panneau ; choisir une option remplit le champ.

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

Chaque partie est optionnelle. Un panneau rendu sans enfants dessine sa mise en page par défaut.

| Part | Default element | Notes |
| --- | --- | --- |
| `TimeInput` | `div` | Groupe de segments, ou un champ texte avec `mode="text"` |
| `TimeInputSegment, TimeInputLiteral` | `span` | Une partie (spinbutton) et un séparateur |
| `TimeInputTextField, TimeInputClearButton` | `input, button` | Champ en mode texte et bouton d'effacement |
| `TimeRangeInput, TimeRangeInputStart, TimeRangeInputEnd` | `div` | Deux champs dans un groupe |
| `TimePanel, TimeRangePanel` | `div` | Les deux mises en page ; une liste de plage est la valeur par défaut |
| `TimePanelColumn` | `div` | Mise en page en colonnes : un listbox par partie |
| `TimePanelList, TimePanelGroup, TimePanelGroupLabel` | `div` | Mise en page en liste et ses groupes |
| `TimePanelOption` | `div` | Une heure ou un créneau ; un contenu personnalisé peut lire `slot.data` |
| `TimeRangePanelStart, TimeRangePanelEnd` | `div` | Mise en page en colonnes d'une plage : un jeu de colonnes chacun |

### Layouts and slots

`layout="columns"` affiche un listbox par partie (heure, minute, seconde, période du jour). `layout="list"` affiche un listbox d'heures tous les `step`, ou de créneaux avec `slotDuration` ou un tableau explicite `slots` (`{ start, end?, available?, data? }`). Le champ `data` d'un créneau vous appartient : lisez-le depuis le contenu de l'option. `groupBy` accepte `"hour"`, `"dayPeriod"` (libellés issus d'`Intl`) ou votre propre fonction. `granularity` vaut `hour`, `minute` ou `second`, `hourCycle` vaut `h12` ou `h23` (par défaut selon la locale) et `step` définit l'intervalle en minutes ou secondes. Les heures ou options non autorisées restent focalisables mais ne peuvent pas être sélectionnées.

### Overnight ranges

Une plage horaire est semi-ouverte `[start, end)`. Avec `allowOvernight`, un `end` antérieur à `start` désigne le lendemain (`23:00` à `02:00`, `duration` 180 minutes, `crossesMidnight` à true). `09:00` à `09:00` donne toujours `end-before-start`. `minDuration` et `maxDuration` (en minutes) marquent les options qui les enfreindraient avec `data-range-blocked`. Dans une liste, deux sélections forment une plage : avec `slotDuration`, la fin est la fin du créneau choisi.

### Time keyboard

Un panneau constitue un seul arrêt Tab. En colonnes, les flèches gauche et droite changent de colonne, haut et bas se déplacent à l'intérieur, Home et End vont aux extrémités, PageUp et PageDown avancent de 3 heures ou 15 minutes, les chiffres recherchent à la frappe (`1` puis `5` focalise 15) et Entrée ou Espace sélectionne. Dans une liste, les flèches haut et bas, Home, End, PageUp et PageDown déplacent et les chiffres recherchent à la frappe. Échap annule uniquement un brouillon de plage. Dans un champ, les chiffres sont saisis et avancent, ArrowUp et ArrowDown avancent par `step` en boucle, et taper `a` ou `p` (les premières lettres des libellés localisés) définit la période du jour.

### Time forms and validity

Définissez `name` et la racine rendra un champ caché avec `09:30` (`09:30:15` avec `granularity="second"`) ; une plage utilise `name-start` et `name-end`. Les valeurs saisies ne sont jamais réécrites : une valeur qui n'est pas sur le `step` est conservée et signalée comme `validity: "off-step"` (`snapTime` est disponible si vous souhaitez ajuster à la perte de focus). Les autres états sont `empty`, `incomplete`, `before-min`, `after-max`, `disabled`, `unavailable`, `valid`, plus `end-before-start`, `too-short` et `too-long` pour les plages. En mode texte, `9`, `930`, `9:30`, `9.30`, `9h30`, `21:30`, `9:30 pm` et `9 PM` sont tous analysés.

### Time popup recipes

Placez un panneau dans n'importe quelle bibliothèque de popups comme un panneau Date : activez `autoFocus` dans le popup, fermez sur `onValueCommit` (la dernière colonne du jeu final pour une plage en colonnes) et laissez le popup restaurer le focus. Le type de base `TimeInput` est exporté par les adaptateurs sous le nom `TimeInputValue`, car `TimeInput` est désormais un composant. `BookingSlot` est le type de créneau (le type de base `TimeSlot` est le créneau de l'axe temporel du Calendar).

## DateTime

Quatre composants qui composent Date et Time : `DateTimeInput`, `DateTimePanel`, `DateTimeRangeInput` et `DateTimeRangePanel`. Ils réutilisent les contrôleurs et parties de Date et Time et n'ajoutent que ce qui nécessite les deux : limites croisées, fuseaux horaires et heure d'été. Il n'y a ni popup ni sélecteur de fuseau horaire ; le choix d'un fuseau relève de votre UI.

### DateTime quick start

Un champ et un panneau partagent une valeur. Les fuseaux horaires font de la valeur un `ZonedDateTime` ; sans fuseau, c'est un simple `PlainDateTime` d'horloge murale.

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

Les conteneurs fournissent les contextes Date et Time ; la grille, les cellules, les colonnes et les options à l'intérieur sont les parties que vous importez depuis `/date` et `/time`. Un `DateTimePanel` nu dessine une mise en page par défaut.

| Part | Default element | Notes |
| --- | --- | --- |
| `DateTimeInput` | `div` | Un groupe de segments, ou un champ de date et un champ d'heure |
| `DateTimeInputSegment, DateTimeInputLiteral, DateTimeInputClearButton` | `span, span, button` | Toute partie de date ou d'heure, et effacer |
| `DateTimeInputDateField, DateTimeInputTimeField` | `input, input` | Mode texte : les deux champs |
| `DateTimeInputTimeZone` | `span` | Le fuseau affiché sous forme de texte |
| `DateTimeRangeInput, DateTimeRangeInputStart, DateTimeRangeInputEnd` | `div` | Deux champs dans un groupe |
| `DateTimePanel, DateTimePanelDate, DateTimePanelTime` | `div` | Conteneur et les deux contextes |
| `DateTimeRangePanel, DateTimeRangePanelDate` | `div` | Conteneur et contexte de plage de dates |
| `DateTimeRangePanelStartTime, DateTimeRangePanelEndTime` | `div` | Les deux contextes d'heure d'une plage |

### Time zones and daylight saving time

`timeZone` est le fuseau que l'utilisateur voit et modifie. `valueTimeZone` (par exemple `"UTC"`) est le fuseau de la valeur émise : le même instant, stocké à votre manière. `disambiguation` (`compatible`, `earlier`, `later`, `reject`) tranche une heure murale tombant dans un saut ou un chevauchement d'heure d'été. Une heure dans un saut conserve l'heure murale saisie à l'écran et définit `data-adjusted` ; avec `reject`, l'état est `nonexistent-time`. `getDayInstants` liste les instants réels d'un jour (une heure répétée apparaît deux fois avec son décalage), et `resolveWall` montre comment une heure murale est résolue.

### Limits, default time and commit

`min` et `max` acceptent des dates-heures : les jours en dehors sont désactivés et, le jour limite, les heures avant `min` ou après `max`. `disablePast` fixe `min` à maintenant dans `timeZone` (`now` est injectable). `isTimeDisabled(time, date)` reçoit la date choisie. `defaultTime` remplit l'heure lorsqu'une date est choisie en premier, afin que la valeur soit complète immédiatement. Choisir une nouvelle date conserve l'heure ; si elle devient désactivée, la valeur passe à `null` et l'option est marquée. `onValueCommit` se déclenche lorsque la partie heure est validée, jamais lorsqu'une date est choisie. Une plage est validée lorsque l'heure de fin est validée ; `minDuration` et `maxDuration` (en minutes) désactivent les heures de fin qui les enfreindraient.

### DateTime forms and text mode

Définissez `name` et la racine rendra un champ caché : une valeur ISO avec décalage pour une valeur zonée (`2026-11-17T09:30:00+07:00`), sinon `2026-11-17T09:30`. `formValue(value)` le remplace (par exemple pour envoyer en UTC). Une plage utilise `name-start` et `name-end`. En mode segmenté, les parties date et heure forment un seul arrêt Tab ; en mode texte, il y a deux champs natifs étiquetés, chacun analysé séparément, et coller une date-heure complète comme `2026-11-17T09:30` ou `17/11/2026 9:30` remplit les deux.

### Which component do I need?

Choisissez le plus petit composant qui contient votre valeur. `DateTimeInputValue` est le type de base `DateTimeInput` (un composant porte désormais ce nom).

| I need | Use |
| --- | --- |
| Un jour | `DateInput`, `DatePanel` (`/date`) |
| Une plage de jours ou plusieurs jours | `DateRangeInput`, `DateRangePanel`, `MultiDatePanel` (`/date`) |
| Une heure du jour ou un créneau | `TimeInput`, `TimePanel` (`/time`) |
| Des horaires d'ouverture ou un service | `TimeRangeInput`, `TimeRangePanel` (`/time`) |
| Un instant, avec un fuseau horaire | `DateTimeInput`, `DateTimePanel` (`/datetime`) |
| Une réservation d'un instant à un autre | `DateTimeRangeInput`, `DateTimeRangePanel` (`/datetime`) |
| Des vues de jours avec événements | `Calendar`, `MiniCalendar` (`/calendar`) |

## Availability

Décrivez la disponibilité une fois et passez-la via `availability` ; Chrono grise les heures fermées dans le calendrier et bloque les mêmes heures dans chaque sélecteur. `blocked` l'emporte sur `open`, les règles s'exécutent dans le `timeZone` de la spécification, et `leadTime`, `cutoffTime` et `bookingWindow` limitent à quel point un choix peut être proche ou éloigné.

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
| `availability` | Calendar et chaque partie date, time et datetime | Une spécification, un modèle compilé ou une fonction du contexte de glisser. |
| `backgrounds` | Calendar | `"unavailable"` (par défaut), `"available"`, `"both"` ou `false`. |
| `availabilityBlocksInteraction` | Calendar | Par défaut `true` ; les sélections et déplacements sur du temps fermé sont invalides. |
| `getResourceAvailability` | Calendar | Horaires par ressource, pour les vues de ressources. |
| `getAvailabilityLabel` | Calendar | Le libellé d'une règle bloquée (par défaut le `reason` de la première règle). |

Chrono propose ; l'application décide. La disponibilité réelle (salles, personnel, stock) reste dans votre couche de données. Les cellules de mois reçoivent `data-unavailable` et `data-partially-available` ; les éléments d'arrière-plan sont `aria-hidden` et portent `data-status`, `data-rule-id` et les positions `--chrono-background-*`.

## Messages

Chaque nom accessible et mot d'état est un message. Passez `messages` avec n'importe laquelle de ces clés pour les remplacer (les autres clés conservent leur valeur par défaut en anglais). Les valeurs contenant des espaces réservés `{name}` doivent les conserver.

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
| `data-chrono-calendar` | root | Marque la racine du calendrier. `data-view` et `data-layout` portent la vue et la mise en page actives. |
| `data-today` | cells, headers | Le jour est aujourd'hui. `aria-current="date"` est aussi défini. |
| `data-selected`, `data-highlighted` | cells, headers | Définis depuis `selectedDate` et `highlightedDates`. |
| `data-outside-month`, `data-weekend`, `data-hidden` | cells | Le jour est hors du mois affiché, un week-end, ou masqué via `hiddenDays`. |
| `data-focused` | cells, headers | Le jour ayant le roving tabindex. Stylisez `:focus-visible` pour l'anneau de focus clavier. |
| `data-disabled` | cells, nav buttons | En dehors de `min` et `max`, ou la navigation ne peut pas aller plus loin. `aria-disabled` est aussi défini. |
| `data-marked`, `data-in-range` | Mini Calendar cells | Depuis `isMarked`, et à l'intérieur de la plage visible synchronisée. |
| `data-slot-start`, `data-working-hours` | time grid slots | L'heure de début du créneau, et s'il se trouve dans les heures ouvrées. |
| `data-chrono-key` | cells, headers | La date ISO de la cellule. Utile pour les tests et les écouteurs délégués. |

## Compatibility

**L'API publique** (à partir de 1.0) comprend chaque export d'une entrée d'adaptateur, les props et événements de composants, les attributs `data-*` et rôles ARIA documentés, chaque propriété personnalisée `--chrono-*`, le comportement clavier documenté et les types de valeur. Les changements cassants ne sortent que dans les versions majeures, et renommer ou supprimer un attribut `data-*` ou une propriété personnalisée compte comme un changement cassant. Une dépréciation est annoncée dans une version mineure avec un avertissement en développement et une note dans le README, et supprimée au plus tôt dans la version majeure suivante. Les détails internes du cœur, `src/shared/`, l'organisation des fichiers dans `dist` et le texte exact des avertissements de développement ne sont pas publics.

**Environnements pris en charge :** les deux dernières versions de Chrome, Edge, Firefox et Safari, ainsi que les versions actuelles d'iOS Safari et Android Chrome. React 18 et 19, Vue 3.5 et ultérieur, Svelte 5.

## Agent Skill

La [skill Chrono React](https://github.com/zealakit/chrono/blob/main/skills/chrono-react.md) couvre les étapes d'intégration pour les agents.

## License

MIT © Zealakit

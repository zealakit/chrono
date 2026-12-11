# @zealakit/chrono-vue

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Composants Calendar headless pour Vue : vues mois, semaine, semaine de travail, jour, agenda, plusieurs mois et vues personnalisées, navigation et Mini Calendar. Vous maîtrisez entièrement le style visuel.

Chrono ne fournit aucun CSS et n'applique aucun style visuel. Les parties rendent vos propres éléments et classes ; l'état est exposé via des attributs `data-*` et ARIA, afin que votre CSS contrôle chaque aspect.

Pré-1.0 : l'API peut évoluer entre les versions mineures.

> **Note**
> Chrono est un ensemble ciblé et headless de vues Calendar et de composants Date, Time et DateTime. Il ne fournit aucun CSS et ne rend aucun balisage stylisé, vous gardez donc le contrôle total du rendu visuel. La version 0.8.0 ajoute les événements récurrents sous forme de pack optionnel. La nouvelle entrée `/date` ajoute des champs et panneaux de date ; l'entrée `/time` ajoute des champs et panneaux d'heure ; l'entrée `/datetime` les compose.
>
> Chrono n'est pas une bibliothèque d'interface complète ni un système de design, et il ne fournit aucun code de popup, d'overlay ou de positionnement. Placez ses panneaux dans votre propre popup lorsque vous en avez besoin.

## Install

```bash
pnpm add @zealakit/chrono @zealakit/chrono-vue @zealakit/ui-engine
```

Dépendances peer : `vue` `^3.5.0`.

## Calendar

### Quick start

Créez un calendrier, puis composez ses parties. Chaque partie est optionnelle ; ne rendez que ce dont vous avez besoin.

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

Chaque domaine est accessible depuis l'entrée racine et depuis son propre sous-chemin. Les deux fournissent les mêmes liaisons, vous pouvez donc les mélanger librement.

```ts
// Domain subpath
import { Calendar, CalendarMonthGrid } from "@zealakit/chrono-vue/calendar";

// Root entry: re-exports every domain, same bindings
import { Calendar, getCalendarTitle } from "@zealakit/chrono-vue";
```

La racine réexporte également les mêmes utilitaires, afin qu'un Server Component ou une action serveur puisse les appeler sans charger de code de composant.

### Parts

| Part | Renders | Purpose |
| --- | --- | --- |
| `Calendar` | `div` | Crée le calendrier. Prend les options ci-dessous. |
| `CalendarTitle` | `h2` | Le texte du titre. Il est annoncé poliment lorsqu'il change. |
| `CalendarPrevButton`, `CalendarNextButton`, `CalendarTodayButton` | `button` | Navigation. Les boutons précédent et suivant reçoivent `aria-disabled` à `min` et `max`. |
| `CalendarViewButton` | `button` | Passe à sa `view`. `aria-pressed` marque celle qui est active. |
| `CalendarMonthGrid` | `table` | En-têtes de jours de la semaine, numéros de semaine optionnels et une cellule par jour. `month` choisit la grille d'une vue multi-mois. |
| `CalendarWeekdayHeader`, `CalendarWeekNumber`, `CalendarCell` | `th`, `th`, `td` | Les pièces d'une grille mensuelle. Utilisez-les pour construire votre propre grille. |
| `CalendarTimeGrid` | `div` | Colonnes de jours et créneaux horaires, sans événements pour l'instant. |
| `CalendarTimeGridColumnHeader` | `div` | L'en-tête de jour focalisable d'une grille horaire. |
| `CalendarTimeGridSlot` | `div` | Un créneau d'un jour. Pas encore focalisable. |
| `CalendarAgenda`, `CalendarAgendaDay` | `ul`, `li` | La liste d'agenda et ses jours. |
| `MiniCalendar` | `div` | Un calendrier mensuel, éventuellement synchronisé avec le principal. |
| `MiniCalendarTitle`, `MiniCalendarPrevButton`, `MiniCalendarNextButton` | `h2`, `button`, `button` | Titre et pagination du Mini Calendar. |
| `MiniCalendarGrid`, `MiniCalendarWeekdayHeader`, `MiniCalendarCell` | `table`, `th`, `td` | La grille du Mini Calendar et ses pièces. |

### Calendar options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `view` | `string` | — | Identifiant de vue contrôlée : `month`, `week`, `workWeek`, `day`, `agenda`, `multiMonth` ou une vue personnalisée. |
| `defaultView` | `string` | `"month"` | Vue initiale en mode non contrôlé. |
| `date` | `DateInput` | — | Date contrôlée autour de laquelle la plage est construite. |
| `defaultDate` | `DateInput` | today | Date initiale en mode non contrôlé. |
| `onViewChange` | `(view) => void` | — | La vue a changé. |
| `onDateChange` | `(date) => void` | — | La date autour de laquelle la plage est construite a changé. |
| `onVisibleRangeChange` | `(range, { view }) => void` | — | Se déclenche une fois après le montage et à chaque changement de la plage visible. Chargez les événements pour cette plage. |
| `onDateActivate` | `(date, { view, source }) => void` | — | Un jour a été cliqué ou Entrée a été pressée. Calendar ne fait rien d'autre ; vous décidez de ce que cela signifie. |
| `views` | `Record<string, ViewDefinition>` | — | Vues personnalisées, fusionnées par-dessus les vues intégrées. |
| `locale` | `string` | runtime locale | Étiquette BCP 47. Passez-la pour le rendu serveur. |
| `weekStartsOn` | `1`–`7` | locale | Premier jour de la semaine, 1 = lundi. |
| `hiddenDays` | `DayOfWeek[]` | `[]` | Masque des jours de la semaine dans toutes les dispositions. |
| `timeZone` | `string` | runtime zone | Fuseau horaire IANA utilisé pour déterminer quel jour est aujourd'hui. |
| `now` | `number` | `Date.now()` | Millisecondes epoch utilisées comme instant présent. Passez-le pour le rendu serveur. |
| `min`, `max` | `DateInput` | — | Limitent la navigation. Les jours en dehors sont marqués `data-disabled`. |
| `timeGrid` | `{ start, end, step, workingHours }` | 30-minute slots | Axe temporel de la grille horaire. `step` est en minutes ; `workingHours` est `{ start, end, days }`. |
| `weekNumbers` | `"iso" \| "locale" \| false` | `false` | Affiche les numéros de semaine dans les grilles mensuelles. |
| `messages` | `Partial<Messages>` | English | Noms accessibles et mots d'état. Seul l'anglais est fourni ; passez les vôtres pour traduire. |
| `selectedDate` | `DateInput` | — | Marque un jour `data-selected`. Calendar ne le modifie jamais ; vous le définissez, par exemple depuis `onDateActivate`. |
| `highlightedDates` | `DateInput[] \| (date) => boolean` | — | Marque des jours `data-highlighted`. |

### Views

Une vue est une donnée : une disposition, une durée et un alignement. Ajoutez les vôtres via `views`.

| View | Layout | Range |
| --- | --- | --- |
| `month` | month | Un mois avec les jours adjacents, 6 lignes. |
| `week` | time grid | Une semaine. |
| `workWeek` | time grid | Une semaine sans le week-end de la locale. |
| `day` | time grid | Un jour. |
| `agenda` | list | Sept jours à partir de la date. |
| `multiMonth` | month | Trois mois. |

```vue
<Calendar
  :views="{ threeDay: { layout: 'time-grid', length: { days: 3 }, align: 'day' } }"
  default-view="threeDay"
/>
```

### Controlled usage

Laissez `view` et `date` non définis pour un usage non contrôlé, ou contrôlez-les vous-même. Calendar ne fait que signaler les changements et ne persiste jamais rien.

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

Le Mini Calendar a son propre mois. Passez `syncWith` et il suivra le calendrier principal lorsque la date principale quittera son mois ; l'utilisateur peut toujours le paginer indépendamment.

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

`MiniCalendar` accepte `month` / `defaultMonth` / `onMonthChange`, `syncWith` (`{ date, visibleRange }` du calendrier principal), `isMarked` (`(date) => boolean`, par exemple les jours avec événements), `onNavigate` (`(date) => void`) et les options partagées `locale`, `weekStartsOn`, `timeZone`, `now`, `min`, `max`, `weekNumbers`, `messages`, `selectedDate` et `highlightedDates`.

### Keyboard

| Key | Action |
| --- | --- |
| `←` `→` | Jour précédent ou suivant. Inversé dans les locales de droite à gauche. |
| `↑` `↓` | Semaine précédente ou suivante dans une grille mensuelle ; jour précédent ou suivant dans l'agenda. |
| `Home` `End` | Début ou fin de la semaine, ou premier ou dernier jour d'une grille horaire ou d'un agenda. |
| `PageUp` `PageDown` | Plage précédente ou suivante (mois, semaine, ...). Dans une grille mensuelle, `Shift` déplace d'une année. |
| `Enter` | Active le jour focalisé (`onDateActivate`). |

### Server rendering

Passez `now` et `locale` (et `timeZone`) pour que le serveur et le client rendent le même balisage. Sans eux, Chrono lit l'horloge et la locale d'exécution, qui diffèrent entre le serveur et le navigateur.

```vue
<Calendar :now="now" locale="en-US" time-zone="UTC" />
```

## Nuxt

Rien ne touche au DOM pendant le rendu. Dans Nuxt, rendez le calendrier normalement et passez `now` et `locale` depuis le serveur.

```ts
// Utilities have no browser dependency and run on the server.
import { getCalendarTitle, getRange } from "@zealakit/chrono-vue/calendar";
```

## Events

Passez `events` et rendez les segments de chaque cellule avec `CalendarEvents` et `CalendarEvent` ; Chrono calcule les couloirs, les colonnes, le débordement et les indicateurs de continuation et vous rendez le contenu. Passez `event-limit="auto"` pour mesurer la cellule visible et écoutez `select-range` pour la création par glisser.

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
| `CalendarEvents` | `div` | La liste d'événements d'une cellule ; son scoped slot reçoit les segments de cette cellule. |
| `CalendarEvent` | `div` | Un segment, avec `segment.event` comme objet d'origine. |
| `CalendarMoreButton` | `button` | Le contrôle "+N more" ; il émet `moreActivate`. |
| `CalendarAllDayRow` | `div` | La ligne toute la journée de la grille horaire ; son scoped slot reçoit `{ days, segments }`. |
| `CalendarNowIndicator` | `div` | La ligne de l'heure actuelle, rendue uniquement lorsqu'elle est dans l'axe. |
| `CalendarSelectionPreview` | `div` | Une pièce d'aperçu de sélection par jour couvert. |

Les positions des événements sont des nombres sans unité dans des propriétés personnalisées `--chrono-event-*`, votre CSS contrôle donc les unités et la méthode de disposition. `Enter` ou `F2` entre dans les événements d'une cellule, `Space` sélectionne, `Enter` active et `Escape` revient au jour.

### Recurring events

Les événements récurrents sont un **pack optionnel** : importez `recurrence` et passez-le via l'option `recurrence`. Les applications qui ne l'importent pas conservent la taille de base et ne voient que la première occurrence de chaque série.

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

Donnez à une série une `rrule` (une valeur RFC 5545 ou une règle analysée), et éventuellement `exdates` et `rdates`. Chrono prend en charge `FREQ` DAILY, WEEKLY, MONTHLY et YEARLY avec `INTERVAL`, `COUNT`, `UNTIL`, `BYDAY` (y compris les ordinaux tels que `-1FR`), `BYMONTHDAY`, `BYMONTH` et `WKST`. Tout ce qui sort de ce sous-ensemble revient à la première occurrence et appelle `onRecurrenceError(event, error)` une fois par série et par code d'erreur.

- Les occurrences conservent l'heure locale de la série dans le `timeZone` d'affichage, donc un point quotidien à 09:00 reste à 09:00 lors du passage à l'heure d'été.
- `COUNT` compte les occurrences générées avant `exdates` ; `UNTIL` est inclusif. Les dates invalides (31 février) sont ignorées.
- Une exception est un événement avec `recurringId` (l'id de la série) et `recurrenceId` (le début d'occurrence d'origine). Elle remplace cette occurrence.
- `segment.recurrence` contient `{ recurringId, occurrenceStart, isOverride, series }` ; les clés d'occurrence sont `${seriesId}:${occurrenceStart}`.
- L'édition reste une proposition : `onEventChange` reçoit aussi `change.recurrence`. Demandez à l'utilisateur s'il souhaite modifier celle-ci, celle-ci et les suivantes, ou toutes les occurrences, puis appelez `applyRecurrenceChange` ou `applyRecurrenceDelete` et enregistrez vous-même les événements retournés. Chrono n'écrit jamais dans `events`.
- `expandRecurrence`, `parseRRule` et `stringifyRRule` sont des fonctions pures, les mêmes règles peuvent donc être développées côté serveur.

### Move and resize

Définissez `editable` pour permettre de déplacer et redimensionner des événements. Chrono ne fait que **proposer** un changement : `onEventChange(proposal)` reçoit `{ kind, event, from, to, source }` et votre application décide. Retournez `false` (ou une promesse qui se résout en `false`) pour le rejeter ; toute autre valeur l'accepte, et l'événement reste dans un état `data-pending` jusqu'à ce que vos `events` contiennent les nouveaux horaires (ou que `pendingTimeout`, 10 s par défaut, expire). Chrono ne modifie jamais `events` lui-même, ne persiste ni ne synchronise.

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

Dans Vue, `onEventChange` est une prop et non un événement émis, afin que sa valeur de retour parvienne à Chrono.

| Option | Purpose |
| --- | --- |
| `editable`, `isEventEditable` | Active l'édition pour le calendrier ou par événement. Un événement peut aussi définir `editable`, `movable` ou `resizable` à `false`. |
| `snapDuration`, `defaultTimedDuration` | Minutes d'aimantation (par défaut : la durée du créneau) et durée d'un événement toute la journée déposé dans la grille horaire (par défaut 60). |
| `allowAllDayConversion` | Autorise le glisser entre la ligne toute la journée et la grille horaire (par défaut `true`). |
| `validateEventChange` | Retournez `false` pour marquer la cible `data-invalid` et bloquer le dépôt. |
| `autoScroll`, `scrollContainer` | Fait défiler le conteneur lorsque le pointeur approche de son bord. |
| `keyboardShortcuts` | `M` déplace, `R` redimensionne la fin, `Shift+R` le début ; `false` les désactive. Les flèches déplacent par pas, `Enter` dépose, `Escape` annule. |

`CalendarEventResizeHandle` rend une poignée dans un événement, et `CalendarEventDragPreview` rend une pièce d'aperçu `aria-hidden` par cellule couverte pendant un glisser. Chrono n'écrit que des états `data-*` et des nombres `--chrono-*` : donnez `touch-action: none` aux événements et poignées dans votre CSS et stylez `[data-dragging]`, `[data-pending]` et `[data-invalid]` vous-même. Un glisser nécessite un déplacement de 4 px (un toucher nécessite un maintien de 400 ms), un clic continue donc de sélectionner.

### Resources

Les vues de ressources sont un **pack de vues optionnel** : importez `resourceViews` et passez-le comme `views`, ainsi les applications sans ressources n'embarquent pas ce code. Passez `resources` (une liste plate ; `parentId` crée un arbre) et donnez aux événements un `resourceId` (un id, ou un tableau pour afficher un événement dans plusieurs ressources). Chrono dispose les colonnes, lignes et événements ; votre application gère les ressources, permissions et règles.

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

L'état de repli est `v-model:collapsed-resource-ids`.

| View | Layout |
| --- | --- |
| `resourceDay`, `resourceWeek` | Les colonnes sont jours × ressources (`resourceGrouping` : `"resource-first"` ou `"date-first"`), chacune disposée comme un jour normal de grille horaire. |
| `timelineDay`, `timelineWeek`, `timelineMonth` | Une ligne par ressource sur un axe horizontal. Une définition fixe `slot` (`{ minutes }`, `{ days }` ou `{ weeks }`) et `headerRows` (par exemple `["day", "hour"]`). |

Parties : `CalendarResourceGrid`, `CalendarResourceHeader`, `CalendarResourceGroupHeader`, `CalendarTimeline`, `CalendarTimelineHeaderCell`, `CalendarTimelineRow`, `CalendarTimelineRowHeader`, `CalendarTimelineCell` et `CalendarResourceEvent`.

Les événements portent `--chrono-event-left` et `--chrono-event-width` (fractions de l'axe) dans une timeline, et chaque ligne porte `--chrono-row-lanes`, votre CSS contrôle donc les tailles. Les ressources groupées utilisent le motif `treegrid` (`aria-level`, `aria-expanded`) ; `collapsedResourceIds` (ou `toggleResource`) replie un groupe. `zoomLevels` liste les identifiants de vue du plus fin au plus large pour `zoomIn()` et `zoomOut()`. `resourceWindow` et `slotWindow` (semi-ouverts) ne disposent qu'une fenêtre et exposent les totaux, afin qu'un virtualiseur d'application puisse les piloter ; Chrono ne fournit pas de virtualiseur. Les événements sans `resourceId` ne sont pas affichés dans les vues de ressources. Pas encore disponible : glisser entre ressources, horaires de travail par ressource, `scrollToTime` et navigation au clavier dans le treegrid.

## Date

Cinq composants indépendants et sans style : `DateInput`, `DatePanel`, `DateRangeInput`, `DateRangePanel` et `MultiDatePanel`. Ils fonctionnent seuls, ensemble via une valeur partagée, et dans n'importe quelle popup de votre choix. Chrono n'a pas de popup : l'ouverture, le positionnement et la fermeture appartiennent à votre application.

### Date quick start

Partagez une valeur entre un champ de saisie et un panneau. La saisie déplace le panneau ; le choix d'un jour remplit le champ.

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

Chaque partie est optionnelle. Un panneau ou un champ rendu sans enfants dessine une disposition par défaut ; composez les parties pour la vôtre.

| Part | Default element | Notes |
| --- | --- | --- |
| `DateInput` | `div` | Groupe de segments, ou champ texte avec `mode="text"` |
| `DateInputSegment, DateInputLiteral` | `span` | Une partie (spinbutton) et un séparateur |
| `DateInputTextField, DateInputClearButton` | `input, button` | Champ en mode texte et effacement |
| `DateRangeInput, DateRangeInputStart, DateRangeInputEnd` | `div` | Deux champs dans un groupe |
| `DatePanel, DateRangePanel, MultiDatePanel` | `div` | Les trois racines de panneau ; la plage affiche deux mois |
| `DatePanelTitle, DatePanelLevelButton` | `h2, button` | Titre, et le titre comme sélecteur de niveau |
| `DatePanelPrevButton, DatePanelNextButton, DatePanelTodayButton` | `button` | Pagination et aujourd'hui |
| `DatePanelGrid, DatePanelWeekdayHeader, DatePanelWeekNumber, DatePanelCell` | `table, th, td` | La grille du niveau actuel |

### Change and commit

`onValueChange` se déclenche à chaque modification, y compris une plage partielle. `onValueCommit` se déclenche lorsqu'un choix est complet : un jour est choisi, une plage a ses deux extrémités, ou une valeur saisie est valide au flou ou à Entrée. Fermez votre popup lors de la validation. Une sélection multiple ne se valide jamais d'elle-même ; appelez `commit()`.

### Date keyboard

Les touches fléchées, Home/End et PageUp/PageDown déplacent le focus. Entrée ou Espace sélectionne (bascule dans un panneau multiple ; Shift+Entrée ajoute l'intervalle depuis le dernier jour). Ctrl ou Cmd avec ArrowUp monte d'un niveau (jour, mois, année). Échap annule un brouillon de plage et n'est sinon pas intercepté afin que votre popup puisse se fermer. Dans un champ de saisie, les chiffres s'inscrivent et avancent, ArrowUp et ArrowDown incrémentent en boucle, Retour arrière efface une partie et ArrowLeft et ArrowRight déplacent entre les parties (inversé dans les langues de droite à gauche).

### Forms and validity

Définissez `name` et la racine rend un input caché avec la valeur ISO (`2026-11-17`). Une plage utilise `name-start` et `name-end` (ou `startName` et `endName`) ; un panneau multiple n'est pas un champ. Une réinitialisation de formulaire restaure `defaultValue`. Une saisie invalide conserve ce qui a été tapé et signale `validity` (`empty`, `incomplete`, `invalid-date`, `before-min`, `after-max`, `disabled`, `unavailable`, `valid`) via `aria-invalid` et `data-invalid` ; le texte d'erreur vous appartient.

### Range presets

`getPresetRange(preset, { today, weekStartsOn, fiscalYearStartMonth })` retourne la plage inclusive de `today`, `yesterday`, `last7Days`, `last30Days`, `thisWeek`, `lastWeek`, `thisMonth`, `lastMonth`, `thisQuarter`, `lastQuarter`, `yearToDate`, `thisYear`, `lastYear` ou un préréglage personnalisé `{ unit, amount, align }`. `matchPreset` indique quel préréglage correspond à la valeur actuelle, pour `aria-pressed` sur vos propres boutons. Les préréglages sont des fonctions pures : les boutons sont les vôtres.

### Popup recipes

Placez un panneau dans n'importe quelle bibliothèque de popups : activez `autoFocus` pour que le focus entre dans le panneau (désactivé par défaut afin qu'un panneau en ligne ne vole jamais le focus), fermez sur `onValueCommit` et laissez la popup restaurer le focus. Le panneau n'arrête jamais Échap sauf s'il vient d'annuler un brouillon de plage. Le type de base `DateInput` est exporté par les adaptateurs sous le nom `DateInputValue`, car `DateInput` est désormais un composant.

## Time

Quatre composants indépendants et sans style, sans date ni fuseau horaire : `TimeInput`, `TimePanel`, `TimeRangeInput` et `TimeRangePanel`. Ils conviennent aux horaires d'ouverture, horaires de travail, plannings quotidiens et créneaux de rendez-vous. Comme les composants Date, ils n'ont pas de popup propre.

### Time quick start

Partagez une valeur entre un champ segmenté et un panneau. La saisie déplace le panneau ; le choix d'une option remplit le champ.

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

Chaque partie est optionnelle. Un panneau rendu sans enfants dessine sa disposition par défaut.

| Part | Default element | Notes |
| --- | --- | --- |
| `TimeInput` | `div` | Groupe de segments, ou champ texte avec `mode="text"` |
| `TimeInputSegment, TimeInputLiteral` | `span` | Une partie (spinbutton) et un séparateur |
| `TimeInputTextField, TimeInputClearButton` | `input, button` | Champ en mode texte et effacement |
| `TimeRangeInput, TimeRangeInputStart, TimeRangeInputEnd` | `div` | Deux champs dans un groupe |
| `TimePanel, TimeRangePanel` | `div` | Les deux dispositions ; une liste de plage est par défaut |
| `TimePanelColumn` | `div` | Disposition en colonnes : une listbox par partie |
| `TimePanelList, TimePanelGroup, TimePanelGroupLabel` | `div` | Disposition en liste et ses groupes |
| `TimePanelOption` | `div` | Une heure ou un créneau ; le contenu personnalisé peut lire `slot.data` |
| `TimeRangePanelStart, TimeRangePanelEnd` | `div` | Disposition en colonnes d'une plage : un jeu de colonnes chacun |

### Layouts and slots

`layout="columns"` affiche une listbox par partie (heure, minute, seconde, période du jour). `layout="list"` affiche une listbox d'heures selon `step`, ou de créneaux avec `slotDuration` ou un tableau explicite `slots` (`{ start, end?, available?, data? }`). Le `data` d'un créneau vous appartient : lisez-le depuis le contenu de l'option. `groupBy` accepte `"hour"`, `"dayPeriod"` (libellés issus de `Intl`) ou votre propre fonction. `granularity` vaut `hour`, `minute` ou `second`, `hourCycle` vaut `h12` ou `h23` (par défaut selon la locale) et `step` définit l'intervalle de minutes ou de secondes. Les heures ou options non autorisées restent focalisables mais ne peuvent pas être choisies.

### Overnight ranges

Une plage horaire est semi-ouverte `[start, end)`. Avec `allowOvernight`, un `end` antérieur à `start` désigne le lendemain (`23:00` à `02:00`, `duration` 180 minutes, `crossesMidnight` true). `09:00` à `09:00` vaut toujours `end-before-start`. `minDuration` et `maxDuration` (minutes) marquent les options qui les enfreindraient avec `data-range-blocked`. Dans une liste, deux choix forment une plage : avec `slotDuration`, la fin est la fin du créneau choisi.

### Time keyboard

Un panneau est un seul arrêt de tabulation. En colonnes, les flèches gauche et droite changent de colonne, haut et bas déplacent à l'intérieur, Home et End sautent aux extrémités, PageUp et PageDown avancent de 3 heures ou 15 minutes, les chiffres permettent la saisie anticipée (`1` puis `5` focalise 15) et Entrée ou Espace sélectionne. Dans une liste, haut et bas, Home, End, PageUp et PageDown déplacent et les chiffres font la saisie anticipée. Échap annule uniquement un brouillon de plage. Dans un champ de saisie, les chiffres s'inscrivent et avancent, ArrowUp et ArrowDown avancent par `step` en boucle, et taper `a` ou `p` (les premières lettres des libellés localisés) définit la période du jour.

### Time forms and validity

Définissez `name` et la racine rend un input caché avec `09:30` (`09:30:15` avec `granularity="second"`) ; une plage utilise `name-start` et `name-end`. Les valeurs saisies ne sont jamais réécrites : une valeur hors `step` est conservée et signalée comme `validity: "off-step"` (`snapTime` est disponible si vous voulez arrondir au flou). Les autres états sont `empty`, `incomplete`, `before-min`, `after-max`, `disabled`, `unavailable`, `valid`, plus `end-before-start`, `too-short` et `too-long` pour les plages. En mode texte, `9`, `930`, `9:30`, `9.30`, `9h30`, `21:30`, `9:30 pm` et `9 PM` sont tous reconnus.

### Time popup recipes

Placez un panneau dans n'importe quelle bibliothèque de popups comme un panneau Date : activez `autoFocus` dans la popup, fermez sur `onValueCommit` (la dernière colonne du jeu de fin pour une plage en colonnes) et laissez la popup restaurer le focus. Le type de base `TimeInput` est exporté par les adaptateurs sous le nom `TimeInputValue`, car `TimeInput` est désormais un composant. `BookingSlot` est le type de créneau (le `TimeSlot` de base est le créneau de l'axe temporel du Calendar).

## DateTime

Quatre composants qui composent Date et Time : `DateTimeInput`, `DateTimePanel`, `DateTimeRangeInput` et `DateTimeRangePanel`. Ils réutilisent les contrôleurs et parties de Date et Time et n'ajoutent que ce qui nécessite les deux : limites croisées, fuseaux horaires et heure d'été. Il n'y a ni popup ni sélecteur de fuseau horaire ; le choix d'un fuseau est votre interface.

### DateTime quick start

Un champ et un panneau partagent une valeur. Les fuseaux horaires font de la valeur un `ZonedDateTime` ; sans fuseau, c'est un simple `PlainDateTime` d'horloge murale.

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

Les conteneurs fournissent les contextes Date et Time ; la grille, les cellules, les colonnes et les options à l'intérieur sont les parties que vous importez depuis `/date` et `/time`. Un `DateTimePanel` nu dessine une disposition par défaut.

| Part | Default element | Notes |
| --- | --- | --- |
| `DateTimeInput` | `div` | Un groupe de segments, ou un champ de date et un champ d'heure |
| `DateTimeInputSegment, DateTimeInputLiteral, DateTimeInputClearButton` | `span, span, button` | Toute partie de date ou d'heure, et effacement |
| `DateTimeInputDateField, DateTimeInputTimeField` | `input, input` | Mode texte : les deux champs |
| `DateTimeInputTimeZone` | `span` | Le fuseau affiché sous forme de texte |
| `DateTimeRangeInput, DateTimeRangeInputStart, DateTimeRangeInputEnd` | `div` | Deux champs dans un groupe |
| `DateTimePanel, DateTimePanelDate, DateTimePanelTime` | `div` | Conteneur et les deux contextes |
| `DateTimeRangePanel, DateTimeRangePanelDate` | `div` | Conteneur et le contexte de plage de dates |
| `DateTimeRangePanelStartTime, DateTimeRangePanelEndTime` | `div` | Les deux contextes horaires d'une plage |

### Time zones and daylight saving time

`timeZone` est le fuseau que l'utilisateur voit et modifie. `valueTimeZone` (par exemple `"UTC"`) est le fuseau de la valeur émise : le même instant, stocké à votre façon. `disambiguation` (`compatible`, `earlier`, `later`, `reject`) décide d'une heure murale qui tombe dans un vide ou un chevauchement d'heure d'été. Une heure dans un vide conserve l'heure murale saisie à l'écran et définit `data-adjusted` ; avec `reject`, l'état est `nonexistent-time`. `getDayInstants` liste les instants réels d'une journée (une heure répétée apparaît deux fois avec son décalage), et `resolveWall` montre comment une heure murale est résolue.

### Limits, default time and commit

`min` et `max` acceptent des dates-heures : les jours en dehors sont désactivés et, le jour limite, les heures avant `min` ou après `max`. `disablePast` fixe `min` à maintenant dans `timeZone` (`now` est injectable). `isTimeDisabled(time, date)` reçoit la date choisie. `defaultTime` remplit l'heure lorsqu'une date est choisie en premier, afin que la valeur soit complète immédiatement. Choisir une nouvelle date conserve l'heure ; si elle devient désactivée, la valeur passe à `null` et l'option est marquée. `onValueCommit` se déclenche lorsque la partie heure est validée, jamais lorsqu'une date est choisie. Une plage est validée lorsque l'heure de fin est validée ; `minDuration` et `maxDuration` (minutes) désactivent les heures de fin qui les enfreindraient.

### DateTime forms and text mode

Définissez `name` et la racine rend un input caché : une valeur ISO avec décalage pour une valeur avec fuseau (`2026-11-17T09:30:00+07:00`), sinon `2026-11-17T09:30`. `formValue(value)` la remplace (par exemple pour envoyer en UTC). Une plage utilise `name-start` et `name-end`. En mode segmenté, les parties date et heure forment un seul arrêt de tabulation ; en mode texte, il y a deux champs natifs étiquetés, chacun analysé séparément, et coller une date-heure complète telle que `2026-11-17T09:30` ou `17/11/2026 9:30` remplit les deux.

### Which component do I need?

Choisissez le plus petit composant qui contient votre valeur. `DateTimeInputValue` est le type de base `DateTimeInput` (un composant porte désormais ce nom).

| I need | Use |
| --- | --- |
| Un jour | `DateInput`, `DatePanel` (`/date`) |
| Une plage de jours ou plusieurs jours | `DateRangeInput`, `DateRangePanel`, `MultiDatePanel` (`/date`) |
| Une heure de la journée ou un créneau | `TimeInput`, `TimePanel` (`/time`) |
| Des horaires d'ouverture ou un créneau de service | `TimeRangeInput`, `TimeRangePanel` (`/time`) |
| Un instant, avec un fuseau horaire | `DateTimeInput`, `DateTimePanel` (`/datetime`) |
| Une réservation d'un instant à un autre | `DateTimeRangeInput`, `DateTimeRangePanel` (`/datetime`) |
| Des vues de jours avec événements | `Calendar`, `MiniCalendar` (`/calendar`) |

## Availability

Décrivez la disponibilité une seule fois et passez-la via `availability` ; Chrono grise les heures fermées dans le calendrier et bloque les mêmes heures dans chaque sélecteur. `blocked` l'emporte sur `open`, les règles s'exécutent dans le `timeZone` de la spécification, et `leadTime`, `cutoffTime` et `bookingWindow` limitent à quelle échéance proche ou lointaine un choix peut se faire.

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
| `availability` | Calendar et chaque partie date, time et datetime | Une spécification, un modèle compilé, ou une fonction du contexte de glisser. |
| `backgrounds` | Calendar | `"unavailable"` (par défaut), `"available"`, `"both"` ou `false`. |
| `availabilityBlocksInteraction` | Calendar | `true` par défaut ; les sélections et déplacements sur des heures fermées sont invalides. |
| `getResourceAvailability` | Calendar | Horaires par ressource, pour les vues de ressources. |
| `getAvailabilityLabel` | Calendar | Le libellé d'une règle bloquée (la `reason` de la première règle par défaut). |

Chrono propose ; l'application décide. La disponibilité réelle (salles, personnel, stock) reste dans votre couche de données. Les cellules du mois reçoivent `data-unavailable` et `data-partially-available` ; les pièces d'arrière-plan sont `aria-hidden` et portent `data-status`, `data-rule-id` et les positions `--chrono-background-*`.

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
| `data-chrono-calendar` | root | Marque la racine du calendrier. `data-view` et `data-layout` contiennent la vue et la disposition actives. |
| `data-today` | cells, headers | Le jour est aujourd'hui. `aria-current="date"` est aussi défini. |
| `data-selected`, `data-highlighted` | cells, headers | Définis à partir de `selectedDate` et `highlightedDates`. |
| `data-outside-month`, `data-weekend`, `data-hidden` | cells | Le jour est hors du mois affiché, un week-end, ou masqué via `hiddenDays`. |
| `data-focused` | cells, headers | Le jour en roving-tabindex. Stylez `:focus-visible` pour l'anneau de focus clavier. |
| `data-disabled` | cells, nav buttons | En dehors de `min` et `max`, ou la navigation ne peut aller plus loin. `aria-disabled` est aussi défini. |
| `data-marked`, `data-in-range` | Mini Calendar cells | Issu de `isMarked`, et à l'intérieur de la plage visible synchronisée. |
| `data-slot-start`, `data-working-hours` | time grid slots | L'heure de début du créneau, et s'il est dans les heures de travail. |
| `data-chrono-key` | cells, headers | La date ISO de la cellule. Utile pour les tests et les écouteurs délégués. |

## Compatibility

**L'API publique** (à partir de la 1.0) comprend chaque export d'une entrée d'adaptateur, les props et événements des composants, les attributs `data-*` et rôles ARIA documentés, chaque propriété personnalisée `--chrono-*`, le comportement clavier documenté et les types de valeurs. Les changements cassants ne surviennent que dans les versions majeures, et renommer ou supprimer un attribut `data-*` ou une propriété personnalisée compte comme cassant. Une dépréciation est annoncée dans une version mineure avec un avertissement de développement et une note dans le README, et supprimée au plus tôt dans la majeure suivante. Les éléments internes du cœur, `src/shared/`, la disposition des fichiers dans `dist` et le texte exact des avertissements de développement ne sont pas publics.

**Environnements pris en charge :** les deux dernières versions de Chrome, Edge, Firefox et Safari, ainsi que les versions actuelles d'iOS Safari et Android Chrome. React 18 et 19, Vue 3.5 et ultérieur, Svelte 5.

## Agent Skill

La [compétence Chrono Vue](https://github.com/zealakit/chrono/blob/main/skills/chrono-vue.md) couvre les étapes d'intégration pour les agents.

## License

MIT © Zealakit

# @zealakit/chrono-vanilla

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Contrôleurs Calendar headless pour DOM pur : vues mois, semaine, semaine ouvrée, jour, agenda, plusieurs mois et personnalisées, navigation et Mini Calendar. Vous effectuez le rendu du balisage et conservez la maîtrise totale du style visuel.

Chrono ne fournit aucun CSS et ne définit aucun style visuel. Les parties rendent vos propres éléments et classes ; l'état est exposé via des attributs `data-*` et ARIA, afin que votre CSS gère toute l'apparence.

Pré-1.0 : l'API peut changer entre les versions mineures.

> **Note**
> Chrono est un ensemble ciblé et headless de vues Calendar et de composants Date, Time et DateTime. Il ne fournit aucun CSS et ne génère aucun balisage stylé, vous gardez donc le contrôle total de l'apparence. La version 0.8.0 ajoute les événements récurrents en tant que pack optionnel. La nouvelle entrée `/date` ajoute des champs et panneaux de date ; l'entrée `/time` ajoute des champs et panneaux d'heure ; l'entrée `/datetime` les compose.
>
> Chrono n'est ni une bibliothèque d'UI complète ni un design system, et il ne contient aucun code de popup, d'overlay ou de positionnement. Placez ses panneaux dans votre propre popup lorsque vous en avez besoin.

## Install

```bash
pnpm add @zealakit/chrono @zealakit/chrono-vanilla @zealakit/ui-engine
```

Aucune dépendance peer.

## Public API

| Export | Rôle |
| --- | --- |
| `createCalendar(root, options)` | Écouteurs délégués et contrôleur pour le calendrier principal. Retourne `controller`, `getState`, `subscribe`, `setOptions`, `syncFocus` et `destroy`. |
| `createMiniCalendar(root, options)` | La même chose pour le Mini Calendar. |
| `applyAttributes(element, attributes)` | Applique un enregistrement d'attributs du contrôleur sur un élément et supprime les attributs obsolètes. |
| `getCalendarTitle`, `getRange`, `getVisibleRange` | Utilitaires purs pour le titre et les plages d'une vue. |
| `toPlainDate`, `toIsoString`, `isSameDay` | Fonctions utilitaires de valeur réexportées depuis core. |

Le `controller` possède les mêmes getters d'état et d'attributs que les autres adaptateurs. Leurs enregistrements sont décrits dans Styling hooks.

## Markup

Vous écrivez le balisage. Appliquez chaque enregistrement de `calendar.controller` avec `applyAttributes` et donnez un attribut `data-chrono-action` aux boutons d'action ; les écouteurs délégués font le reste.

## Usage

### Quick start

Créez un calendrier, puis composez ses parties. Chaque partie est optionnelle ; ne rendez que ce dont vous avez besoin.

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

Chaque domaine est accessible depuis l'entrée racine et depuis son propre sous-chemin. Les deux donnent les mêmes liaisons, vous pouvez donc les mélanger librement.

```ts
// Domain subpath
import { applyAttributes, createCalendar } from "@zealakit/chrono-vanilla/calendar";

// Root entry: re-exports every domain, same bindings
import { createCalendar, getCalendarTitle } from "@zealakit/chrono-vanilla";
```

La racine réexporte également les mêmes utilitaires, afin qu'un Server Component ou une action serveur puisse les appeler sans charger de code de composant.

### Views

Une vue est une donnée : une disposition, une durée et un alignement. Ajoutez les vôtres via `views`.

| Vue | Disposition | Plage |
| --- | --- | --- |
| `month` | month | Un mois avec les jours adjacents, 6 lignes. |
| `week` | time grid | Une semaine. |
| `workWeek` | time grid | Une semaine sans le week-end de la locale. |
| `day` | time grid | Un jour. |
| `agenda` | list | Sept jours à partir de la date. |
| `multiMonth` | month | Trois mois. |

```ts
createCalendar(root, {
  views: { threeDay: { layout: "time-grid", length: { days: 3 }, align: "day" } },
  defaultView: "threeDay",
});
```

### Controlled usage

Laissez `view` et `date` non définis pour un usage non contrôlé, ou contrôlez-les vous-même. Calendar signale uniquement les changements et ne persiste jamais rien.

```ts
const calendar = createCalendar(root, { view: "month", date: "2026-11-17" });
// You own the value: report it with onViewChange / onDateChange, apply it with setOptions.
calendar.setOptions({ view: "week" });
```

### Calendar options

| Option | Type | Défaut | Description |
| --- | --- | --- | --- |
| `view` | `string` | — | Identifiant de vue contrôlé : `month`, `week`, `workWeek`, `day`, `agenda`, `multiMonth` ou une vue personnalisée. |
| `defaultView` | `string` | `"month"` | Vue initiale en mode non contrôlé. |
| `date` | `DateInput` | — | Date contrôlée autour de laquelle la plage est construite. |
| `defaultDate` | `DateInput` | today | Date initiale en mode non contrôlé. |
| `onViewChange` | `(view) => void` | — | La vue a changé. |
| `onDateChange` | `(date) => void` | — | La date autour de laquelle la plage est construite a changé. |
| `onVisibleRangeChange` | `(range, { view }) => void` | — | Se déclenche une fois après le montage et chaque fois que la plage visible change. Chargez les événements pour cette plage. |
| `onDateActivate` | `(date, { view, source }) => void` | — | Un jour a été cliqué ou Entrée a été pressée. Calendar ne fait rien d'autre ; vous décidez de ce que cela signifie. |
| `views` | `Record<string, ViewDefinition>` | — | Vues personnalisées, fusionnées par-dessus les vues intégrées. |
| `locale` | `string` | runtime locale | Étiquette BCP 47. Passez-la pour le rendu serveur. |
| `weekStartsOn` | `1`–`7` | locale | Premier jour de la semaine, 1 = lundi. |
| `hiddenDays` | `DayOfWeek[]` | `[]` | Masque des jours de la semaine dans toutes les dispositions. |
| `timeZone` | `string` | runtime zone | Fuseau IANA utilisé pour déterminer quel jour est aujourd'hui. |
| `now` | `number` | `Date.now()` | Millisecondes epoch utilisées comme instant présent. Passez-le pour le rendu serveur. |
| `min`, `max` | `DateInput` | — | Limite la navigation. Les jours en dehors sont marqués `data-disabled`. |
| `timeGrid` | `{ start, end, step, workingHours }` | 30-minute slots | Axe temporel de la grille horaire. `step` est en minutes ; `workingHours` vaut `{ start, end, days }`. |
| `weekNumbers` | `"iso" \| "locale" \| false` | `false` | Affiche les numéros de semaine dans les grilles mensuelles. |
| `messages` | `Partial<Messages>` | English | Noms accessibles et mots d'état. Seul l'anglais est fourni ; passez les vôtres pour traduire. |
| `selectedDate` | `DateInput` | — | Marque un jour `data-selected`. Calendar ne le modifie jamais ; vous le définissez, par exemple depuis `onDateActivate`. |
| `highlightedDates` | `DateInput[] \| (date) => boolean` | — | Marque des jours `data-highlighted`. |

### Mini Calendar

Le Mini Calendar possède son propre mois. Passez `syncWith` et il suivra le calendrier principal lorsque la date principale quitte son mois ; l'utilisateur peut toujours le feuilleter indépendamment.

```ts
const mini = createMiniCalendar(miniRoot, {
  isMarked: (day) => hasEvents(day),
  onNavigate: (day) => calendar.controller.goTo(day),
});
calendar.subscribe((state) => mini.setOptions({ syncWith: { date: state.date, visibleRange: state.visibleRange } }));
```

`MiniCalendar` accepte `month` / `defaultMonth` / `onMonthChange`, `syncWith` (`{ date, visibleRange }` du calendrier principal), `isMarked` (`(date) => boolean`, par exemple les jours avec des événements), `onNavigate` (`(date) => void`) et les options partagées `locale`, `weekStartsOn`, `timeZone`, `now`, `min`, `max`, `weekNumbers`, `messages`, `selectedDate` et `highlightedDates`.

### Keyboard

| Touche | Action |
| --- | --- |
| `←` `→` | Jour précédent ou suivant. Inversé dans les locales de droite à gauche. |
| `↑` `↓` | Semaine précédente ou suivante dans une grille mensuelle ; jour précédent ou suivant dans l'agenda. |
| `Home` `End` | Début ou fin de la semaine, ou premier ou dernier jour d'une grille horaire ou d'un agenda. |
| `PageUp` `PageDown` | Plage précédente ou suivante (mois, semaine, ...). Dans une grille mensuelle, `Shift` déplace d'un an. |
| `Enter` | Active le jour focalisé (`onDateActivate`). |

### Server rendering

Passez `now` et `locale` (et `timeZone`) afin que le serveur et le client rendent le même balisage. Sans eux, Chrono lit l'horloge et la locale d'exécution, qui diffèrent entre le serveur et le navigateur.

```ts
createCalendar(root, { now, locale: "en-US", timeZone: "UTC" });
```

## Lifecycle

`createCalendar` ajoute des écouteurs délégués `click`, `keydown` et `keyup` sur `root`. Appelez `syncFocus()` après chaque rendu afin que le `tabindex` itinérant et le focus clavier survivent aux re-rendus, et `destroy()` pour supprimer les écouteurs.

## Events

Passez `events` à `createCalendar`, rendez les segments d'une cellule depuis `getCellEventSegments(day)` et appliquez les attributs sur chacun avec `getEventAttributes(segment)`. Chrono calcule les couloirs, colonnes, débordements et indicateurs de suite ; votre modèle gère le balisage. Les écouteurs sont délégués : les clics sur `[data-chrono-event-key]` sélectionnent, le double-clic active et `[data-overflow]` déclenche `onMoreActivate`.

```ts
for (const segment of calendar.controller.getCellEventSegments(day)) {
  const element = document.createElement("div");
  applyAttributes(element, calendar.controller.getEventAttributes(segment));
  cell.append(element);
}
```

| Méthode | Retourne | Rôle |
| --- | --- | --- |
| `getCellEventSegments(day)` | segments | Les segments hébergés par une cellule de jour. |
| `getEventAttributes(segment)` | attributes | Attributs de l'événement et positions `--chrono-event-*`. |
| `getMoreAttributes(day)` | attributes | Le bouton « +N more » ; `activateMore(day.key)` le déclenche. |
| `getAllDayCellAttributes(day)` | attributes | La cellule toute la journée d'un jour. |
| `getSelectionPreviewAttributes(day)` | attributes | Un élément d'aperçu de sélection pour un jour. |
| `getNowIndicatorAttributes()` | attributes | La ligne d'heure actuelle, vide lorsqu'elle est hors vue. |

Les positions des événements sont des nombres sans unité dans les propriétés personnalisées `--chrono-event-*`, votre CSS maîtrise donc les unités et la méthode de mise en page. `applyAttributes` les écrit dans le `style` de l'élément. La création de plage démarre sur la racine du calendrier tant que `selectable` est défini.

### Recurring events

Les événements récurrents sont un **pack optionnel** : importez `recurrence` et passez-le via l'option `recurrence`. Les applications qui ne l'importent pas conservent la taille de base et ne voient que la première occurrence de chaque série.

```ts
import { createCalendar, recurrence } from "@zealakit/chrono-vanilla";

const calendar = createCalendar(root, { recurrence, events });
// Your template renders state.layout and each segment.
```

Donnez à une série une `rrule` (une valeur RFC 5545 ou une règle analysée), et éventuellement `exdates` et `rdates`. Chrono prend en charge `FREQ` DAILY, WEEKLY, MONTHLY et YEARLY avec `INTERVAL`, `COUNT`, `UNTIL`, `BYDAY` (y compris les ordinaux tels que `-1FR`), `BYMONTHDAY`, `BYMONTH` et `WKST`. Tout ce qui sort de ce sous-ensemble revient à la première occurrence et appelle `onRecurrenceError(event, error)` une fois par série et code d'erreur.

- Les occurrences conservent l'heure murale de la série dans le `timeZone` d'affichage, ainsi un point quotidien de 09:00 reste à 09:00 lors du passage à l'heure d'été.
- `COUNT` compte les occurrences générées avant `exdates` ; `UNTIL` est inclusif. Les dates invalides (31 février) sont ignorées.
- Une surcharge est un événement avec `recurringId` (l'id de la série) et `recurrenceId` (le début d'occurrence d'origine). Il remplace cette occurrence.
- `segment.recurrence` transporte `{ recurringId, occurrenceStart, isOverride, series }` ; les clés d'occurrence sont `${seriesId}:${occurrenceStart}`.
- L'édition reste une proposition : `onEventChange` reçoit aussi `change.recurrence`. Demandez à l'utilisateur s'il faut modifier celle-ci, celle-ci et les suivantes, ou toutes les occurrences, puis appelez `applyRecurrenceChange` ou `applyRecurrenceDelete` et enregistrez vous-même les événements retournés. Chrono n'écrit jamais dans `events`.
- `expandRecurrence`, `parseRRule` et `stringifyRRule` sont des fonctions pures, les mêmes règles peuvent donc être développées côté serveur.

### Move and resize

Définissez `editable` pour permettre de déplacer et redimensionner les événements. Chrono ne fait que **proposer** une modification : `onEventChange(proposal)` reçoit `{ kind, event, from, to, source }` et votre application décide. Retournez `false` (ou une promesse qui se résout à `false`) pour rejeter ; toute autre valeur accepte, et l'événement reste dans un état `data-pending` jusqu'à ce que vos `events` contiennent les nouveaux horaires (ou que `pendingTimeout`, 10 s par défaut, expire). Chrono ne modifie jamais `events` lui-même, ne persiste ni ne synchronise.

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

Effectuez un nouveau rendu depuis `calendar.subscribe` ; la gestion du pointeur et du clavier est déjà câblée sur `root`.

| Option | Rôle |
| --- | --- |
| `editable`, `isEventEditable` | Active l'édition pour le calendrier ou par événement. Un événement peut aussi définir `editable`, `movable` ou `resizable` à `false`. |
| `snapDuration`, `defaultTimedDuration` | Minutes d'aimantation (par défaut : la durée du créneau) et durée d'un événement toute la journée déposé dans la grille horaire (60 par défaut). |
| `allowAllDayConversion` | Autorise le glisser entre la ligne toute la journée et la grille horaire (`true` par défaut). |
| `validateEventChange` | Retournez `false` pour marquer la cible `data-invalid` et bloquer le dépôt. |
| `autoScroll`, `scrollContainer` | Fait défiler le conteneur lorsque le pointeur est proche de son bord. |
| `keyboardShortcuts` | `M` déplace, `R` redimensionne la fin, `Shift+R` le début ; `false` les désactive. Les flèches avancent par pas, `Enter` dépose, `Escape` annule. |

`getResizeHandleAttributes` applique les attributs à une poignée dans un événement, et `getCellDragPreviewSegments` fournit un élément d'aperçu `aria-hidden` par cellule couverte pendant un glisser. Chrono n'écrit que l'état `data-*` et les nombres `--chrono-*` : appliquez `touch-action: none` aux événements et poignées dans votre CSS et stylez `[data-dragging]`, `[data-pending]` et `[data-invalid]` vous-même. Un glisser nécessite un déplacement de 4 px (un toucher nécessite un maintien de 400 ms), un clic continue donc de sélectionner.

### Resources

Les vues de ressources sont un **pack de vues optionnel** : importez `resourceViews` et passez-le comme `views`, afin que les applications sans ressources n'embarquent pas le code. Passez `resources` (une liste plate ; `parentId` forme un arbre) et donnez un `resourceId` aux événements (un identifiant, ou un tableau pour afficher un événement dans plusieurs ressources). Chrono dispose les colonnes, lignes et événements ; votre application gère les ressources, permissions et règles.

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

Un clic sur un en-tête de ligne de groupe (`[role=rowheader][data-resource-group]`) le bascule via l'écouteur délégué.

| Vue | Disposition |
| --- | --- |
| `resourceDay`, `resourceWeek` | Les colonnes sont jours × ressources (`resourceGrouping` : `"resource-first"` ou `"date-first"`), chacune disposée comme une journée normale de grille horaire. |
| `timelineDay`, `timelineWeek`, `timelineMonth` | Une ligne par ressource sur un axe horizontal. Une définition fixe `slot` (`{ minutes }`, `{ days }` ou `{ weeks }`) et `headerRows` (par exemple `["day", "hour"]`). |

Getters : `getResourceHeaderAttributes`, `getResourceGroupHeaderAttributes`, `getTimelineAttributes`, `getTimelineHeaderCellAttributes`, `getTimelineRowAttributes`, `getTimelineRowHeaderAttributes`, `getTimelineCellAttributes` et `getResourcePieceAttributes`.

Les événements portent `--chrono-event-left` et `--chrono-event-width` (fractions de l'axe) dans une timeline, et chaque ligne porte `--chrono-row-lanes`, votre CSS contrôle donc les tailles. Les ressources groupées utilisent le motif `treegrid` (`aria-level`, `aria-expanded`) ; `collapsedResourceIds` (ou `toggleResource`) replie un groupe. `zoomLevels` liste les identifiants de vue du plus fin au plus large pour `zoomIn()` et `zoomOut()`. `resourceWindow` et `slotWindow` (semi-ouverts) ne disposent qu'une fenêtre et exposent les totaux, afin qu'un virtualiseur d'application puisse les piloter ; Chrono ne fournit pas de virtualiseur. Les événements sans `resourceId` ne sont pas affichés dans les vues de ressources. Pas encore disponible : glisser entre ressources, heures ouvrées par ressource, `scrollToTime` et navigation par flèches dans treegrid.

## Date

Cinq composants indépendants et sans style : `DateInput`, `DatePanel`, `DateRangeInput`, `DateRangePanel` et `MultiDatePanel`. Ils fonctionnent seuls, ensemble via une valeur partagée et dans n'importe quel popup de votre choix. Chrono n'a pas de popup : l'ouverture, le positionnement et la fermeture appartiennent à votre application.

### Date quick start

Partagez une valeur entre un champ saisi et un panneau. La saisie déplace le panneau ; choisir un jour remplit le champ.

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

Chaque partie est optionnelle. Un panneau ou un champ rendu sans enfants dessine une disposition par défaut ; composez les parties selon vos besoins.

| API | Rôle | Notes |
| --- | --- | --- |
| `initDateElements(root)` | Configuration déclarative | Lit les options `data-*`, rend un balisage sans style, retourne une fonction de nettoyage |
| `createDateInput`, `createDateRangeInput` | Champs à contrôleur seul | Écouteurs délégués ; vous rendez et appelez `applyAttributes` |
| `createDatePanel`, `createDateRangePanel`, `createMultiDatePanel` | Panneaux à contrôleur seul | Clic, touche et survol sur `[data-chrono-key]` ; `syncFocus()` après le rendu |

### Change and commit

`onValueChange` se déclenche à chaque modification, y compris une plage partielle. `onValueCommit` se déclenche lorsqu'un choix est complet : un jour est sélectionné, une plage a ses deux extrémités ou une valeur saisie est valide à la perte de focus ou sur Entrée. Fermez votre popup lors de la validation. Une sélection multiple ne valide jamais d'elle-même ; appelez `commit()`.

### Date keyboard

Les flèches, Home/End et PageUp/PageDown déplacent le focus. Entrée ou Espace sélectionnent (basculent dans un panneau multiple ; Shift+Entrée ajoute l'intervalle depuis le dernier jour). Ctrl ou Cmd avec ArrowUp remonte d'un niveau (jour, mois, année). Échap annule un brouillon de plage et est sinon laissé libre afin que votre popup puisse se fermer. Dans un champ, les chiffres s'écrivent et avancent, ArrowUp et ArrowDown incrémentent en boucle, Backspace efface une partie et ArrowLeft et ArrowRight déplacent entre les parties (inversés dans les langues de droite à gauche).

### Forms and validity

Définissez `name` et la racine rend un champ caché avec la valeur ISO (`2026-11-17`). Une plage utilise `name-start` et `name-end` (ou `startName` et `endName`) ; un panneau multiple n'est pas un champ. Une réinitialisation de formulaire restaure `defaultValue`. Une saisie invalide conserve ce qui a été tapé et signale `validity` (`empty`, `incomplete`, `invalid-date`, `before-min`, `after-max`, `disabled`, `unavailable`, `valid`) via `aria-invalid` et `data-invalid` ; le texte d'erreur vous appartient.

### Range presets

`getPresetRange(preset, { today, weekStartsOn, fiscalYearStartMonth })` retourne la plage inclusive de `today`, `yesterday`, `last7Days`, `last30Days`, `thisWeek`, `lastWeek`, `thisMonth`, `lastMonth`, `thisQuarter`, `lastQuarter`, `yearToDate`, `thisYear`, `lastYear` ou un préréglage personnalisé `{ unit, amount, align }`. `matchPreset` indique quel préréglage correspond à la valeur actuelle, pour `aria-pressed` sur vos propres boutons. Les préréglages sont des utilitaires purs : les boutons vous appartiennent.

### Popup recipes

Placez un panneau dans n'importe quelle bibliothèque de popups : définissez `autoFocus` pour que le focus entre dans le panneau (désactivé par défaut afin qu'un panneau en ligne ne vole jamais le focus), fermez sur `onValueCommit` et laissez le popup restaurer le focus. Le panneau ne bloque jamais Échap sauf s'il vient d'annuler un brouillon de plage. Le type de base `DateInput` est exporté par les adaptateurs sous le nom `DateInputValue`, car `DateInput` est désormais un composant.

## Time

Quatre composants indépendants et sans style, sans date et sans fuseau horaire : `TimeInput`, `TimePanel`, `TimeRangeInput` et `TimeRangePanel`. Ils conviennent aux horaires d'ouverture, horaires de travail, emplois du temps quotidiens et créneaux de rendez-vous. Comme les composants Date, ils n'ont pas de popup propre.

### Time quick start

Partagez une valeur entre un champ segmenté et un panneau. La saisie déplace le panneau ; choisir une option remplit le champ.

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

Chaque partie est optionnelle. Un panneau rendu sans enfants dessine sa disposition par défaut.

| API | Rôle | Notes |
| --- | --- | --- |
| `initTimeElements(root)` | Configuration déclarative | Lit les options `data-*`, rend un balisage sans style, retourne une fonction de nettoyage |
| `createTimeInput`, `createTimeRangeInput` | Champs à contrôleur seul | Écouteurs délégués ; vous rendez et appelez `applyAttributes` |
| `createTimePanel`, `createTimeRangePanel` | Panneaux à contrôleur seul | Clic, touche et survol sur `[role="option"]` ; `syncFocus()` après le rendu |

### Layouts and slots

`layout="columns"` affiche une listbox par partie (heure, minute, seconde, période du jour). `layout="list"` affiche une listbox d'heures tous les `step`, ou de créneaux avec `slotDuration` ou un tableau explicite `slots` (`{ start, end?, available?, data? }`). Les `data` d'un créneau vous appartiennent : lisez-les depuis le contenu de l'option. `groupBy` accepte `"hour"`, `"dayPeriod"` (libellés issus de `Intl`) ou votre propre fonction. `granularity` vaut `hour`, `minute` ou `second`, `hourCycle` vaut `h12` ou `h23` (par défaut selon la locale) et `step` définit l'intervalle en minutes ou secondes. Les heures ou options non autorisées restent focalisables mais ne peuvent pas être choisies.

### Overnight ranges

Une plage horaire est semi-ouverte `[start, end)`. Avec `allowOvernight`, un `end` avant `start` désigne le lendemain (`23:00` à `02:00`, `duration` 180 minutes, `crossesMidnight` vrai). `09:00` à `09:00` vaut toujours `end-before-start`. `minDuration` et `maxDuration` (minutes) marquent les options qui les enfreindraient avec `data-range-blocked`. Dans une liste, deux sélections forment une plage : avec `slotDuration`, la fin est la fin du créneau sélectionné.

### Time keyboard

Un panneau constitue un seul arrêt de tabulation. En colonnes, les flèches gauche et droite changent de colonne, haut et bas se déplacent à l'intérieur, Home et End vont aux extrémités, PageUp et PageDown avancent de 3 heures ou 15 minutes, les chiffres permettent une saisie anticipée (`1` puis `5` focalise 15) et Entrée ou Espace sélectionnent. Dans une liste, les flèches haut et bas, Home, End, PageUp et PageDown déplacent et les chiffres permettent une saisie anticipée. Échap annule uniquement un brouillon de plage. Dans un champ, les chiffres s'écrivent et avancent, ArrowUp et ArrowDown avancent par `step` en boucle, et taper `a` ou `p` (les premières lettres des libellés localisés) définit la période du jour.

### Time forms and validity

Définissez `name` et la racine rend un champ caché avec `09:30` (`09:30:15` avec `granularity="second"`) ; une plage utilise `name-start` et `name-end`. Les valeurs saisies ne sont jamais réécrites : une valeur qui n'est pas sur `step` est conservée et signalée comme `validity: "off-step"` (`snapTime` existe si vous souhaitez aligner à la perte de focus). Les autres états sont `empty`, `incomplete`, `before-min`, `after-max`, `disabled`, `unavailable`, `valid`, plus `end-before-start`, `too-short` et `too-long` pour les plages. En mode texte, `9`, `930`, `9:30`, `9.30`, `9h30`, `21:30`, `9:30 pm` et `9 PM` sont tous analysés.

### Time popup recipes

Placez un panneau dans n'importe quelle bibliothèque de popups comme un panneau Date : activez `autoFocus` dans le popup, fermez sur `onValueCommit` (la dernière colonne du jeu de fin pour une plage en colonnes) et laissez le popup restaurer le focus. Le type de base `TimeInput` est exporté par les adaptateurs sous le nom `TimeInputValue`, car `TimeInput` est désormais un composant. `BookingSlot` est le type de créneau (le `TimeSlot` de base est le créneau de l'axe temporel de Calendar).

## DateTime

Quatre composants qui composent Date et Time : `DateTimeInput`, `DateTimePanel`, `DateTimeRangeInput` et `DateTimeRangePanel`. Ils réutilisent les contrôleurs et parties de Date et Time et ajoutent uniquement ce qui nécessite les deux : limites croisées, fuseaux horaires et heure d'été. Il n'y a ni popup ni sélecteur de fuseau horaire ; le choix d'un fuseau relève de votre interface.

### DateTime quick start

Un champ et un panneau partagent une valeur. Les fuseaux horaires font de la valeur un `ZonedDateTime` ; sans fuseau, c'est un simple `PlainDateTime` d'heure locale.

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

Les conteneurs fournissent les contextes Date et Time ; la grille, les cellules, les colonnes et les options à l'intérieur sont les parties que vous importez depuis `/date` et `/time`. Un `DateTimePanel` vide dessine une disposition par défaut.

| API | Rôle | Notes |
| --- | --- | --- |
| `initDateTimeElements(root)` | Configuration déclarative | Lit les options `data-*`, rend le balisage date et heure, retourne une fonction de nettoyage |
| `createDateTimeInput`, `createDateTimeRangeInput` | Champs à contrôleur seul | Écouteurs délégués ; vous rendez et appelez `applyAttributes` |
| `createDateTimePanel`, `createDateTimeRangePanel` | Panneaux à contrôleur seul | Hôtes date et heure : `[data-chrono-datetime-date]`, `[data-chrono-datetime-time]` |

### Time zones and daylight saving time

`timeZone` est le fuseau que l'utilisateur voit et modifie. `valueTimeZone` (par exemple `"UTC"`) est le fuseau de la valeur émise : le même instant, stocké à votre façon. `disambiguation` (`compatible`, `earlier`, `later`, `reject`) décide d'une heure murale qui tombe dans un trou ou un chevauchement d'heure d'été. Une heure dans un trou conserve l'heure murale saisie à l'écran et définit `data-adjusted` ; avec `reject`, l'état est `nonexistent-time`. `getDayInstants` liste les instants réels d'un jour (une heure répétée apparaît deux fois avec son décalage), et `resolveWall` montre comment une heure murale est résolue.

### Limits, default time and commit

`min` et `max` acceptent des dates-heures : les jours en dehors sont désactivés et, le jour limite, les heures avant `min` ou après `max`. `disablePast` fixe `min` à maintenant dans `timeZone` (`now` est injectable). `isTimeDisabled(time, date)` reçoit le jour choisi. `defaultTime` remplit l'heure lorsqu'une date est choisie en premier, afin que la valeur soit immédiatement complète. Choisir une nouvelle date conserve l'heure ; si elle devient désactivée, la valeur passe à `null` et l'option est marquée. `onValueCommit` se déclenche lorsque la partie heure est validée, jamais lorsqu'une date est choisie. Une plage est validée lorsque l'heure de fin est validée ; `minDuration` et `maxDuration` (minutes) désactivent les heures de fin qui les enfreindraient.

### DateTime forms and text mode

Définissez `name` et la racine rend un champ caché : une valeur ISO avec décalage pour une valeur avec fuseau (`2026-11-17T09:30:00+07:00`), sinon `2026-11-17T09:30`. `formValue(value)` le remplace (par exemple pour envoyer en UTC). Une plage utilise `name-start` et `name-end`. En mode segmenté, les parties date et heure forment un seul arrêt de tabulation ; en mode texte, il y a deux champs natifs étiquetés, chacun analysé séparément, et coller une date-heure complète comme `2026-11-17T09:30` ou `17/11/2026 9:30` remplit les deux.

### Which component do I need?

Choisissez le plus petit composant capable de contenir votre valeur. `DateTimeInputValue` est le type de base `DateTimeInput` (un composant porte désormais ce nom).

| J'ai besoin de | Utiliser |
| --- | --- |
| Un jour | `DateInput`, `DatePanel` (`/date`) |
| Une plage de jours ou plusieurs jours | `DateRangeInput`, `DateRangePanel`, `MultiDatePanel` (`/date`) |
| Une heure du jour ou un créneau | `TimeInput`, `TimePanel` (`/time`) |
| Horaires d'ouverture ou un service | `TimeRangeInput`, `TimeRangePanel` (`/time`) |
| Un instant, avec un fuseau horaire | `DateTimeInput`, `DateTimePanel` (`/datetime`) |
| Une réservation d'un instant à un autre | `DateTimeRangeInput`, `DateTimeRangePanel` (`/datetime`) |
| Vues de jours avec événements | `Calendar`, `MiniCalendar` (`/calendar`) |

## Availability

Décrivez la disponibilité une fois et passez-la via `availability` ; Chrono grise les heures fermées dans le calendrier et bloque les mêmes heures dans chaque sélecteur. `blocked` l'emporte sur `open`, les règles s'exécutent dans le `timeZone` de la spécification, et `leadTime`, `cutoffTime` et `bookingWindow` limitent à quel point un choix peut être proche ou lointain.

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

| Option | Où | Rôle |
| --- | --- | --- |
| `availability` | Calendar et chaque partie date, time et datetime | Une spécification, un modèle compilé ou une fonction du contexte de glisser. |
| `backgrounds` | Calendar | `"unavailable"` (par défaut), `"available"`, `"both"` ou `false`. |
| `availabilityBlocksInteraction` | Calendar | `true` par défaut ; les sélections et déplacements sur des heures fermées sont invalides. |
| `getResourceAvailability` | Calendar | Horaires par ressource, pour les vues de ressources. |
| `getAvailabilityLabel` | Calendar | Le libellé d'une règle bloquée (le `reason` de la première règle par défaut). |

Chrono propose ; l'application décide. La disponibilité réelle (salles, personnel, stock) reste dans votre couche de données. Les cellules de mois reçoivent `data-unavailable` et `data-partially-available` ; les éléments d'arrière-plan sont `aria-hidden` et portent `data-status`, `data-rule-id` et les positions `--chrono-background-*`.

## Messages

Chaque nom accessible et mot d'état est un message. Passez `messages` avec n'importe laquelle de ces clés pour les remplacer (les autres clés conservent leur valeur anglaise par défaut). Les valeurs contenant des espaces réservés `{name}` doivent les conserver.

| Clé | Défaut |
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

| Attribut | Où | Rôle |
| --- | --- | --- |
| `data-chrono-calendar` | root | Marque la racine du calendrier. `data-view` et `data-layout` portent la vue et la disposition actives. |
| `data-today` | cells, headers | Le jour est aujourd'hui. `aria-current="date"` est aussi défini. |
| `data-selected`, `data-highlighted` | cells, headers | Défini depuis `selectedDate` et `highlightedDates`. |
| `data-outside-month`, `data-weekend`, `data-hidden` | cells | Le jour est hors du mois affiché, un week-end ou masqué via `hiddenDays`. |
| `data-focused` | cells, headers | Le jour avec tabindex itinérant. Stylez `:focus-visible` pour l'anneau de focus clavier. |
| `data-disabled` | cells, nav buttons | En dehors de `min` et `max`, ou la navigation ne peut pas aller plus loin. `aria-disabled` est aussi défini. |
| `data-marked`, `data-in-range` | Mini Calendar cells | Depuis `isMarked`, et dans la plage visible synchronisée. |
| `data-slot-start`, `data-working-hours` | time grid slots | L'heure de début du créneau, et s'il se trouve dans les heures ouvrées. |
| `data-chrono-key` | cells, headers | La date ISO de la cellule. Utile pour les tests et les écouteurs délégués. |

## Compatibility

**L'API publique** (à partir de 1.0) correspond à chaque export d'une entrée d'adaptateur, aux props et événements des composants, aux attributs `data-*` et rôles ARIA documentés, à chaque propriété personnalisée `--chrono-*`, au comportement clavier documenté et aux types de valeur. Les changements cassants ne sont publiés que dans les versions majeures, et renommer ou supprimer un attribut `data-*` ou une propriété personnalisée compte comme cassant. Une dépréciation est annoncée dans une version mineure avec un avertissement de développement et une note dans le README, puis supprimée au plus tôt dans la majeure suivante. Les détails internes du core, `src/shared/`, l'agencement des fichiers dans `dist` et le texte exact des avertissements de développement ne sont pas publics.

**Environnements pris en charge :** les deux dernières versions de Chrome, Edge, Firefox et Safari, ainsi que les versions actuelles d'iOS Safari et Android Chrome. React 18 et 19, Vue 3.5 et ultérieur, Svelte 5.

## Agent Skill

La [compétence Chrono Vanilla](https://github.com/zealakit/chrono/blob/main/skills/chrono-vanilla.md) couvre les étapes d'intégration pour les agents.

## License

MIT © Zealakit

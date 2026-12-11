# @zealakit/chrono-picker-vanilla

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Sélecteurs prêts à l'emploi de date, d'heure et de date-heure (avec variantes de plage) pour le DOM brut : un champ Chrono, un popover Overlay et un panneau Chrono, assemblés pour vous. Vous maîtrisez tout le style visuel.

Le sélecteur n'inclut aucun CSS et n'applique aucun style visuel. Les parties rendent vos propres éléments et classes ; l'état est exposé via des attributs `data-*` et ARIA. Il s'appuie uniquement sur les API publiques de Chrono et d'Overlay, vous pouvez donc toujours composer l'équivalent vous-même.

Pré-1.0 : l'API peut évoluer entre versions mineures.

> **Note**
> Ce paquet est optionnel. Il compose `@zealakit/chrono-vanilla` avec la primitive flottante du moteur ; aucun autre composant Chrono n'est requis.
>
> Chrono n'est pas une bibliothèque d'UI complète ni un design system. Pour une autre bibliothèque de popups, composez vous-même un champ et un panneau Chrono.

## Install

```bash
pnpm add @zealakit/chrono @zealakit/chrono-vanilla @zealakit/chrono-picker-vanilla @zealakit/ui-engine
```

Dépendances peer : `@zealakit/chrono-vanilla` et `@zealakit/ui-engine`. Les deux sont requises ; l'application choisit leurs versions.

Le sélecteur déclare lui-même le peer du moteur ; il n'importe que les entrées publiques du moteur (`/floating`, `/position`) et jamais un autre paquet de composants. Les identifiants générés utilisent le format `createId` du moteur (`zealakit-picker-N`).

## Picker

### Quick start

Placez un champ, un déclencheur et le popup dans une même racine. La racine détient la valeur et l'état d'ouverture ; les parties les lisent.

```html
<div data-chrono-picker="date">
  <div id="check-in" data-chrono-date-input data-locale="en-US"></div>
  <button data-trigger type="button">Open</button>
  <div data-content hidden>
    <div data-chrono-date-panel data-chrono-for="check-in"></div>
  </div>
</div>
```

```ts
import { initPickers } from "@zealakit/chrono-picker-vanilla";

const stop = initPickers();
```

### Parts

Chaque sélecteur possède les cinq mêmes parties, avec les mêmes props que la partie qu'il encapsule. Date, heure et date-heure ont chacun un sélecteur simple et un sélecteur de plage.

| Part | Wraps | Notes |
| --- | --- | --- |
| `Root` | state | Valeur et état d'ouverture, plus les options partagées par le champ et le panneau (`locale`, `timeZone`, `min`, `max`, `disabled`, `readOnly`, `now`). |
| `Input` | champ Chrono | Le champ. `Alt+ArrowDown` ouvre le popup ; la saisie ne l'ouvre jamais. |
| `Trigger` | déclencheur Overlay | Un bouton avec `aria-haspopup="dialog"` et `aria-expanded`. |
| `Content` | popup Overlay | `role="dialog"` avec un nom accessible ; contient le panneau. |
| `Panel` | panneau Chrono | Prend le focus à l'ouverture ; un choix valide et ferme. |

`createDatePicker(host, options)` et ses cinq équivalents (`createDateRangePicker`, `createTimePicker`, ...) construisent un sélecteur sur votre propre balisage ; `initPickers(root)` lit `data-chrono-picker="date|date-range|time|time-range|datetime|datetime-range"`. Les options sont `placement`, `offset`, `alignOffset`, `portal`, `defaultOpen`, `onOpenChange` et `onValueCommit` ; la forme déclarative lit `data-placement`, `data-offset`, `data-align-offset` et `data-portal`.

### Components

`DatePicker`, `DateRangePicker`, `TimePicker`, `TimeRangePicker`, `DateTimePicker` et `DateTimeRangePicker`.

### Root options

Les options de valeur sont transmises telles quelles à Chrono ; les options d'ouverture sont transmises à Overlay.

| Option | Type | Description |
| --- | --- | --- |
| `value`, `defaultValue` | la valeur Chrono | Contrôlée ou non contrôlée ; `null` est une vraie valeur. |
| `onValueChange` | `(value) => void` | Chaque changement, y compris une plage partielle. |
| `onValueCommit` | `(value) => void` | Un choix est complet ; le popup se ferme juste après. |
| `open`, `defaultOpen` | `boolean` | Visibilité contrôlée ou non contrôlée. |
| `onOpenChange` | `(open, reason) => void` | `reason` vaut `trigger`, `input-key`, `outside-press`, `escape` ou `commit`. |

### Behavior

L'ouverture place le focus dans le panneau. La fermeture après un choix ou Échap renvoie le focus vers ce qui a ouvert le popup (le déclencheur, ou le champ après `Alt+ArrowDown`). Le focus n'est pas piégé, et appuyer sur le champ ne ferme jamais le popup. Dans une plage, le premier Échap annule l'aperçu et le suivant ferme le popup. L'appui extérieur d'Overlay ne sait pas que le champ fait partie du sélecteur, donc le sélecteur en décide lui-même.

## Agent Skill

Le [skill Chrono Vanilla](https://github.com/zealakit/chrono/blob/main/skills/chrono-vanilla.md) couvre les étapes d'intégration pour les agents.

## License

MIT © Zealakit

# @zealakit/chrono-picker-svelte

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Sélecteurs prêts à l'emploi de date, d'heure et de date-heure (avec variantes de plage) pour Svelte : un champ Chrono, un popover Overlay et un panneau Chrono, déjà assemblés pour vous. Vous gardez la maîtrise du style visuel.

Le sélecteur ne fournit aucun CSS et n'applique aucun style visuel. Les parties rendent vos propres éléments et classes ; l'état est exposé via des attributs `data-*` et ARIA. Il repose uniquement sur les API publiques de Chrono et d'Overlay, vous pouvez donc toujours composer la même chose vous-même.

Pré-1.0 : l'API peut changer entre versions mineures.

> **Note**
> Ce paquet est optionnel. Il associe `@zealakit/chrono-svelte` à la primitive flottante du moteur ; aucun autre composant Chrono n'est requis.
>
> Chrono n'est pas une bibliothèque UI complète ni un système de design. Pour une autre bibliothèque de popups, assemblez vous-même un champ et un panneau Chrono.

## Install

```bash
pnpm add @zealakit/chrono @zealakit/chrono-svelte @zealakit/chrono-picker-svelte @zealakit/ui-engine
```

Peer dependencies : `@zealakit/chrono-svelte`, `@zealakit/ui-engine`, `svelte`. Ces dépendances peer sont requises ; l'application choisit leurs versions. Les identifiants générés utilisent le format `createId` du moteur (`zealakit-picker-N`).

Les adaptateurs et Overlay ont `@zealakit/ui-engine` en peer dependency ; une application utilisant le sélecteur l'installe une seule fois à une version qui satisfait les deux (la version moteur d'Overlay ou plus récente).

## Picker

### Quick start

Placez un champ, un déclencheur et le popup dans une même racine. La racine détient la valeur et l'état d'ouverture ; les parties les lisent.

```svelte
<script lang="ts">
  import {
    DatePickerContent,
    DatePickerInput,
    DatePickerRoot,
    DatePickerTrigger,
  } from "@zealakit/chrono-picker-svelte";
  let value = $state(null);
</script>

<DatePickerRoot bind:value>
  <DatePickerInput />
  <DatePickerTrigger>Open</DatePickerTrigger>
  <DatePickerContent />
</DatePickerRoot>
```

### Parts

Chaque sélecteur possède les mêmes cinq parties, avec les mêmes props que la partie qu'elles enveloppent. Date, heure et date-heure disposent chacun d'un sélecteur simple et d'un sélecteur de plage.

| Part | Enveloppe | Notes |
| --- | --- | --- |
| `Root` | state | Valeur et état d'ouverture, plus les options partagées par le champ et le panneau (`locale`, `timeZone`, `min`, `max`, `disabled`, `readOnly`, `now`). |
| `Input` | champ Chrono | Le champ. `Alt+ArrowDown` ouvre le popup ; la saisie ne l'ouvre jamais. |
| `Trigger` | déclencheur Overlay | Un bouton avec `aria-haspopup="dialog"` et `aria-expanded`. |
| `Content` | popup Overlay | `role="dialog"` avec un nom accessible ; contient le panneau. |
| `Panel` | panneau Chrono | Prend le focus à l'ouverture ; un choix valide et ferme. |

Les parties sont des exports nommés (`DatePickerRoot`, `DatePickerInput`, ...). Les props du popover (`placement`, `offset`, `portal`, `animation`) se placent sur la racine et atteignent Overlay, qui se positionne par rapport au déclencheur.

### Components

`DatePicker`, `DateRangePicker`, `TimePicker`, `TimeRangePicker`, `DateTimePicker` et `DateTimeRangePicker`.

### Root options

Les options de valeur passent à Chrono sans modification ; les options d'ouverture passent à Overlay.

| Option | Type | Description |
| --- | --- | --- |
| `value`, `defaultValue` | la valeur Chrono | Contrôlé ou non contrôlé ; `null` est une vraie valeur. |
| `onValueChange` | `(value) => void` | Chaque changement, y compris une plage partielle. |
| `onValueCommit` | `(value) => void` | Un choix est complet ; le popup se ferme juste après. |
| `open`, `defaultOpen` | `boolean` | Visibilité contrôlée ou non contrôlée. |
| `onOpenChange` | `(open, reason) => void` | `reason` vaut `trigger`, `input-key`, `outside-press`, `escape` ou `commit`. |

### Behavior

L'ouverture déplace le focus dans le panneau. La fermeture après un choix ou Escape renvoie le focus vers ce qui a ouvert le popup (le déclencheur, ou le champ après `Alt+ArrowDown`). Le focus n'est pas piégé, et appuyer sur le champ ne ferme jamais le popup. Dans une plage, le premier Escape annule l'aperçu et le suivant ferme le popup. La détection de clic extérieur d'Overlay ne sait pas que le champ fait partie du sélecteur, le sélecteur le décide donc lui-même.

## Agent Skill

La [compétence Chrono Svelte](https://github.com/zealakit/chrono/blob/main/skills/chrono-svelte.md) couvre les étapes d'intégration pour les agents.

## License

MIT © Zealakit

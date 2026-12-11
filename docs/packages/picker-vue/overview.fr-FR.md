# @zealakit/chrono-picker-vue

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Sélecteurs prêts à l'emploi de date, d'heure et de date-heure (avec variantes de plage) pour Vue : un champ Chrono, un popover Overlay et un panneau Chrono, assemblés pour vous. Vous gardez la maîtrise totale du style visuel.

Le sélecteur ne fournit aucun CSS et ne définit aucun style visuel. Les parties rendent vos propres éléments et classes ; l'état est exposé via des attributs `data-*` et ARIA. Il repose uniquement sur les API publiques de Chrono et d'Overlay, vous pouvez donc toujours composer la même chose vous-même.

Pré-1.0 : l'API peut évoluer entre les versions mineures.

> **Note**
> Ce paquet est optionnel. Il assemble `@zealakit/chrono-vue` avec la primitive flottante du moteur ; aucun autre composant Chrono n'est requis.
>
> Chrono n'est pas une bibliothèque d'interface complète ni un design system. Pour une autre bibliothèque de fenêtres surgissantes, composez vous-même un champ et un panneau Chrono.

## Install

```bash
pnpm add @zealakit/chrono @zealakit/chrono-vue @zealakit/chrono-picker-vue @zealakit/ui-engine
```

Dépendances peer : `@zealakit/chrono-vue`, `@zealakit/ui-engine`, `vue`. Ces dépendances peer sont requises ; l'application choisit leurs versions. Les identifiants générés utilisent le format `createId` du moteur (`zealakit-picker-N`).

Les adaptateurs et Overlay ont `@zealakit/ui-engine` en dépendance peer ; une application utilisant le sélecteur l'installe une seule fois à une version qui satisfait les deux (la version moteur d'Overlay ou plus récente).

## Picker

### Quick start

Placez un champ, un déclencheur et la fenêtre surgissante dans une même racine. La racine détient la valeur et l'état d'ouverture ; les parties les lisent.

```vue
<script setup lang="ts">
import { DatePicker } from "@zealakit/chrono-picker-vue";
</script>

<template>
  <DatePicker.Root v-model:value="value">
    <DatePicker.Input />
    <DatePicker.Trigger>Open</DatePicker.Trigger>
    <DatePicker.Content />
  </DatePicker.Root>
</template>
```

### Parts

Chaque sélecteur possède les cinq mêmes parties, avec les mêmes props que la partie qu'elles enveloppent. Date, heure et date-heure disposent chacun d'un sélecteur simple et d'un sélecteur de plage.

| Part | Enveloppe | Notes |
| --- | --- | --- |
| `Root` | state | Valeur et état d'ouverture, ainsi que les options partagées par le champ et le panneau (`locale`, `timeZone`, `min`, `max`, `disabled`, `readOnly`, `now`). |
| `Input` | champ Chrono | Le champ de saisie. `Alt+ArrowDown` ouvre la fenêtre surgissante ; la saisie clavier ne l'ouvre jamais. |
| `Trigger` | déclencheur Overlay | Un bouton avec `aria-haspopup="dialog"` et `aria-expanded`. |
| `Content` | popup Overlay | `role="dialog"` avec un nom accessible ; contient le panneau. |
| `Panel` | panneau Chrono | Prend le focus à l'ouverture ; une sélection valide et ferme. |

En React et Vue, chaque partie est aussi un export nommé (`DatePickerRoot`, `DatePickerInput`, ...). Les props de positionnement (`placement`, `offset`, `portal`, `animation`) se placent sur `Root` et atteignent le popover d'Overlay, qui se positionne par rapport au déclencheur.

### Components

`DatePicker`, `DateRangePicker`, `TimePicker`, `TimeRangePicker`, `DateTimePicker` et `DateTimeRangePicker`.

### Root options

Les options de valeur sont transmises à Chrono sans modification ; les options d'ouverture sont transmises à Overlay.

| Option | Type | Description |
| --- | --- | --- |
| `value`, `defaultValue` | la valeur Chrono | Contrôlé ou non contrôlé ; `null` est une vraie valeur. |
| `onValueChange` | `(value) => void` | Chaque changement, y compris une plage partielle. |
| `onValueCommit` | `(value) => void` | Un choix est complet ; la fenêtre surgissante se ferme juste après. |
| `open`, `defaultOpen` | `boolean` | Visibilité contrôlée ou non contrôlée. |
| `onOpenChange` | `(open, reason) => void` | `reason` vaut `trigger`, `input-key`, `outside-press`, `escape` ou `commit`. |

### Behavior

L'ouverture déplace le focus dans le panneau. La fermeture après une sélection ou Escape rend le focus à ce qui a ouvert la fenêtre surgissante (le déclencheur, ou le champ après `Alt+ArrowDown`). Le focus n'est pas piégé, et appuyer sur le champ ne ferme jamais la fenêtre surgissante. Dans une plage, le premier Escape annule l'aperçu et le suivant ferme la fenêtre surgissante. La détection d'appui extérieur d'Overlay ne sait pas que le champ fait partie du sélecteur, donc le sélecteur en décide lui-même.

## Agent Skill

La [skill Chrono Vue](https://github.com/zealakit/chrono/blob/main/skills/chrono-vue.md) couvre les étapes d'intégration pour les agents.

## License

MIT © Zealakit

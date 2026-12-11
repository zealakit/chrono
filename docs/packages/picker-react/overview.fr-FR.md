# @zealakit/chrono-picker-react

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Sélecteurs prêts à l'emploi de date, d'heure et de date-heure (avec variantes de plage) pour React : un champ Chrono, un popover Overlay et un panneau Chrono, assemblés pour vous. Vous maîtrisez tout le style visuel.

Le sélecteur n'inclut aucun CSS et n'applique aucun style visuel. Les parties rendent vos propres éléments et classes ; l'état est exposé via des attributs `data-*` et ARIA. Il s'appuie uniquement sur les API publiques de Chrono et d'Overlay, vous pouvez donc toujours composer l'équivalent vous-même.

Pré-1.0 : l'API peut évoluer entre versions mineures.

> **Note**
> Ce paquet est optionnel. Il compose `@zealakit/chrono-react` avec la primitive flottante du moteur ; aucun autre composant Chrono n'est requis.
>
> Chrono n'est pas une bibliothèque d'UI complète ni un design system. Pour une autre bibliothèque de popups, composez vous-même un champ et un panneau Chrono.

## Install

```bash
pnpm add @zealakit/chrono @zealakit/chrono-react @zealakit/chrono-picker-react @zealakit/ui-engine
```

Dépendances peer : `@zealakit/chrono-react`, `@zealakit/ui-engine`, `react` et `react-dom`. Elles sont requises ; l'application choisit leurs versions. Les identifiants générés utilisent le format `createId` du moteur (`zealakit-picker-N`).

Les adaptateurs et Overlay déclarent `@zealakit/ui-engine` en dépendance peer ; une application avec sélecteur l'installe une seule fois à une version qui satisfait les deux (la version moteur d'Overlay ou plus récente).

## Picker

### Quick start

Placez un champ, un déclencheur et le popup dans une même racine. La racine détient la valeur et l'état d'ouverture ; les parties les lisent.

```tsx
import { DatePicker } from "@zealakit/chrono-picker-react";

export function CheckIn() {
  const [value, setValue] = useState<DateValue>(null);
  return (
    <DatePicker.Root value={value} onValueChange={setValue}>
      <DatePicker.Input />
      <DatePicker.Trigger>Open</DatePicker.Trigger>
      <DatePicker.Content />
    </DatePicker.Root>
  );
}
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

Dans React et Vue, chaque partie est aussi un export nommé (`DatePickerRoot`, `DatePickerInput`, ...). `Content` accepte les props de positionnement d'Overlay (`side`, `align`, `sideOffset`, `portal`, `animation`) et s'ancre sur le champ.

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

Le [skill Chrono React](https://github.com/zealakit/chrono/blob/main/skills/chrono-react.md) couvre les étapes d'intégration pour les agents.

## License

MIT © Zealakit

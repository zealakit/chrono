# @zealakit/chrono

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Noyau headless indépendant du framework de calendrier et de date/heure pour Zealakit Chrono. Installez-le seul pour un usage headless, ou avec un adaptateur de framework (`@zealakit/chrono-react`, `@zealakit/chrono-vue`, `@zealakit/chrono-svelte`, `@zealakit/chrono-vanilla`).

Core ne rend rien, n'inclut aucun CSS et n'a aucune dépendance d'exécution.

> **Note**
> Chrono est un ensemble ciblé et headless de vues Calendar et, dans les versions ultérieures, de composants Date, Time et DateTime. Il n'inclut aucun CSS et ne rend aucun balisage stylisé, vous gardez donc un contrôle total sur le rendu visuel. La version 0.2.0 inclut les vues Calendar et le Mini Calendar. Les événements ainsi que les champs et panneaux de date et d'heure ne sont pas encore implémentés.
>
> Chrono n'est pas une bibliothèque d'UI complète ni un design system, et il n'inclut aucun code de popup, d'overlay ou de positionnement. Placez ses panneaux dans votre propre popup lorsque vous en avez besoin.

## Install

```bash
pnpm add @zealakit/chrono @zealakit/ui-engine
```

Core déclare `@zealakit/ui-engine` (`^1.0.0-beta.3`) en dépendance peer.

## Public API

Core expose l'entrée `.` (une réexportation de chaque domaine), `./foundation` et `./calendar`. Le domaine Calendar n'importe que foundation. Les adaptateurs importent les sous-chemins correspondants.

| Module | Folder | Contents |
| --- | --- | --- |
| `values` | `foundation/values/` | `PlainDate`, `PlainTime`, `PlainDateTime`, `ZonedDateTime` ; arithmétique epoch-day, calculs, bornes, comparaison, ISO 8601, conversion `Date`, `today()` et `nowZoned()`. |
| `locale` | `foundation/locale/` | Enveloppes `Intl` : informations de semaine avec table de repli CLDR, noms des mois et des jours, cycle horaire, sens du texte, formatage, ordre des parties de date. |
| `constraints` | `foundation/constraints/` | `getDateStatus`, `getTimeStatus`, `snapTime`, `checkDateRange`, `checkTimeRange`, `createAvailability`. |
| `ranges` | `foundation/ranges/` | Plages de dates inclusives, intervalles semi-ouverts, `splitIntervalByDay`. |
| `grid` | `foundation/grid/` | `getMonthGrid`, `getMonths`, `getYearGrid`, `getDecadeGrid`, `getWeekdayHeaders`, `getTimeAxis`. |
| `a11y` | `foundation/a11y/` | `nextFocusedDate` pure, libellés de date et d'heure, messages anglais par défaut. |
| `store` | `foundation/store/` | `createStore`, `createControllable`, `getGlobalState`, `isBrowser`. |
| `calendar` | `calendar/` | Définitions de vues, fonctions de plage, navigation et titre, dispositions mois, grille horaire, liste et Mini Calendar, `createCalendarController`, `createMiniCalendarController`. |

## Conventions

- Les mois commencent à 1 et le lundi vaut 1. Les règles de semaine proviennent d'`Intl` avec un repli intégré.
- Les valeurs sont des objets simples figés manipulés par des fonctions libres. Il n'y a aucune classe.
- Les plages de dates sont inclusives. Les intervalles date-heure sont semi-ouverts.
- Aucune fonction de `values/` n'utilise le fuseau horaire de l'hôte. Passez `timeZone`, `now` et `locale` explicitement, en particulier pour le SSR.
- Seuls les mots d'état anglais sont fournis (`today`, `selected`, ...). Les applications traduisent en passant `messages`.
- `pnpm check:domains` vérifie quel dossier peut importer quel dossier. La suite de tests de core s'exécute une fois par fuseau horaire et nécessite ICU complet.

## License

MIT © Zealakit

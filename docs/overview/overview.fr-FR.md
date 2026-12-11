# Zealakit Chrono

[English](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Composants headless de calendrier et de date/heure pour créer des expériences de planification et de sélection de dates entièrement personnalisables en Vanilla TypeScript, React, Vue et Svelte.

- **Domaines indépendants** — Calendar, Date, Time et DateTime, chacun utilisable séparément.
- **Core (`@zealakit/chrono`)** — noyau partagé indépendant du framework pour la logique date/heure, publié sur npm et utilisable directement en mode headless.
- **Adaptateurs** — un paquet par framework, chacun doté d'une entrée racine et d'un sous-chemin par domaine.

Chrono est une infrastructure d'UI. Il propose des modifications telles qu'une plage sélectionnée ou un événement déplacé ; il ne persiste, ne récupère ni n'applique jamais de règles métier, et n'inclut ni styles ni thèmes.

> **Note**
> Chrono est un ensemble ciblé et headless de vues Calendar et de composants Date, Time et DateTime. Il n'inclut aucun CSS et ne rend aucun balisage stylisé, vous gardez donc un contrôle total sur le rendu visuel. La version 1.0.0-beta.4 ajoute les événements récurrents sous forme de pack optionnel (règles RFC 5545, exceptions, surcharges et assistants d'application this/following/all), les vues de ressources et l'édition par glisser-déposer. Un modèle unique de disponibilité (horaires d'ouverture, pauses déjeuner, jours fériés, délai de prévenance) grise le calendrier et bloque les mêmes créneaux dans chaque sélecteur. La nouvelle entrée `/date` ajoute des champs et panneaux de date ; `/time` ajoute des champs et panneaux d'heure ; `/datetime` les compose.
>
> Chrono n'est pas une bibliothèque d'UI complète ni un design system : `@zealakit/chrono` et les adaptateurs de framework n'incluent aucun code de popup, d'overlay ou de positionnement. Placez leurs panneaux dans votre propre popup si besoin, ou utilisez les paquets optionnels `@zealakit/chrono-picker-*` construits sur `@zealakit/ui-engine`.

## Packages

| Package | Framework/Runtime | Documentation |
| --- | --- | --- |
| `@zealakit/chrono` | Indépendant du framework — 1.0.0-beta.4 — Noyau headless date/heure | [Vue d'ensemble](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.fr-FR.md) |
| `@zealakit/chrono-vanilla` | Vanilla JS / TS — 1.0.0-beta.4 — Vues de calendrier et événements | [Vue d'ensemble](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.fr-FR.md) |
| `@zealakit/chrono-react` | React 18 / 19 — 1.0.0-beta.4 — Vues de calendrier et événements | [Vue d'ensemble](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.fr-FR.md) |
| `@zealakit/chrono-vue` | Vue 3.5+ — 1.0.0-beta.4 — Vues de calendrier et événements | [Vue d'ensemble](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.fr-FR.md) |
| `@zealakit/chrono-svelte` | Svelte 5.20+ — 1.0.0-beta.4 — Vues de calendrier et événements | [Vue d'ensemble](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.fr-FR.md) |
| `@zealakit/chrono-picker-vanilla` | Vanilla JS / TS — 1.0.0-beta.4 — Sélecteurs de date, d'heure et de date-heure (optionnel, nécessite @zealakit/ui-engine) | [Vue d'ensemble](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.fr-FR.md) |
| `@zealakit/chrono-picker-react` | React 18 / 19 — 1.0.0-beta.4 — Sélecteurs de date, d'heure et de date-heure (optionnel, nécessite @zealakit/ui-engine) | [Vue d'ensemble](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.fr-FR.md) |
| `@zealakit/chrono-picker-vue` | Vue 3.5+ — 1.0.0-beta.4 — Sélecteurs de date, d'heure et de date-heure (optionnel, nécessite @zealakit/ui-engine) | [Vue d'ensemble](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.fr-FR.md) |
| `@zealakit/chrono-picker-svelte` | Svelte 5.20+ — 1.0.0-beta.4 — Sélecteurs de date, d'heure et de date-heure (optionnel, nécessite @zealakit/ui-engine) | [Vue d'ensemble](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.fr-FR.md) |

Installez `@zealakit/chrono`, l'adaptateur de votre framework et `@zealakit/ui-engine` (ou uniquement `@zealakit/chrono` et `@zealakit/ui-engine` pour un usage headless). L'API peut évoluer entre versions mineures jusqu'à la 1.0.

## Installation

```bash
# Headless core only
pnpm add @zealakit/chrono @zealakit/ui-engine

# With a framework adapter
pnpm add @zealakit/chrono @zealakit/chrono-vanilla @zealakit/ui-engine
pnpm add @zealakit/chrono @zealakit/chrono-react @zealakit/ui-engine
pnpm add @zealakit/chrono @zealakit/chrono-vue @zealakit/ui-engine
pnpm add @zealakit/chrono @zealakit/chrono-svelte @zealakit/ui-engine

# or npm, yarn, ...
```

Chaque adaptateur déclare `@zealakit/ui-engine` en dépendance peer. Les paquets optionnels de sélecteurs déclarent aussi directement `@zealakit/ui-engine` en dépendance peer (sans `@zealakit/overlay`) ; installez le moteur une seule fois.

## Available now

- **Vues de calendrier** — mois, semaine, semaine ouvrée, jour, agenda, multi-mois et vues personnalisées, avec navigation, en-têtes, numéros de semaine et support clavier.
- **Mini Calendar** — calendrier mensuel synchronisé avec le principal qui marque les jours de votre choix.
- **Événements** — mise en page dans chaque vue (couloirs mensuels, colonnes de grille horaire, ligne toute la journée et agenda), débordement « +N more », indicateur de l'heure actuelle, focus clavier sur les événements et création de plage.
- **Édition** — glisser, déposer et redimensionner dans la vue mois, la grille horaire et la ligne toute la journée ; Chrono propose la modification et votre application l'enregistre.
- **Vues de ressources** — le pack optionnel `resourceViews` : grilles horaires et chronologies de ressources, groupes, repli et zoom.
- **Événements récurrents** — le pack optionnel `recurrence` : sous-ensemble RFC 5545, EXDATE/RDATE, surcharges, assistants d'application selon la portée et expansion côté serveur.
- **Champs et panneaux de date** — `DateInput` et `DateRangeInput` segmentés ou texte, `DatePanel`, `DateRangePanel` et `MultiDatePanel`, préréglages de plage, valeurs de formulaire masquées et support clavier, sans popup intégré.
- **Champs et panneaux d'heure** — `TimeInput` et `TimeRangeInput` segmentés ou texte, `TimePanel` et `TimeRangePanel` en colonnes ou liste de créneaux, 12/24 heures, pas en minutes, plages nocturnes et valeurs de formulaire masquées, sans date ni popup.
- **Champs et panneaux de date-heure** — `DateTimeInput` et `DateTimeRangeInput`, `DateTimePanel` et `DateTimeRangePanel` combinant les parties Date et Time, avec fuseaux horaires, gestion de l'heure d'été, `disablePast` et une règle de validation unique.
- **Disponibilité** — un modèle de règles `open`/`blocked` avec règles par ressource, fuseaux horaires, délai de prévenance, heures limites et fenêtres de réservation, partagé entre les arrière-plans du calendrier, le blocage de sélection et chaque sélecteur.

Pas encore disponible : interface d'édition de récurrence, descriptions de récurrence en langage naturel, déplacement d'événements entre ressources et modèle clavier treegrid. Ces fonctionnalités arriveront dans de prochaines versions.

## Examples

Le dossier [`examples/`](https://github.com/zealakit/chrono/blob/main/examples) contient des projets d'intégration pour Vanilla, React, Vue, Svelte et Next.js : une interface de type Outlook en CSS pur. Ils importent les paquets compilés du workspace, compilez donc d'abord. Les exemples Vanilla, React, Vue et Svelte montrent aussi les sélecteurs de date et de plage de dates de `@zealakit/chrono-picker-<fw>`.

```bash
pnpm install
pnpm build
pnpm dev:vanilla   # or dev:react, dev:vue, dev:svelte, dev:nextjs
```

## Compatibility

**API publique** (à partir de la 1.0) : chaque export d'une entrée d'adaptateur, les props et événements de composants, les attributs `data-*` et rôles ARIA documentés, chaque propriété personnalisée `--chrono-*`, le comportement clavier documenté et les types de valeurs. Les changements cassants ne sont livrés que dans les versions majeures, et renommer ou supprimer un attribut `data-*` ou une propriété personnalisée compte comme cassant. Une dépréciation est annoncée dans une version mineure avec un avertissement de développement et une note dans le README, puis supprimée au plus tôt dans la majeure suivante. Les éléments internes du core, `src/shared/`, l'agencement des fichiers dans `dist` et le texte exact des avertissements de développement ne sont pas publics.

**Environnements pris en charge :** les deux dernières versions de Chrome, Edge, Firefox et Safari, ainsi que les versions actuelles d'iOS Safari et d'Android Chrome. React 18 et 19, Vue 3.5 et ultérieur, Svelte 5.

## Agent Skills

Ajoutez le skill d'intégration correspondant à votre framework dans le dossier skills de votre agent :

- [Chrono React](https://github.com/zealakit/chrono/blob/main/skills/chrono-react.md) — Composants, état contrôlé, hooks de style et Server Components.
- [Chrono Vue](https://github.com/zealakit/chrono/blob/main/skills/chrono-vue.md) — Composants, état v-model et notes Nuxt.
- [Chrono Svelte](https://github.com/zealakit/chrono/blob/main/skills/chrono-svelte.md) — Composants, snippets, état lié et notes SvelteKit.
- [Chrono Vanilla](https://github.com/zealakit/chrono/blob/main/skills/chrono-vanilla.md) — Contrôleurs, écouteurs délégués et cycle de vie.

## License

MIT © Zealakit

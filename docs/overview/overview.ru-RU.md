# Zealakit Chrono

[English](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Headless-компоненты календаря и даты/времени для создания полностью настраиваемых интерфейсов планирования и выбора дат на Vanilla TypeScript, React, Vue и Svelte.

- **Независимые домены** — Calendar, Date, Time и DateTime, каждый можно использовать отдельно.
- **Core (`@zealakit/chrono`)** — общее независимое от фреймворка ядро логики даты и времени, опубликованное в npm и пригодное для самостоятельного headless-использования.
- **Адаптеры** — по одному пакету на фреймворк, каждый с корневой точкой входа и подпутём для каждого домена.

Chrono — это UI-инфраструктура. Она предлагает изменения, например выбранный диапазон или перемещённое событие; она никогда не сохраняет данные, не выполняет запросы и не применяет бизнес-правила, а также не поставляется со стилями или темами.

> **Note**
> Chrono — это специализированный headless-набор представлений Calendar и компонентов Date, Time и DateTime. Он не содержит CSS и не рендерит стилизованную разметку, поэтому вы полностью контролируете внешний вид. Выпуск 1.0.0-beta.4 добавляет повторяющиеся события в виде опционального пакета (правила RFC 5545, исключения, переопределения и вспомогательные функции this/following/all), представления ресурсов и редактирование перетаскиванием. Единая модель доступности (часы работы, обеденные перерывы, праздники, время упреждения) затеняет календарь и блокирует те же интервалы в каждом picker. Новая точка входа `/date` добавляет поля ввода и панели даты; `/time` — поля ввода и панели времени; `/datetime` объединяет их.
>
> Chrono не является полноценной UI-библиотекой или дизайн-системой: `@zealakit/chrono` и адаптеры фреймворков не содержат кода всплывающих окон, overlay или позиционирования. Размещайте их панели внутри собственного всплывающего окна или используйте опциональные пакеты `@zealakit/chrono-picker-*` на базе `@zealakit/ui-engine`.

## Packages

| Package | Framework/Runtime | Documentation |
| --- | --- | --- |
| `@zealakit/chrono` | Независимо от фреймворка — 1.0.0-beta.4 — Headless-ядро даты и времени | [Обзор](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.ru-RU.md) |
| `@zealakit/chrono-vanilla` | Vanilla JS / TS — 1.0.0-beta.4 — Представления календаря и события | [Обзор](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.ru-RU.md) |
| `@zealakit/chrono-react` | React 18 / 19 — 1.0.0-beta.4 — Представления календаря и события | [Обзор](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.ru-RU.md) |
| `@zealakit/chrono-vue` | Vue 3.5+ — 1.0.0-beta.4 — Представления календаря и события | [Обзор](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.ru-RU.md) |
| `@zealakit/chrono-svelte` | Svelte 5.20+ — 1.0.0-beta.4 — Представления календаря и события | [Обзор](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.ru-RU.md) |
| `@zealakit/chrono-picker-vanilla` | Vanilla JS / TS — 1.0.0-beta.4 — Селекторы даты, времени и даты/времени (опционально, нужен @zealakit/ui-engine) | [Обзор](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.ru-RU.md) |
| `@zealakit/chrono-picker-react` | React 18 / 19 — 1.0.0-beta.4 — Селекторы даты, времени и даты/времени (опционально, нужен @zealakit/ui-engine) | [Обзор](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.ru-RU.md) |
| `@zealakit/chrono-picker-vue` | Vue 3.5+ — 1.0.0-beta.4 — Селекторы даты, времени и даты/времени (опционально, нужен @zealakit/ui-engine) | [Обзор](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.ru-RU.md) |
| `@zealakit/chrono-picker-svelte` | Svelte 5.20+ — 1.0.0-beta.4 — Селекторы даты, времени и даты/времени (опционально, нужен @zealakit/ui-engine) | [Обзор](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.ru-RU.md) |

Установите `@zealakit/chrono`, адаптер для вашего фреймворка и `@zealakit/ui-engine` (или только `@zealakit/chrono` и `@zealakit/ui-engine` для headless-использования). До версии 1.0 API может меняться между минорными выпусками.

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

Каждый адаптер имеет peer-зависимость от `@zealakit/ui-engine`. Опциональные пакеты picker также имеют прямую peer-зависимость от `@zealakit/ui-engine` (`@zealakit/overlay` не требуется); установите движок один раз.

## Available now

- **Представления календаря** — месяц, неделя, рабочая неделя, день, повестка (agenda), несколько месяцев и пользовательские представления с навигацией, заголовками, номерами недель и поддержкой клавиатуры.
- **Mini Calendar** — месячный календарь, синхронизируемый с основным и отмечающий выбранные вами дни.
- **События** — раскладка в каждом представлении (дорожки месяца, столбцы сетки времени, строка всего дня и повестка), переполнение «+N more», индикатор текущего времени, фокус с клавиатуры на событиях и создание диапазона.
- **Редактирование** — перетаскивание и изменение размера в представлении месяца, сетке времени и строке всего дня; Chrono предлагает изменение, а ваше приложение сохраняет его.
- **Представления ресурсов** — опциональный пакет `resourceViews`: временные сетки и таймлайны ресурсов, группы, сворачивание и масштабирование.
- **Повторяющиеся события** — опциональный пакет `recurrence`: подмножество RFC 5545, EXDATE/RDATE, переопределения, вспомогательные функции применения с учётом области и серверное развёртывание.
- **Поля ввода и панели даты** — сегментированные или текстовые `DateInput` и `DateRangeInput`, `DatePanel`, `DateRangePanel` и `MultiDatePanel`, пресеты диапазонов, скрытые значения формы и поддержка клавиатуры без собственного всплывающего окна.
- **Поля ввода и панели времени** — сегментированные или текстовые `TimeInput` и `TimeRangeInput`, колоночные или списочные `TimePanel` и `TimeRangePanel`, 12/24-часовой формат, шаг минут, ночные диапазоны и скрытые значения формы без даты и без всплывающего окна.
- **Поля ввода и панели даты-времени** — `DateTimeInput` и `DateTimeRangeInput`, `DateTimePanel` и `DateTimeRangePanel`, объединяющие части Date и Time с поддержкой часовых поясов, переходов на летнее время, `disablePast` и единым правилом фиксации.
- **Доступность интервалов** — единая модель правил `open`/`blocked` с правилами по ресурсам, часовыми поясами, временем упреждения, отсечками и окнами бронирования, общая для фона календаря, блокировки выбора и каждого picker.

Пока нет: UI редактирования повторений, описаний повторений на естественном языке, перемещения событий между ресурсами и клавиатурной модели treegrid. Они появятся в следующих выпусках.

## Examples

Каталог [`examples/`](https://github.com/zealakit/chrono/blob/main/examples) содержит проекты интеграции для Vanilla, React, Vue, Svelte и Next.js: интерфейс в стиле Outlook на чистом CSS. Они импортируют скомпилированные пакеты рабочей области, поэтому сначала выполните сборку. Примеры Vanilla, React, Vue и Svelte также показывают селекторы даты и диапазона дат из `@zealakit/chrono-picker-<fw>`.

```bash
pnpm install
pnpm build
pnpm dev:vanilla   # or dev:react, dev:vue, dev:svelte, dev:nextjs
```

## Compatibility

**Публичный API** (начиная с 1.0) включает все экспорты точки входа адаптера, props и события компонентов, документированные атрибуты `data-*` и роли ARIA, все пользовательские свойства `--chrono-*`, документированное поведение клавиатуры и типы значений. Ломающие изменения выходят только в мажорных версиях, а переименование или удаление атрибута `data-*` либо пользовательского свойства считается ломающим изменением. Об устаревании объявляется в минорном выпуске с предупреждением в режиме разработки и примечанием в README, а удаление происходит не ранее следующего мажорного выпуска. Внутренняя реализация core, `src/shared/`, структура файлов в `dist` и точный текст предупреждений разработки не являются публичными.

**Поддерживаемые среды:** две последние версии Chrome, Edge, Firefox и Safari, а также актуальные iOS Safari и Android Chrome. React 18 и 19, Vue 3.5 и выше, Svelte 5.

## Agent Skills

Добавьте навык интеграции для вашего фреймворка в каталог навыков агента:

- [Chrono React](https://github.com/zealakit/chrono/blob/main/skills/chrono-react.md) — Компоненты, управляемое состояние, хуки стилизации и Server Components.
- [Chrono Vue](https://github.com/zealakit/chrono/blob/main/skills/chrono-vue.md) — Компоненты, состояние v-model и заметки по Nuxt.
- [Chrono Svelte](https://github.com/zealakit/chrono/blob/main/skills/chrono-svelte.md) — Компоненты, сниппеты, привязанное состояние и заметки по SvelteKit.
- [Chrono Vanilla](https://github.com/zealakit/chrono/blob/main/skills/chrono-vanilla.md) — Контроллеры, делегированные слушатели и жизненный цикл.

## License

MIT © Zealakit

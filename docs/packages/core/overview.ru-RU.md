# @zealakit/chrono

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Независимое от фреймворка headless-ядро календаря и даты/времени для Zealakit Chrono. Устанавливается отдельно для headless-использования или вместе с адаптером фреймворка (`@zealakit/chrono-react`, `@zealakit/chrono-vue`, `@zealakit/chrono-svelte`, `@zealakit/chrono-vanilla`).

Core ничего не рендерит, не поставляет CSS и не имеет зависимостей времени выполнения.

> **Note**
> Chrono — это специализированный headless-набор представлений Calendar, а в последующих выпусках — компонентов Date, Time и DateTime. Он не содержит CSS и не рендерит стилизованную разметку, поэтому вы полностью контролируете внешний вид. Выпуск 0.2.0 включает представления Calendar и Mini Calendar. События, поля ввода и панели даты и времени пока не реализованы.
>
> Chrono не является полноценной UI-библиотекой или дизайн-системой и не содержит кода всплывающих окон, overlay или позиционирования. Размещайте его панели внутри собственного всплывающего окна, когда оно нужно.

## Install

```bash
pnpm add @zealakit/chrono @zealakit/ui-engine
```

Core имеет peer-зависимость от `@zealakit/ui-engine` (`^1.0.0-beta.3`).

## Public API

Core предоставляет точку входа `.` (реэкспорт всех доменов), `./foundation` и `./calendar`. Домен Calendar импортирует только foundation. Адаптеры импортируют соответствующие подпути.

| Module | Folder | Contents |
| --- | --- | --- |
| `values` | `foundation/values/` | `PlainDate`, `PlainTime`, `PlainDateTime`, `ZonedDateTime`; вычисления epoch-day, арифметика, границы, сравнение, ISO 8601, преобразование `Date`, `today()` и `nowZoned()`. |
| `locale` | `foundation/locale/` | Обёртки `Intl`: информация о неделе с резервной таблицей CLDR, названия месяцев и дней недели, часовой цикл, направление текста, форматирование, порядок частей даты. |
| `constraints` | `foundation/constraints/` | `getDateStatus`, `getTimeStatus`, `snapTime`, `checkDateRange`, `checkTimeRange`, `createAvailability`. |
| `ranges` | `foundation/ranges/` | Включённые диапазоны дат, полуоткрытые интервалы, `splitIntervalByDay`. |
| `grid` | `foundation/grid/` | `getMonthGrid`, `getMonths`, `getYearGrid`, `getDecadeGrid`, `getWeekdayHeaders`, `getTimeAxis`. |
| `a11y` | `foundation/a11y/` | Чистая `nextFocusedDate`, метки даты и времени, стандартные сообщения на английском. |
| `store` | `foundation/store/` | `createStore`, `createControllable`, `getGlobalState`, `isBrowser`. |
| `calendar` | `calendar/` | Определения представлений, функции диапазонов, навигации и заголовков, раскладки месяца, временной сетки, списка и Mini Calendar, `createCalendarController`, `createMiniCalendarController`. |

## Conventions

- Месяцы нумеруются с 1, понедельник — 1. Правила недели берутся из `Intl` со встроенным резервным вариантом.
- Значения — замороженные простые объекты, обрабатываемые свободными функциями. Классов нет.
- Диапазоны дат включительные. Интервалы даты и времени — полуоткрытые.
- Ни одна функция в `values/` не использует часовой пояс хоста. Передавайте `timeZone`, `now` и `locale` явно, особенно для SSR.
- Поставляются только английские слова состояний (`today`, `selected`, ...). Приложения переводят их, передавая `messages`.
- `pnpm check:domains` проверяет, какой каталог может импортировать какой. Набор тестов core запускается один раз на каждый часовой пояс и требует полный ICU.

## License

MIT © Zealakit

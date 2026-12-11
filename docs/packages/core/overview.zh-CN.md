# @zealakit/chrono

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

与框架无关的无样式（headless）日历与日期/时间内核。可单独安装以无头方式使用，也可配合对应框架的适配器（`@zealakit/chrono-react`、`@zealakit/chrono-vue`、`@zealakit/chrono-svelte`、`@zealakit/chrono-vanilla`）一起使用。

Core 不渲染任何内容，不附带 CSS，也没有运行时依赖。

> **Note**
> Chrono 是一组专注的 headless 日历视图，后续版本还会加入 Date、Time 和 DateTime 组件。它不附带任何 CSS，也不渲染带样式的标记，视觉完全由你掌控。0.2.0 版本包含日历视图和 Mini Calendar。事件、日期和时间的输入框与面板尚未实现。
>
> Chrono 不是完整的 UI 库或设计系统，也不包含弹出层、overlay 或定位代码。需要弹出层时，请把 Chrono 的面板放进你自己的弹出层中。

## Install

```bash
pnpm add @zealakit/chrono @zealakit/ui-engine
```

Core 将 `@zealakit/ui-engine`（`^1.0.0-beta.2`）作为 peer 依赖。

## Public API

Core 提供 `.` 入口（重新导出所有领域）、`./foundation` 和 `./calendar`。Calendar 领域只导入 foundation。适配器导入对应的子路径。

| Module | Folder | Contents |
| --- | --- | --- |
| `values` | `foundation/values/` | `PlainDate`、`PlainTime`、`PlainDateTime`、`ZonedDateTime`；epoch-day 运算、加减、边界、比较、ISO 8601、`Date` 转换、`today()` 与 `nowZoned()`。 |
| `locale` | `foundation/locale/` | `Intl` 封装：带 CLDR 回退表的周信息、月份与星期名称、小时制、文字方向、格式化、日期部分顺序。 |
| `constraints` | `foundation/constraints/` | `getDateStatus`, `getTimeStatus`, `snapTime`, `checkDateRange`, `checkTimeRange`, `createAvailability`. |
| `ranges` | `foundation/ranges/` | 闭区间日期范围、半开区间、`splitIntervalByDay`。 |
| `grid` | `foundation/grid/` | `getMonthGrid`, `getMonths`, `getYearGrid`, `getDecadeGrid`, `getWeekdayHeaders`, `getTimeAxis`. |
| `a11y` | `foundation/a11y/` | 纯函数 `nextFocusedDate`、日期与时间标签、默认英文文案。 |
| `store` | `foundation/store/` | `createStore`, `createControllable`, `getGlobalState`, `isBrowser`. |
| `calendar` | `calendar/` | 视图定义、范围、导航和标题函数，月、时间网格、列表和 Mini Calendar 布局，`createCalendarController`、`createMiniCalendarController`。 |

## Conventions

- 月份从 1 开始，星期一为 1。周规则来自 `Intl`，并内置回退表。
- 值是冻结的普通对象，由独立函数处理，没有类。
- 日期范围是闭区间，日期时间区间是半开区间。
- `values/` 中没有任何函数使用主机时区。请显式传入 `timeZone`、`now` 和 `locale`，SSR 尤其如此。
- 只提供英文状态词（`today`、`selected` 等）。应用通过传入 `messages` 自行翻译。
- `pnpm check:domains` 约束哪个目录可以导入哪个目录。core 测试套件按时区各运行一次，并且需要完整 ICU。

## License

MIT © Zealakit

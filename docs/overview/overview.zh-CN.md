# Zealakit Chrono

[English](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

无样式（headless）的日历与日期/时间组件，用于在 Vanilla TypeScript、React、Vue 和 Svelte 中构建完全可定制的排程与日期选择体验。

- **独立的领域** — Calendar、Date、Time 和 DateTime，每个都可单独使用。
- **Core (`@zealakit/chrono`)** — 与框架无关的共享日期/时间逻辑内核，发布在 npm 上，也可单独以无头（headless）方式使用。
- **适配器** — 每个框架一个包，每个包都有根入口和每个领域的子路径。

Chrono 是 UI 基础设施。它只提出变更，例如选中的范围或移动后的事件；它从不持久化、请求数据或应用业务规则，也不附带样式或主题。

> **Note**
> Chrono 是一组专注的 headless 日历视图，也包含 Date、Time 和 DateTime 组件。它不附带任何 CSS，也不渲染带样式的标记，视觉完全由你掌控。1.0.0-beta.4 版本加入可选包形式的重复事件（RFC 5545 规则、例外、覆盖，以及 this/following/all 应用辅助函数）、资源视图和拖拽编辑。统一可用性模型（营业时间、午休、节假日、提前期）会为日历着色，并在所有选择器中屏蔽相同时间。新的 `/date` 入口加入了日期输入框与面板；`/time` 入口加入了时间输入框与面板；`/datetime` 入口把它们组合起来。
>
> Chrono 不是完整的 UI 库或设计系统：`@zealakit/chrono` 与各框架适配器均不含弹出层、overlay 或定位代码。需要弹出层时，请把面板放入你自己的弹出层中，或使用基于 `@zealakit/ui-engine` 构建的可选 `@zealakit/chrono-picker-*` 包。

## Packages

| Package | Framework/Runtime | Documentation |
| --- | --- | --- |
| `@zealakit/chrono` | 与框架无关 — 1.0.0-beta.4 — Headless 日期/时间内核 | [概览](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.zh-CN.md) |
| `@zealakit/chrono-vanilla` | Vanilla JS / TS — 1.0.0-beta.4 — 日历视图与事件 | [概览](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.zh-CN.md) |
| `@zealakit/chrono-react` | React 18 / 19 — 1.0.0-beta.4 — 日历视图与事件 | [概览](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.zh-CN.md) |
| `@zealakit/chrono-vue` | Vue 3.5+ — 1.0.0-beta.4 — 日历视图与事件 | [概览](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.zh-CN.md) |
| `@zealakit/chrono-svelte` | Svelte 5.20+ — 1.0.0-beta.4 — 日历视图与事件 | [概览](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.zh-CN.md) |
| `@zealakit/chrono-picker-vanilla` | Vanilla JS / TS — 1.0.0-beta.4 — 日期、时间和日期时间选择器 (可选，需要 @zealakit/ui-engine) | [概览](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.zh-CN.md) |
| `@zealakit/chrono-picker-react` | React 18 / 19 — 1.0.0-beta.4 — 日期、时间和日期时间选择器 (可选，需要 @zealakit/ui-engine) | [概览](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.zh-CN.md) |
| `@zealakit/chrono-picker-vue` | Vue 3.5+ — 1.0.0-beta.4 — 日期、时间和日期时间选择器 (可选，需要 @zealakit/ui-engine) | [概览](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.zh-CN.md) |
| `@zealakit/chrono-picker-svelte` | Svelte 5.20+ — 1.0.0-beta.4 — 日期、时间和日期时间选择器 (可选，需要 @zealakit/ui-engine) | [概览](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.zh-CN.md) |

安装 `@zealakit/chrono`、所用框架的适配器以及 `@zealakit/ui-engine`（或仅安装 `@zealakit/chrono` 和 `@zealakit/ui-engine` 以无头方式使用）。在 1.0 之前，API 可能在次版本之间变化。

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

所有适配器都将 `@zealakit/ui-engine` 作为 peer 依赖。可选的 picker 包也直接将 `@zealakit/ui-engine` 作为 peer 依赖（无需 `@zealakit/overlay`）；engine 只需安装一次。

## Available now

- **日历视图** — 月、周、工作周、日、议程、多月和自定义视图，带导航、标题、周数和键盘支持。
- **Mini Calendar** — 与主日历同步的月历，可标记你选择的日期。
- **事件** — 在所有视图中布局（月视图泳道、时间网格列、全天行和议程），"还有 N 个" 溢出提示，当前时间指示线，事件键盘焦点和范围创建。
- **编辑** — 在月视图、时间网格和全天行中拖放与调整大小；Chrono 只提议更改，由你的应用保存。
- **资源视图** — 可选 `resourceViews` 包：资源时间网格与 timeline、分组、折叠和缩放。
- **重复事件** — 可选 `recurrence` 包：RFC 5545 子集、EXDATE/RDATE、覆盖、按范围应用的辅助函数及服务端展开。
- **日期输入框与面板** — 分段或文本形式的 `DateInput` 与 `DateRangeInput`、`DatePanel`、`DateRangePanel` 和 `MultiDatePanel`，范围预设、隐藏表单值和键盘支持，不自带弹出层。
- **时间输入框与面板** — 分段或文本形式的 `TimeInput` 与 `TimeRangeInput`，列式或时段列表的 `TimePanel` 与 `TimeRangePanel`，12/24 小时制、分钟步长、跨夜范围和隐藏表单值，不含日期，也没有弹出层。
- **日期时间输入框与面板** — `DateTimeInput` 与 `DateTimeRangeInput`、`DateTimePanel` 与 `DateTimeRangePanel`，组合 Date 和 Time 部件，支持时区、夏令时处理、`disablePast` 和统一的 commit 规则。
- **可用性** — 统一的 `open`/`blocked` 规则模型，支持按资源规则、时区、提前期、截止时间和预订窗口，由日历背景、选择拦截及所有 picker 共享。

尚未提供：重复事件编辑界面、自然语言重复描述、在资源之间移动事件，以及 treegrid 键盘模型。它们将在后续版本中推出。

## Examples

[`examples/`](https://github.com/zealakit/chrono/blob/main/examples) 目录包含 Vanilla、React、Vue、Svelte 和 Next.js 的集成项目：用纯 CSS 实现的类 Outlook 界面。它们导入已编译的工作区包，所以请先构建。Vanilla、React、Vue 和 Svelte 示例还展示来自 `@zealakit/chrono-picker-<fw>` 的日期和日期范围 picker。

```bash
pnpm install
pnpm build
pnpm dev:vanilla   # or dev:react, dev:vue, dev:svelte, dev:nextjs
```

## Compatibility

**公共 API**（自 1.0 起）包括适配器入口的所有导出、组件的 props 与事件、已文档化的 `data-*` 属性和 ARIA 角色、所有 `--chrono-*` 自定义属性、已文档化的键盘行为以及值类型。破坏性变更只会出现在主版本中，重命名或删除 `data-*` 属性或自定义属性也算破坏性变更。弃用会在次版本中通过开发环境警告和 README 说明宣布，最早在下一个主版本中移除。core 内部实现、`src/shared/`、`dist` 内的文件布局以及开发警告的具体文字不属于公共 API。

**支持的环境：** Chrome、Edge、Firefox 和 Safari 的最近两个版本，以及当前的 iOS Safari 和 Android Chrome。React 18 和 19、Vue 3.5 及以上、Svelte 5。

## Agent Skills

把适合你框架的集成技能添加到 agent 的技能目录中：

- [Chrono React](https://github.com/zealakit/chrono/blob/main/skills/chrono-react.md) — 组件、受控状态、样式钩子和 Server Component。
- [Chrono Vue](https://github.com/zealakit/chrono/blob/main/skills/chrono-vue.md) — 组件、v-model 状态和 Nuxt 说明。
- [Chrono Svelte](https://github.com/zealakit/chrono/blob/main/skills/chrono-svelte.md) — 组件、snippet、绑定状态和 SvelteKit 说明。
- [Chrono Vanilla](https://github.com/zealakit/chrono/blob/main/skills/chrono-vanilla.md) — 控制器、委托监听器和生命周期。

## License

MIT © Zealakit

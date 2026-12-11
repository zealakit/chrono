# @zealakit/chrono-picker-svelte

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Готовые пикеры даты, времени и даты-времени (включая варианты с диапазонами) для Svelte: поле ввода Chrono, всплывающее окно Overlay и панель Chrono, уже скомпонованные для вас. Визуальное оформление остаётся за вами.

Пикер не поставляет CSS и не задаёт никаких визуальных стилей. Части рендерят ваши собственные элементы и классы; состояние передаётся через атрибуты `data-*` и ARIA. Он построен исключительно на публичных API Chrono и Overlay, поэтому вы всегда можете собрать то же самое самостоятельно.

До 1.0: API может меняться между минорными версиями.

> **Note**
> Этот пакет необязателен. Он объединяет `@zealakit/chrono-svelte` с плавающим примитивом engine; другие компоненты Chrono не требуются.
>
> Chrono не является полноценной UI-библиотекой или дизайн-системой. Для другой библиотеки всплывающих окон скомпонуйте поле ввода и панель Chrono самостоятельно.

## Install

```bash
pnpm add @zealakit/chrono @zealakit/chrono-svelte @zealakit/chrono-picker-svelte @zealakit/ui-engine
```

Peer dependencies: `@zealakit/chrono-svelte`, `@zealakit/ui-engine`, `svelte`. Эти peer-зависимости обязательны; приложение само выбирает их версии. Сгенерированные идентификаторы используют формат `createId` из engine (`zealakit-picker-N`).

Адаптеры и Overlay имеют peer-зависимость от `@zealakit/ui-engine`; приложение с пикером устанавливает его один раз в версии, которая удовлетворяет обоим пакетам (релиз engine для Overlay или новее).

## Picker

### Quick start

Поместите поле ввода, триггер и всплывающее окно в один root. Root хранит значение и состояние открытия; части только читают их.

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

Каждый пикер состоит из одних и тех же пяти частей с теми же пропсами, что и оборачиваемая ими часть. Для даты, времени и даты-времени есть как одиночный пикер, так и пикер диапазона.

| Part | Оборачивает | Примечания |
| --- | --- | --- |
| `Root` | state | Значение и состояние открытия, а также общие опции для поля и панели (`locale`, `timeZone`, `min`, `max`, `disabled`, `readOnly`, `now`). |
| `Input` | поле ввода Chrono | Поле ввода. `Alt+ArrowDown` открывает всплывающее окно; ввод текста никогда его не открывает. |
| `Trigger` | триггер Overlay | Кнопка с `aria-haspopup="dialog"` и `aria-expanded`. |
| `Content` | всплывающее окно Overlay | `role="dialog"` с доступным именем; содержит панель. |
| `Panel` | панель Chrono | Получает фокус при открытии; выбор фиксирует значение и закрывает окно. |

Части экспортируются по имени (`DatePickerRoot`, `DatePickerInput`, ...). Пропсы всплывающего окна (`placement`, `offset`, `portal`, `animation`) передаются в root и доходят до Overlay, который позиционируется относительно триггера.

### Components

`DatePicker`, `DateRangePicker`, `TimePicker`, `TimeRangePicker`, `DateTimePicker` и `DateTimeRangePicker`.

### Root options

Опции значения передаются в Chrono без изменений; опции открытия передаются в Overlay.

| Option | Тип | Описание |
| --- | --- | --- |
| `value`, `defaultValue` | значение Chrono | Управляемое или неуправляемое; `null` — реальное значение. |
| `onValueChange` | `(value) => void` | Каждое изменение, включая неполный диапазон. |
| `onValueCommit` | `(value) => void` | Выбор завершён; сразу после этого всплывающее окно закрывается. |
| `open`, `defaultOpen` | `boolean` | Управляемая или неуправляемая видимость. |
| `onOpenChange` | `(open, reason) => void` | `reason` принимает значения `trigger`, `input-key`, `outside-press`, `escape` или `commit`. |

### Behavior

При открытии фокус перемещается в панель. Закрытие после выбора или нажатия Escape возвращает фокус туда, откуда было открыто всплывающее окно (на триггер или на поле ввода после `Alt+ArrowDown`). Фокус не захватывается, и нажатие на поле ввода никогда не закрывает всплывающее окно. В диапазоне первое нажатие Escape отменяет предпросмотр, а следующее закрывает окно. Обработка нажатия снаружи в Overlay не знает, что поле ввода является частью пикера, поэтому пикер решает это сам.

## Agent Skill

[Навык Chrono Svelte](https://github.com/zealakit/chrono/blob/main/skills/chrono-svelte.md) описывает шаги интеграции для агентов.

## License

MIT © Zealakit

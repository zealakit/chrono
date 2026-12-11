# @zealakit/chrono-picker-vue

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Готовые пикеры даты, времени и даты-времени (включая диапазоны) для Vue: поле ввода Chrono, всплывающий popover Overlay и панель Chrono, собранные для вас. Визуальное оформление полностью на вашей стороне.

Пикер не поставляется с CSS и не задаёт визуальные стили. Части рендерят ваши собственные элементы и классы; состояние передаётся через атрибуты `data-*` и ARIA. Он построен исключительно на публичных API Chrono и Overlay, поэтому вы всегда можете собрать то же самое самостоятельно.

До версии 1.0: API может меняться между минорными версиями.

> **Note**
> Этот пакет является опциональным. Он объединяет `@zealakit/chrono-vue` с плавающим примитивом движка; никакие другие компоненты Chrono не требуются.
>
> Chrono не является полноценной UI-библиотекой или дизайн-системой. Для другой библиотеки всплывающих окон соберите поле ввода и панель Chrono самостоятельно.

## Install

```bash
pnpm add @zealakit/chrono @zealakit/chrono-vue @zealakit/chrono-picker-vue @zealakit/ui-engine
```

Peer-зависимости: `@zealakit/chrono-vue`, `@zealakit/ui-engine`, `vue`. Эти peer-зависимости обязательны; приложение само выбирает их версии. Сгенерированные идентификаторы используют формат `createId` движка (`zealakit-picker-N`).

Адаптеры и Overlay имеют peer-зависимость от `@zealakit/ui-engine`; приложение с пикером устанавливает его один раз в версии, удовлетворяющей обоим пакетам (релиз движка для Overlay или новее).

## Picker

### Quick start

Поместите поле ввода, триггер и всплывающий блок в один корень. Корень владеет значением и состоянием открытия; части читают их.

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

Каждый пикер состоит из одних и тех же пяти частей с теми же пропсами, что и оборачиваемые ими компоненты. Для даты, времени и даты-времени есть одиночный пикер и пикер диапазона.

| Part | Оборачивает | Примечания |
| --- | --- | --- |
| `Root` | state | Значение и состояние открытия, а также общие опции для поля ввода и панели (`locale`, `timeZone`, `min`, `max`, `disabled`, `readOnly`, `now`). |
| `Input` | ввод Chrono | Поле ввода. `Alt+ArrowDown` открывает всплывающее окно; ввод текста никогда не открывает его. |
| `Trigger` | триггер Overlay | Кнопка с `aria-haspopup="dialog"` и `aria-expanded`. |
| `Content` | всплывающее окно Overlay | `role="dialog"` с доступным именем; содержит панель. |
| `Panel` | панель Chrono | Получает фокус при открытии; выбор фиксирует значение и закрывает окно. |

В React и Vue каждая часть также является именованным экспортом (`DatePickerRoot`, `DatePickerInput`, ...). Пропсы позиционирования (`placement`, `offset`, `portal`, `animation`) передаются в `Root` и попадают в popover Overlay, который позиционируется относительно триггера.

### Components

`DatePicker`, `DateRangePicker`, `TimePicker`, `TimeRangePicker`, `DateTimePicker` и `DateTimeRangePicker`.

### Root options

Опции значения передаются в Chrono без изменений; опции открытия передаются в Overlay.

| Option | Тип | Описание |
| --- | --- | --- |
| `value`, `defaultValue` | значение Chrono | Управляемое или неуправляемое; `null` — это реальное значение. |
| `onValueChange` | `(value) => void` | Каждое изменение, включая неполный диапазон. |
| `onValueCommit` | `(value) => void` | Выбор завершён; всплывающее окно закрывается сразу после этого. |
| `open`, `defaultOpen` | `boolean` | Управляемая или неуправляемая видимость. |
| `onOpenChange` | `(open, reason) => void` | `reason` — это `trigger`, `input-key`, `outside-press`, `escape` или `commit`. |

### Behavior

Открытие переводит фокус внутрь панели. Закрытие после выбора или нажатия Escape возвращает фокус на элемент, открывший всплывающее окно (триггер, или поле ввода после `Alt+ArrowDown`). Фокус не захватывается, и нажатие на поле ввода никогда не закрывает всплывающее окно. В диапазоне первое нажатие Escape отменяет предпросмотр, а следующее закрывает окно. Обработчик внешнего нажатия Overlay не знает, что поле ввода является частью пикера, поэтому пикер решает это сам.

## Agent Skill

[Навык Chrono Vue](https://github.com/zealakit/chrono/blob/main/skills/chrono-vue.md) описывает шаги интеграции для агентов.

## License

MIT © Zealakit

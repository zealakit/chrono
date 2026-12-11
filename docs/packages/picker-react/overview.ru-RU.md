# @zealakit/chrono-picker-react

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Готовые селекторы даты, времени и даты-времени (включая диапазонные варианты) для React: поле ввода Chrono, всплывающее окно Overlay и панель Chrono, собранные вместе. Вы полностью контролируете стилизацию.

Селектор не поставляет CSS и не задаёт визуальных стилей. Части рендерят ваши собственные элементы и классы; состояние раскрывается через атрибуты `data-*` и ARIA. Он построен только на публичных API Chrono и Overlay, поэтому вы всегда можете собрать то же самое самостоятельно.

До 1.0: API может меняться между минорными версиями.

> **Note**
> Этот пакет является опциональным. Он объединяет `@zealakit/chrono-react` с примитивом floating движка; другие компоненты Chrono не требуются.
>
> Chrono не является полноценной UI-библиотекой или дизайн-системой. Для другой библиотеки всплывающих окон скомпонуйте поле ввода и панель Chrono самостоятельно.

## Install

```bash
pnpm add @zealakit/chrono @zealakit/chrono-react @zealakit/chrono-picker-react @zealakit/ui-engine
```

Peer-зависимости: `@zealakit/chrono-react`, `@zealakit/ui-engine`, `react` and `react-dom`. Эти peer-зависимости обязательны; приложение выбирает их версии. Сгенерированные id используют формат `createId` движка (`zealakit-picker-N`).

Адаптеры и Overlay имеют peer-зависимость от `@zealakit/ui-engine`; приложение с селектором устанавливает его один раз в версии, удовлетворяющей обоим (выпуск движка Overlay или новее).

## Picker

### Quick start

Поместите поле ввода, триггер и всплывающее окно в один root. Root владеет значением и состоянием открытия; части считывают их.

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

Каждый селектор имеет те же пять частей с теми же props, что и оборачиваемая часть. Дата, время и дата-время имеют одиночный и диапазонный селекторы.

| Part | Wraps | Notes |
| --- | --- | --- |
| `Root` | state | Значение и состояние открытия, а также общие опции поля и панели (`locale`, `timeZone`, `min`, `max`, `disabled`, `readOnly`, `now`). |
| `Input` | поле Chrono | Поле ввода. `Alt+ArrowDown` открывает всплывающее окно; ввод с клавиатуры никогда не открывает. |
| `Trigger` | триггер Overlay | Кнопка с `aria-haspopup="dialog"` и `aria-expanded`. |
| `Content` | попап Overlay | `role="dialog"` с доступным именем; содержит панель. |
| `Panel` | панель Chrono | Получает фокус при открытии; выбор фиксирует значение и закрывает окно. |

В React и Vue каждая часть также экспортируется по имени (`DatePickerRoot`, `DatePickerInput`, ...). `Content` принимает props позиционирования Overlay (`side`, `align`, `sideOffset`, `portal`, `animation`) и привязывается к полю ввода.

### Components

`DatePicker`, `DateRangePicker`, `TimePicker`, `TimeRangePicker`, `DateTimePicker` и `DateTimeRangePicker`.

### Root options

Опции значения передаются в Chrono без изменений; опции открытия передаются в Overlay.

| Option | Type | Description |
| --- | --- | --- |
| `value`, `defaultValue` | значение Chrono | Управляемое или неуправляемое; `null` — действительное значение. |
| `onValueChange` | `(value) => void` | Каждое изменение, включая неполный диапазон. |
| `onValueCommit` | `(value) => void` | Выбор завершён; всплывающее окно сразу закрывается. |
| `open`, `defaultOpen` | `boolean` | Управляемая или неуправляемая видимость. |
| `onOpenChange` | `(open, reason) => void` | `reason` — это `trigger`, `input-key`, `outside-press`, `escape` или `commit`. |

### Behavior

Открытие переводит фокус в панель. Закрытие после выбора или Escape возвращает фокус туда, откуда открылось всплывающее окно (на триггер, или на поле после `Alt+ArrowDown`). Фокус не заблокирован, и нажатие на поле никогда не закрывает окно. В диапазоне первый Escape отменяет предпросмотр, а следующий закрывает окно. Обработка внешнего нажатия Overlay не знает, что поле является частью селектора, поэтому селектор решает это сам.

## Agent Skill

[Навык Chrono React](https://github.com/zealakit/chrono/blob/main/skills/chrono-react.md) описывает шаги интеграции для агентов.

## License

MIT © Zealakit

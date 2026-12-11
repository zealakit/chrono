# @zealakit/chrono-vue

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Headless-компоненты Calendar для Vue: представления месяца, недели, рабочей недели, дня, повестки, нескольких месяцев и пользовательские представления, навигация и Mini Calendar. Визуальное оформление полностью под вашим контролем.

Chrono не поставляет CSS и не задаёт никаких визуальных стилей. Части рендерят ваши собственные элементы и классы; состояние передаётся через атрибуты `data-*` и ARIA, поэтому весь внешний вид определяется вашим CSS.

До 1.0: API может меняться между минорными версиями.

> **Note**
> Chrono — это сфокусированный набор headless-представлений Calendar и компонентов Date, Time и DateTime. Он не поставляет CSS и не рендерит стилизованную разметку, поэтому вы полностью контролируете визуальную часть. В релизе 0.8.0 добавлены повторяющиеся события как подключаемый пакет. Новая точка входа `/date` добавляет поля ввода и панели даты; `/time` добавляет поля ввода и панели времени; `/datetime` объединяет их.
>
> Chrono не является полноценной UI-библиотекой или дизайн-системой и не содержит кода для всплывающих окон, оверлеев или позиционирования. При необходимости помещайте его панели внутрь собственного всплывающего окна.

## Install

```bash
pnpm add @zealakit/chrono @zealakit/chrono-vue @zealakit/ui-engine
```

Peer-зависимости: `vue` `^3.5.0`.

## Calendar

### Quick start

Создайте календарь, затем скомпонуйте его части. Каждая часть опциональна; рендерьте только то, что вам нужно.

```vue
<script setup lang="ts">
import {
  Calendar,
  CalendarMonthGrid,
  CalendarNextButton,
  CalendarPrevButton,
  CalendarTitle,
} from "@zealakit/chrono-vue";
</script>

<template>
  <Calendar locale="en-US" :week-starts-on="1">
    <CalendarPrevButton>Prev</CalendarPrevButton>
    <CalendarTitle />
    <CalendarNextButton>Next</CalendarNextButton>
    <CalendarMonthGrid class="month" />
  </Calendar>
</template>
```

### Import styles

Каждый домен доступен как из корневой точки входа, так и из собственного подпути. Оба варианта дают одни и те же привязки, поэтому их можно свободно смешивать.

```ts
// Domain subpath
import { Calendar, CalendarMonthGrid } from "@zealakit/chrono-vue/calendar";

// Root entry: re-exports every domain, same bindings
import { Calendar, getCalendarTitle } from "@zealakit/chrono-vue";
```

Корень также реэкспортирует те же утилиты, поэтому Server Component или серверное действие могут вызывать их без загрузки кода компонентов.

### Parts

| Part | Renders | Purpose |
| --- | --- | --- |
| `Calendar` | `div` | Создаёт календарь. Принимает опции ниже. |
| `CalendarTitle` | `h2` | Текст заголовка. Вежливо объявляется при изменении. |
| `CalendarPrevButton`, `CalendarNextButton`, `CalendarTodayButton` | `button` | Навигация. Кнопки назад и вперёд получают `aria-disabled` на `min` и `max`. |
| `CalendarViewButton` | `button` | Переключает на своё `view`. `aria-pressed` отмечает активное представление. |
| `CalendarMonthGrid` | `table` | Заголовки дней недели, опциональные номера недель и по одной ячейке на день. `month` выбирает сетку в многомесячном представлении. |
| `CalendarWeekdayHeader`, `CalendarWeekNumber`, `CalendarCell` | `th`, `th`, `td` | Составные части месячной сетки. Используйте их для построения собственной сетки. |
| `CalendarTimeGrid` | `div` | Столбцы дней и временные слоты, пока без событий. |
| `CalendarTimeGridColumnHeader` | `div` | Фокусируемый заголовок дня во временной сетке. |
| `CalendarTimeGridSlot` | `div` | Один слот одного дня. Пока не фокусируется. |
| `CalendarAgenda`, `CalendarAgendaDay` | `ul`, `li` | Список повестки и его дни. |
| `MiniCalendar` | `div` | Месячный календарь, опционально синхронизируемый с основным. |
| `MiniCalendarTitle`, `MiniCalendarPrevButton`, `MiniCalendarNextButton` | `h2`, `button`, `button` | Заголовок и перелистывание Mini Calendar. |
| `MiniCalendarGrid`, `MiniCalendarWeekdayHeader`, `MiniCalendarCell` | `table`, `th`, `td` | Сетка Mini Calendar и её составные части. |

### Calendar options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `view` | `string` | — | Управляемый идентификатор представления: `month`, `week`, `workWeek`, `day`, `agenda`, `multiMonth` или пользовательский. |
| `defaultView` | `string` | `"month"` | Начальное представление в неуправляемом режиме. |
| `date` | `DateInput` | — | Управляемая дата, вокруг которой строится диапазон. |
| `defaultDate` | `DateInput` | today | Начальная дата в неуправляемом режиме. |
| `onViewChange` | `(view) => void` | — | Представление изменилось. |
| `onDateChange` | `(date) => void` | — | Дата, вокруг которой строится диапазон, изменилась. |
| `onVisibleRangeChange` | `(range, { view }) => void` | — | Срабатывает один раз после монтирования и при каждом изменении видимого диапазона. Загружайте события для этого диапазона. |
| `onDateActivate` | `(date, { view, source }) => void` | — | День был нажат или нажата клавиша Enter. Calendar больше ничего не делает; вы сами решаете, что это значит. |
| `views` | `Record<string, ViewDefinition>` | — | Пользовательские представления, объединяемые поверх встроенных. |
| `locale` | `string` | runtime locale | Тег BCP 47. Передавайте его для серверного рендеринга. |
| `weekStartsOn` | `1`–`7` | locale | Первый день недели, 1 = понедельник. |
| `hiddenDays` | `DayOfWeek[]` | `[]` | Скрыть дни недели во всех макетах. |
| `timeZone` | `string` | runtime zone | Часовой пояс IANA, используемый для определения сегодняшнего дня. |
| `now` | `number` | `Date.now()` | Миллисекунды эпохи, используемые как текущее время. Передавайте для серверного рендеринга. |
| `min`, `max` | `DateInput` | — | Ограничивают навигацию. Дни за пределами помечаются `data-disabled`. |
| `timeGrid` | `{ start, end, step, workingHours }` | 30-minute slots | Временная ось временной сетки. `step` задаётся в минутах; `workingHours` — `{ start, end, days }`. |
| `weekNumbers` | `"iso" \| "locale" \| false` | `false` | Показывать номера недель в месячных сетках. |
| `messages` | `Partial<Messages>` | English | Доступные имена и слова состояний. Поставляется только английский; передайте свои для перевода. |
| `selectedDate` | `DateInput` | — | Помечает день `data-selected`. Calendar никогда не меняет её; вы задаёте её сами, например из `onDateActivate`. |
| `highlightedDates` | `DateInput[] \| (date) => boolean` | — | Помечает дни `data-highlighted`. |

### Views

Представление — это данные: макет, длина и выравнивание. Добавляйте собственные через `views`.

| View | Layout | Range |
| --- | --- | --- |
| `month` | month | Один месяц с соседними днями, 6 строк. |
| `week` | time grid | Одна неделя. |
| `workWeek` | time grid | Одна неделя без выходных локали. |
| `day` | time grid | Один день. |
| `agenda` | list | Семь дней от выбранной даты. |
| `multiMonth` | month | Три месяца. |

```vue
<Calendar
  :views="{ threeDay: { layout: 'time-grid', length: { days: 3 }, align: 'day' } }"
  default-view="threeDay"
/>
```

### Controlled usage

Оставьте `view` и `date` незаданными для неуправляемого использования или управляйте ими самостоятельно. Calendar только сообщает об изменениях и никогда ничего не сохраняет.

```vue
<script setup lang="ts">
const view = ref("month");
const date = ref(toPlainDate("2026-11-17"));
</script>

<template>
  <Calendar v-model:view="view" v-model:date="date" />
</template>
```

### Mini Calendar

У Mini Calendar есть собственный месяц. Передайте `syncWith`, и он будет следовать за основным календарём, когда основная дата выходит за пределы его месяца; пользователь по-прежнему может листать его независимо.

```vue
<MiniCalendar
  :sync-with="range ? { date, visibleRange: range } : undefined"
  :is-marked="hasEvents"
  @navigate="(next) => (date = next)"
>
  <MiniCalendarPrevButton />
  <MiniCalendarTitle />
  <MiniCalendarNextButton />
  <MiniCalendarGrid />
</MiniCalendar>
```

`MiniCalendar` принимает `month` / `defaultMonth` / `onMonthChange`, `syncWith` (`{ date, visibleRange }` основного календаря), `isMarked` (`(date) => boolean`, например дни с событиями), `onNavigate` (`(date) => void`) и общие `locale`, `weekStartsOn`, `timeZone`, `now`, `min`, `max`, `weekNumbers`, `messages`, `selectedDate` и `highlightedDates`.

### Keyboard

| Key | Action |
| --- | --- |
| `←` `→` | Предыдущий или следующий день. Меняются местами в локалях справа налево. |
| `↑` `↓` | Предыдущая или следующая неделя в месячной сетке; предыдущий или следующий день в повестке. |
| `Home` `End` | Начало или конец недели, либо первый или последний день временной сетки или повестки. |
| `PageUp` `PageDown` | Предыдущий или следующий диапазон (месяц, неделя, ...). В месячной сетке `Shift` перемещает на год. |
| `Enter` | Активирует сфокусированный день (`onDateActivate`). |

### Server rendering

Передавайте `now` и `locale` (и `timeZone`), чтобы сервер и клиент рендерили одинаковую разметку. Без них Chrono читает системные часы и локаль, которые различаются между сервером и браузером.

```vue
<Calendar :now="now" locale="en-US" time-zone="UTC" />
```

## Nuxt

Во время рендера ничего не обращается к DOM. В Nuxt рендерьте календарь как обычно и передавайте `now` и `locale` с сервера.

```ts
// Utilities have no browser dependency and run on the server.
import { getCalendarTitle, getRange } from "@zealakit/chrono-vue/calendar";
```

## Events

Передайте `events` и рендерьте сегменты каждой ячейки с помощью `CalendarEvents` и `CalendarEvent`; Chrono вычисляет дорожки, столбцы, переполнение и флаги продолжения, а вы рендерите содержимое. Передайте `event-limit="auto"` для измерения видимой ячейки и слушайте `select-range` для создания перетаскиванием.

```vue
<Calendar :events="events" event-limit="auto" @select-range="create">
  <CalendarMonthGrid>
    <template #default="{ day }">
      <CalendarEvents :day="day">
        <template #default="{ segments }">
          <CalendarEvent v-for="segment in segments" :key="segment.key" :segment="segment" />
        </template>
      </CalendarEvents>
    </template>
  </CalendarMonthGrid>
</Calendar>
```

| Part | Renders | Purpose |
| --- | --- | --- |
| `CalendarEvents` | `div` | Список событий одной ячейки; его scoped slot получает сегменты этой ячейки. |
| `CalendarEvent` | `div` | Один сегмент, где `segment.event` — ваш исходный объект. |
| `CalendarMoreButton` | `button` | Кнопка "+N more"; генерирует `moreActivate`. |
| `CalendarAllDayRow` | `div` | Строка «весь день» временной сетки; её scoped slot получает `{ days, segments }`. |
| `CalendarNowIndicator` | `div` | Линия текущего времени, рендерится только когда находится внутри оси. |
| `CalendarSelectionPreview` | `div` | Один элемент предпросмотра выделения на каждый охваченный день. |

Позиции событий — это безразмерные числа в пользовательских свойствах `--chrono-event-*`, поэтому единицы измерения и способ раскладки определяет ваш CSS. `Enter` или `F2` переходит к событиям ячейки, `Space` выбирает, `Enter` активирует, а `Escape` возвращает к дню.

### Recurring events

Повторяющиеся события — это **подключаемый пакет**: импортируйте `recurrence` и передайте его в опции `recurrence`. Приложения, которые его не импортируют, сохраняют базовый размер и видят только первое вхождение каждой серии.

```vue
<script setup lang="ts">
import { Calendar, CalendarEvent, CalendarEvents, CalendarMonthGrid, recurrence } from "@zealakit/chrono-vue";
</script>

<template>
  <Calendar :recurrence="recurrence" :events="events">
    <CalendarMonthGrid>
      <template #default="{ day }">
        <CalendarEvents :day="day">
          <template #default="{ segments }">
            <CalendarEvent v-for="segment in segments" :key="segment.key" :segment="segment" />
          </template>
        </CalendarEvents>
      </template>
    </CalendarMonthGrid>
  </Calendar>
</template>
```

Задайте серии `rrule` (значение RFC 5545 или разобранное правило), а также опционально `exdates` и `rdates`. Chrono поддерживает `FREQ` DAILY, WEEKLY, MONTHLY и YEARLY с `INTERVAL`, `COUNT`, `UNTIL`, `BYDAY` (включая порядковые значения вроде `-1FR`), `BYMONTHDAY`, `BYMONTH` и `WKST`. Всё за пределами этого подмножества откатывается к первому вхождению и вызывает `onRecurrenceError(event, error)` один раз для каждой серии и кода ошибки.

- Вхождения сохраняют настенное время серии в отображаемом `timeZone`, поэтому стендап в 09:00 остаётся в 09:00 при переходе на летнее время.
- `COUNT` считает сгенерированные вхождения до `exdates`; `UNTIL` включителен. Некорректные даты (31 февраля) пропускаются.
- Переопределение — это событие с `recurringId` (id серии) и `recurrenceId` (исходное время начала вхождения). Оно заменяет это вхождение.
- `segment.recurrence` содержит `{ recurringId, occurrenceStart, isOverride, series }`; ключи вхождений имеют вид `${seriesId}:${occurrenceStart}`.
- Редактирование остаётся предложением: `onEventChange` также получает `change.recurrence`. Спросите пользователя, изменить ли только это, это и последующие или все вхождения, затем вызовите `applyRecurrenceChange` или `applyRecurrenceDelete` и сохраните возвращённые события самостоятельно. Chrono никогда не изменяет `events`.
- `expandRecurrence`, `parseRRule` и `stringifyRRule` — чистые функции, поэтому те же правила можно разворачивать на сервере.

### Move and resize

Установите `editable`, чтобы позволить пользователям перемещать и изменять размер событий. Chrono только **предлагает** изменение: `onEventChange(proposal)` получает `{ kind, event, from, to, source }`, а ваше приложение решает. Верните `false` (или промис, разрешающийся в `false`), чтобы отклонить; всё остальное принимает изменение, и событие остаётся в состоянии `data-pending`, пока ваши `events` не будут содержать новое время (или не истечёт `pendingTimeout`, по умолчанию 10 с). Chrono никогда не меняет `events` сам, не сохраняет и не синхронизирует.

```vue
<Calendar editable :events="events" :on-event-change="(change) => save(change)">
  <CalendarMonthGrid>
    <template #default="{ day }">
      <CalendarEvents :day="day">
        <template #default="{ segments }">
          <CalendarEvent v-for="segment in segments" :key="segment.key" :segment="segment">
            <CalendarEventResizeHandle :segment="segment" edge="end" />
          </CalendarEvent>
        </template>
      </CalendarEvents>
      <CalendarEventDragPreview :day="day" />
    </template>
  </CalendarMonthGrid>
</Calendar>
```

Во Vue `onEventChange` является prop, а не генерируемым событием, поэтому его возвращаемое значение доходит до Chrono.

| Option | Purpose |
| --- | --- |
| `editable`, `isEventEditable` | Включить редактирование для всего календаря или отдельного события. Событие также может задать `editable`, `movable` или `resizable` как `false`. |
| `snapDuration`, `defaultTimedDuration` | Шаг привязки в минутах (по умолчанию: длительность слота) и длительность события на весь день при перетаскивании во временную сетку (по умолчанию 60). |
| `allowAllDayConversion` | Разрешить перетаскивание между строкой «весь день» и временной сеткой (по умолчанию `true`). |
| `validateEventChange` | Верните `false`, чтобы пометить цель `data-invalid` и заблокировать сброс. |
| `autoScroll`, `scrollContainer` | Прокручивать контейнер, когда указатель находится рядом с его краем. |
| `keyboardShortcuts` | `M` перемещает, `R` меняет конец, `Shift+R` — начало; `false` отключает их. Стрелки двигают по шагам, `Enter` сбрасывает, `Escape` отменяет. |

`CalendarEventResizeHandle` рендерит маркер внутри события, а `CalendarEventDragPreview` рендерит один элемент предпросмотра `aria-hidden` на каждую охваченную ячейку во время перетаскивания. Chrono записывает только состояния `data-*` и числа `--chrono-*`: задайте `touch-action: none` для событий и маркеров в вашем CSS и самостоятельно стилизуйте `[data-dragging]`, `[data-pending]` и `[data-invalid]`. Для начала перетаскивания нужно смещение на 4 px (при касании — удержание 400 ms), поэтому обычный клик по-прежнему выбирает событие.

### Resources

Представления ресурсов — это **подключаемый пакет представлений**: импортируйте `resourceViews` и передайте в `views`, чтобы приложения без ресурсов не включали этот код. Передайте `resources` (плоский список; `parentId` создаёт дерево) и задайте событиям `resourceId` (один id или массив для отображения события в нескольких ресурсах). Chrono раскладывает столбцы, строки и события; ресурсы, права и правила принадлежат вашему приложению.

```vue
<Calendar :views="resourceViews" default-view="timelineWeek" :resources="rooms" :events="bookings">
  <CalendarTimeline v-slot="{ layout }">
    <CalendarTimelineRow v-for="row in layout.rows" :key="row.key" :row="row">
      <CalendarTimelineRowHeader :row="row" />
      <CalendarResourceEvent
        v-for="piece in layout.pieces.filter((p) => p.rowKey === row.key)"
        :key="piece.key"
        :piece="piece"
      />
    </CalendarTimelineRow>
  </CalendarTimeline>
</Calendar>
```

Состояние сворачивания — `v-model:collapsed-resource-ids`.

| View | Layout |
| --- | --- |
| `resourceDay`, `resourceWeek` | Столбцы — это дни × ресурсы (`resourceGrouping`: `"resource-first"` или `"date-first"`), каждый размечен как обычный день временной сетки. |
| `timelineDay`, `timelineWeek`, `timelineMonth` | Одна строка на ресурс на горизонтальной оси. Определение задаёт `slot` (`{ minutes }`, `{ days }` или `{ weeks }`) и `headerRows` (например, `["day", "hour"]`). |

Части: `CalendarResourceGrid`, `CalendarResourceHeader`, `CalendarResourceGroupHeader`, `CalendarTimeline`, `CalendarTimelineHeaderCell`, `CalendarTimelineRow`, `CalendarTimelineRowHeader`, `CalendarTimelineCell` и `CalendarResourceEvent`.

На временной шкале события несут `--chrono-event-left` и `--chrono-event-width` (доли оси), а каждая строка — `--chrono-row-lanes`, поэтому размеры определяет ваш CSS. Сгруппированные ресурсы используют паттерн `treegrid` (`aria-level`, `aria-expanded`); `collapsedResourceIds` (или `toggleResource`) сворачивает группу. `zoomLevels` перечисляет id представлений от самого детального к самому крупному для `zoomIn()` и `zoomOut()`. `resourceWindow` и `slotWindow` (полуоткрытые) размечают только окно и отдают полные счётчики, чтобы ими мог управлять виртуализатор приложения; Chrono не поставляет виртуализатор. События без `resourceId` не отображаются в представлениях ресурсов. Пока не реализовано: перетаскивание между ресурсами, рабочие часы для отдельных ресурсов, `scrollToTime` и навигация стрелками в treegrid.

## Date

Пять независимых нестилизованных компонентов: `DateInput`, `DatePanel`, `DateRangeInput`, `DateRangePanel` и `MultiDatePanel`. Они работают по отдельности, вместе через общее значение и внутри любого всплывающего окна на ваш выбор. В Chrono нет всплывающих окон: открытие, позиционирование и закрытие принадлежат вашему приложению.

### Date quick start

Разделите одно значение между полем ввода и панелью. Ввод перемещает панель; выбор дня заполняет поле.

```vue
<script setup lang="ts">
import { ref } from "vue";
import { DateInput, DatePanel } from "@zealakit/chrono-vue/date";
import type { DateValue } from "@zealakit/chrono-vue/date";

const value = ref<DateValue>(null);
</script>

<template>
  <DateInput v-model:value="value" name="check-in" />
  <DatePanel v-model:value="value" />
</template>
```

### Date parts

Каждая часть опциональна. Панель или поле ввода без дочерних элементов рисуют раскладку по умолчанию; скомпонуйте части для собственной раскладки.

| Part | Default element | Notes |
| --- | --- | --- |
| `DateInput` | `div` | Группа сегментов или текстовое поле с `mode="text"` |
| `DateInputSegment, DateInputLiteral` | `span` | Одна часть (spinbutton) и разделитель |
| `DateInputTextField, DateInputClearButton` | `input, button` | Поле текстового режима и очистка |
| `DateRangeInput, DateRangeInputStart, DateRangeInputEnd` | `div` | Два поля в одной группе |
| `DatePanel, DateRangePanel, MultiDatePanel` | `div` | Три корня панелей; диапазон показывает два месяца |
| `DatePanelTitle, DatePanelLevelButton` | `h2, button` | Заголовок и заголовок как переключатель уровня |
| `DatePanelPrevButton, DatePanelNextButton, DatePanelTodayButton` | `button` | Перелистывание и сегодня |
| `DatePanelGrid, DatePanelWeekdayHeader, DatePanelWeekNumber, DatePanelCell` | `table, th, td` | Сетка текущего уровня |

### Change and commit

`onValueChange` срабатывает при каждом изменении, включая незавершённый диапазон. `onValueCommit` срабатывает, когда выбор завершён: выбран день, диапазон имеет оба конца или введённое значение валидно при потере фокуса или нажатии Enter. Закрывайте всплывающее окно по commit. Множественный выбор никогда не коммитится сам; вызовите `commit()`.

### Date keyboard

Клавиши со стрелками, Home/End и PageUp/PageDown перемещают фокус. Enter или Space выбирают (переключают в панели множественного выбора; Shift+Enter добавляет диапазон от последнего дня). Ctrl или Cmd с ArrowUp поднимает на уровень выше (день, месяц, год). Escape отменяет черновик диапазона, а в остальных случаях не перехватывается, чтобы ваше всплывающее окно могло закрыться. В поле ввода цифры вводятся и переводят фокус дальше, ArrowUp и ArrowDown изменяют значение с циклическим переходом, Backspace очищает часть, а ArrowLeft и ArrowRight перемещают между частями (меняются местами в языках справа налево).

### Forms and validity

Задайте `name`, и корень отрендерит скрытый input со значением ISO (`2026-11-17`). Диапазон использует `name-start` и `name-end` (или `startName` и `endName`); панель множественного выбора не является полем формы. Сброс формы восстанавливает `defaultValue`. Невалидный ввод сохраняет введённое и сообщает `validity` (`empty`, `incomplete`, `invalid-date`, `before-min`, `after-max`, `disabled`, `unavailable`, `valid`) через `aria-invalid` и `data-invalid`; текст ошибки остаётся за вами.

### Range presets

`getPresetRange(preset, { today, weekStartsOn, fiscalYearStartMonth })` возвращает включительный диапазон для `today`, `yesterday`, `last7Days`, `last30Days`, `thisWeek`, `lastWeek`, `thisMonth`, `lastMonth`, `thisQuarter`, `lastQuarter`, `yearToDate`, `thisYear`, `lastYear` или пользовательского `{ unit, amount, align }`. `matchPreset` определяет, какой пресет равен текущему значению, для `aria-pressed` на ваших кнопках. Пресеты — чистые функции: кнопки создаёте вы.

### Popup recipes

Поместите панель в любую библиотеку всплывающих окон: задайте `autoFocus`, чтобы фокус переходил в панель (по умолчанию выключено, чтобы встроенная панель не перехватывала фокус), закрывайте по `onValueCommit` и позвольте всплывающему окну вернуть фокус. Панель никогда не останавливает Escape, если только не отменила черновик диапазона. Тип основания `DateInput` экспортируется адаптерами как `DateInputValue`, так как `DateInput` теперь является компонентом.

## Time

Четыре независимых нестилизованных компонента без даты и часового пояса: `TimeInput`, `TimePanel`, `TimeRangeInput` и `TimeRangePanel`. Они подходят для часов работы, рабочего времени, ежедневных расписаний и слотов записи. Как и компоненты Date, они не имеют собственного всплывающего окна.

### Time quick start

Разделите одно значение между сегментированным полем и панелью. Ввод обновляет панель; выбор варианта заполняет поле.

```vue
<script setup lang="ts">
import { ref } from "vue";
import { TimeInput, TimePanel } from "@zealakit/chrono-vue/time";
import type { TimeValue } from "@zealakit/chrono-vue/time";

const value = ref<TimeValue>(null);
</script>

<template>
  <TimeInput v-model:value="value" name="opens" />
  <TimePanel v-model:value="value" :step="{ minutes: 15 }" />
</template>
```

### Time parts

Каждая часть опциональна. Панель без дочерних элементов рисует раскладку по умолчанию.

| Part | Default element | Notes |
| --- | --- | --- |
| `TimeInput` | `div` | Группа сегментов или текстовое поле с `mode="text"` |
| `TimeInputSegment, TimeInputLiteral` | `span` | Одна часть (spinbutton) и разделитель |
| `TimeInputTextField, TimeInputClearButton` | `input, button` | Поле текстового режима и очистка |
| `TimeRangeInput, TimeRangeInputStart, TimeRangeInputEnd` | `div` | Два поля в одной группе |
| `TimePanel, TimeRangePanel` | `div` | Оба макета; для диапазона по умолчанию список |
| `TimePanelColumn` | `div` | Колоночный макет: по одному listbox на часть |
| `TimePanelList, TimePanelGroup, TimePanelGroupLabel` | `div` | Списочный макет и его группы |
| `TimePanelOption` | `div` | Одно время или слот; пользовательский контент может читать `slot.data` |
| `TimeRangePanelStart, TimeRangePanelEnd` | `div` | Колоночный макет диапазона: по одному набору колонок |

### Layouts and slots

`layout="columns"` показывает один listbox на часть (час, минута, секунда, время суток). `layout="list"` показывает один listbox со временем с шагом `step` или слотами с `slotDuration` либо явным массивом `slots` (`{ start, end?, available?, data? }`). `data` слота принадлежит вам: читайте его из содержимого опции. `groupBy` принимает `"hour"`, `"dayPeriod"` (метки из `Intl`) или вашу функцию. `granularity` — `hour`, `minute` или `second`, `hourCycle` — `h12` или `h23` (по умолчанию из локали), а `step` задаёт интервал минут или секунд. Недопустимые часы или опции остаются фокусируемыми, но не могут быть выбраны.

### Overnight ranges

Временной диапазон полуоткрытый `[start, end)`. С `allowOvernight` значение `end` раньше `start` означает следующий день (`23:00` до `02:00`, `duration` 180 минут, `crossesMidnight` true). `09:00` до `09:00` всегда даёт `end-before-start`. `minDuration` и `maxDuration` (в минутах) помечают нарушающие их опции атрибутом `data-range-blocked`. В списке два выбора образуют диапазон: при `slotDuration` концом становится конец выбранного слота.

### Time keyboard

Панель — одна точка остановки Tab. В колонках стрелки влево и вправо переключают колонку, вверх и вниз перемещают внутри неё, Home и End переходят к краям, PageUp и PageDown сдвигают на 3 часа или 15 минут, цифры набираются с опережением (`1`, затем `5` фокусирует 15), а Enter или Space выбирают. В списке стрелки вверх и вниз, Home, End, PageUp и PageDown перемещают, а цифры набираются с опережением. Escape отменяет только черновик диапазона. В поле ввода цифры вводятся и переводят фокус дальше, ArrowUp и ArrowDown шагают по `step` с циклическим переходом, а ввод `a` или `p` (первых букв локализованных меток) задаёт время суток.

### Time forms and validity

Задайте `name`, и корень отрендерит скрытый input с `09:30` (`09:30:15` при `granularity="second"`); диапазон использует `name-start` и `name-end`. Введённые значения никогда не перезаписываются: значение не на `step` сохраняется и сообщается как `validity: "off-step"` (для округления при потере фокуса есть `snapTime`). Остальные состояния: `empty`, `incomplete`, `before-min`, `after-max`, `disabled`, `unavailable`, `valid`, плюс `end-before-start`, `too-short` и `too-long` для диапазонов. В текстовом режиме разбираются `9`, `930`, `9:30`, `9.30`, `9h30`, `21:30`, `9:30 pm` и `9 PM`.

### Time popup recipes

Поместите панель в любую библиотеку всплывающих окон, как панель Date: включите `autoFocus` внутри всплывающего окна, закрывайте по `onValueCommit` (последняя колонка конечного набора для диапазона в колонках) и позвольте всплывающему окну вернуть фокус. Тип основания `TimeInput` экспортируется адаптерами как `TimeInputValue`, поскольку `TimeInput` теперь компонент. `BookingSlot` — тип слота (тип основания `TimeSlot` — это слот временной оси Calendar).

## DateTime

Четыре компонента, объединяющие Date и Time: `DateTimeInput`, `DateTimePanel`, `DateTimeRangeInput` и `DateTimeRangePanel`. Они переиспользуют контроллеры и части Date и Time, добавляя только то, что требует обоих: межизмеренные ограничения, часовые пояса и летнее время. Всплывающего окна и выбора часового пояса нет; выбор пояса — часть вашего UI.

### DateTime quick start

Поле и панель разделяют одно значение. Часовые пояса делают значение `ZonedDateTime`; без него это обычное настенное время `PlainDateTime`.

```vue
<script setup lang="ts">
import { ref } from "vue";
import { DateTimeInput, DateTimePanel } from "@zealakit/chrono-vue/datetime";
import type { DateTimeValue } from "@zealakit/chrono-vue/datetime";

const value = ref<DateTimeValue>(null);
</script>

<template>
  <DateTimeInput v-model:value="value" time-zone="Asia/Ho_Chi_Minh" value-time-zone="UTC" name="at" />
  <DateTimePanel v-model:value="value" time-zone="Asia/Ho_Chi_Minh" value-time-zone="UTC" disable-past default-time="09:00" />
</template>
```

### DateTime parts

Контейнеры предоставляют контексты Date и Time; сетка, ячейки, колонки и опции внутри — это части, которые вы импортируете из `/date` и `/time`. Пустой `DateTimePanel` рисует раскладку по умолчанию.

| Part | Default element | Notes |
| --- | --- | --- |
| `DateTimeInput` | `div` | Одна группа сегментов или поле даты и поле времени |
| `DateTimeInputSegment, DateTimeInputLiteral, DateTimeInputClearButton` | `span, span, button` | Любая часть даты или времени и очистка |
| `DateTimeInputDateField, DateTimeInputTimeField` | `input, input` | Текстовый режим: два поля |
| `DateTimeInputTimeZone` | `span` | Отображаемый часовой пояс в виде текста |
| `DateTimeRangeInput, DateTimeRangeInputStart, DateTimeRangeInputEnd` | `div` | Два поля в одной группе |
| `DateTimePanel, DateTimePanelDate, DateTimePanelTime` | `div` | Контейнер и два контекста |
| `DateTimeRangePanel, DateTimeRangePanelDate` | `div` | Контейнер и контекст диапазона дат |
| `DateTimeRangePanelStartTime, DateTimeRangePanelEndTime` | `div` | Два временных контекста диапазона |

### Time zones and daylight saving time

`timeZone` — это пояс, который видит и редактирует пользователь. `valueTimeZone` (например, `"UTC"`) — пояс выдаваемого значения: тот же момент времени, сохранённый так, как нужно вам. `disambiguation` (`compatible`, `earlier`, `later`, `reject`) определяет настенное время, попадающее в пропуск или перекрытие летнего времени. Время в пропуске сохраняет введённое настенное время на экране и выставляет `data-adjusted`; при `reject` состояние становится `nonexistent-time`. `getDayInstants` перечисляет реальные моменты дня (повторяющийся час появляется дважды со своим смещением), а `resolveWall` показывает, как разрешается одно настенное время.

### Limits, default time and commit

`min` и `max` принимают дату-время: дни вне их отключены, а на граничном дне — время до `min` или после `max`. `disablePast` делает `min` текущим временем в `timeZone` (`now` можно передать). `isTimeDisabled(time, date)` получает выбранную дату. `defaultTime` заполняет время при первом выборе даты, чтобы значение сразу было полным. Выбор новой даты сохраняет время; если оно становится отключённым, значение сбрасывается в `null`, а опция помечается. `onValueCommit` срабатывает при коммите части времени, но никогда при выборе даты. Диапазон коммитится при коммите конечного времени; `minDuration` и `maxDuration` (в минутах) отключают конечное время, которое их нарушает.

### DateTime forms and text mode

Задайте `name`, и корень отрендерит скрытый input: значение ISO со смещением для зонированного значения (`2026-11-17T09:30:00+07:00`), иначе `2026-11-17T09:30`. `formValue(value)` заменяет его (например, для отправки UTC). Диапазон использует `name-start` и `name-end`. В сегментированном режиме части даты и времени образуют одну остановку Tab; в текстовом режиме есть два подписанных нативных поля, каждое разбирается отдельно, а вставка полной даты-времени, например `2026-11-17T09:30` или `17/11/2026 9:30`, заполняет оба.

### Which component do I need?

Выберите наименьший компонент, который вмещает ваше значение. `DateTimeInputValue` — это тип основания `DateTimeInput` (теперь такое имя есть у компонента).

| I need | Use |
| --- | --- |
| День | `DateInput`, `DatePanel` (`/date`) |
| Диапазон дней или несколько дней | `DateRangeInput`, `DateRangePanel`, `MultiDatePanel` (`/date`) |
| Время суток или слот | `TimeInput`, `TimePanel` (`/time`) |
| Часы работы или смена | `TimeRangeInput`, `TimeRangePanel` (`/time`) |
| Момент с часовым поясом | `DateTimeInput`, `DateTimePanel` (`/datetime`) |
| Бронирование от момента до момента | `DateTimeRangeInput`, `DateTimeRangePanel` (`/datetime`) |
| Представления дней с событиями | `Calendar`, `MiniCalendar` (`/calendar`) |

## Availability

Опишите доступность один раз и передайте её как `availability`; Chrono затеняет закрытое время в календаре и блокирует те же времена во всех пикерах. `blocked` побеждает `open`, правила выполняются в `timeZone` спецификации, а `leadTime`, `cutoffTime` и `bookingWindow` ограничивают, насколько рано и далеко вперёд можно выбрать время.

```vue
<script setup lang="ts">
import { CalendarBackground, useCalendarState } from "@zealakit/chrono-vue/calendar";
const state = useCalendarState();
</script>

<template>
  <Calendar :availability="{ blocked: [{ type: 'daily', start: '18:00', end: '08:00' }] }">
    <CalendarTimeGrid>
      <template #default>
        <CalendarBackground
          v-for="piece in state.value.backgrounds"
          :key="piece.key"
          :piece="piece"
        />
      </template>
    </CalendarTimeGrid>
  </Calendar>
</template>
```

| Option | Where | Purpose |
| --- | --- | --- |
| `availability` | Calendar и каждая часть date, time и datetime | Спецификация, скомпилированная модель или функция от контекста перетаскивания. |
| `backgrounds` | Calendar | `"unavailable"` (по умолчанию), `"available"`, `"both"` или `false`. |
| `availabilityBlocksInteraction` | Calendar | По умолчанию `true`; выделение и перемещение по закрытому времени недопустимы. |
| `getResourceAvailability` | Calendar | Часы для конкретного ресурса, для представлений ресурсов. |
| `getAvailabilityLabel` | Calendar | Текст для заблокированного правила (по умолчанию `reason` первого правила). |

Chrono предлагает; приложение решает. Реальная доступность (комнаты, персонал, склад) остаётся в вашем слое данных. Ячейки месяца получают `data-unavailable` и `data-partially-available`; фоновые фрагменты имеют `aria-hidden` и несут `data-status`, `data-rule-id` и позиции `--chrono-background-*`.

## Messages

Каждое доступное имя и слово состояния — это сообщение. Передайте `messages` с любым из этих ключей, чтобы переопределить их (остальные ключи сохраняют английское значение по умолчанию). Значения с заполнителями `{name}` должны сохранять их.

| Key | Default |
| --- | --- |
| `today` | `today` |
| `selected` | `selected` |
| `unavailable` | `unavailable` |
| `partiallyAvailable` | `partially available` |
| `disabled` | `disabled` |
| `rangeStart` | `range start` |
| `rangeEnd` | `range end` |
| `inRange` | `in range` |
| `previous` | `Previous` |
| `next` | `Next` |
| `goToToday` | `Today` |
| `calendar` | `Calendar` |
| `weekNumber` | `Week {number}` |
| `hasEvents` | `has events` |
| `events` | `events` |
| `moreEvents` | `{count} more events` |
| `allDay` | `All day` |
| `cellEvents` | `{count} events` |
| `selectionCreated` | `Selected {range}` |
| `selectionCancelled` | `Selection cancelled` |
| `eventSelected` | `Event selected` |
| `recurring` | `recurring event` |
| `editInstructions` | `Press M to move, R to resize` |
| `moving` | `Moving {event}, {range}` |
| `resizing` | `Resizing {event}, {range}` |
| `movedTo` | `Moved to {range}` |
| `resizedTo` | `Resized to {range}` |
| `changeCancelled` | `Change cancelled` |
| `notAllowedHere` | `Not allowed here` |
| `chooseMonth` | `Choose month` |
| `chooseYear` | `Choose year` |
| `clear` | `Clear` |
| `startDate` | `Start date` |
| `endDate` | `End date` |
| `selectedCount` | `{count} dates selected` |
| `placeholderDay` | `dd` |
| `placeholderMonth` | `mm` |
| `placeholderYear` | `yyyy` |
| `day` | `Day` |
| `month` | `Month` |
| `year` | `Year` |
| `empty` | `Empty` |
| `placeholderHour` | `hh` |
| `placeholderMinute` | `mm` |
| `placeholderSecond` | `ss` |
| `placeholderDayPeriod` | `--` |
| `hour` | `Hour` |
| `minute` | `Minute` |
| `second` | `Second` |
| `dayPeriod` | `AM/PM` |
| `startTime` | `Start time` |
| `endTime` | `End time` |
| `time` | `Time` |
| `date` | `Date` |
| `adjustedTime` | `adjusted for daylight saving time` |
| `timeZone` | `Time zone` |
| `startDateTime` | `Start date and time` |
| `endDateTime` | `End date and time` |

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-chrono-calendar` | root | Помечает корень календаря. `data-view` и `data-layout` содержат активное представление и макет. |
| `data-today` | cells, headers | Этот день — сегодня. Также устанавливается `aria-current="date"`. |
| `data-selected`, `data-highlighted` | cells, headers | Задаётся из `selectedDate` и `highlightedDates`. |
| `data-outside-month`, `data-weekend`, `data-hidden` | cells | День вне отображаемого месяца, выходной или скрыт через `hiddenDays`. |
| `data-focused` | cells, headers | День с roving tabindex. Стилизуйте `:focus-visible` для рамки фокуса с клавиатуры. |
| `data-disabled` | cells, nav buttons | За пределами `min` и `max`, или навигация дальше невозможна. Также ставится `aria-disabled`. |
| `data-marked`, `data-in-range` | Mini Calendar cells | Из `isMarked` и внутри синхронизированного видимого диапазона. |
| `data-slot-start`, `data-working-hours` | time grid slots | Время начала слота и находится ли он в рабочем времени. |
| `data-chrono-key` | cells, headers | ISO-дата ячейки. Полезно для тестов и делегированных обработчиков. |

## Compatibility

**Публичный API** (начиная с 1.0) — это каждый экспорт точки входа адаптера, props и события компонентов, документированные атрибуты `data-*` и роли ARIA, каждое пользовательское свойство `--chrono-*`, документированное поведение клавиатуры и типы значений. Ломающие изменения выходят только в мажорных версиях, а переименование или удаление атрибута `data-*` или пользовательского свойства считается ломающим изменением. Устаревание объявляется в минорной версии предупреждением при разработке и примечанием в README и удаляется не раньше следующей мажорной версии. Внутренности ядра, `src/shared/`, структура файлов внутри `dist` и точный текст предупреждений при разработке не являются публичными.

**Поддерживаемые среды:** последние две версии Chrome, Edge, Firefox и Safari, а также актуальные iOS Safari и Android Chrome. React 18 и 19, Vue 3.5 и новее, Svelte 5.

## Agent Skill

[Навык Chrono Vue](https://github.com/zealakit/chrono/blob/main/skills/chrono-vue.md) описывает шаги интеграции для агентов.

## License

MIT © Zealakit

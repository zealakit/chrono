# @zealakit/chrono-svelte

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Headless-компоненты Calendar для Svelte: представления месяца, недели, рабочей недели, дня, расписания (agenda), нескольких месяцев и пользовательские представления, навигация и Mini Calendar. Визуальное оформление полностью под вашим контролем.

Chrono не поставляет CSS и не задаёт никаких визуальных стилей. Части рендерят ваши собственные элементы и классы; состояние передаётся через атрибуты `data-*` и ARIA, поэтому внешний вид полностью определяется вашим CSS.

До 1.0: API может меняться между минорными версиями.

> **Note**
> Chrono — это сфокусированный набор headless-представлений Calendar и компонентов Date, Time и DateTime. Он не поставляет CSS и не рендерит стилизованную разметку, поэтому вы полностью контролируете внешний вид. В релизе 0.8.0 добавлены повторяющиеся события в виде опционального пакета. Новая точка входа `/date` добавляет поля ввода и панели даты; `/time` — поля ввода и панели времени; `/datetime` объединяет их.
>
> Chrono не является полноценной UI-библиотекой или дизайн-системой и не содержит кода всплывающих окон, оверлеев или позиционирования. Помещайте его панели внутрь собственного всплывающего окна, когда оно нужно.

## Install

```bash
pnpm add @zealakit/chrono @zealakit/chrono-svelte @zealakit/ui-engine
```

Peer-зависимости: `svelte` `^5.20.0`.

## Calendar

### Quick start

Создайте календарь, затем скомпонуйте его части. Каждая часть опциональна; рендерьте только то, что вам нужно.

```svelte
<script lang="ts">
  import {
    Calendar,
    CalendarMonthGrid,
    CalendarNextButton,
    CalendarPrevButton,
    CalendarTitle,
  } from "@zealakit/chrono-svelte";
</script>

<Calendar locale="en-US" weekStartsOn={1}>
  <CalendarPrevButton>Prev</CalendarPrevButton>
  <CalendarTitle />
  <CalendarNextButton>Next</CalendarNextButton>
  <CalendarMonthGrid class="month" />
</Calendar>
```

### Import styles

Каждый домен доступен как из корневой точки входа, так и из собственного подпути. Оба варианта дают одни и те же привязки, поэтому их можно свободно смешивать.

```ts
// Domain subpath
import { Calendar, CalendarMonthGrid } from "@zealakit/chrono-svelte/calendar";

// Root entry: re-exports every domain, same bindings
import { Calendar, getCalendarTitle } from "@zealakit/chrono-svelte";
```

Корневая точка входа также реэкспортирует те же утилиты, поэтому Server Component или серверное действие могут вызывать их без загрузки кода компонентов.

### Parts

| Part | Renders | Purpose |
| --- | --- | --- |
| `Calendar` | `div` | Создаёт календарь. Принимает приведённые ниже опции. |
| `CalendarTitle` | `h2` | Текст заголовка. Вежливо объявляется при изменении. |
| `CalendarPrevButton`, `CalendarNextButton`, `CalendarTodayButton` | `button` | Навигация. Кнопки «назад» и «вперёд» получают `aria-disabled` на `min` и `max`. |
| `CalendarViewButton` | `button` | Переключает на свой `view`. `aria-pressed` отмечает активное представление. |
| `CalendarMonthGrid` | `table` | Заголовки дней недели, опциональные номера недель и по одной ячейке на день. `month` выбирает сетку в представлении нескольких месяцев. |
| `CalendarWeekdayHeader`, `CalendarWeekNumber`, `CalendarCell` | `th`, `th`, `td` | Элементы месячной сетки. Используйте их для построения собственной сетки. |
| `CalendarTimeGrid` | `div` | Колонки дней и временные слоты, пока без событий. |
| `CalendarTimeGridColumnHeader` | `div` | Фокусируемый заголовок дня во временной сетке. |
| `CalendarTimeGridSlot` | `div` | Один слот одного дня. Пока не фокусируется. |
| `CalendarAgenda`, `CalendarAgendaDay` | `ul`, `li` | Список расписания и его дни. |
| `MiniCalendar` | `div` | Месячный календарь, опционально синхронизируемый с основным. |
| `MiniCalendarTitle`, `MiniCalendarPrevButton`, `MiniCalendarNextButton` | `h2`, `button`, `button` | Заголовок и перелистывание Mini Calendar. |
| `MiniCalendarGrid`, `MiniCalendarWeekdayHeader`, `MiniCalendarCell` | `table`, `th`, `td` | Сетка Mini Calendar и её элементы. |

### Calendar options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `view` | `string` | — | Управляемый id представления: `month`, `week`, `workWeek`, `day`, `agenda`, `multiMonth` или пользовательский. |
| `defaultView` | `string` | `"month"` | Начальное представление в неуправляемом режиме. |
| `date` | `DateInput` | — | Управляемая дата, вокруг которой строится диапазон. |
| `defaultDate` | `DateInput` | today | Начальная дата в неуправляемом режиме. |
| `onViewChange` | `(view) => void` | — | Представление изменилось. |
| `onDateChange` | `(date) => void` | — | Дата, вокруг которой строится диапазон, изменилась. |
| `onVisibleRangeChange` | `(range, { view }) => void` | — | Срабатывает один раз после монтирования и при каждом изменении видимого диапазона. Загружайте события для этого диапазона. |
| `onDateActivate` | `(date, { view, source }) => void` | — | На день кликнули или нажали Enter. Calendar больше ничего не делает; вы сами решаете, что это значит. |
| `views` | `Record<string, ViewDefinition>` | — | Пользовательские представления, объединяемые поверх встроенных. |
| `locale` | `string` | runtime locale | Тег BCP 47. Передавайте его для серверного рендеринга. |
| `weekStartsOn` | `1`–`7` | locale | Первый день недели, 1 = понедельник. |
| `hiddenDays` | `DayOfWeek[]` | `[]` | Скрыть дни недели во всех раскладках. |
| `timeZone` | `string` | runtime zone | Часовой пояс IANA, используемый для определения сегодняшнего дня. |
| `now` | `number` | `Date.now()` | Миллисекунды epoch, используемые как текущее время. Передавайте для серверного рендеринга. |
| `min`, `max` | `DateInput` | — | Ограничение навигации. Дни вне диапазона помечаются `data-disabled`. |
| `timeGrid` | `{ start, end, step, workingHours }` | 30-minute slots | Ось времени временной сетки. `step` задаётся в минутах; `workingHours` — `{ start, end, days }`. |
| `weekNumbers` | `"iso" \| "locale" \| false` | `false` | Показывать номера недель в месячных сетках. |
| `messages` | `Partial<Messages>` | English | Доступные имена и слова состояния. Поставляется только английский; передайте свои строки для перевода. |
| `selectedDate` | `DateInput` | — | Помечает день атрибутом `data-selected`. Calendar никогда не меняет его сам; вы задаёте его, например, из `onDateActivate`. |
| `highlightedDates` | `DateInput[] \| (date) => boolean` | — | Помечает дни атрибутом `data-highlighted`. |

### Views

Представление — это данные: раскладка, длительность и выравнивание. Добавляйте свои через `views`.

| View | Layout | Range |
| --- | --- | --- |
| `month` | month | Один месяц со смежными днями, 6 строк. |
| `week` | time grid | Одна неделя. |
| `workWeek` | time grid | Одна неделя без выходных текущей локали. |
| `day` | time grid | Один день. |
| `agenda` | list | Семь дней от выбранной даты. |
| `multiMonth` | month | Три месяца. |

```svelte
<Calendar
  views={{ threeDay: { layout: "time-grid", length: { days: 3 }, align: "day" } }}
  defaultView="threeDay"
/>
```

### Controlled usage

Не задавайте `view` и `date` для неуправляемого режима или управляйте ими самостоятельно. Calendar только сообщает об изменениях и никогда ничего не сохраняет.

```svelte
<script lang="ts">
  let view = $state("month");
  let date = $state(toPlainDate("2026-11-17"));
</script>

<Calendar bind:view {date} onDateChange={(next) => (date = next)} />
```

### Mini Calendar

У Mini Calendar есть собственный месяц. Передайте `syncWith`, и он будет следовать за основным календарём, когда основная дата выходит за пределы его месяца; пользователь по-прежнему может перелистывать его независимо.

```svelte
<MiniCalendar
  syncWith={range ? { date, visibleRange: range } : undefined}
  isMarked={hasEvents}
  onNavigate={(next) => (date = next)}
>
  <MiniCalendarPrevButton />
  <MiniCalendarTitle />
  <MiniCalendarNextButton />
  <MiniCalendarGrid />
</MiniCalendar>
```

`MiniCalendar` принимает `month` / `defaultMonth` / `onMonthChange`, `syncWith` (`{ date, visibleRange }` основного календаря), `isMarked` (`(date) => boolean`, например дни с событиями), `onNavigate` (`(date) => void`) и общие опции `locale`, `weekStartsOn`, `timeZone`, `now`, `min`, `max`, `weekNumbers`, `messages`, `selectedDate` и `highlightedDates`.

### Keyboard

| Key | Action |
| --- | --- |
| `←` `→` | Предыдущий или следующий день. В локалях с письмом справа налево меняются местами. |
| `↑` `↓` | Предыдущая или следующая неделя в месячной сетке; предыдущий или следующий день в расписании. |
| `Home` `End` | Начало или конец недели, либо первый или последний день временной сетки или расписания. |
| `PageUp` `PageDown` | Предыдущий или следующий диапазон (месяц, неделя, ...). В месячной сетке `Shift` сдвигает на год. |
| `Enter` | Активирует сфокусированный день (`onDateActivate`). |

### Server rendering

Передавайте `now` и `locale` (и `timeZone`), чтобы сервер и клиент рендерили одинаковую разметку. Без них Chrono читает системные часы и локаль среды выполнения, которые различаются на сервере и в браузере.

```svelte
<Calendar {now} locale="en-US" timeZone="UTC" />
```

## SvelteKit

Во время рендера ничто не обращается к DOM. В SvelteKit рендерьте календарь как обычно и передавайте `now` и `locale` с сервера.

```ts
// Utilities have no browser dependency and run on the server.
import { getCalendarTitle, getRange } from "@zealakit/chrono-svelte/calendar";
```

## Events

Передайте `events` и рендерьте сегменты каждой ячейки с помощью `CalendarEvents` и `CalendarEvent`; Chrono вычисляет дорожки, колонки, переполнение и флаги продолжения, а вы рендерите содержимое. Передайте `eventLimit="auto"`, чтобы измерять видимую ячейку, и слушайте `onSelectRange` для создания событий перетаскиванием.

```svelte
<Calendar {events} eventLimit="auto" onSelectRange={create}>
  <CalendarMonthGrid>
    {#snippet children(day)}
      <CalendarEvents {day}>
        {#snippet children(segments)}
          {#each segments as segment (segment.key)}<CalendarEvent {segment} />{/each}
        {/snippet}
      </CalendarEvents>
    {/snippet}
  </CalendarMonthGrid>
</Calendar>
```

| Part | Renders | Purpose |
| --- | --- | --- |
| `CalendarEvents` | `div` | Список событий одной ячейки; сниппет получает сегменты этой ячейки. |
| `CalendarEvent` | `div` | Один сегмент, где `segment.event` — ваш исходный объект. |
| `CalendarMoreButton` | `button` | Кнопка «+N more»; вызывает `onMoreActivate`. |
| `CalendarAllDayRow` | `div` | Строка событий на весь день во временной сетке; сниппет получает `{ days, segments }`. |
| `CalendarNowIndicator` | `div` | Линия текущего времени, рендерится только когда попадает в пределы оси. |
| `CalendarSelectionPreview` | `div` | По одному элементу предпросмотра выделения на каждый охваченный день. |

Позиции событий — это безразмерные числа в пользовательских свойствах `--chrono-event-*`, поэтому единицы измерения и способ раскладки определяет ваш CSS. `Enter` или `F2` переводит фокус внутрь событий ячейки, `Space` выбирает, `Enter` активирует, а `Escape` возвращает к дню.

### Recurring events

Повторяющиеся события — это **опциональный пакет**: импортируйте `recurrence` и передайте его как опцию `recurrence`. Приложения, которые его не импортируют, сохраняют базовый размер бандла и видят только первое вхождение каждой серии.

```svelte
<script>
  import { Calendar, CalendarEvent, CalendarEvents, CalendarMonthGrid, recurrence } from "@zealakit/chrono-svelte";
</script>

<Calendar {recurrence} {events}>
  <CalendarMonthGrid>
    {#snippet children(day)}
      <CalendarEvents {day}>
        {#snippet children(segments)}
          {#each segments as segment (segment.key)}<CalendarEvent {segment} />{/each}
        {/snippet}
      </CalendarEvents>
    {/snippet}
  </CalendarMonthGrid>
</Calendar>
```

Задайте серии `rrule` (строку RFC 5545 или разобранное правило) и при необходимости `exdates` и `rdates`. Chrono поддерживает `FREQ` DAILY, WEEKLY, MONTHLY и YEARLY с `INTERVAL`, `COUNT`, `UNTIL`, `BYDAY` (включая порядковые значения вроде `-1FR`), `BYMONTHDAY`, `BYMONTH` и `WKST`. Всё за пределами этого подмножества откатывается к первому вхождению и один раз для каждой серии и кода ошибки вызывает `onRecurrenceError(event, error)`.

- Вхождения сохраняют настенное время серии в отображаемой `timeZone`, поэтому стендап в 09:00 остаётся в 09:00 при переходе на летнее время.
- `COUNT` считает сгенерированные вхождения до применения `exdates`; `UNTIL` включителен. Несуществующие даты (31 февраля) пропускаются.
- Переопределение — это событие с `recurringId` (id серии) и `recurrenceId` (исходное время начала вхождения). Оно заменяет это вхождение.
- `segment.recurrence` содержит `{ recurringId, occurrenceStart, isOverride, series }`; ключи вхождений имеют вид `${seriesId}:${occurrenceStart}`.
- Редактирование остаётся предложением: `onEventChange` также получает `change.recurrence`. Спросите пользователя, нужно ли изменить только это вхождение, это и последующие или все вхождения, затем вызовите `applyRecurrenceChange` или `applyRecurrenceDelete` и сохраните возвращённые события самостоятельно. Chrono никогда не изменяет `events`.
- `expandRecurrence`, `parseRRule` и `stringifyRRule` — чистые функции, поэтому те же правила можно разворачивать на сервере.

### Move and resize

Установите `editable`, чтобы разрешить перемещение и изменение размера событий. Chrono только **предлагает** изменение: `onEventChange(proposal)` получает `{ kind, event, from, to, source }`, а решение принимает ваше приложение. Верните `false` (или промис, разрешающийся в `false`), чтобы отклонить изменение; любое другое значение принимает его, и событие остаётся в состоянии `data-pending`, пока ваши `events` не будут содержать новое время (или не истечёт `pendingTimeout`, по умолчанию 10 с). Chrono никогда не изменяет `events` сам, не сохраняет и не синхронизирует данные.

```svelte
<Calendar editable {events} onEventChange={(change) => save(change)}>
  <CalendarMonthGrid>
    {#snippet children(day)}
      <CalendarEvents {day}>
        {#snippet children(segments)}
          {#each segments as segment (segment.key)}
            <CalendarEvent {segment}>
              <CalendarEventResizeHandle {segment} edge="end" />
            </CalendarEvent>
          {/each}
        {/snippet}
      </CalendarEvents>
      <CalendarEventDragPreview {day} />
    {/snippet}
  </CalendarMonthGrid>
</Calendar>
```

| Option | Purpose |
| --- | --- |
| `editable`, `isEventEditable` | Включает редактирование для всего календаря или отдельного события. Событие также может задать `editable`, `movable` или `resizable` равным `false`. |
| `snapDuration`, `defaultTimedDuration` | Шаг привязки в минутах (по умолчанию: длительность слота) и длительность события на весь день при перетаскивании во временную сетку (по умолчанию 60). |
| `allowAllDayConversion` | Разрешает перетаскивание между строкой «весь день» и временной сеткой (по умолчанию `true`). |
| `validateEventChange` | Верните `false`, чтобы пометить цель как `data-invalid` и заблокировать сброс. |
| `autoScroll`, `scrollContainer` | Прокручивает контейнер, когда указатель приближается к краю. |
| `keyboardShortcuts` | `M` перемещает, `R` изменяет конец, `Shift+R` — начало; `false` отключает их. Стрелки сдвигают по шагу, `Enter` завершает, `Escape` отменяет. |

`CalendarEventResizeHandle` рендерит маркер изменения размера внутри события, а `CalendarEventDragPreview` — по одному элементу предпросмотра `aria-hidden` на каждую охваченную ячейку во время перетаскивания. Chrono записывает только состояния `data-*` и числа `--chrono-*`: задайте `touch-action: none` для событий и маркеров в вашем CSS и самостоятельно стилизуйте `[data-dragging]`, `[data-pending]` и `[data-invalid]`. Для начала перетаскивания нужно смещение на 4 px (для касания — удержание 400 мс), поэтому обычный клик по-прежнему выбирает событие.

### Resources

Представления ресурсов — это **опциональный пакет представлений**: импортируйте `resourceViews` и передайте в `views`, чтобы приложения без ресурсов не включали этот код в бандл. Передайте `resources` (плоский список; `parentId` задаёт дерево) и укажите событиям `resourceId` (один id или массив для отображения события сразу в нескольких ресурсах). Chrono рассчитывает колонки, строки и события; ресурсы, права и правила остаются на стороне вашего приложения.

```svelte
<Calendar views={resourceViews} defaultView="timelineWeek" resources={rooms} events={bookings}>
  <CalendarTimeline>
    {#snippet children(layout)}
      {#each layout.rows as row (row.key)}
        <CalendarTimelineRow {row}>
          <CalendarTimelineRowHeader {row} />
          {#each layout.pieces.filter((p) => p.rowKey === row.key) as piece (piece.key)}
            <CalendarResourceEvent {piece} />
          {/each}
        </CalendarTimelineRow>
      {/each}
    {/snippet}
  </CalendarTimeline>
</Calendar>
```

Состояние сворачивания задаётся через `bind:collapsedResourceIds`.

| View | Layout |
| --- | --- |
| `resourceDay`, `resourceWeek` | Колонки — это дни × ресурсы (`resourceGrouping`: `"resource-first"` или `"date-first"`), каждая колонка строится как обычный день временной сетки. |
| `timelineDay`, `timelineWeek`, `timelineMonth` | По одной строке на ресурс вдоль горизонтальной оси. Определение задаёт `slot` (`{ minutes }`, `{ days }` или `{ weeks }`) и `headerRows` (например, `["day", "hour"]`). |

Части: `CalendarResourceGrid`, `CalendarResourceHeader`, `CalendarResourceGroupHeader`, `CalendarTimeline`, `CalendarTimelineHeaderCell`, `CalendarTimelineRow`, `CalendarTimelineRowHeader`, `CalendarTimelineCell` и `CalendarResourceEvent`.

На таймлайне события имеют `--chrono-event-left` и `--chrono-event-width` (доли оси), а каждая строка — `--chrono-row-lanes`, поэтому размеры полностью задаются вашим CSS. Сгруппированные ресурсы используют паттерн `treegrid` (`aria-level`, `aria-expanded`); `collapsedResourceIds` (или `toggleResource`) сворачивает группу. `zoomLevels` перечисляет id представлений от самого детального к самому крупному для `zoomIn()` и `zoomOut()`. `resourceWindow` и `slotWindow` (полуоткрытые) рассчитывают только видимое окно и отдают полные счётчики, чтобы ими мог управлять виртуализатор приложения; Chrono не поставляет виртуализатор. События без `resourceId` в представлениях ресурсов не отображаются. Пока не реализовано: перетаскивание между ресурсами, рабочие часы для отдельных ресурсов, `scrollToTime` и навигация стрелками в `treegrid`.

## Date

Пять независимых нестилизованных компонентов: `DateInput`, `DatePanel`, `DateRangeInput`, `DateRangePanel` и `MultiDatePanel`. Они работают по отдельности, вместе через общее значение и внутри любого выбранного вами всплывающего окна. В Chrono нет всплывающих окон: открытие, позиционирование и закрытие принадлежат вашему приложению.

### Date quick start

Разделите одно значение между полем ввода и панелью. Ввод перемещает панель; выбор дня заполняет поле.

```svelte
<script lang="ts">
import { DateInput, DatePanel } from "@zealakit/chrono-svelte/date";
import type { DateValue } from "@zealakit/chrono-svelte/date";

let value = $state<DateValue>(null);
</script>

<DateInput bind:value name="check-in" />
<DatePanel bind:value />
```

### Date parts

Каждая часть опциональна. Панель или поле ввода без дочерних элементов рисуют раскладку по умолчанию; скомпонуйте части для собственной разметки.

| Part | Default element | Notes |
| --- | --- | --- |
| `DateInput` | `div` | Группа сегментов или текстовое поле при `mode="text"` |
| `DateInputSegment, DateInputLiteral` | `span` | Одна часть (spinbutton) и разделитель |
| `DateInputTextField, DateInputClearButton` | `input, button` | Поле в текстовом режиме и кнопка очистки |
| `DateRangeInput, DateRangeInputStart, DateRangeInputEnd` | `div` | Два поля в одной группе |
| `DatePanel, DateRangePanel, MultiDatePanel` | `div` | Три корня панелей; диапазон показывает два месяца |
| `DatePanelTitle, DatePanelLevelButton` | `h2, button` | Заголовок и заголовок как переключатель уровня |
| `DatePanelPrevButton, DatePanelNextButton, DatePanelTodayButton` | `button` | Перелистывание и переход к сегодняшнему дню |
| `DatePanelGrid, DatePanelWeekdayHeader, DatePanelWeekNumber, DatePanelCell` | `table, th, td` | Сетка текущего уровня |

### Change and commit

`onValueChange` срабатывает при каждом изменении, включая неполный диапазон. `onValueCommit` срабатывает, когда выбор завершён: выбран день, у диапазона выбраны оба конца или введённое значение корректно при потере фокуса или нажатии Enter. Закрывайте всплывающее окно при commit. Множественный выбор никогда не коммитится сам; вызывайте `commit()`.

### Date keyboard

Клавиши со стрелками, Home/End и PageUp/PageDown перемещают фокус. Enter или Space выбирает (переключает в панели множественного выбора; Shift+Enter добавляет диапазон от последнего выбранного дня). Ctrl или Cmd с ArrowUp поднимает на уровень выше (день, месяц, год). Escape отменяет черновик диапазона, а в остальных случаях не перехватывается, чтобы ваше всплывающее окно могло закрыться. В поле ввода цифры вводятся и переводят фокус дальше, ArrowUp и ArrowDown изменяют значение с циклическим переходом, Backspace очищает часть, а ArrowLeft и ArrowRight переключают между частями (в языках с письмом справа налево направления меняются).

### Forms and validity

Укажите `name`, и корневой элемент отрендерит скрытый input со значением ISO (`2026-11-17`). Для диапазона используются `name-start` и `name-end` (или `startName` и `endName`); панель множественного выбора не является полем формы. Сброс формы восстанавливает `defaultValue`. Некорректный ввод сохраняет введённый текст и сообщает `validity` (`empty`, `incomplete`, `invalid-date`, `before-min`, `after-max`, `disabled`, `unavailable`, `valid`) через `aria-invalid` и `data-invalid`; текст ошибки остаётся за вами.

### Range presets

`getPresetRange(preset, { today, weekStartsOn, fiscalYearStartMonth })` возвращает включительный диапазон для `today`, `yesterday`, `last7Days`, `last30Days`, `thisWeek`, `lastWeek`, `thisMonth`, `lastMonth`, `thisQuarter`, `lastQuarter`, `yearToDate`, `thisYear`, `lastYear` или пользовательского `{ unit, amount, align }`. `matchPreset` определяет, какой пресет совпадает с текущим значением — удобно для `aria-pressed` на ваших кнопках. Пресеты — это чистые функции: кнопки вы делаете сами.

### Popup recipes

Помещайте панель в любую библиотеку всплывающих окон: задайте `autoFocus`, чтобы фокус переходил в панель (по умолчанию отключено, чтобы встроенная панель не перехватывала фокус), закрывайте по `onValueCommit` и позволяйте окну восстановить фокус. Панель никогда не останавливает Escape, если только не отменила черновик диапазона. Базовый тип `DateInput` экспортируется адаптерами как `DateInputValue`, потому что `DateInput` теперь является компонентом.

## Time

Четыре независимых нестилизованных компонента без даты и без часового пояса: `TimeInput`, `TimePanel`, `TimeRangeInput` и `TimeRangePanel`. Они подходят для часов работы, рабочего времени, ежедневных расписаний и слотов записи. Как и компоненты Date, они не имеют собственного всплывающего окна.

### Time quick start

Разделите одно значение между сегментированным полем и панелью. Ввод обновляет панель; выбор опции заполняет поле.

```svelte
<script lang="ts">
import { TimeInput, TimePanel } from "@zealakit/chrono-svelte/time";
import type { TimeValue } from "@zealakit/chrono-svelte/time";

let value = $state<TimeValue>(null);
</script>

<TimeInput bind:value name="opens" />
<TimePanel bind:value step={{ minutes: 15 }} />
```

### Time parts

Каждая часть опциональна. Панель без дочерних элементов рисует раскладку по умолчанию.

| Part | Default element | Notes |
| --- | --- | --- |
| `TimeInput` | `div` | Группа сегментов или текстовое поле при `mode="text"` |
| `TimeInputSegment, TimeInputLiteral` | `span` | Одна часть (spinbutton) и разделитель |
| `TimeInputTextField, TimeInputClearButton` | `input, button` | Поле в текстовом режиме и кнопка очистки |
| `TimeRangeInput, TimeRangeInputStart, TimeRangeInputEnd` | `div` | Два поля в одной группе |
| `TimePanel, TimeRangePanel` | `div` | Обе раскладки; список диапазона используется по умолчанию |
| `TimePanelColumn` | `div` | Раскладка колонками: по одному listbox на каждую часть |
| `TimePanelList, TimePanelGroup, TimePanelGroupLabel` | `div` | Раскладка списком и её группы |
| `TimePanelOption` | `div` | Одно время или слот; пользовательское содержимое может читать `slot.data` |
| `TimeRangePanelStart, TimeRangePanelEnd` | `div` | Раскладка диапазона колонками: по одному набору колонок для начала и конца |

### Layouts and slots

`layout="columns"` показывает по одному listbox на каждую часть (час, минута, секунда, время суток). `layout="list"` показывает один listbox со временем через каждый `step`, либо со слотами через `slotDuration` или явный массив `slots` (`{ start, end?, available?, data? }`). Поле `data` у слота принадлежит вам: читайте его в содержимом опции. `groupBy` принимает `"hour"`, `"dayPeriod"` (метки из `Intl`) или вашу функцию. `granularity` принимает `hour`, `minute` или `second`, `hourCycle` — `h12` или `h23` (по умолчанию из локали), а `step` задаёт интервал минут или секунд. Запрещённые часы или опции остаются фокусируемыми, но не выбираются.

### Overnight ranges

Временной диапазон полуоткрытый `[start, end)`. При `allowOvernight` значение `end` раньше `start` означает следующий день (`23:00` до `02:00`, `duration` 180 минут, `crossesMidnight` равно true). `09:00` до `09:00` всегда даёт `end-before-start`. `minDuration` и `maxDuration` (в минутах) помечают нарушающие их опции атрибутом `data-range-blocked`. В списке два выбора образуют диапазон: при `slotDuration` концом становится конец выбранного слота.

### Time keyboard

Панель представляет собой одну остановку Tab. В колонках стрелки влево и вправо переключают колонку, вверх и вниз перемещают внутри неё, Home и End переходят к краям, PageUp и PageDown сдвигают на 3 часа или 15 минут, цифры работают как быстрый поиск (`1`, затем `5` фокусирует 15), а Enter или Space выбирают значение. В списке стрелки вверх и вниз, Home, End, PageUp и PageDown перемещают фокус, а цифры выполняют быстрый поиск. Escape отменяет только черновик диапазона. В поле ввода цифры вводятся и переводят фокус дальше, ArrowUp и ArrowDown изменяют значение с шагом `step` и циклическим переходом, а ввод `a` или `p` (первые буквы локализованных меток) задаёт время суток.

### Time forms and validity

Укажите `name`, и корневой элемент отрендерит скрытый input со значением `09:30` (`09:30:15` при `granularity="second"`); для диапазона используются `name-start` и `name-end`. Введённые значения никогда не перезаписываются: значение не на сетке `step` сохраняется и сообщается как `validity: "off-step"` (есть `snapTime`, если нужно округлять при потере фокуса). Остальные состояния: `empty`, `incomplete`, `before-min`, `after-max`, `disabled`, `unavailable`, `valid`, а для диапазонов также `end-before-start`, `too-short` и `too-long`. В текстовом режиме распознаются `9`, `930`, `9:30`, `9.30`, `9h30`, `21:30`, `9:30 pm` и `9 PM`.

### Time popup recipes

Помещайте панель в любую библиотеку всплывающих окон так же, как панель Date: задайте `autoFocus` внутри окна, закрывайте по `onValueCommit` (последняя колонка конечного набора для диапазона в колонках) и позволяйте окну восстановить фокус. Базовый тип `TimeInput` экспортируется адаптерами как `TimeInputValue`, потому что `TimeInput` теперь является компонентом. `BookingSlot` — это тип слота (базовый `TimeSlot` — это слот оси времени в Calendar).

## DateTime

Четыре компонента, объединяющие Date и Time: `DateTimeInput`, `DateTimePanel`, `DateTimeRangeInput` и `DateTimeRangePanel`. Они переиспользуют контроллеры и части Date и Time и добавляют только то, что требует обоих: взаимные ограничения, часовые пояса и переход на летнее время. Всплывающего окна и выбора часового пояса здесь нет; выбор пояса — это ваш UI.

### DateTime quick start

Поле и панель разделяют одно значение. Часовой пояс делает значение типом `ZonedDateTime`; без него это обычное настенное время `PlainDateTime`.

```svelte
<script lang="ts">
import { DateTimeInput, DateTimePanel } from "@zealakit/chrono-svelte/datetime";
import type { DateTimeValue } from "@zealakit/chrono-svelte/datetime";

let value = $state<DateTimeValue>(null);
</script>

<DateTimeInput bind:value timeZone="Asia/Ho_Chi_Minh" valueTimeZone="UTC" name="at" />
<DateTimePanel bind:value timeZone="Asia/Ho_Chi_Minh" valueTimeZone="UTC" disablePast defaultTime="09:00" />
```

### DateTime parts

Контейнеры предоставляют контексты Date и Time; сетка, ячейки, колонки и опции внутри — это части, которые вы импортируете из `/date` и `/time`. Пустой `DateTimePanel` рисует раскладку по умолчанию.

| Part | Default element | Notes |
| --- | --- | --- |
| `DateTimeInput` | `div` | Одна группа сегментов или поле даты и поле времени |
| `DateTimeInputSegment, DateTimeInputLiteral, DateTimeInputClearButton` | `span, span, button` | Любая часть даты или времени и кнопка очистки |
| `DateTimeInputDateField, DateTimeInputTimeField` | `input, input` | Текстовый режим: два поля |
| `DateTimeInputTimeZone` | `span` | Отображаемый часовой пояс в виде текста |
| `DateTimeRangeInput, DateTimeRangeInputStart, DateTimeRangeInputEnd` | `div` | Два поля в одной группе |
| `DateTimePanel, DateTimePanelDate, DateTimePanelTime` | `div` | Контейнер и два контекста |
| `DateTimeRangePanel, DateTimeRangePanelDate` | `div` | Контейнер и контекст диапазона дат |
| `DateTimeRangePanelStartTime, DateTimeRangePanelEndTime` | `div` | Два контекста времени для диапазона |

### Time zones and daylight saving time

`timeZone` — это пояс, который видит и редактирует пользователь. `valueTimeZone` (например, `"UTC"`) — это пояс выдаваемого значения: тот же самый момент времени, сохранённый так, как нужно вам. `disambiguation` (`compatible`, `earlier`, `later`, `reject`) определяет настенное время, попадающее в пропуск или перекрытие летнего времени. Время в пропуске сохраняет введённое настенное время на экране и выставляет `data-adjusted`; при `reject` состояние становится `nonexistent-time`. `getDayInstants` перечисляет реальные моменты дня (повторяющийся час появляется дважды со своим смещением), а `resolveWall` показывает, как разрешается одно настенное время.

### Limits, default time and commit

`min` и `max` принимают дату-время: дни вне их отключены, а в граничный день отключаются времена раньше `min` или позже `max`. `disablePast` делает `min` равным текущему времени в `timeZone` (`now` можно передать). `isTimeDisabled(time, date)` получает выбранную дату. `defaultTime` подставляет время, когда дата выбрана первой, чтобы значение сразу стало полным. Выбор новой даты сохраняет время; если оно становится недоступным, значение сбрасывается в `null`, а опция помечается. `onValueCommit` срабатывает при коммите части времени, но никогда при выборе даты. Диапазон коммитится при коммите конечного времени; `minDuration` и `maxDuration` (в минутах) отключают конечные времена, нарушающие их.

### DateTime forms and text mode

Укажите `name`, и корневой элемент отрендерит скрытый input: значение ISO со смещением для часового пояса (`2026-11-17T09:30:00+07:00`), иначе `2026-11-17T09:30`. `formValue(value)` заменяет его (например, для отправки в UTC). Диапазон использует `name-start` и `name-end`. В сегментированном режиме части даты и времени образуют одну остановку Tab; в текстовом режиме есть два подписанных нативных поля, каждое из которых парсится отдельно, а вставка полной даты-времени вроде `2026-11-17T09:30` или `17/11/2026 9:30` заполняет оба поля.

### Which component do I need?

Выбирайте наименьший компонент, который вмещает ваше значение. `DateTimeInputValue` — это базовый тип `DateTimeInput` (теперь такое имя есть у компонента).

| I need | Use |
| --- | --- |
| День | `DateInput`, `DatePanel` (`/date`) |
| Диапазон дней или несколько дней | `DateRangeInput`, `DateRangePanel`, `MultiDatePanel` (`/date`) |
| Время суток или слот | `TimeInput`, `TimePanel` (`/time`) |
| Часы работы или смену | `TimeRangeInput`, `TimeRangePanel` (`/time`) |
| Момент времени с часовым поясом | `DateTimeInput`, `DateTimePanel` (`/datetime`) |
| Бронирование от момента до момента | `DateTimeRangeInput`, `DateTimeRangePanel` (`/datetime`) |
| Представления дней с событиями | `Calendar`, `MiniCalendar` (`/calendar`) |

## Availability

Опишите доступность один раз и передайте её через `availability`; Chrono затенит закрытое время в календаре и заблокирует те же времена в каждом селекторе. `blocked` имеет приоритет над `open`, правила выполняются в `timeZone` спецификации, а `leadTime`, `cutoffTime` и `bookingWindow` ограничивают, насколько рано и насколько далеко вперёд можно выбрать время.

```svelte
<script lang="ts">
  import { CalendarBackground, useCalendarState } from "@zealakit/chrono-svelte/calendar";
  const state = useCalendarState();
</script>

<Calendar availability={{ blocked: [{ type: "daily", start: "18:00", end: "08:00" }] }}>
  <CalendarTimeGrid>
    {#snippet children()}
      {#each $state.backgrounds as piece (piece.key)}
        <CalendarBackground {piece} />
      {/each}
    {/snippet}
  </CalendarTimeGrid>
</Calendar>
```

| Option | Where | Purpose |
| --- | --- | --- |
| `availability` | Calendar и каждая часть date, time и datetime | Спецификация, скомпилированная модель или функция от контекста перетаскивания. |
| `backgrounds` | Calendar | `"unavailable"` (по умолчанию), `"available"`, `"both"` или `false`. |
| `availabilityBlocksInteraction` | Calendar | По умолчанию `true`; выделение и перемещение поверх закрытого времени недопустимы. |
| `getResourceAvailability` | Calendar | Часы для конкретного ресурса в представлениях ресурсов. |
| `getAvailabilityLabel` | Calendar | Текст для заблокированного правила (по умолчанию `reason` первого правила). |

Chrono предлагает, приложение решает. Реальная доступность (комнаты, сотрудники, остатки) остаётся в вашем слое данных. Ячейки месяца получают `data-unavailable` и `data-partially-available`; фоновые элементы имеют `aria-hidden` и несут `data-status`, `data-rule-id` и позиции `--chrono-background-*`.

## Messages

Каждое доступное имя и слово состояния является сообщением. Передайте `messages` с любым из этих ключей, чтобы переопределить их (остальные ключи сохраняют английское значение по умолчанию). Значения с заполнителями `{name}` должны их сохранять.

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
| `data-chrono-calendar` | root | Помечает корень календаря. `data-view` и `data-layout` содержат активное представление и раскладку. |
| `data-today` | cells, headers | Этот день — сегодняшний. Также устанавливается `aria-current="date"`. |
| `data-selected`, `data-highlighted` | cells, headers | Устанавливаются из `selectedDate` и `highlightedDates`. |
| `data-outside-month`, `data-weekend`, `data-hidden` | cells | День вне показанного месяца, выходной или скрыт через `hiddenDays`. |
| `data-focused` | cells, headers | День с roving tabindex. Стилизуйте `:focus-visible` для рамки фокуса с клавиатуры. |
| `data-disabled` | cells, nav buttons | Вне `min` и `max`, либо навигация дальше невозможна. Также устанавливается `aria-disabled`. |
| `data-marked`, `data-in-range` | Mini Calendar cells | Из `isMarked` и внутри синхронизированного видимого диапазона. |
| `data-slot-start`, `data-working-hours` | time grid slots | Время начала слота и признак попадания в рабочие часы. |
| `data-chrono-key` | cells, headers | ISO-дата ячейки. Полезно для тестов и делегированных обработчиков. |

## Compatibility

**Публичный API** (начиная с 1.0) — это каждый экспорт точки входа адаптера, пропсы и события компонентов, задокументированные атрибуты `data-*` и роли ARIA, все пользовательские свойства `--chrono-*`, задокументированное поведение клавиатуры и типы значений. Ломающие изменения выходят только в мажорных версиях, причём переименование или удаление атрибута `data-*` или пользовательского свойства считается ломающим изменением. Устаревание объявляется в минорной версии предупреждением в режиме разработки и заметкой в README и удаляется не раньше следующей мажорной версии. Внутренности ядра, `src/shared/`, структура файлов внутри `dist` и точный текст предупреждений разработки не являются публичным API.

**Поддерживаемые среды:** две последние версии Chrome, Edge, Firefox и Safari, а также актуальные iOS Safari и Android Chrome. React 18 и 19, Vue 3.5 и новее, Svelte 5.

## Agent Skill

[Навык Chrono Svelte](https://github.com/zealakit/chrono/blob/main/skills/chrono-svelte.md) описывает шаги интеграции для агентов.

## License

MIT © Zealakit

# @zealakit/chrono-react

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Headless-компоненты Calendar для React: представления месяца, недели, рабочей недели, дня, повестки, нескольких месяцев и пользовательские представления, навигация и Mini Calendar. Визуальное оформление полностью под вашим контролем.

Chrono не поставляет CSS и не задаёт никаких визуальных стилей. Части рендерят ваши собственные элементы и классы; состояние передаётся через атрибуты `data-*` и ARIA, поэтому за внешний вид полностью отвечает ваш CSS.

До 1.0: API может меняться между минорными версиями.

> **Note**
> Chrono — это специализированный набор headless-представлений Calendar и компонентов Date, Time и DateTime. Он не поставляет CSS и не рендерит стилизованную разметку, поэтому вы полностью контролируете внешний вид. В релизе 0.8.0 добавлены повторяющиеся события в виде подключаемого пакета. Новая точка входа `/date` добавляет поля ввода и панели дат; точка входа `/time` добавляет поля ввода и панели времени; точка входа `/datetime` объединяет их.
>
> Chrono не является полноценной UI-библиотекой или дизайн-системой и не содержит кода для всплывающих окон, оверлеев или позиционирования. При необходимости размещайте его панели внутри собственного всплывающего окна.

## Install

```bash
pnpm add @zealakit/chrono @zealakit/chrono-react @zealakit/ui-engine
```

Peer-зависимости: `react` `^18.0.0 || ^19.0.0`, `react-dom` `^18.0.0 || ^19.0.0`.

## Calendar

### Quick start

Создайте календарь, затем скомпонуйте его части. Каждая часть необязательна; рендерьте только то, что вам нужно.

```tsx
import {
  Calendar,
  CalendarMonthGrid,
  CalendarNextButton,
  CalendarPrevButton,
  CalendarTitle,
} from "@zealakit/chrono-react";

export function Planner() {
  return (
    <Calendar locale="en-US" weekStartsOn={1}>
      <CalendarPrevButton>Prev</CalendarPrevButton>
      <CalendarTitle />
      <CalendarNextButton>Next</CalendarNextButton>
      <CalendarMonthGrid className="month" />
    </Calendar>
  );
}
```

### Import styles

Каждый домен доступен как из корневой точки входа, так и из собственного подпути. Оба варианта предоставляют одинаковые привязки, поэтому их можно свободно комбинировать.

```ts
// Domain subpath
import { Calendar, CalendarMonthGrid } from "@zealakit/chrono-react/calendar";

// Root entry: re-exports every domain, same bindings
import { Calendar, getCalendarTitle } from "@zealakit/chrono-react";
```

Корневая точка входа также реэкспортирует те же утилиты, поэтому Server Component или server action могут вызывать их без загрузки кода компонентов.

### Parts

| Part | Renders | Purpose |
| --- | --- | --- |
| `Calendar` | `div` | Создаёт календарь. Принимает перечисленные ниже параметры. |
| `CalendarTitle` | `h2` | Текст заголовка. Вежливо объявляется скринридером при изменении. |
| `CalendarPrevButton`, `CalendarNextButton`, `CalendarTodayButton` | `button` | Навигация. Кнопки «назад» и «вперёд» получают `aria-disabled` при достижении `min` и `max`. |
| `CalendarViewButton` | `button` | Переключает на своё представление `view`. `aria-pressed` отмечает активное представление. |
| `CalendarMonthGrid` | `table` | Заголовки дней недели, необязательные номера недель и по одной ячейке на день. `month` выбирает сетку в представлении нескольких месяцев. |
| `CalendarWeekdayHeader`, `CalendarWeekNumber`, `CalendarCell` | `th`, `th`, `td` | Составные части сетки месяца. Используйте их для построения собственной сетки. |
| `CalendarTimeGrid` | `div` | Столбцы дней и временные слоты, пока без событий. |
| `CalendarTimeGridColumnHeader` | `div` | Фокусируемый заголовок дня во временной сетке. |
| `CalendarTimeGridSlot` | `div` | Один слот одного дня. Пока не фокусируется. |
| `CalendarAgenda`, `CalendarAgendaDay` | `ul`, `li` | Список повестки и его дни. |
| `MiniCalendar` | `div` | Месячный календарь, при желании синхронизированный с основным. |
| `MiniCalendarTitle`, `MiniCalendarPrevButton`, `MiniCalendarNextButton` | `h2`, `button`, `button` | Заголовок и перелистывание для Mini Calendar. |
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
| `onDateActivate` | `(date, { view, source }) => void` | — | Был выполнен клик по дню или нажата клавиша Enter. Calendar больше ничего не делает; вы сами решаете, что это значит. |
| `views` | `Record<string, ViewDefinition>` | — | Пользовательские представления, объединяемые поверх встроенных. |
| `locale` | `string` | runtime locale | Тег BCP 47. Передавайте его для серверного рендеринга. |
| `weekStartsOn` | `1`–`7` | locale | Первый день недели, 1 = понедельник. |
| `hiddenDays` | `DayOfWeek[]` | `[]` | Скрывает указанные дни недели во всех макетах. |
| `timeZone` | `string` | runtime zone | Часовой пояс IANA, используемый для определения сегодняшнего дня. |
| `now` | `number` | `Date.now()` | Миллисекунды epoch, используемые как текущее время. Передавайте для серверного рендеринга. |
| `min`, `max` | `DateInput` | — | Ограничивают навигацию. Дни за пределами диапазона помечаются `data-disabled`. |
| `timeGrid` | `{ start, end, step, workingHours }` | 30-minute slots | Ось времени для временной сетки. `step` задаётся в минутах; `workingHours` имеет вид `{ start, end, days }`. |
| `weekNumbers` | `"iso" \| "locale" \| false` | `false` | Показывать номера недель в сетках месяца. |
| `messages` | `Partial<Messages>` | English | Доступные названия и слова состояний. Поставляется только английский вариант; передайте свой объект для перевода. |
| `selectedDate` | `DateInput` | — | Помечает день атрибутом `data-selected`. Calendar никогда не меняет его сам; вы задаёте его, например, из `onDateActivate`. |
| `highlightedDates` | `DateInput[] \| (date) => boolean` | — | Помечает дни атрибутом `data-highlighted`. |

### Views

Представление — это данные: макет, длительность и выравнивание. Добавляйте собственные представления через `views`.

| View | Layout | Range |
| --- | --- | --- |
| `month` | month | Один месяц со смежными днями, 6 строк. |
| `week` | time grid | Одна неделя. |
| `workWeek` | time grid | Одна неделя без выходных дней текущей локали. |
| `day` | time grid | Один день. |
| `agenda` | list | Семь дней начиная с выбранной даты. |
| `multiMonth` | month | Три месяца. |

```tsx
<Calendar
  views={{ threeDay: { layout: "time-grid", length: { days: 3 }, align: "day" } }}
  defaultView="threeDay"
/>
```

### Controlled usage

Оставьте `view` и `date` неуказанными для неуправляемого режима или управляйте ими самостоятельно. Calendar только сообщает об изменениях и никогда ничего не сохраняет.

```tsx
const [view, setView] = useState("month");
const [date, setDate] = useState(toPlainDate("2026-11-17"));

<Calendar view={view} onViewChange={setView} date={date} onDateChange={setDate} />
```

### Mini Calendar

У Mini Calendar есть собственный месяц. Передайте `syncWith`, и он будет следовать за основным календарём, когда основная дата выходит за пределы его месяца; пользователь по-прежнему может листать его независимо.

```tsx
<MiniCalendar
  syncWith={range ? { date, visibleRange: range } : undefined}
  isMarked={(day) => hasEvents(day)}
  onNavigate={setDate}
>
  <MiniCalendarPrevButton />
  <MiniCalendarTitle />
  <MiniCalendarNextButton />
  <MiniCalendarGrid />
</MiniCalendar>
```

`MiniCalendar` принимает `month` / `defaultMonth` / `onMonthChange`, `syncWith` (`{ date, visibleRange }` основного календаря), `isMarked` (`(date) => boolean`, например дни с событиями), `onNavigate` (`(date) => void`) и общие параметры `locale`, `weekStartsOn`, `timeZone`, `now`, `min`, `max`, `weekNumbers`, `messages`, `selectedDate` и `highlightedDates`.

### Keyboard

| Key | Action |
| --- | --- |
| `←` `→` | Предыдущий или следующий день. В локалях с письмом справа налево меняются местами. |
| `↑` `↓` | Предыдущая или следующая неделя в сетке месяца; предыдущий или следующий день в повестке. |
| `Home` `End` | Начало или конец недели, либо первый или последний день временной сетки или повестки. |
| `PageUp` `PageDown` | Предыдущий или следующий диапазон (месяц, неделя, ...). В сетке месяца `Shift` сдвигает на год. |
| `Enter` | Активирует сфокусированный день (`onDateActivate`). |

### Server rendering

Передавайте `now` и `locale` (а также `timeZone`), чтобы сервер и клиент рендерили одинаковую разметку. Без них Chrono читает часы и локаль среды выполнения, которые различаются на сервере и в браузере.

```tsx
<Calendar now={now} locale="en-US" timeZone="UTC" />
```

## React Server Components

Компоненты и хуки являются клиентскими компонентами. Утилиты (`getCalendarTitle`, `getRange`, `getVisibleRange`, `toPlainDate`, `toIsoString`, `isSameDay`) не содержат директивы, поэтому Server Components и server actions могут вызывать их из любой точки входа.

```ts
// A Server Component: no "use client" needed for utilities.
import { getCalendarTitle, getRange } from "@zealakit/chrono-react/calendar";
```

## Events

Передайте `events` и отрендерьте сегменты каждой ячейки с помощью `CalendarEvents` и `CalendarEvent`; Chrono вычисляет дорожки, столбцы, переполнение и флаги продолжения, а вы рендерите содержимое. Передайте `eventLimit="auto"`, чтобы измерять видимую ячейку, и подпишитесь на `onSelectRange` для создания перетаскиванием.

```tsx
<Calendar events={events} eventLimit="auto" onSelectRange={create}>
  <CalendarMonthGrid>
    {(day) => (
      <CalendarEvents day={day}>
        {(segments) =>
          segments.map((segment) => (
            <CalendarEvent key={segment.key} segment={segment} />
          ))
        }
      </CalendarEvents>
    )}
  </CalendarMonthGrid>
</Calendar>
```

| Part | Renders | Purpose |
| --- | --- | --- |
| `CalendarEvents` | `div` | Список событий одной ячейки; его render-prop получает сегменты этой ячейки. |
| `CalendarEvent` | `div` | Один сегмент, где `segment.event` — ваш исходный объект. |
| `CalendarMoreButton` | `button` | Кнопка «+N ещё»; вызывает `onMoreActivate`. |
| `CalendarAllDayRow` | `div` | Строка событий на весь день во временной сетке; её render-prop получает `{ days, segments }`. |
| `CalendarNowIndicator` | `div` | Линия текущего времени, рендерится только когда находится внутри оси. |
| `CalendarSelectionPreview` | `div` | По одному фрагменту предпросмотра выделения на каждый охваченный день. |

Позиции событий — это безразмерные числа в пользовательских свойствах `--chrono-event-*`, поэтому ваш CSS определяет единицы измерения и способ раскладки. `Enter` или `F2` входит в события ячейки, `Space` выбирает, `Enter` активирует, а `Escape` возвращает ко дню.

### Recurring events

Повторяющиеся события — это **подключаемый пакет**: импортируйте `recurrence` и передайте его в параметр `recurrence`. Приложения, которые его не импортируют, сохраняют базовый размер бандла и видят только первое вхождение каждой серии.

```tsx
import { Calendar, CalendarEvent, CalendarEvents, CalendarMonthGrid, recurrence } from "@zealakit/chrono-react";

<Calendar recurrence={recurrence} events={events}>
  <CalendarMonthGrid>
    {(day) => (
      <CalendarEvents day={day}>
        {(segments) =>
          segments.map((segment) => (
            <CalendarEvent key={segment.key} segment={segment} />
          ))
        }
      </CalendarEvents>
    )}
  </CalendarMonthGrid>
</Calendar>
```

Задайте серии `rrule` (строку RFC 5545 или разобранное правило) и при необходимости `exdates` и `rdates`. Chrono поддерживает `FREQ` DAILY, WEEKLY, MONTHLY и YEARLY с параметрами `INTERVAL`, `COUNT`, `UNTIL`, `BYDAY` (включая порядковые значения вроде `-1FR`), `BYMONTHDAY`, `BYMONTH` и `WKST`. Всё, что выходит за пределы этого подмножества, откатывается к первому вхождению и вызывает `onRecurrenceError(event, error)` один раз на серию и код ошибки.

- Вхождения сохраняют настенное время серии в отображаемом `timeZone`, поэтому стендап в 09:00 остаётся в 09:00 при переходе на летнее время.
- `COUNT` подсчитывает сгенерированные вхождения до применения `exdates`; `UNTIL` является включительным. Недопустимые даты (31 февраля) пропускаются.
- Переопределение — это событие с `recurringId` (идентификатор серии) и `recurrenceId` (исходное время начала вхождения). Оно заменяет это вхождение.
- `segment.recurrence` содержит `{ recurringId, occurrenceStart, isOverride, series }`; ключи вхождений имеют вид `${seriesId}:${occurrenceStart}`.
- Редактирование остаётся предложением: `onEventChange` также получает `change.recurrence`. Спросите пользователя, нужно ли изменить только это вхождение, это и последующие или все вхождения, затем вызовите `applyRecurrenceChange` или `applyRecurrenceDelete` и сохраните возвращённые события самостоятельно. Chrono никогда не записывает в `events`.
- `expandRecurrence`, `parseRRule` и `stringifyRRule` — чистые функции, поэтому те же правила можно разворачивать на сервере.

### Move and resize

Установите `editable`, чтобы позволить пользователям перемещать и изменять размер событий. Chrono только **предлагает** изменение: `onEventChange(proposal)` получает `{ kind, event, from, to, source }`, а решение принимает ваше приложение. Верните `false` (или промис, который разрешается в `false`), чтобы отклонить изменение; любое другое значение принимает его, и событие остаётся в состоянии `data-pending`, пока ваш массив `events` не будет содержать новое время (или пока не истечёт `pendingTimeout`, по умолчанию 10 с). Chrono никогда сам не изменяет `events`, не сохраняет и не синхронизирует данные.

```tsx
<Calendar
  editable
  events={events}
  onEventChange={async (change) => (await save(change)).ok}
>
  <CalendarMonthGrid>
    {(day) => (
      <>
        <CalendarEvents day={day}>
          {(segments) =>
            segments.map((segment) => (
              <CalendarEvent key={segment.key} segment={segment}>
                <CalendarEventResizeHandle segment={segment} edge="end" />
              </CalendarEvent>
            ))
          }
        </CalendarEvents>
        <CalendarEventDragPreview day={day} />
      </>
    )}
  </CalendarMonthGrid>
</Calendar>
```

| Option | Purpose |
| --- | --- |
| `editable`, `isEventEditable` | Включает редактирование для всего календаря или отдельного события. Событие также может задать `editable`, `movable` или `resizable` равным `false`. |
| `snapDuration`, `defaultTimedDuration` | Шаг привязки в минутах (по умолчанию: длительность слота) и длительность события на весь день при перетаскивании во временную сетку (по умолчанию 60). |
| `allowAllDayConversion` | Разрешает перетаскивание между строкой «весь день» и временной сеткой (по умолчанию `true`). |
| `validateEventChange` | Верните `false`, чтобы пометить цель как `data-invalid` и заблокировать сброс. |
| `autoScroll`, `scrollContainer` | Прокручивает контейнер, когда указатель находится рядом с его краем. |
| `keyboardShortcuts` | `M` перемещает, `R` изменяет конец, `Shift+R` — начало; `false` отключает их. Стрелки сдвигают по шагам, `Enter` завершает, `Escape` отменяет. |

`CalendarEventResizeHandle` рендерит маркер изменения размера внутри события, а `CalendarEventDragPreview` рендерит по одному фрагменту предпросмотра с `aria-hidden` на каждую охваченную ячейку во время перетаскивания. Chrono записывает только состояния `data-*` и числа `--chrono-*`: задайте `touch-action: none` для событий и маркеров в вашем CSS и стилизуйте `[data-dragging]`, `[data-pending]` и `[data-invalid]` самостоятельно. Для начала перетаскивания требуется сдвиг на 4 px (для касания — удержание 400 мс), поэтому клик по-прежнему выделяет событие.

### Resources

Представления ресурсов — это **подключаемый пакет представлений**: импортируйте `resourceViews` и передайте его в `views`, чтобы приложения без ресурсов не включали этот код в бандл. Передайте `resources` (плоский список; `parentId` образует дерево) и задайте событиям `resourceId` (один идентификатор или массив, чтобы показать событие в нескольких ресурсах). Chrono размещает столбцы, строки и события; ресурсы, права доступа и правила принадлежат вашему приложению.

```tsx
import { Calendar, CalendarTimeline, CalendarTimelineRow, CalendarTimelineRowHeader, CalendarResourceEvent, resourceViews } from "@zealakit/chrono-react/calendar";

<Calendar views={resourceViews} defaultView="timelineWeek" resources={rooms} events={bookings}>
  <CalendarTimeline>
    {(layout) =>
      layout.rows.map((row) => (
        <CalendarTimelineRow key={row.key} row={row}>
          <CalendarTimelineRowHeader row={row} />
          {layout.pieces
            .filter((piece) => piece.rowKey === row.key)
            .map((piece) => <CalendarResourceEvent key={piece.key} piece={piece} />)}
        </CalendarTimelineRow>
      ))
    }
  </CalendarTimeline>
</Calendar>
```

| View | Layout |
| --- | --- |
| `resourceDay`, `resourceWeek` | Столбцы — это дни × ресурсы (`resourceGrouping`: `"resource-first"` или `"date-first"`), каждый из которых размещается как обычный день временной сетки. |
| `timelineDay`, `timelineWeek`, `timelineMonth` | По одной строке на ресурс на горизонтальной оси. Определение задаёт `slot` (`{ minutes }`, `{ days }` или `{ weeks }`) и `headerRows` (например `["day", "hour"]`). |

Части: `CalendarResourceGrid`, `CalendarResourceHeader`, `CalendarResourceGroupHeader`, `CalendarTimeline`, `CalendarTimelineHeaderCell`, `CalendarTimelineRow`, `CalendarTimelineRowHeader`, `CalendarTimelineCell` и `CalendarResourceEvent`.

События на временной шкале получают `--chrono-event-left` и `--chrono-event-width` (доли оси), а каждая строка получает `--chrono-row-lanes`, поэтому размеры задаёт ваш CSS. Сгруппированные ресурсы используют паттерн `treegrid` (`aria-level`, `aria-expanded`); `collapsedResourceIds` (или `toggleResource`) сворачивает группу. `zoomLevels` перечисляет идентификаторы представлений от самого детального к самому крупному для `zoomIn()` и `zoomOut()`. `resourceWindow` и `slotWindow` (полуоткрытые) размещают только окно и предоставляют полные счётчики, чтобы ими мог управлять виртуализатор приложения; Chrono не поставляет виртуализатор. События без `resourceId` не отображаются в представлениях ресурсов. Пока не реализовано: перетаскивание между ресурсами, рабочие часы для отдельного ресурса, `scrollToTime` и навигация клавишами-стрелками в `treegrid`.

## Date

Пять независимых нестилизованных компонентов: `DateInput`, `DatePanel`, `DateRangeInput`, `DateRangePanel` и `MultiDatePanel`. Они работают по отдельности, вместе через общее значение и внутри любого выбранного вами всплывающего окна. У Chrono нет всплывающих окон: открытие, позиционирование и закрытие принадлежат вашему приложению.

### Date quick start

Разделите одно значение между полем ввода и панелью. Ввод перемещает панель; выбор дня заполняет поле.

```tsx
import { useState } from "react";
import { DateInput, DatePanel } from "@zealakit/chrono-react/date";
import type { DateValue } from "@zealakit/chrono-react/date";

export function Booking() {
  const [value, setValue] = useState<DateValue>(null);
  return (
    <>
      <DateInput value={value} onValueChange={setValue} name="check-in" />
      <DatePanel value={value} onValueChange={setValue} />
    </>
  );
}
```

### Date parts

Каждая часть необязательна. Панель или поле ввода без дочерних элементов отрисовывают макет по умолчанию; скомпонуйте части для собственного макета.

| Part | Default element | Notes |
| --- | --- | --- |
| `DateInput` | `div` | Группа сегментов или текстовое поле при `mode="text"` |
| `DateInputSegment, DateInputLiteral` | `span` | Одна часть (spinbutton) и разделитель |
| `DateInputTextField, DateInputClearButton` | `input, button` | Поле текстового режима и кнопка очистки |
| `DateRangeInput, DateRangeInputStart, DateRangeInputEnd` | `div` | Два поля в одной группе |
| `DatePanel, DateRangePanel, MultiDatePanel` | `div` | Три корня панелей; диапазон показывает два месяца |
| `DatePanelTitle, DatePanelLevelButton` | `h2, button` | Заголовок и заголовок как переключатель уровня |
| `DatePanelPrevButton, DatePanelNextButton, DatePanelTodayButton` | `button` | Перелистывание и переход к сегодняшнему дню |
| `DatePanelGrid, DatePanelWeekdayHeader, DatePanelWeekNumber, DatePanelCell` | `table, th, td` | Сетка текущего уровня |

### Change and commit

`onValueChange` срабатывает при каждом изменении, включая неполный диапазон. `onValueCommit` срабатывает, когда выбор завершён: выбран день, у диапазона заданы оба конца или введённое значение корректно при потере фокуса или нажатии Enter. Закрывайте всплывающее окно при фиксации. Множественный выбор никогда не фиксируется сам по себе; вызывайте `commit()`.

### Date keyboard

Клавиши-стрелки, Home/End и PageUp/PageDown перемещают фокус. Enter или Space выбирает (переключает в панели множественного выбора; Shift+Enter добавляет отрезок от последнего дня). Ctrl или Cmd с ArrowUp переходит на уровень выше (день, месяц, год). Escape отменяет черновик диапазона, а в остальных случаях не перехватывается, чтобы ваше всплывающее окно могло закрыться. В поле ввода цифры вводятся и переводят фокус дальше, ArrowUp и ArrowDown изменяют значение по кругу, Backspace очищает часть, а ArrowLeft и ArrowRight перемещают между частями (в языках с письмом справа налево меняются местами).

### Forms and validity

Укажите `name`, и корневой элемент отрендерит скрытое поле со значением ISO (`2026-11-17`). Диапазон использует `name-start` и `name-end` (или `startName` и `endName`); панель множественного выбора не является полем формы. Сброс формы восстанавливает `defaultValue`. Некорректный ввод сохраняет набранное значение и сообщает `validity` (`empty`, `incomplete`, `invalid-date`, `before-min`, `after-max`, `disabled`, `unavailable`, `valid`) через `aria-invalid` и `data-invalid`; текст ошибки остаётся за вами.

### Range presets

`getPresetRange(preset, { today, weekStartsOn, fiscalYearStartMonth })` возвращает включительный диапазон для `today`, `yesterday`, `last7Days`, `last30Days`, `thisWeek`, `lastWeek`, `thisMonth`, `lastMonth`, `thisQuarter`, `lastQuarter`, `yearToDate`, `thisYear`, `lastYear` или пользовательского `{ unit, amount, align }`. `matchPreset` определяет, какой пресет совпадает с текущим значением — для `aria-pressed` на ваших кнопках. Пресеты — это чистые хелперы: сами кнопки делаете вы.

### Popup recipes

Поместите панель в любую библиотеку всплывающих окон: задайте `autoFocus`, чтобы фокус переходил в панель (по умолчанию он отключён, чтобы встроенная панель не перехватывала фокус), закрывайте окно по `onValueCommit` и позволяйте всплывающему окну вернуть фокус. Панель никогда не останавливает Escape, если только она только что не отменила черновик диапазона. Тип фундамента `DateInput` экспортируется адаптерами как `DateInputValue`, поскольку `DateInput` теперь является компонентом.

## Time

Четыре независимых нестилизованных компонента без даты и часового пояса: `TimeInput`, `TimePanel`, `TimeRangeInput` и `TimeRangePanel`. Они подходят для часов работы, рабочего графика, ежедневных расписаний и слотов записи. Как и компоненты Date, они не имеют собственного всплывающего окна.

### Time quick start

Разделите одно значение между сегментированным полем и панелью. Ввод перемещает панель; выбор варианта заполняет поле.

```tsx
import { useState } from "react";
import { TimeInput, TimePanel } from "@zealakit/chrono-react/time";
import type { TimeValue } from "@zealakit/chrono-react/time";

export function Opening() {
  const [value, setValue] = useState<TimeValue>(null);
  return (
    <>
      <TimeInput value={value} onValueChange={setValue} name="opens" />
      <TimePanel value={value} onValueChange={setValue} step={{ minutes: 15 }} />
    </>
  );
}
```

### Time parts

Каждая часть необязательна. Панель без дочерних элементов отрисовывает макет по умолчанию.

| Part | Default element | Notes |
| --- | --- | --- |
| `TimeInput` | `div` | Группа сегментов или текстовое поле при `mode="text"` |
| `TimeInputSegment, TimeInputLiteral` | `span` | Одна часть (spinbutton) и разделитель |
| `TimeInputTextField, TimeInputClearButton` | `input, button` | Поле текстового режима и кнопка очистки |
| `TimeRangeInput, TimeRangeInputStart, TimeRangeInputEnd` | `div` | Два поля в одной группе |
| `TimePanel, TimeRangePanel` | `div` | Оба макета; по умолчанию используется список диапазона |
| `TimePanelColumn` | `div` | Макет столбцов: один listbox на часть |
| `TimePanelList, TimePanelGroup, TimePanelGroupLabel` | `div` | Макет списка и его группы |
| `TimePanelOption` | `div` | Одно время или слот; пользовательское содержимое может читать `slot.data` |
| `TimeRangePanelStart, TimeRangePanelEnd` | `div` | Макет столбцов для диапазона: по одному набору столбцов на каждый конец |

### Layouts and slots

`layout="columns"` отображает один listbox на каждую часть (час, минута, секунда, время суток). `layout="list"` отображает один listbox со временем через каждый `step`, либо со слотами с `slotDuration` или явным массивом `slots` (`{ start, end?, available?, data? }`). Поле `data` слота принадлежит вам: читайте его из содержимого опции. `groupBy` принимает `"hour"`, `"dayPeriod"` (метки из `Intl`) или вашу собственную функцию. `granularity` может быть `hour`, `minute` или `second`, `hourCycle` — `h12` или `h23` (по умолчанию из локали), а `step` задаёт интервал в минутах или секундах. Недопустимые часы или опции остаются фокусируемыми, но их нельзя выбрать.

### Overnight ranges

Временной диапазон является полуоткрытым `[start, end)`. При `allowOvernight` значение `end` раньше `start` означает следующий день (`23:00` до `02:00`, `duration` 180 минут, `crossesMidnight` равно true). `09:00` до `09:00` всегда даёт `end-before-start`. `minDuration` и `maxDuration` (в минутах) помечают нарушающие их опции атрибутом `data-range-blocked`. В списке два выбора образуют диапазон: при `slotDuration` концом становится конец выбранного слота.

### Time keyboard

Панель представляет собой одну остановку Tab. В столбцах стрелки влево и вправо переключают столбец, стрелки вверх и вниз перемещаются внутри него, Home и End переходят к краям, PageUp и PageDown сдвигают на 3 часа или 15 минут, цифры выполняют быстрый поиск при наборе (`1`, затем `5` фокусирует 15), а Enter или Space выбирают значение. В списке работают стрелки вверх и вниз, Home, End, PageUp и PageDown, а также быстрый поиск цифрами. Escape отменяет только черновик диапазона. В поле ввода цифры вводятся и переводят фокус дальше, ArrowUp и ArrowDown шагают по `step` с переходом по кругу, а ввод `a` или `p` (первых букв локализованных меток) задаёт время суток.

### Time forms and validity

Укажите `name`, и корневой элемент отрендерит скрытое поле со значением `09:30` (`09:30:15` при `granularity="second"`); диапазон использует `name-start` и `name-end`. Введённые значения никогда не перезаписываются: значение, не попадающее на `step`, сохраняется и сообщается как `validity: "off-step"` (для привязки при потере фокуса есть `snapTime`). Остальные состояния — `empty`, `incomplete`, `before-min`, `after-max`, `disabled`, `unavailable`, `valid`, а также `end-before-start`, `too-short` и `too-long` для диапазонов. В текстовом режиме распознаются `9`, `930`, `9:30`, `9.30`, `9h30`, `21:30`, `9:30 pm` и `9 PM`.

### Time popup recipes

Помещайте панель в любую библиотеку всплывающих окон так же, как панель Date: задайте `autoFocus` внутри всплывающего окна, закрывайте по `onValueCommit` (последний столбец конечного набора для диапазона в столбцах) и позволяйте всплывающему окну вернуть фокус. Тип фундамента `TimeInput` экспортируется адаптерами как `TimeInputValue`, потому что `TimeInput` теперь является компонентом. `BookingSlot` — это тип слота (тип фундамента `TimeSlot` — это слот оси времени в Calendar).

## DateTime

Четыре компонента, объединяющие Date и Time: `DateTimeInput`, `DateTimePanel`, `DateTimeRangeInput` и `DateTimeRangePanel`. Они повторно используют контроллеры и части Date и Time и добавляют только то, что требует обоих: взаимные ограничения, часовые пояса и летнее время. Всплывающего окна и выбора часового пояса нет; выбор зоны — это ваш собственный UI.

### DateTime quick start

Поле и панель разделяют одно значение. При наличии часового пояса значением является `ZonedDateTime`; без него — обычное настенное время `PlainDateTime`.

```tsx
import { useState } from "react";
import { DateTimeInput, DateTimePanel } from "@zealakit/chrono-react/datetime";
import type { DateTimeValue } from "@zealakit/chrono-react/datetime";

export function Meeting() {
  const [value, setValue] = useState<DateTimeValue>(null);
  return (
    <>
      <DateTimeInput value={value} onValueChange={setValue} timeZone="Asia/Ho_Chi_Minh" valueTimeZone="UTC" name="at" />
      <DateTimePanel value={value} onValueChange={setValue} timeZone="Asia/Ho_Chi_Minh" valueTimeZone="UTC" disablePast defaultTime="09:00" />
    </>
  );
}
```

### DateTime parts

Контейнеры предоставляют контексты Date и Time; сетка, ячейки, столбцы и опции внутри — это части, которые вы импортируете из `/date` и `/time`. Пустой `DateTimePanel` отрисовывает макет по умолчанию.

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

`timeZone` — это зона, которую пользователь видит и редактирует. `valueTimeZone` (например, `"UTC"`) — это зона выдаваемого значения: тот же момент времени, сохранённый в удобном вам виде. `disambiguation` (`compatible`, `earlier`, `later`, `reject`) определяет настенное время, попадающее в пропуск или перекрытие при переходе на летнее время. Время в пропуске сохраняет набранное настенное время на экране и устанавливает `data-adjusted`; при `reject` состояние становится `nonexistent-time`. `getDayInstants` перечисляет реальные моменты дня (повторяющийся час появляется дважды со своим смещением), а `resolveWall` показывает, как разрешается одно настенное время.

### Limits, default time and commit

`min` и `max` принимают дату-время: дни за их пределами отключаются, а в граничный день — время до `min` или после `max`. `disablePast` задаёт `min` равным текущему моменту в `timeZone` (`now` можно передать явно). `isTimeDisabled(time, date)` получает выбранную дату. `defaultTime` подставляет время, когда сначала выбрана дата, так что значение сразу становится полным. Выбор новой даты сохраняет время; если оно становится недоступным, значение сбрасывается в `null`, а опция помечается. `onValueCommit` срабатывает при фиксации части времени, и никогда — при выборе даты. Диапазон фиксируется при фиксации конечного времени; `minDuration` и `maxDuration` (в минутах) отключают конечное время, которое их нарушает.

### DateTime forms and text mode

Укажите `name`, и корневой элемент отрендерит скрытое поле: значение ISO со смещением для значения с часовым поясом (`2026-11-17T09:30:00+07:00`), иначе `2026-11-17T09:30`. `formValue(value)` заменяет его (например, для отправки UTC). Диапазон использует `name-start` и `name-end`. В сегментированном режиме части даты и времени образуют одну остановку Tab; в текстовом режиме есть два подписанных нативных поля, каждое разбирается отдельно, а вставка полной даты-времени вроде `2026-11-17T09:30` или `17/11/2026 9:30` заполняет оба поля.

### Which component do I need?

Выберите наименьший компонент, который вмещает ваше значение. `DateTimeInputValue` — это тип фундамента `DateTimeInput` (теперь такое имя носит компонент).

| I need | Use |
| --- | --- |
| День | `DateInput`, `DatePanel` (`/date`) |
| Диапазон дней или несколько дней | `DateRangeInput`, `DateRangePanel`, `MultiDatePanel` (`/date`) |
| Время суток или слот | `TimeInput`, `TimePanel` (`/time`) |
| Часы работы или смену | `TimeRangeInput`, `TimeRangePanel` (`/time`) |
| Момент времени с часовым поясом | `DateTimeInput`, `DateTimePanel` (`/datetime`) |
| Бронирование от одного момента до другого | `DateTimeRangeInput`, `DateTimeRangePanel` (`/datetime`) |
| Представления дней с событиями | `Calendar`, `MiniCalendar` (`/calendar`) |

## Availability

Опишите доступность один раз и передайте её через `availability`; Chrono затенит закрытое время в календаре и заблокирует те же интервалы в каждом выборе даты и времени. `blocked` имеет приоритет над `open`, правила выполняются в `timeZone` спецификации, а `leadTime`, `cutoffTime` и `bookingWindow` ограничивают, насколько близко и насколько далеко вперёд можно выбрать время.

```tsx
import { CalendarBackground, useCalendarState } from "@zealakit/chrono-react/calendar";

function Backgrounds() {
  const { backgrounds } = useCalendarState();
  return backgrounds.map((piece) => (
    <CalendarBackground key={piece.key} piece={piece} />
  ));
}

<Calendar availability={{ blocked: [{ type: "daily", start: "18:00", end: "08:00" }] }}>
  <CalendarTimeGrid>{() => <Backgrounds />}</CalendarTimeGrid>
</Calendar>
```

| Option | Where | Purpose |
| --- | --- | --- |
| `availability` | Calendar и каждая часть date, time и datetime | Спецификация, скомпилированная модель или функция контекста перетаскивания. |
| `backgrounds` | Calendar | `"unavailable"` (по умолчанию), `"available"`, `"both"` или `false`. |
| `availabilityBlocksInteraction` | Calendar | По умолчанию `true`; выделение и перетаскивание поверх закрытого времени недопустимы. |
| `getResourceAvailability` | Calendar | Индивидуальные часы по ресурсам для представлений ресурсов. |
| `getAvailabilityLabel` | Calendar | Текст для заблокированного правила (по умолчанию `reason` первого правила). |

Chrono предлагает; решение принимает приложение. Реальная доступность (комнаты, персонал, остатки) остаётся в вашем слое данных. Ячейки месяца получают `data-unavailable` и `data-partially-available`; фоновые фрагменты имеют `aria-hidden` и несут `data-status`, `data-rule-id` и позиции `--chrono-background-*`.

## Messages

Каждое доступное имя и слово состояния — это сообщение. Передайте `messages` с любыми из этих ключей, чтобы переопределить их (остальные ключи сохраняют английские значения по умолчанию). Значения с заполнителями `{name}` должны их сохранять.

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
| `data-outside-month`, `data-weekend`, `data-hidden` | cells | День находится вне показанного месяца, приходится на выходной или скрыт через `hiddenDays`. |
| `data-focused` | cells, headers | День с перемещаемым tabindex. Стилизуйте `:focus-visible` для рамки фокуса с клавиатуры. |
| `data-disabled` | cells, nav buttons | За пределами `min` и `max`, либо навигация дальше невозможна. Также устанавливается `aria-disabled`. |
| `data-marked`, `data-in-range` | Mini Calendar cells | Из `isMarked`, а также внутри синхронизированного видимого диапазона. |
| `data-slot-start`, `data-working-hours` | time grid slots | Время начала слота и признак того, находится ли он в пределах рабочих часов. |
| `data-chrono-key` | cells, headers | Дата ячейки в формате ISO. Удобно для тестов и делегированных обработчиков. |

## Compatibility

**Публичный API** (начиная с 1.0) — это каждый экспорт точки входа адаптера, пропсы и события компонентов, документированные атрибуты `data-*` и роли ARIA, все пользовательские свойства `--chrono-*`, документированное поведение клавиатуры и типы значений. Ломающие изменения выходят только в мажорных версиях, причём переименование или удаление атрибута `data-*` или пользовательского свойства считается ломающим изменением. Устаревание объявляется в минорной версии с предупреждением в режиме разработки и заметкой в README и удаляется не ранее следующей мажорной версии. Внутренности ядра, `src/shared/`, структура файлов внутри `dist` и точный текст предупреждений разработки не являются публичным API.

**Поддерживаемые среды:** две последние версии Chrome, Edge, Firefox и Safari, а также актуальные iOS Safari и Android Chrome. React 18 и 19, Vue 3.5 и новее, Svelte 5.

## Agent Skill

[Навык Chrono React](https://github.com/zealakit/chrono/blob/main/skills/chrono-react.md) описывает шаги интеграции для агентов.

## License

MIT © Zealakit

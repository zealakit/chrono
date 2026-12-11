# @zealakit/chrono-vanilla

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Headless-контроллеры Calendar для чистого DOM: представления месяца, недели, рабочей недели, дня, повестки, нескольких месяцев и пользовательские представления, навигация и Mini Calendar. Вы сами рендерите разметку и полностью управляете визуальным оформлением.

Chrono не поставляет CSS и не задаёт визуальных стилей. Части рендерят ваши собственные элементы и классы; состояние передаётся через атрибуты `data-*` и ARIA, поэтому за весь внешний вид отвечает ваш CSS.

До 1.0: API может меняться между минорными версиями.

> **Note**
> Chrono — это сфокусированный набор headless-представлений Calendar, а также компонентов Date, Time и DateTime. Он не поставляет CSS и не рендерит стилизованную разметку, поэтому вы сохраняете полный контроль над визуальной частью. Релиз 0.8.0 добавляет повторяющиеся события в виде подключаемого пакета. Новая точка входа `/date` добавляет поля ввода и панели даты; точка входа `/time` добавляет поля ввода и панели времени; точка входа `/datetime` объединяет их.
>
> Chrono не является полноценной UI-библиотекой или дизайн-системой и не содержит кода для всплывающих окон, наложений или позиционирования. При необходимости помещайте его панели внутрь собственного всплывающего окна.

## Install

```bash
pnpm add @zealakit/chrono @zealakit/chrono-vanilla @zealakit/ui-engine
```

Без peer-зависимостей.

## Public API

| Экспорт | Назначение |
| --- | --- |
| `createCalendar(root, options)` | Делегированные слушатели и контроллер для основного календаря. Возвращает `controller`, `getState`, `subscribe`, `setOptions`, `syncFocus` и `destroy`. |
| `createMiniCalendar(root, options)` | То же самое для Mini Calendar. |
| `applyAttributes(element, attributes)` | Применяет запись атрибутов контроллера к элементу и удаляет устаревшие атрибуты. |
| `getCalendarTitle`, `getRange`, `getVisibleRange` | Чистые утилиты для заголовка и диапазонов представления. |
| `toPlainDate`, `toIsoString`, `isSameDay` | Вспомогательные функции для работы со значениями, реэкспортированные из core. |

У `controller` те же геттеры состояния и атрибутов, что и в других адаптерах. Их записи описаны в разделе Styling hooks.

## Markup

Разметку пишете вы. Применяйте каждую запись из `calendar.controller` с помощью `applyAttributes` и добавляйте кнопкам действий атрибут `data-chrono-action`; остальное сделают делегированные слушатели.

## Usage

### Quick start

Создайте календарь, затем соберите его части. Каждая часть необязательна; рендерите только то, что нужно.

```ts
import { applyAttributes, createCalendar } from "@zealakit/chrono-vanilla";

const root = document.getElementById("calendar") as HTMLElement;
const calendar = createCalendar(root, { locale: "en-US", weekStartsOn: 1 });

function render() {
  const { controller } = calendar;
  const state = calendar.getState();
  applyAttributes(root, controller.getRootAttributes());
  // Build the markup with any templating, then stamp the records:
  //   applyAttributes(titleEl, controller.getTitleAttributes());
  //   applyAttributes(cellEl, controller.getCellAttributes(day));
  root.replaceChildren(/* ... */);
  calendar.syncFocus();
}

calendar.subscribe(render);
render();
```

### Import styles

Каждый домен доступен как из корневой точки входа, так и из собственного подпути. Оба варианта дают одинаковые привязки, поэтому их можно свободно смешивать.

```ts
// Domain subpath
import { applyAttributes, createCalendar } from "@zealakit/chrono-vanilla/calendar";

// Root entry: re-exports every domain, same bindings
import { createCalendar, getCalendarTitle } from "@zealakit/chrono-vanilla";
```

Корневая точка входа также реэкспортирует те же утилиты, поэтому Server Component или серверное действие могут вызывать их без загрузки кода компонентов.

### Views

Представление — это данные: макет, длительность и выравнивание. Добавляйте собственные через `views`.

| Представление | Макет | Диапазон |
| --- | --- | --- |
| `month` | month | Один месяц со смежными днями, 6 строк. |
| `week` | time grid | Одна неделя. |
| `workWeek` | time grid | Одна неделя без выходных выбранной локали. |
| `day` | time grid | Один день. |
| `agenda` | list | Семь дней от указанной даты. |
| `multiMonth` | month | Три месяца. |

```ts
createCalendar(root, {
  views: { threeDay: { layout: "time-grid", length: { days: 3 }, align: "day" } },
  defaultView: "threeDay",
});
```

### Controlled usage

Не задавайте `view` и `date` для неконтролируемого режима или управляйте ими самостоятельно. Calendar только сообщает об изменениях и никогда ничего не сохраняет.

```ts
const calendar = createCalendar(root, { view: "month", date: "2026-11-17" });
// You own the value: report it with onViewChange / onDateChange, apply it with setOptions.
calendar.setOptions({ view: "week" });
```

### Calendar options

| Опция | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `view` | `string` | — | Контролируемый идентификатор представления: `month`, `week`, `workWeek`, `day`, `agenda`, `multiMonth` или пользовательский. |
| `defaultView` | `string` | `"month"` | Начальное представление в неконтролируемом режиме. |
| `date` | `DateInput` | — | Контролируемая дата, вокруг которой строится диапазон. |
| `defaultDate` | `DateInput` | today | Начальная дата в неконтролируемом режиме. |
| `onViewChange` | `(view) => void` | — | Представление изменилось. |
| `onDateChange` | `(date) => void` | — | Дата, вокруг которой строится диапазон, изменилась. |
| `onVisibleRangeChange` | `(range, { view }) => void` | — | Срабатывает один раз после монтирования и при каждом изменении видимого диапазона. Загружайте события для этого диапазона. |
| `onDateActivate` | `(date, { view, source }) => void` | — | На день нажали мышью или клавишей Enter. Calendar больше ничего не делает; смысл определяете вы. |
| `views` | `Record<string, ViewDefinition>` | — | Пользовательские представления, объединяемые поверх встроенных. |
| `locale` | `string` | runtime locale | Тег BCP 47. Передавайте для серверного рендеринга. |
| `weekStartsOn` | `1`–`7` | locale | Первый день недели, 1 = понедельник. |
| `hiddenDays` | `DayOfWeek[]` | `[]` | Скрывает дни недели во всех макетах. |
| `timeZone` | `string` | runtime zone | Часовой пояс IANA, используемый для определения сегодняшнего дня. |
| `now` | `number` | `Date.now()` | Миллисекунды эпохи, используемые как текущее время. Передавайте для серверного рендеринга. |
| `min`, `max` | `DateInput` | — | Ограничивает навигацию. Дни вне диапазона помечаются `data-disabled`. |
| `timeGrid` | `{ start, end, step, workingHours }` | 30-minute slots | Ось времени временной сетки. `step` задаётся в минутах; `workingHours` имеет вид `{ start, end, days }`. |
| `weekNumbers` | `"iso" \| "locale" \| false` | `false` | Показывает номера недель в сетке месяца. |
| `messages` | `Partial<Messages>` | English | Доступные имена и слова состояния. Поставляется только английский; передайте свои для перевода. |
| `selectedDate` | `DateInput` | — | Помечает день атрибутом `data-selected`. Calendar никогда не меняет его; его задаёте вы, например из `onDateActivate`. |
| `highlightedDates` | `DateInput[] \| (date) => boolean` | — | Помечает дни атрибутом `data-highlighted`. |

### Mini Calendar

У Mini Calendar собственный месяц. Передайте `syncWith`, и он будет следовать за основным календарём, когда основная дата выходит за пределы его месяца; пользователь по-прежнему может листать его независимо.

```ts
const mini = createMiniCalendar(miniRoot, {
  isMarked: (day) => hasEvents(day),
  onNavigate: (day) => calendar.controller.goTo(day),
});
calendar.subscribe((state) => mini.setOptions({ syncWith: { date: state.date, visibleRange: state.visibleRange } }));
```

`MiniCalendar` принимает `month` / `defaultMonth` / `onMonthChange`, `syncWith` (`{ date, visibleRange }` основного календаря), `isMarked` (`(date) => boolean`, например дни с событиями), `onNavigate` (`(date) => void`) и общие опции `locale`, `weekStartsOn`, `timeZone`, `now`, `min`, `max`, `weekNumbers`, `messages`, `selectedDate` и `highlightedDates`.

### Keyboard

| Клавиша | Действие |
| --- | --- |
| `←` `→` | Предыдущий или следующий день. В локалях с письмом справа налево меняются местами. |
| `↑` `↓` | Предыдущая или следующая неделя в сетке месяца; предыдущий или следующий день в повестке. |
| `Home` `End` | Начало или конец недели либо первый или последний день временной сетки или повестки. |
| `PageUp` `PageDown` | Предыдущий или следующий диапазон (месяц, неделя, ...). В сетке месяца `Shift` сдвигает на год. |
| `Enter` | Активирует сфокусированный день (`onDateActivate`). |

### Server rendering

Передавайте `now` и `locale` (и `timeZone`), чтобы сервер и клиент рендерили одинаковую разметку. Без них Chrono считывает системные часы и локаль среды выполнения, которые различаются на сервере и в браузере.

```ts
createCalendar(root, { now, locale: "en-US", timeZone: "UTC" });
```

## Lifecycle

`createCalendar` добавляет делегированные слушатели `click`, `keydown` и `keyup` на `root`. Вызывайте `syncFocus()` после каждого рендера, чтобы переходящий `tabindex` и фокус клавиатуры сохранялись при перерисовке, и `destroy()` для удаления слушателей.

## Events

Передайте `events` в `createCalendar`, рендерите сегменты ячейки из `getCellEventSegments(day)` и применяйте атрибуты к каждому с помощью `getEventAttributes(segment)`. Chrono вычисляет дорожки, колонки, переполнение и флаги продолжения; разметку определяет ваш шаблон. Слушатели делегированы: клик по `[data-chrono-event-key]` выбирает событие, двойной клик активирует его, а `[data-overflow]` вызывает `onMoreActivate`.

```ts
for (const segment of calendar.controller.getCellEventSegments(day)) {
  const element = document.createElement("div");
  applyAttributes(element, calendar.controller.getEventAttributes(segment));
  cell.append(element);
}
```

| Метод | Возвращает | Назначение |
| --- | --- | --- |
| `getCellEventSegments(day)` | segments | Сегменты, размещённые в одной ячейке дня. |
| `getEventAttributes(segment)` | attributes | Атрибуты события и позиции `--chrono-event-*`. |
| `getMoreAttributes(day)` | attributes | Кнопка «+N more»; `activateMore(day.key)` активирует её. |
| `getAllDayCellAttributes(day)` | attributes | Ячейка на весь день для одного дня. |
| `getSelectionPreviewAttributes(day)` | attributes | Фрагмент предпросмотра выделения для одного дня. |
| `getNowIndicatorAttributes()` | attributes | Линия текущего времени, пустая, когда вне видимой области. |

Позиции событий — это безразмерные числа в пользовательских свойствах `--chrono-event-*`, поэтому единицы измерения и способ раскладки определяет ваш CSS. `applyAttributes` записывает их в `style` элемента. Создание диапазона начинается на корневом элементе календаря, когда задано `selectable`.

### Recurring events

Повторяющиеся события — это **подключаемый пакет**: импортируйте `recurrence` и передайте его в опции `recurrence`. Приложения, которые его не импортируют, сохраняют базовый размер бандла и видят только первое вхождение каждой серии.

```ts
import { createCalendar, recurrence } from "@zealakit/chrono-vanilla";

const calendar = createCalendar(root, { recurrence, events });
// Your template renders state.layout and each segment.
```

Задайте серии `rrule` (значение RFC 5545 или разобранное правило) и при необходимости `exdates` и `rdates`. Chrono поддерживает `FREQ` DAILY, WEEKLY, MONTHLY и YEARLY с `INTERVAL`, `COUNT`, `UNTIL`, `BYDAY` (включая порядковые значения вроде `-1FR`), `BYMONTHDAY`, `BYMONTH` и `WKST`. Всё, что выходит за пределы этого подмножества, откатывается к первому вхождению и вызывает `onRecurrenceError(event, error)` один раз на серию и код ошибки.

- Вхождения сохраняют настенное время серии в отображаемом `timeZone`, поэтому стендап в 09:00 остаётся в 09:00 при переходе на летнее время.
- `COUNT` подсчитывает сгенерированные вхождения до применения `exdates`; `UNTIL` является включительным. Некорректные даты (31 февраля) пропускаются.
- Переопределение — это событие с `recurringId` (идентификатор серии) и `recurrenceId` (исходное время начала вхождения). Оно заменяет это вхождение.
- `segment.recurrence` содержит `{ recurringId, occurrenceStart, isOverride, series }`; ключи вхождений имеют вид `${seriesId}:${occurrenceStart}`.
- Редактирование остаётся предложением: `onEventChange` также получает `change.recurrence`. Спросите пользователя, изменить ли только это, это и последующие или все вхождения, затем вызовите `applyRecurrenceChange` или `applyRecurrenceDelete` и сохраните возвращённые события самостоятельно. Chrono никогда не изменяет `events`.
- `expandRecurrence`, `parseRRule` и `stringifyRRule` — чистые функции, поэтому те же правила можно разворачивать на сервере.

### Move and resize

Установите `editable`, чтобы пользователи могли перемещать события и изменять их длительность. Chrono только **предлагает** изменение: `onEventChange(proposal)` получает `{ kind, event, from, to, source }`, а решение принимает ваше приложение. Верните `false` (или промис, который разрешается в `false`), чтобы отклонить его; любое другое значение принимает изменение, и событие остаётся в состоянии `data-pending`, пока ваши `events` не будут содержать новое время (или не истечёт `pendingTimeout`, по умолчанию 10 с). Chrono никогда не изменяет `events` сам, не сохраняет и не синхронизирует данные.

```ts
const calendar = createCalendar(root, {
  editable: true,
  events,
  onEventChange: (change) => save(change),
});
// Per cell, next to the event segments:
const { controller } = calendar;
for (const segment of controller.getCellEventSegments(day)) {
  const element = document.createElement("div");
  applyAttributes(element, controller.getEventAttributes(segment));
  const handle = document.createElement("div");
  applyAttributes(handle, controller.getResizeHandleAttributes(segment, "end"));
  element.append(handle);
}
for (const piece of controller.getCellDragPreviewSegments(day)) {
  const ghost = document.createElement("div");
  applyAttributes(ghost, controller.getDragPreviewAttributes(piece));
}
```

Перерисовывайте по `calendar.subscribe`; обработка указателя и клавиатуры уже подключена к `root`.

| Опция | Назначение |
| --- | --- |
| `editable`, `isEventEditable` | Включает редактирование для всего календаря или отдельного события. Событие также может задать `editable`, `movable` или `resizable` равным `false`. |
| `snapDuration`, `defaultTimedDuration` | Шаг привязки в минутах (по умолчанию: длительность слота) и длительность события на весь день при перетаскивании во временную сетку (по умолчанию 60). |
| `allowAllDayConversion` | Разрешает перетаскивание между строкой на весь день и временной сеткой (по умолчанию `true`). |
| `validateEventChange` | Верните `false`, чтобы пометить цель `data-invalid` и заблокировать сброс. |
| `autoScroll`, `scrollContainer` | Прокручивает контейнер, когда указатель находится рядом с его краем. |
| `keyboardShortcuts` | `M` перемещает, `R` меняет конец, `Shift+R` — начало; `false` отключает их. Стрелки сдвигают по шагам, `Enter` завершает, `Escape` отменяет. |

`getResizeHandleAttributes` применяет атрибуты к маркеру внутри события, а `getCellDragPreviewSegments` возвращает по одному фрагменту предпросмотра с `aria-hidden` на каждую затронутую ячейку во время перетаскивания. Chrono записывает только состояния `data-*` и числа `--chrono-*`: задайте `touch-action: none` для событий и маркеров в вашем CSS и самостоятельно стилизуйте `[data-dragging]`, `[data-pending]` и `[data-invalid]`. Для начала перетаскивания требуется сдвиг на 4 px (для касания — удержание 400 мс), поэтому обычный клик по-прежнему выбирает событие.

### Resources

Представления ресурсов — это **подключаемый пакет представлений**: импортируйте `resourceViews` и передайте в `views`, чтобы приложения без ресурсов не включали этот код. Передайте `resources` (плоский список; `parentId` образует дерево) и задайте событиям `resourceId` (один идентификатор или массив, чтобы показать событие в нескольких ресурсах). Chrono раскладывает колонки, строки и события; ресурсы, права и правила принадлежат вашему приложению.

```ts
import { applyAttributes, createCalendar, resourceViews } from "@zealakit/chrono-vanilla/calendar";

const calendar = createCalendar(root, { views: resourceViews, defaultView: "timelineWeek", resources: rooms, events: bookings });
const { controller } = calendar;
const layout = calendar.getState().resources; // { kind: "timeline", axis, rows, pieces, window }
for (const row of layout.rows) {
  const element = document.createElement("div");
  applyAttributes(element, controller.getTimelineRowAttributes(row));
  // header: getTimelineRowHeaderAttributes(row); pieces: getResourcePieceAttributes(piece)
}
```

Клик по заголовку строки группы (`[role=rowheader][data-resource-group]`) переключает её через делегированный слушатель.

| Представление | Макет |
| --- | --- |
| `resourceDay`, `resourceWeek` | Колонки — это дни × ресурсы (`resourceGrouping`: `"resource-first"` или `"date-first"`), каждая раскладывается как обычный день временной сетки. |
| `timelineDay`, `timelineWeek`, `timelineMonth` | По одной строке на ресурс на горизонтальной оси. Определение задаёт `slot` (`{ minutes }`, `{ days }` или `{ weeks }`) и `headerRows` (например, `["day", "hour"]`). |

Геттеры: `getResourceHeaderAttributes`, `getResourceGroupHeaderAttributes`, `getTimelineAttributes`, `getTimelineHeaderCellAttributes`, `getTimelineRowAttributes`, `getTimelineRowHeaderAttributes`, `getTimelineCellAttributes` и `getResourcePieceAttributes`.

На временной шкале события несут `--chrono-event-left` и `--chrono-event-width` (доли оси), а каждая строка — `--chrono-row-lanes`, поэтому размеры определяет ваш CSS. Сгруппированные ресурсы используют паттерн `treegrid` (`aria-level`, `aria-expanded`); `collapsedResourceIds` (или `toggleResource`) сворачивает группу. `zoomLevels` перечисляет идентификаторы представлений от самого детального к самому крупному для `zoomIn()` и `zoomOut()`. `resourceWindow` и `slotWindow` (полуоткрытые) рассчитывают только окно и предоставляют полные количества, чтобы ими мог управлять виртуализатор приложения; Chrono не поставляет виртуализатор. События без `resourceId` не отображаются в представлениях ресурсов. Пока не поддерживается: перетаскивание между ресурсами, рабочие часы для отдельных ресурсов, `scrollToTime` и навигация стрелками в treegrid.

## Date

Пять независимых нестилизованных компонентов: `DateInput`, `DatePanel`, `DateRangeInput`, `DateRangePanel` и `MultiDatePanel`. Они работают по отдельности, вместе через общее значение и внутри любого выбранного вами всплывающего окна. В Chrono нет всплывающих окон: открытие, позиционирование и закрытие принадлежат вашему приложению.

### Date quick start

Разделите одно значение между полем ввода и панелью. Ввод перемещает панель; выбор дня заполняет поле.

```html
<div id="check-in" data-chrono-date-input data-name="check-in"></div>
<div data-chrono-date-panel data-chrono-for="check-in"></div>

<script type="module">
  import { initDateElements } from "@zealakit/chrono-vanilla/date";

  const stop = initDateElements(document);
  document.addEventListener("chrono:valuecommit", (event) => {
    console.log(event.detail.value); // "2026-11-17"
  });
</script>
```

### API

Каждая часть необязательна. Панель или поле ввода без дочерних элементов отрисовывает макет по умолчанию; комбинируйте части по-своему.

| API | Назначение | Примечания |
| --- | --- | --- |
| `initDateElements(root)` | Декларативная настройка | Читает опции `data-*`, рендерит нестилизованную разметку, возвращает функцию очистки |
| `createDateInput`, `createDateRangeInput` | Поля только с контроллером | Делегированные слушатели; вы рендерите и вызываете `applyAttributes` |
| `createDatePanel`, `createDateRangePanel`, `createMultiDatePanel` | Панели только с контроллером | Клик, клавиши и наведение на `[data-chrono-key]`; `syncFocus()` после рендера |

### Change and commit

`onValueChange` срабатывает при каждом изменении, включая неполный диапазон. `onValueCommit` срабатывает, когда выбор завершён: выбран день, у диапазона заданы оба конца или введённое значение корректно при потере фокуса или нажатии Enter. Закрывайте всплывающее окно при commit. Множественный выбор никогда не подтверждается сам; вызывайте `commit()`.

### Date keyboard

Клавиши со стрелками, Home/End и PageUp/PageDown перемещают фокус. Enter или Space выбирают (переключают в мультипанели; Shift+Enter добавляет интервал от последнего дня). Ctrl или Cmd со стрелкой вверх переходит на уровень выше (день, месяц, год). Escape отменяет черновик диапазона, а в остальных случаях не перехватывается, чтобы ваше всплывающее окно могло закрыться. В поле ввода цифры вводятся и переводят курсор дальше, ArrowUp и ArrowDown изменяют значение с зацикливанием, Backspace очищает часть, а ArrowLeft и ArrowRight перемещают между частями (в языках с письмом справа налево меняются местами).

### Forms and validity

Задайте `name`, и корневой элемент отрендерит скрытое поле ввода со значением ISO (`2026-11-17`). Диапазон использует `name-start` и `name-end` (или `startName` и `endName`); мультипанель не является полем формы. Сброс формы восстанавливает `defaultValue`. Некорректный ввод сохраняет введённый текст и сообщает `validity` (`empty`, `incomplete`, `invalid-date`, `before-min`, `after-max`, `disabled`, `unavailable`, `valid`) через `aria-invalid` и `data-invalid`; текст ошибки остаётся за вами.

### Range presets

`getPresetRange(preset, { today, weekStartsOn, fiscalYearStartMonth })` возвращает включительный диапазон для `today`, `yesterday`, `last7Days`, `last30Days`, `thisWeek`, `lastWeek`, `thisMonth`, `lastMonth`, `thisQuarter`, `lastQuarter`, `yearToDate`, `thisYear`, `lastYear` или пользовательского `{ unit, amount, align }`. `matchPreset` определяет, какой пресет равен текущему значению, для `aria-pressed` на ваших кнопках. Пресеты — это чистые хелперы: кнопки делаете вы сами.

### Popup recipes

Помещайте панель в любую библиотеку всплывающих окон: задайте `autoFocus`, чтобы фокус переходил в панель (по умолчанию отключено, чтобы встроенная панель не перехватывала фокус), закрывайте по `onValueCommit` и позволяйте всплывающему окну вернуть фокус. Панель никогда не останавливает Escape, кроме случаев, когда только что отменила черновик диапазона. Базовый тип `DateInput` экспортируется адаптерами как `DateInputValue`, потому что `DateInput` теперь является компонентом.

## Time

Четыре независимых нестилизованных компонента без даты и без часового пояса: `TimeInput`, `TimePanel`, `TimeRangeInput` и `TimeRangePanel`. Они подходят для часов работы, рабочего времени, ежедневных расписаний и слотов записи. Как и компоненты Date, у них нет собственного всплывающего окна.

### Time quick start

Разделите одно значение между сегментированным полем и панелью. Ввод перемещает панель; выбор варианта заполняет поле.

```html
<div id="opens" data-chrono-time-input data-name="opens"></div>
<div data-chrono-time-panel data-chrono-for="opens" data-step="15"></div>

<script type="module">
  import { initTimeElements } from "@zealakit/chrono-vanilla/time";

  const stop = initTimeElements(document);
  document.addEventListener("chrono:valuecommit", (event) => {
    console.log(event.detail.value); // "21:30"
  });
</script>
```

### Time API

Каждая часть необязательна. Панель без дочерних элементов отрисовывает макет по умолчанию.

| API | Назначение | Примечания |
| --- | --- | --- |
| `initTimeElements(root)` | Декларативная настройка | Читает опции `data-*`, рендерит нестилизованную разметку, возвращает функцию очистки |
| `createTimeInput`, `createTimeRangeInput` | Поля только с контроллером | Делегированные слушатели; вы рендерите и вызываете `applyAttributes` |
| `createTimePanel`, `createTimeRangePanel` | Панели только с контроллером | Клик, клавиши и наведение на `[role="option"]`; `syncFocus()` после рендера |

### Layouts and slots

`layout="columns"` показывает по одному списку для каждой части (час, минута, секунда, время суток). `layout="list"` показывает один список времён с шагом `step` или слотов с `slotDuration` либо явным массивом `slots` (`{ start, end?, available?, data? }`). `data` слота принадлежит вам: читайте его из содержимого варианта. `groupBy` принимает `"hour"`, `"dayPeriod"` (метки из `Intl`) или вашу собственную функцию. `granularity` бывает `hour`, `minute` или `second`, `hourCycle` — `h12` или `h23` (по умолчанию из локали), а `step` задаёт интервал минут или секунд. Недоступные часы или варианты остаются фокусируемыми, но их нельзя выбрать.

### Overnight ranges

Временной диапазон является полуоткрытым `[start, end)`. При `allowOvernight` значение `end` раньше `start` означает следующий день (с `23:00` до `02:00`, `duration` 180 минут, `crossesMidnight` истинно). От `09:00` до `09:00` — это всегда `end-before-start`. `minDuration` и `maxDuration` (в минутах) помечают нарушающие их варианты атрибутом `data-range-blocked`. В списке два выбора образуют диапазон: при `slotDuration` концом становится конец выбранного слота.

### Time keyboard

Панель представляет собой одну остановку Tab. В колонках стрелки влево и вправо переключают колонку, стрелки вверх и вниз перемещают внутри неё, Home и End переходят к концам, PageUp и PageDown сдвигают на 3 часа или 15 минут, цифры выполняют быстрый переход (`1`, затем `5` фокусирует 15), а Enter или Space выбирают. В списке стрелки вверх и вниз, Home, End, PageUp и PageDown перемещают, а цифры выполняют быстрый переход. Escape отменяет только черновик диапазона. В поле ввода цифры вводятся и переводят курсор дальше, ArrowUp и ArrowDown сдвигают на `step` с зацикливанием, а ввод `a` или `p` (первых букв локализованных меток) задаёт время суток.

### Time forms and validity

Задайте `name`, и корневой элемент отрендерит скрытое поле со значением `09:30` (`09:30:15` при `granularity="second"`); диапазон использует `name-start` и `name-end`. Введённые значения никогда не перезаписываются: значение не на шаге `step` сохраняется и сообщается как `validity: "off-step"` (есть `snapTime`, если нужно привязывать при потере фокуса). Остальные состояния — `empty`, `incomplete`, `before-min`, `after-max`, `disabled`, `unavailable`, `valid`, плюс `end-before-start`, `too-short` и `too-long` для диапазонов. В текстовом режиме распознаются `9`, `930`, `9:30`, `9.30`, `9h30`, `21:30`, `9:30 pm` и `9 PM`.

### Time popup recipes

Помещайте панель в любую библиотеку всплывающих окон, как и панель Date: задайте `autoFocus` внутри всплывающего окна, закрывайте по `onValueCommit` (последняя колонка конечного набора для диапазона в колонках) и позволяйте всплывающему окну вернуть фокус. Базовый тип `TimeInput` экспортируется адаптерами как `TimeInputValue`, потому что `TimeInput` теперь является компонентом. `BookingSlot` — это тип слота (базовый `TimeSlot` — это слот оси времени Calendar).

## DateTime

Четыре компонента, объединяющих Date и Time: `DateTimeInput`, `DateTimePanel`, `DateTimeRangeInput` и `DateTimeRangePanel`. Они переиспользуют контроллеры и части Date и Time и добавляют только то, что требует обоих: взаимные ограничения, часовые пояса и переход на летнее время. Всплывающего окна и выбора часового пояса нет; выбор пояса — это ваш интерфейс.

### DateTime quick start

Поле и панель разделяют одно значение. При указании часового пояса значением становится `ZonedDateTime`; без него — обычное настенное время `PlainDateTime`.

```html
<div id="at" data-chrono-datetime-input data-time-zone="Asia/Ho_Chi_Minh" data-name="at"></div>
<div data-chrono-datetime-panel data-chrono-for="at" data-time-zone="Asia/Ho_Chi_Minh" data-disable-past data-default-time="09:00"></div>

<script type="module">
  import { initDateTimeElements } from "@zealakit/chrono-vanilla/datetime";

  const stop = initDateTimeElements(document);
  document.addEventListener("chrono:valuecommit", (event) => {
    console.log(event.detail.value); // "2026-11-17T09:30:00+07:00[Asia/Ho_Chi_Minh]"
  });
</script>
```

### DateTime API

Контейнеры предоставляют контексты Date и Time; сетка, ячейки, колонки и варианты внутри — это части, которые вы импортируете из `/date` и `/time`. Пустой `DateTimePanel` отрисовывает макет по умолчанию.

| API | Назначение | Примечания |
| --- | --- | --- |
| `initDateTimeElements(root)` | Декларативная настройка | Читает опции `data-*`, рендерит разметку даты и времени, возвращает функцию очистки |
| `createDateTimeInput`, `createDateTimeRangeInput` | Поля только с контроллером | Делегированные слушатели; вы рендерите и вызываете `applyAttributes` |
| `createDateTimePanel`, `createDateTimeRangePanel` | Панели только с контроллером | Хосты даты и времени: `[data-chrono-datetime-date]`, `[data-chrono-datetime-time]` |

### Time zones and daylight saving time

`timeZone` — это часовой пояс, который видит и редактирует пользователь. `valueTimeZone` (например, `"UTC"`) — часовой пояс возвращаемого значения: тот же момент времени, сохранённый так, как нужно вам. `disambiguation` (`compatible`, `earlier`, `later`, `reject`) определяет поведение для настенного времени, попавшего в пропуск или перекрытие при переходе на летнее время. Время в пропуске сохраняет введённое настенное время на экране и выставляет `data-adjusted`; при `reject` состояние становится `nonexistent-time`. `getDayInstants` перечисляет реальные моменты дня (повторяющийся час появляется дважды со своим смещением), а `resolveWall` показывает, как разрешается одно настенное время.

### Limits, default time and commit

`min` и `max` принимают дату-время: дни вне диапазона отключаются, а в граничный день отключается время до `min` или после `max`. `disablePast` задаёт `min` равным текущему моменту в `timeZone` (`now` можно передать явно). `isTimeDisabled(time, date)` получает выбранную дату. `defaultTime` подставляет время, когда сначала выбрана дата, так что значение сразу становится полным. Выбор новой даты сохраняет время; если оно становится недоступным, значение сбрасывается в `null`, а вариант помечается. `onValueCommit` срабатывает при подтверждении части времени, но никогда при выборе даты. Диапазон подтверждается при подтверждении конечного времени; `minDuration` и `maxDuration` (в минутах) отключают неподходящее конечное время.

### DateTime forms and text mode

Задайте `name`, и корневой элемент отрендерит скрытое поле ввода: значение ISO со смещением для часового пояса (`2026-11-17T09:30:00+07:00`), иначе `2026-11-17T09:30`. `formValue(value)` заменяет его (например, для отправки UTC). Диапазон использует `name-start` и `name-end`. В сегментированном режиме части даты и времени образуют одну остановку Tab; в текстовом режиме есть два подписанных нативных поля, каждое разбирается отдельно, а вставка полной даты-времени вроде `2026-11-17T09:30` или `17/11/2026 9:30` заполняет оба.

### Which component do I need?

Выбирайте наименьший компонент, который вмещает ваше значение. `DateTimeInputValue` — это базовый тип `DateTimeInput` (теперь такое имя у компонента).

| Мне нужно | Используйте |
| --- | --- |
| День | `DateInput`, `DatePanel` (`/date`) |
| Диапазон дней или несколько дней | `DateRangeInput`, `DateRangePanel`, `MultiDatePanel` (`/date`) |
| Время дня или слот | `TimeInput`, `TimePanel` (`/time`) |
| Часы работы или смена | `TimeRangeInput`, `TimeRangePanel` (`/time`) |
| Момент времени с часовым поясом | `DateTimeInput`, `DateTimePanel` (`/datetime`) |
| Бронирование от момента до момента | `DateTimeRangeInput`, `DateTimeRangePanel` (`/datetime`) |
| Представления дней с событиями | `Calendar`, `MiniCalendar` (`/calendar`) |

## Availability

Опишите доступность один раз и передайте её через `availability`; Chrono затенит закрытое время в календаре и заблокирует те же интервалы во всех компонентах выбора. `blocked` имеет приоритет над `open`, правила выполняются в `timeZone` спецификации, а `leadTime`, `cutoffTime` и `bookingWindow` ограничивают, насколько рано и насколько далеко вперёд можно выбрать время.

```ts
const calendar = createCalendar(root, {
  availability: { blocked: [{ type: "daily", start: "18:00", end: "08:00" }] },
});
for (const piece of calendar.getState().backgrounds) {
  const element = document.createElement("div");
  applyAttributes(element, calendar.getBackgroundAttributes(piece));
  overlay.append(element);
}
```

| Опция | Где | Назначение |
| --- | --- | --- |
| `availability` | Calendar и все части date, time и datetime | Спецификация, скомпилированная модель или функция от контекста перетаскивания. |
| `backgrounds` | Calendar | `"unavailable"` (по умолчанию), `"available"`, `"both"` или `false`. |
| `availabilityBlocksInteraction` | Calendar | По умолчанию `true`; выделение и перемещение через закрытое время недопустимы. |
| `getResourceAvailability` | Calendar | Индивидуальные часы для ресурсов, для представлений ресурсов. |
| `getAvailabilityLabel` | Calendar | Формулировка для заблокированного правила (по умолчанию `reason` первого правила). |

Chrono предлагает, а решает приложение. Реальная доступность (комнаты, сотрудники, запасы) остаётся в вашем слое данных. Ячейки месяца получают `data-unavailable` и `data-partially-available`; фоновые фрагменты имеют `aria-hidden` и несут `data-status`, `data-rule-id` и позиции `--chrono-background-*`.

## Messages

Каждое доступное имя и слово состояния — это сообщение. Передайте `messages` с любым из этих ключей, чтобы переопределить их (остальные ключи сохраняют английское значение по умолчанию). Значения с заполнителями `{name}` должны сохранять их.

| Ключ | По умолчанию |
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

| Атрибут | Где | Назначение |
| --- | --- | --- |
| `data-chrono-calendar` | root | Помечает корневой элемент календаря. `data-view` и `data-layout` содержат активное представление и макет. |
| `data-today` | cells, headers | Этот день — сегодня. Также устанавливается `aria-current="date"`. |
| `data-selected`, `data-highlighted` | cells, headers | Задаётся из `selectedDate` и `highlightedDates`. |
| `data-outside-month`, `data-weekend`, `data-hidden` | cells | День находится вне отображаемого месяца, выпадает на выходной или скрыт через `hiddenDays`. |
| `data-focused` | cells, headers | День с переходящим tabindex. Стилизуйте `:focus-visible` для рамки клавиатурного фокуса. |
| `data-disabled` | cells, nav buttons | Вне `min` и `max`, либо навигация дальше невозможна. Также устанавливается `aria-disabled`. |
| `data-marked`, `data-in-range` | Mini Calendar cells | Из `isMarked` и внутри синхронизированного видимого диапазона. |
| `data-slot-start`, `data-working-hours` | time grid slots | Время начала слота и признак того, входит ли он в рабочие часы. |
| `data-chrono-key` | cells, headers | ISO-дата ячейки. Полезно для тестов и делегированных слушателей. |

## Compatibility

**Публичный API** (начиная с 1.0) — это каждый экспорт точки входа адаптера, пропсы и события компонентов, документированные атрибуты `data-*` и роли ARIA, все пользовательские свойства `--chrono-*`, документированное поведение клавиатуры и типы значений. Ломающие изменения выходят только в мажорных версиях, а переименование или удаление атрибута `data-*` или пользовательского свойства считается ломающим изменением. Устаревание объявляется в минорной версии с предупреждением в режиме разработки и примечанием в README и удаляется не раньше следующей мажорной версии. Внутренности core, `src/shared/`, структура файлов внутри `dist` и точный текст предупреждений разработки не являются публичными.

**Поддерживаемые среды:** две последние версии Chrome, Edge, Firefox и Safari, а также актуальные iOS Safari и Android Chrome. React 18 и 19, Vue 3.5 и новее, Svelte 5.

## Agent Skill

[Навык Chrono Vanilla](https://github.com/zealakit/chrono/blob/main/skills/chrono-vanilla.md) описывает шаги интеграции для агентов.

## License

MIT © Zealakit

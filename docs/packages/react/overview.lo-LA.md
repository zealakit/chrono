# @zealakit/chrono-react

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

ຄອມໂພເນັນ Calendar ແບບ headless ສຳລັບ React: ມຸມມອງເດືອນ, ອາທິດ, ອາທິດເຮັດວຽກ, ມື້, ກຳນົດການ, ຫຼາຍເດືອນ ແລະ ມຸມມອງແບບກຳນົດເອງ, ການນຳທາງ ແລະ Mini Calendar. ທ່ານເປັນຜູ້ຄວບຄຸມຮູບແບບການສະແດງຜົນທັງໝົດ.

Chrono ບໍ່ໄດ້ມາພ້ອມ CSS ແລະ ບໍ່ໄດ້ກຳນົດ style ໃດໆ. ແຕ່ລະສ່ວນຈະ render element ແລະ class ຂອງທ່ານເອງ; ສະຖານະຈະຖືກເປີດເຜີຍຜ່ານ attribute `data-*` ແລະ ARIA, ດັ່ງນັ້ນ CSS ຂອງທ່ານຈຶ່ງເປັນຜູ້ກຳນົດຮູບລັກສະນະທັງໝົດ.

ກ່ອນ 1.0: API ອາດມີການປ່ຽນແປງລະຫວ່າງເວີຊັນ minor.

> **Note**
> Chrono ເປັນຊຸດມຸມມອງ Calendar ແບບ headless ທີ່ເນັ້ນສະເພາະ ແລະ ຄອມໂພເນັນ Date, Time ແລະ DateTime. ມັນບໍ່ມີ CSS ແລະ ບໍ່ render markup ທີ່ມີ style, ດັ່ງນັ້ນທ່ານຈຶ່ງຄວບຄຸມໜ້າຕາໄດ້ຢ່າງເຕັມທີ່. ເວີຊັນ 0.8.0 ເພີ່ມເຫດການເກີດຊ້ຳເປັນແພັກແບບເລືອກໃຊ້. entry `/date` ໃໝ່ເພີ່ມຊ່ອງປ້ອນຂໍ້ມູນ ແລະ ແຜງວັນທີ; entry `/time` ເພີ່ມຊ່ອງປ້ອນຂໍ້ມູນ ແລະ ແຜງເວລາ; entry `/datetime` ປະສົມພວກມັນເຂົ້າກັນ.
>
> Chrono ບໍ່ແມ່ນ UI library ຫຼື design system ແບບຄົບຊຸດ, ແລະ ບໍ່ມີໂຄ້ດສຳລັບ popup, overlay ຫຼື ການຈັດຕຳແໜ່ງ. ໃຫ້ນຳແຜງຂອງມັນໄປວາງໄວ້ໃນ popup ຂອງທ່ານເອງເມື່ອຕ້ອງການ.

## Install

```bash
pnpm add @zealakit/chrono @zealakit/chrono-react @zealakit/ui-engine
```

Peer dependencies: `react` `^18.0.0 || ^19.0.0`, `react-dom` `^18.0.0 || ^19.0.0`.

## Calendar

### Quick start

ສ້າງ calendar ແລ້ວປະກອບສ່ວນຕ່າງໆຂອງມັນ. ທຸກສ່ວນເປັນທາງເລືອກ; render ສະເພາະສິ່ງທີ່ທ່ານຕ້ອງການ.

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

ທຸກ domain ສາມາດເຂົ້າເຖິງໄດ້ທັງຈາກ root entry ແລະ ຈາກ subpath ຂອງຕົນເອງ. ທັງສອງໃຫ້ binding ດຽວກັນ, ດັ່ງນັ້ນທ່ານສາມາດໃຊ້ປົນກັນໄດ້ຢ່າງອິດສະຫຼະ.

```ts
// Domain subpath
import { Calendar, CalendarMonthGrid } from "@zealakit/chrono-react/calendar";

// Root entry: re-exports every domain, same bindings
import { Calendar, getCalendarTitle } from "@zealakit/chrono-react";
```

root ຍັງ re-export utility ດຽວກັນນີ້, ດັ່ງນັ້ນ Server Component ຫຼື server action ຈຶ່ງສາມາດເອີ້ນໃຊ້ພວກມັນໄດ້ໂດຍບໍ່ຕ້ອງໂຫຼດໂຄ້ດຄອມໂພເນັນໃດໆ.

### Parts

| Part | Renders | Purpose |
| --- | --- | --- |
| `Calendar` | `div` | ສ້າງ calendar. ຮັບ option ດ້ານລຸ່ມ. |
| `CalendarTitle` | `h2` | ຂໍ້ຄວາມຫົວຂໍ້. ຈະຖືກປະກາດຢ່າງສຸພາບເມື່ອມີການປ່ຽນແປງ. |
| `CalendarPrevButton`, `CalendarNextButton`, `CalendarTodayButton` | `button` | ການນຳທາງ. ປຸ່ມກ່ອນໜ້າ ແລະ ຖັດໄປຈະໄດ້ຮັບ `aria-disabled` ທີ່ `min` ແລະ `max`. |
| `CalendarViewButton` | `button` | ສະຫຼັບໄປຫາ `view` ຂອງມັນ. `aria-pressed` ໝາຍປຸ່ມທີ່ກຳລັງໃຊ້ງານ. |
| `CalendarMonthGrid` | `table` | ຫົວຂໍ້ວັນໃນອາທິດ, ເລກອາທິດແບບເລືອກໄດ້ ແລະ ໜຶ່ງຊ່ອງຕໍ່ມື້. `month` ເລືອກຕາຕະລາງຂອງມຸມມອງຫຼາຍເດືອນ. |
| `CalendarWeekdayHeader`, `CalendarWeekNumber`, `CalendarCell` | `th`, `th`, `td` | ສ່ວນປະກອບຂອງຕາຕະລາງເດືອນ. ໃຊ້ພວກມັນເພື່ອສ້າງຕາຕະລາງຂອງທ່ານເອງ. |
| `CalendarTimeGrid` | `div` | ຖັນວັນ ແລະ ຊ່ວງເວລາ, ຍັງບໍ່ມີເຫດການ. |
| `CalendarTimeGridColumnHeader` | `div` | ຫົວຂໍ້ວັນທີ່ສາມາດ focus ໄດ້ຂອງຕາຕະລາງເວລາ. |
| `CalendarTimeGridSlot` | `div` | ໜຶ່ງຊ່ວງເວລາຂອງໜຶ່ງມື້. ຍັງບໍ່ສາມາດ focus ໄດ້. |
| `CalendarAgenda`, `CalendarAgendaDay` | `ul`, `li` | ລາຍການກຳນົດການ ແລະ ວັນຕ່າງໆຂອງມັນ. |
| `MiniCalendar` | `div` | ປະຕິທິນເດືອນ, ສາມາດຊິງຄ໌ກັບປະຕິທິນຫຼັກໄດ້ຕາມຕ້ອງການ. |
| `MiniCalendarTitle`, `MiniCalendarPrevButton`, `MiniCalendarNextButton` | `h2`, `button`, `button` | ຫົວຂໍ້ ແລະ ການປ່ຽນໜ້າຂອງ Mini Calendar. |
| `MiniCalendarGrid`, `MiniCalendarWeekdayHeader`, `MiniCalendarCell` | `table`, `th`, `td` | ຕາຕະລາງຂອງ Mini Calendar ແລະ ສ່ວນປະກອບຂອງມັນ. |

### Calendar options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `view` | `string` | — | id ມຸມມອງທີ່ຖືກຄວບຄຸມ: `month`, `week`, `workWeek`, `day`, `agenda`, `multiMonth` ຫຼື ແບບກຳນົດເອງ. |
| `defaultView` | `string` | `"month"` | ມຸມມອງເລີ່ມຕົ້ນເມື່ອບໍ່ໄດ້ຄວບຄຸມ. |
| `date` | `DateInput` | — | ວັນທີທີ່ຖືກຄວບຄຸມເຊິ່ງຊ່ວງເວລາຖືກສ້າງອ້ອມຮອບ. |
| `defaultDate` | `DateInput` | today | ວັນທີເລີ່ມຕົ້ນເມື່ອບໍ່ໄດ້ຄວບຄຸມ. |
| `onViewChange` | `(view) => void` | — | ມຸມມອງໄດ້ປ່ຽນແລ້ວ. |
| `onDateChange` | `(date) => void` | — | ວັນທີທີ່ຊ່ວງເວລາສ້າງອ້ອມຮອບໄດ້ປ່ຽນແລ້ວ. |
| `onVisibleRangeChange` | `(range, { view }) => void` | — | ເຮັດວຽກໜຶ່ງຄັ້ງຫຼັງຈາກ mount ແລະ ທຸກຄັ້ງທີ່ຊ່ວງທີ່ເຫັນໄດ້ປ່ຽນ. ໂຫຼດເຫດການສຳລັບຊ່ວງນີ້. |
| `onDateActivate` | `(date, { view, source }) => void` | — | ມີການຄລິກໃສ່ມື້ ຫຼື ກົດ Enter. Calendar ບໍ່ເຮັດຫຍັງອື່ນ; ທ່ານຕັດສິນໃຈເອງວ່າມັນໝາຍຄວາມວ່າແນວໃດ. |
| `views` | `Record<string, ViewDefinition>` | — | ມຸມມອງແບບກຳນົດເອງ, ລວມທັບໃສ່ມຸມມອງທີ່ມີມາໃຫ້. |
| `locale` | `string` | runtime locale | ແທັກ BCP 47. ສົ່ງຄ່ານີ້ສຳລັບການ render ຝັ່ງ server. |
| `weekStartsOn` | `1`–`7` | locale | ມື້ທຳອິດຂອງອາທິດ, 1 = ວັນຈັນ. |
| `hiddenDays` | `DayOfWeek[]` | `[]` | ເຊື່ອງວັນໃນອາທິດໃນທຸກຮູບແບບ. |
| `timeZone` | `string` | runtime zone | ເຂດເວລາ IANA ທີ່ໃຊ້ຕັດສິນວ່າມື້ໃດແມ່ນມື້ນີ້. |
| `now` | `number` | `Date.now()` | Epoch milliseconds ທີ່ໃຊ້ເປັນເວລາປັດຈຸບັນ. ສົ່ງຄ່ານີ້ສຳລັບການ render ຝັ່ງ server. |
| `min`, `max` | `DateInput` | — | ຈຳກັດການນຳທາງ. ມື້ທີ່ຢູ່ນອກຂອບເຂດຈະຖືກໝາຍ `data-disabled`. |
| `timeGrid` | `{ start, end, step, workingHours }` | 30-minute slots | ແກນເວລາຂອງຕາຕະລາງເວລາ. `step` ເປັນນາທີ; `workingHours` ແມ່ນ `{ start, end, days }`. |
| `weekNumbers` | `"iso" \| "locale" \| false` | `false` | ສະແດງເລກອາທິດໃນຕາຕະລາງເດືອນ. |
| `messages` | `Partial<Messages>` | English | ຊື່ສຳລັບການເຂົ້າເຖິງ ແລະ ຄຳບອກສະຖານະ. ມີພຽງພາສາອັງກິດ; ສົ່ງຄ່າຂອງທ່ານເອງເພື່ອແປ. |
| `selectedDate` | `DateInput` | — | ໝາຍມື້ໜຶ່ງດ້ວຍ `data-selected`. Calendar ບໍ່ເຄີຍປ່ຽນຄ່ານີ້; ທ່ານກຳນົດເອງ, ເຊັ່ນຈາກ `onDateActivate`. |
| `highlightedDates` | `DateInput[] \| (date) => boolean` | — | ໝາຍມື້ຕ່າງໆດ້ວຍ `data-highlighted`. |

### Views

ມຸມມອງຄືຂໍ້ມູນ: ຮູບແບບການຈັດວາງ, ຄວາມຍາວ ແລະ ການຈັດແນວ. ເພີ່ມມຸມມອງຂອງທ່ານເອງຜ່ານ `views`.

| View | Layout | Range |
| --- | --- | --- |
| `month` | month | ໜຶ່ງເດືອນພ້ອມມື້ຂ້າງຄຽງ, 6 ແຖວ. |
| `week` | time grid | ໜຶ່ງອາທິດ. |
| `workWeek` | time grid | ໜຶ່ງອາທິດໂດຍບໍ່ລວມທ້າຍອາທິດຂອງ locale. |
| `day` | time grid | ໜຶ່ງມື້. |
| `agenda` | list | ເຈັດມື້ນັບຈາກວັນທີນັ້ນ. |
| `multiMonth` | month | ສາມເດືອນ. |

```tsx
<Calendar
  views={{ threeDay: { layout: "time-grid", length: { days: 3 }, align: "day" } }}
  defaultView="threeDay"
/>
```

### Controlled usage

ປະ `view` ແລະ `date` ວ່າງໄວ້ສຳລັບການໃຊ້ງານແບບບໍ່ຄວບຄຸມ, ຫຼື ຄວບຄຸມພວກມັນດ້ວຍຕົວເອງ. Calendar ພຽງແຕ່ລາຍງານການປ່ຽນແປງ ແລະ ບໍ່ເຄີຍບັນທຶກຫຍັງໄວ້.

```tsx
const [view, setView] = useState("month");
const [date, setDate] = useState(toPlainDate("2026-11-17"));

<Calendar view={view} onViewChange={setView} date={date} onDateChange={setDate} />
```

### Mini Calendar

Mini Calendar ມີເດືອນຂອງຕົນເອງ. ສົ່ງ `syncWith` ແລ້ວມັນຈະຕິດຕາມປະຕິທິນຫຼັກເມື່ອວັນທີຫຼັກອອກຈາກເດືອນຂອງມັນ; ຜູ້ໃຊ້ຍັງສາມາດປ່ຽນໜ້າແຍກຕ່າງຫາກໄດ້.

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

`MiniCalendar` ຮັບ `month` / `defaultMonth` / `onMonthChange`, `syncWith` (`{ date, visibleRange }` ຂອງປະຕິທິນຫຼັກ), `isMarked` (`(date) => boolean`, ເຊັ່ນ ມື້ທີ່ມີເຫດການ), `onNavigate` (`(date) => void`) ແລະ option ທີ່ໃຊ້ຮ່ວມກັນ `locale`, `weekStartsOn`, `timeZone`, `now`, `min`, `max`, `weekNumbers`, `messages`, `selectedDate` ແລະ `highlightedDates`.

### Keyboard

| Key | Action |
| --- | --- |
| `←` `→` | ມື້ກ່ອນໜ້າ ຫຼື ມື້ຖັດໄປ. ສະຫຼັບທິດໃນ locale ທີ່ຂຽນຈາກຂວາຫາຊ້າຍ. |
| `↑` `↓` | ອາທິດກ່ອນໜ້າ ຫຼື ຖັດໄປໃນຕາຕະລາງເດືອນ; ມື້ກ່ອນໜ້າ ຫຼື ຖັດໄປໃນກຳນົດການ. |
| `Home` `End` | ຈຸດເລີ່ມຕົ້ນ ຫຼື ສິ້ນສຸດຂອງອາທິດ, ຫຼື ມື້ທຳອິດ ຫຼື ມື້ສຸດທ້າຍຂອງຕາຕະລາງເວລາ ຫຼື ກຳນົດການ. |
| `PageUp` `PageDown` | ຊ່ວງກ່ອນໜ້າ ຫຼື ຖັດໄປ (ເດືອນ, ອາທິດ, ...). ໃນຕາຕະລາງເດືອນ, `Shift` ຈະເລື່ອນເທື່ອລະປີ. |
| `Enter` | ເປີດໃຊ້ງານມື້ທີ່ກຳລັງ focus (`onDateActivate`). |

### Server rendering

ສົ່ງ `now` ແລະ `locale` (ແລະ `timeZone`) ເພື່ອໃຫ້ server ແລະ client render markup ອັນດຽວກັນ. ຖ້າບໍ່ມີພວກມັນ, Chrono ຈະອ່ານໂມງ ແລະ locale ຂອງ runtime, ເຊິ່ງແຕກຕ່າງກັນລະຫວ່າງ server ແລະ browser.

```tsx
<Calendar now={now} locale="en-US" timeZone="UTC" />
```

## React Server Components

ຄອມໂພເນັນ ແລະ hook ເປັນ client component. ບັນດາ utility (`getCalendarTitle`, `getRange`, `getVisibleRange`, `toPlainDate`, `toIsoString`, `isSameDay`) ບໍ່ມີ directive, ດັ່ງນັ້ນ Server Component ແລະ server action ຈຶ່ງສາມາດເອີ້ນໃຊ້ພວກມັນຈາກ entry ໃດກໍໄດ້.

```ts
// A Server Component: no "use client" needed for utilities.
import { getCalendarTitle, getRange } from "@zealakit/chrono-react/calendar";
```

## Events

ສົ່ງ `events` ແລະ render segment ຂອງແຕ່ລະຊ່ອງດ້ວຍ `CalendarEvents` ແລະ `CalendarEvent`; Chrono ຈະຄຳນວນ lane, ຖັນ, ການລົ້ນ ແລະ flag ຕໍ່ເນື່ອງ, ສ່ວນທ່ານເປັນຜູ້ render ເນື້ອຫາ. ສົ່ງ `eventLimit="auto"` ເພື່ອວັດແທກຊ່ອງທີ່ເຫັນໄດ້ ແລະ ຟັງ `onSelectRange` ສຳລັບການລາກເພື່ອສ້າງ.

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
| `CalendarEvents` | `div` | ລາຍການເຫດການຂອງໜຶ່ງຊ່ອງ; render prop ຂອງມັນຈະໄດ້ຮັບ segment ຂອງຊ່ອງນັ້ນ. |
| `CalendarEvent` | `div` | ໜຶ່ງ segment, ໂດຍມີ `segment.event` ເປັນ object ເດີມຂອງທ່ານ. |
| `CalendarMoreButton` | `button` | ປຸ່ມ "+N more"; ມັນຈະເອີ້ນ `onMoreActivate`. |
| `CalendarAllDayRow` | `div` | ແຖວໝົດມື້ຂອງຕາຕະລາງເວລາ; render prop ຂອງມັນຈະໄດ້ຮັບ `{ days, segments }`. |
| `CalendarNowIndicator` | `div` | ເສັ້ນເວລາປັດຈຸບັນ, render ສະເພາະເມື່ອຢູ່ພາຍໃນແກນ. |
| `CalendarSelectionPreview` | `div` | ຊິ້ນສ່ວນສະແດງຕົວຢ່າງການເລືອກໜຶ່ງອັນຕໍ່ມື້ທີ່ກວມເອົາ. |

ຕຳແໜ່ງຂອງເຫດການເປັນຕົວເລກທີ່ບໍ່ມີໜ່ວຍໃນ custom property `--chrono-event-*`, ດັ່ງນັ້ນ CSS ຂອງທ່ານຈຶ່ງກຳນົດໜ່ວຍ ແລະ ວິທີຈັດວາງ. `Enter` ຫຼື `F2` ເຂົ້າໄປໃນເຫດການຂອງຊ່ອງ, `Space` ເລືອກ, `Enter` ເປີດໃຊ້ງານ ແລະ `Escape` ກັບຄືນໄປຫາມື້.

### Recurring events

ເຫດການເກີດຊ້ຳເປັນ **ແພັກແບບເລືອກໃຊ້**: import `recurrence` ແລະ ສົ່ງມັນເປັນ option `recurrence`. ແອັບທີ່ບໍ່ໄດ້ import ມັນຈະຮັກສາຂະໜາດພື້ນຖານ ແລະ ເຫັນພຽງການເກີດຂຶ້ນຄັ້ງທຳອິດຂອງແຕ່ລະຊຸດ.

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

ກຳນົດ `rrule` ໃຫ້ຊຸດ (ຄ່າ RFC 5545 ຫຼື rule ທີ່ parse ແລ້ວ), ແລະ ກຳນົດ `exdates` ກັບ `rdates` ໄດ້ຕາມຕ້ອງການ. Chrono ຮອງຮັບ `FREQ` DAILY, WEEKLY, MONTHLY ແລະ YEARLY ພ້ອມ `INTERVAL`, `COUNT`, `UNTIL`, `BYDAY` (ລວມທັງລຳດັບເຊັ່ນ `-1FR`), `BYMONTHDAY`, `BYMONTH` ແລະ `WKST`. ສິ່ງໃດທີ່ຢູ່ນອກຊຸດຍ່ອຍນັ້ນຈະກັບໄປຫາການເກີດຂຶ້ນຄັ້ງທຳອິດ ແລະ ເອີ້ນ `onRecurrenceError(event, error)` ໜຶ່ງຄັ້ງຕໍ່ຊຸດ ແລະ ລະຫັດຂໍ້ຜິດພາດ.

- ການເກີດຂຶ້ນຈະຮັກສາເວລາຕາມໂມງຝາຂອງຊຸດໃນ `timeZone` ທີ່ສະແດງ, ດັ່ງນັ້ນ stand-up ເວລາ 09:00 ຈະຍັງຄົງເປັນ 09:00 ຂ້າມ DST.
- `COUNT` ນັບການເກີດຂຶ້ນທີ່ສ້າງກ່ອນ `exdates`; `UNTIL` ລວມຈຸດສິ້ນສຸດ. ວັນທີທີ່ບໍ່ຖືກຕ້ອງ (31 ກຸມພາ) ຈະຖືກຂ້າມ.
- ການແທນທີ່ (override) ແມ່ນເຫດການທີ່ມີ `recurringId` (id ຂອງຊຸດ) ແລະ `recurrenceId` (ເວລາເລີ່ມຕົ້ນເດີມຂອງການເກີດຂຶ້ນ). ມັນຈະແທນທີ່ການເກີດຂຶ້ນນັ້ນ.
- `segment.recurrence` ຖື `{ recurringId, occurrenceStart, isOverride, series }`; key ຂອງການເກີດຂຶ້ນແມ່ນ `${seriesId}:${occurrenceStart}`.
- ການແກ້ໄຂຍັງຄົງເປັນຂໍ້ສະເໜີ: `onEventChange` ຈະໄດ້ຮັບ `change.recurrence` ນຳ. ຖາມຜູ້ໃຊ້ວ່າຈະປ່ຽນຄັ້ງນີ້, ຄັ້ງນີ້ ແລະ ຄັ້ງຕໍ່ໄປ, ຫຼື ທຸກຄັ້ງ, ແລ້ວເອີ້ນ `applyRecurrenceChange` ຫຼື `applyRecurrenceDelete` ແລະ ບັນທຶກເຫດການທີ່ສົ່ງຄືນມາດ້ວຍຕົວທ່ານເອງ. Chrono ບໍ່ເຄີຍຂຽນທັບ `events`.
- `expandRecurrence`, `parseRRule` ແລະ `stringifyRRule` ເປັນຟັງຊັນບໍລິສຸດ, ດັ່ງນັ້ນຈຶ່ງສາມາດຂະຫຍາຍ rule ດຽວກັນຢູ່ server ໄດ້.

### Move and resize

ຕັ້ງຄ່າ `editable` ເພື່ອໃຫ້ຜູ້ໃຊ້ຍ້າຍ ແລະ ປັບຂະໜາດເຫດການໄດ້. Chrono ພຽງແຕ່ **ສະເໜີ** ການປ່ຽນແປງ: `onEventChange(proposal)` ຈະໄດ້ຮັບ `{ kind, event, from, to, source }` ແລະ ແອັບຂອງທ່ານເປັນຜູ້ຕັດສິນໃຈ. ສົ່ງຄືນ `false` (ຫຼື promise ທີ່ resolve ເປັນ `false`) ເພື່ອປະຕິເສດ; ຄ່າອື່ນໆຈະຍອມຮັບ, ແລະ ເຫດການຈະຢູ່ໃນສະຖານະ `data-pending` ຈົນກວ່າ `events` ຂອງທ່ານຈະມີເວລາໃໝ່ (ຫຼື ໝົດເວລາ `pendingTimeout`, ຄ່າເລີ່ມຕົ້ນ 10 ວິນາທີ). Chrono ບໍ່ເຄີຍປ່ຽນ `events` ເອງ, ບໍ່ບັນທຶກ ແລະ ບໍ່ຊິງຄ໌.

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
| `editable`, `isEventEditable` | ເປີດການແກ້ໄຂສຳລັບທັງ calendar ຫຼື ແຕ່ລະເຫດການ. ເຫດການຍັງສາມາດຕັ້ງ `editable`, `movable` ຫຼື `resizable` ເປັນ `false` ໄດ້. |
| `snapDuration`, `defaultTimedDuration` | ຈຳນວນນາທີທີ່ຈະຈັບຍຶດ (ຄ່າເລີ່ມຕົ້ນ: ຄວາມຍາວຂອງຊ່ອງເວລາ) ແລະ ຄວາມຍາວຂອງເຫດການໝົດມື້ເມື່ອວາງລົງໃນຕາຕະລາງເວລາ (ຄ່າເລີ່ມຕົ້ນ 60). |
| `allowAllDayConversion` | ອະນຸຍາດໃຫ້ລາກລະຫວ່າງແຖວໝົດມື້ ແລະ ຕາຕະລາງເວລາ (ຄ່າເລີ່ມຕົ້ນ `true`). |
| `validateEventChange` | ສົ່ງຄືນ `false` ເພື່ອໝາຍປາຍທາງເປັນ `data-invalid` ແລະ ບລັອກການວາງ. |
| `autoScroll`, `scrollContainer` | ເລື່ອນ container ເມື່ອຕົວຊີ້ຢູ່ໃກ້ຂອບ. |
| `keyboardShortcuts` | `M` ຍ້າຍ, `R` ປັບຂະໜາດທ້າຍ, `Shift+R` ປັບຂະໜາດຕົ້ນ; `false` ປິດພວກມັນ. ປຸ່ມລູກສອນເລື່ອນເທື່ອລະຂັ້ນ, `Enter` ວາງ, `Escape` ຍົກເລີກ. |

`CalendarEventResizeHandle` render ມືຈັບພາຍໃນເຫດການ, ແລະ `CalendarEventDragPreview` render ຊິ້ນສ່ວນສະແດງຕົວຢ່າງ `aria-hidden` ໜຶ່ງອັນຕໍ່ແຕ່ລະຊ່ອງທີ່ຖືກປົກຄຸມລະຫວ່າງການລາກ. Chrono ຂຽນພຽງແຕ່ສະຖານະ `data-*` ແລະ ຕົວເລກ `--chrono-*`: ໃສ່ `touch-action: none` ໃຫ້ເຫດການ ແລະ ມືຈັບໃນ CSS ຂອງທ່ານ, ແລະ ຕົກແຕ່ງ `[data-dragging]`, `[data-pending]` ແລະ `[data-invalid]` ດ້ວຍຕົວທ່ານເອງ. ການລາກຕ້ອງການການເລື່ອນ 4 px (ການສຳຜັດຕ້ອງກົດຄ້າງ 400 ms), ດັ່ງນັ້ນການຄລິກຈຶ່ງຍັງເປັນການເລືອກຢູ່.

### Resources

ມຸມມອງຊັບພະຍາກອນເປັນ **ແພັກມຸມມອງແບບເລືອກໃຊ້**: import `resourceViews` ແລະ ສົ່ງເປັນ `views`, ເພື່ອໃຫ້ແອັບທີ່ບໍ່ໃຊ້ຊັບພະຍາກອນບໍ່ຕ້ອງລວມໂຄ້ດນີ້. ສົ່ງ `resources` (ລາຍການແບບຮາບພຽງ; `parentId` ສ້າງເປັນຕົ້ນໄມ້) ແລະ ກຳນົດ `resourceId` ໃຫ້ເຫດການ (ໜຶ່ງ id, ຫຼື array ເພື່ອສະແດງເຫດການໃນຫຼາຍຊັບພະຍາກອນ). Chrono ຈັດວາງຖັນ, ແຖວ ແລະ ເຫດການ; ແອັບຂອງທ່ານເປັນຜູ້ຄວບຄຸມຊັບພະຍາກອນ, ສິດ ແລະ ກົດລະບຽບ.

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
| `resourceDay`, `resourceWeek` | ຖັນແມ່ນ ວັນ × ຊັບພະຍາກອນ (`resourceGrouping`: `"resource-first"` ຫຼື `"date-first"`), ແຕ່ລະຖັນຈັດວາງຄືກັບມື້ຂອງຕາຕະລາງເວລາທົ່ວໄປ. |
| `timelineDay`, `timelineWeek`, `timelineMonth` | ໜຶ່ງແຖວຕໍ່ຊັບພະຍາກອນເທິງແກນແນວນອນ. ຄຳນິຍາມກຳນົດ `slot` (`{ minutes }`, `{ days }` ຫຼື `{ weeks }`) ແລະ `headerRows` (ຕົວຢ່າງ `["day", "hour"]`). |

ສ່ວນຕ່າງໆ: `CalendarResourceGrid`, `CalendarResourceHeader`, `CalendarResourceGroupHeader`, `CalendarTimeline`, `CalendarTimelineHeaderCell`, `CalendarTimelineRow`, `CalendarTimelineRowHeader`, `CalendarTimelineCell` ແລະ `CalendarResourceEvent`.

ເຫດການຈະມີ `--chrono-event-left` ແລະ `--chrono-event-width` (ສັດສ່ວນຂອງແກນ) ໃນ timeline, ແລະ ແຕ່ລະແຖວຈະມີ `--chrono-row-lanes`, ດັ່ງນັ້ນ CSS ຂອງທ່ານຈຶ່ງກຳນົດຂະໜາດ. ຊັບພະຍາກອນທີ່ຈັດກຸ່ມໃຊ້ຮູບແບບ `treegrid` (`aria-level`, `aria-expanded`); `collapsedResourceIds` (ຫຼື `toggleResource`) ຫຍໍ້ກຸ່ມເຂົ້າ. `zoomLevels` ລາຍຊື່ view id ຈາກລະອຽດສຸດຫາຫຍາບສຸດສຳລັບ `zoomIn()` ແລະ `zoomOut()`. `resourceWindow` ແລະ `slotWindow` (ເປີດເຄິ່ງໜຶ່ງ) ຈັດວາງສະເພາະໜ້າຕ່າງໜຶ່ງ ແລະ ເປີດເຜີຍຈຳນວນທັງໝົດ, ເພື່ອໃຫ້ virtualizer ຂອງແອັບຂັບເຄື່ອນພວກມັນໄດ້; Chrono ບໍ່ມີ virtualizer. ເຫດການທີ່ບໍ່ມີ `resourceId` ຈະບໍ່ສະແດງໃນມຸມມອງຊັບພະຍາກອນ. ຍັງບໍ່ມີເທື່ອ: ການລາກລະຫວ່າງຊັບພະຍາກອນ, ຊົ່ວໂມງເຮັດວຽກຕາມຊັບພະຍາກອນ, `scrollToTime` ແລະ ການນຳທາງດ້ວຍປຸ່ມລູກສອນໃນ treegrid.

## Date

ຫ້າຄອມໂພເນັນທີ່ແຍກອິດສະຫຼະ ແລະ ບໍ່ມີ style: `DateInput`, `DatePanel`, `DateRangeInput`, `DateRangePanel` ແລະ `MultiDatePanel`. ພວກມັນເຮັດວຽກໄດ້ທັງແບບດ່ຽວ, ຮ່ວມກັນຜ່ານຄ່າທີ່ໃຊ້ຮ່ວມກັນ, ແລະ ພາຍໃນ popup ໃດກໍໄດ້ທີ່ທ່ານເລືອກ. Chrono ບໍ່ມີ popup: ການເປີດ, ການຈັດຕຳແໜ່ງ ແລະ ການປິດເປັນໜ້າທີ່ຂອງແອັບທ່ານ.

### Date quick start

ໃຊ້ຄ່າດຽວຮ່ວມກັນລະຫວ່າງຊ່ອງພິມ ແລະ ແຜງ. ການພິມຈະເລື່ອນແຜງ; ການເລືອກມື້ຈະຕື່ມໃສ່ຊ່ອງ.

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

ທຸກສ່ວນເປັນທາງເລືອກ. ແຜງ ຫຼື ຊ່ອງປ້ອນຂໍ້ມູນທີ່ render ໂດຍບໍ່ມີ children ຈະແຕ້ມຮູບແບບເລີ່ມຕົ້ນ; ປະກອບສ່ວນຕ່າງໆເພື່ອສ້າງແບບຂອງທ່ານເອງ.

| Part | Default element | Notes |
| --- | --- | --- |
| `DateInput` | `div` | ກຸ່ມຂອງ segment, ຫຼື ຊ່ອງຂໍ້ຄວາມເມື່ອ `mode="text"` |
| `DateInputSegment, DateInputLiteral` | `span` | ໜຶ່ງສ່ວນ (spinbutton) ແລະ ຕົວຂັ້ນ |
| `DateInputTextField, DateInputClearButton` | `input, button` | ຊ່ອງໂໝດຂໍ້ຄວາມ ແລະ ປຸ່ມລ້າງ |
| `DateRangeInput, DateRangeInputStart, DateRangeInputEnd` | `div` | ສອງຊ່ອງໃນໜຶ່ງກຸ່ມ |
| `DatePanel, DateRangePanel, MultiDatePanel` | `div` | ຮາກແຜງທັງສາມ; ແຜງຊ່ວງສະແດງສອງເດືອນ |
| `DatePanelTitle, DatePanelLevelButton` | `h2, button` | ຫົວຂໍ້, ແລະ ຫົວຂໍ້ເປັນປຸ່ມສະຫຼັບລະດັບ |
| `DatePanelPrevButton, DatePanelNextButton, DatePanelTodayButton` | `button` | ການປ່ຽນໜ້າ ແລະ ມື້ນີ້ |
| `DatePanelGrid, DatePanelWeekdayHeader, DatePanelWeekNumber, DatePanelCell` | `table, th, td` | ຕາຕະລາງຂອງລະດັບປັດຈຸບັນ |

### Change and commit

`onValueChange` ເຮັດວຽກທຸກຄັ້ງທີ່ມີການປ່ຽນແປງ, ລວມທັງຊ່ວງທີ່ຍັງບໍ່ຄົບ. `onValueCommit` ເຮັດວຽກເມື່ອການເລືອກສົມບູນ: ເລືອກມື້ແລ້ວ, ຊ່ວງມີຄົບທັງສອງສົ້ນ, ຫຼື ຄ່າທີ່ພິມຖືກຕ້ອງເມື່ອ blur ຫຼື Enter. ປິດ popup ຂອງທ່ານເມື່ອ commit. ການເລືອກຫຼາຍມື້ບໍ່ເຄີຍ commit ເອງ; ໃຫ້ເອີ້ນ `commit()`.

### Date keyboard

ປຸ່ມລູກສອນ, Home/End ແລະ PageUp/PageDown ຍ້າຍ focus. Enter ຫຼື Space ເລືອກ (ສະຫຼັບໃນແຜງຫຼາຍມື້; Shift+Enter ເພີ່ມຊ່ວງຈາກມື້ສຸດທ້າຍ). Ctrl ຫຼື Cmd ກັບ ArrowUp ຂຶ້ນໜຶ່ງລະດັບ (ມື້, ເດືອນ, ປີ). Escape ຍົກເລີກຮ່າງຊ່ວງ ແລະ ນອກຈາກນັ້ນຈະປ່ອຍຜ່ານເພື່ອໃຫ້ popup ຂອງທ່ານປິດໄດ້. ໃນຊ່ອງປ້ອນຂໍ້ມູນ, ການພິມຕົວເລກຈະເລື່ອນໄປຂ້າງໜ້າ, ArrowUp ແລະ ArrowDown ເພີ່ມຫຼຸດແບບວົນຮອບ, Backspace ລຶບໜຶ່ງສ່ວນ ແລະ ArrowLeft ກັບ ArrowRight ຍ້າຍລະຫວ່າງສ່ວນຕ່າງໆ (ສະຫຼັບທິດໃນພາສາຂວາຫາຊ້າຍ).

### Forms and validity

ຕັ້ງ `name` ແລ້ວ root ຈະ render input ເຊື່ອງໄວ້ທີ່ມີຄ່າ ISO (`2026-11-17`). ຊ່ວງໃຊ້ `name-start` ແລະ `name-end` (ຫຼື `startName` ແລະ `endName`); ແຜງຫຼາຍມື້ບໍ່ແມ່ນ field. ການ reset ຟອມຈະກູ້ຄືນ `defaultValue`. ຂໍ້ມູນທີ່ບໍ່ຖືກຕ້ອງຈະຮັກສາສິ່ງທີ່ພິມໄວ້ ແລະ ລາຍງານ `validity` (`empty`, `incomplete`, `invalid-date`, `before-min`, `after-max`, `disabled`, `unavailable`, `valid`) ເປັນ `aria-invalid` ແລະ `data-invalid`; ຂໍ້ຄວາມສະແດງຂໍ້ຜິດພາດເປັນຂອງທ່ານ.

### Range presets

`getPresetRange(preset, { today, weekStartsOn, fiscalYearStartMonth })` ສົ່ງຄືນຊ່ວງລວມທັງສອງສົ້ນຂອງ `today`, `yesterday`, `last7Days`, `last30Days`, `thisWeek`, `lastWeek`, `thisMonth`, `lastMonth`, `thisQuarter`, `lastQuarter`, `yearToDate`, `thisYear`, `lastYear` ຫຼື `{ unit, amount, align }` ແບບກຳນົດເອງ. `matchPreset` ບອກວ່າ preset ໃດກົງກັບຄ່າປັດຈຸບັນ, ສຳລັບ `aria-pressed` ເທິງປຸ່ມຂອງທ່ານເອງ. Preset ເປັນພຽງຕົວຊ່ວຍບໍລິສຸດ: ປຸ່ມຕ່າງໆເປັນຂອງທ່ານ.

### Popup recipes

ວາງແຜງໄວ້ໃນ popup library ໃດກໍໄດ້: ຕັ້ງ `autoFocus` ເພື່ອໃຫ້ focus ຍ້າຍເຂົ້າໄປໃນແຜງ (ຄ່າເລີ່ມຕົ້ນປິດໄວ້ເພື່ອໃຫ້ແຜງ inline ບໍ່ແຍ່ງ focus), ປິດເມື່ອ `onValueCommit` ແລະ ໃຫ້ popup ກູ້ຄືນ focus. ແຜງບໍ່ເຄີຍຢຸດ Escape ຍົກເວັ້ນເມື່ອມັນຫາກໍຍົກເລີກຮ່າງຊ່ວງ. ປະເພດພື້ນຖານ `DateInput` ຖືກ export ໂດຍ adapter ເປັນ `DateInputValue`, ເພາະ `DateInput` ຕອນນີ້ເປັນຄອມໂພເນັນແລ້ວ.

## Time

ສີ່ຄອມໂພເນັນທີ່ແຍກອິດສະຫຼະ, ບໍ່ມີ style, ບໍ່ມີວັນທີ ແລະ ບໍ່ມີເຂດເວລາ: `TimeInput`, `TimePanel`, `TimeRangeInput` ແລະ `TimeRangePanel`. ເໝາະສຳລັບເວລາເປີດບໍລິການ, ຊົ່ວໂມງເຮັດວຽກ, ຕາຕະລາງປະຈຳວັນ ແລະ ຊ່ວງເວລານັດໝາຍ. ເຊັ່ນດຽວກັບຄອມໂພເນັນ Date, ພວກມັນບໍ່ມີ popup ຂອງຕົນເອງ.

### Time quick start

ໃຊ້ຄ່າດຽວຮ່ວມກັນລະຫວ່າງຊ່ອງແບ່ງສ່ວນ ແລະ ແຜງ. ການພິມຈະເລື່ອນແຜງ; ການເລືອກຕົວເລືອກຈະຕື່ມໃສ່ຊ່ອງ.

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

ທຸກສ່ວນເປັນທາງເລືອກ. ແຜງທີ່ render ໂດຍບໍ່ມີ children ຈະແຕ້ມຮູບແບບເລີ່ມຕົ້ນຂອງມັນ.

| Part | Default element | Notes |
| --- | --- | --- |
| `TimeInput` | `div` | ກຸ່ມຂອງ segment, ຫຼື ຊ່ອງຂໍ້ຄວາມເມື່ອ `mode="text"` |
| `TimeInputSegment, TimeInputLiteral` | `span` | ໜຶ່ງສ່ວນ (spinbutton) ແລະ ຕົວຂັ້ນ |
| `TimeInputTextField, TimeInputClearButton` | `input, button` | ຊ່ອງໂໝດຂໍ້ຄວາມ ແລະ ປຸ່ມລ້າງ |
| `TimeRangeInput, TimeRangeInputStart, TimeRangeInputEnd` | `div` | ສອງຊ່ອງໃນໜຶ່ງກຸ່ມ |
| `TimePanel, TimeRangePanel` | `div` | ທັງສອງຮູບແບບ; ລາຍການຊ່ວງເປັນຄ່າເລີ່ມຕົ້ນ |
| `TimePanelColumn` | `div` | ຮູບແບບຖັນ: ໜຶ່ງ listbox ຕໍ່ສ່ວນ |
| `TimePanelList, TimePanelGroup, TimePanelGroupLabel` | `div` | ຮູບແບບລາຍການ ແລະ ກຸ່ມຂອງມັນ |
| `TimePanelOption` | `div` | ໜຶ່ງເວລາ ຫຼື ຊ່ວງ; ເນື້ອຫາແບບກຳນົດເອງສາມາດອ່ານ `slot.data` ໄດ້ |
| `TimeRangePanelStart, TimeRangePanelEnd` | `div` | ຮູບແບບຖັນຂອງຊ່ວງ: ໜຶ່ງຊຸດຖັນຕໍ່ແຕ່ລະສົ້ນ |

### Layouts and slots

`layout="columns"` ສະແດງໜຶ່ງ listbox ຕໍ່ສ່ວນ (ຊົ່ວໂມງ, ນາທີ, ວິນາທີ, ຊ່ວງເຊົ້າ/ແລງ). `layout="list"` ສະແດງໜຶ່ງ listbox ຂອງເວລາທຸກໆ `step`, ຫຼື ຂອງຊ່ວງເວລາດ້ວຍ `slotDuration` ຫຼື array `slots` ແບບຊັດເຈນ (`{ start, end?, available?, data? }`). `data` ຂອງຊ່ວງເປັນຂອງທ່ານ: ອ່ານມັນຈາກເນື້ອຫາຂອງຕົວເລືອກ. `groupBy` ຮັບ `"hour"`, `"dayPeriod"` (ປ້າຍຊື່ຈາກ `Intl`) ຫຼື ຟັງຊັນຂອງທ່ານເອງ. `granularity` ແມ່ນ `hour`, `minute` ຫຼື `second`, `hourCycle` ແມ່ນ `h12` ຫຼື `h23` (ຄ່າເລີ່ມຕົ້ນຈາກ locale) ແລະ `step` ກຳນົດໄລຍະນາທີ ຫຼື ວິນາທີ. ຊົ່ວໂມງ ຫຼື ຕົວເລືອກທີ່ບໍ່ອະນຸຍາດຍັງຄົງ focus ໄດ້ແຕ່ບໍ່ສາມາດເລືອກໄດ້.

### Overnight ranges

ຊ່ວງເວລາແມ່ນແບບເປີດເຄິ່ງໜຶ່ງ `[start, end)`. ດ້ວຍ `allowOvernight`, `end` ທີ່ກ່ອນ `start` ໝາຍເຖິງມື້ຖັດໄປ (`23:00` ຫາ `02:00`, `duration` 180 ນາທີ, `crossesMidnight` true). `09:00` ຫາ `09:00` ເປັນ `end-before-start` ສະເໝີ. `minDuration` ແລະ `maxDuration` (ນາທີ) ໝາຍຕົວເລືອກທີ່ຈະລະເມີດພວກມັນດ້ວຍ `data-range-blocked`. ໃນລາຍການ, ການເລືອກສອງຄັ້ງສ້າງເປັນຊ່ວງ: ດ້ວຍ `slotDuration`, ຈຸດສິ້ນສຸດແມ່ນຈຸດສິ້ນສຸດຂອງຊ່ວງທີ່ເລືອກ.

### Time keyboard

ແຜງໜຶ່ງເປັນໜຶ່ງຈຸດຢຸດ Tab. ໃນຖັນ, ລູກສອນຊ້າຍ ແລະ ຂວາປ່ຽນຖັນ, ລູກສອນຂຶ້ນ ແລະ ລົງຍ້າຍພາຍໃນຖັນ, Home ແລະ End ໂດດໄປສຸດທາງ, PageUp ແລະ PageDown ເລື່ອນ 3 ຊົ່ວໂມງ ຫຼື 15 ນາທີ, ຕົວເລກພິມລ່ວງໜ້າ (`1` ແລ້ວ `5` ຈະ focus 15) ແລະ Enter ຫຼື Space ເລືອກ. ໃນລາຍການ, ລູກສອນຂຶ້ນ ແລະ ລົງ, Home, End, PageUp ແລະ PageDown ຍ້າຍ ແລະ ຕົວເລກພິມລ່ວງໜ້າໄດ້. Escape ພຽງແຕ່ຍົກເລີກຮ່າງຊ່ວງ. ໃນຊ່ອງປ້ອນຂໍ້ມູນ, ຕົວເລກພິມແລ້ວເລື່ອນໄປໜ້າ, ArrowUp ແລະ ArrowDown ເພີ່ມຫຼຸດຕາມ `step` ແບບວົນຮອບ, ແລະ ການພິມ `a` ຫຼື `p` (ຕົວອັກສອນທຳອິດຂອງປ້າຍຊື່ຕາມພາສາ) ຈະຕັ້ງຊ່ວງເວລາຂອງມື້.

### Time forms and validity

ຕັ້ງ `name` ແລ້ວ root ຈະ render input ເຊື່ອງໄວ້ທີ່ມີ `09:30` (`09:30:15` ເມື່ອ `granularity="second"`); ຊ່ວງໃຊ້ `name-start` ແລະ `name-end`. ຄ່າທີ່ພິມຈະບໍ່ຖືກຂຽນໃໝ່: ຄ່າທີ່ບໍ່ກົງກັບ `step` ຈະຖືກຮັກສາໄວ້ ແລະ ລາຍງານເປັນ `validity: "off-step"` (`snapTime` ມີໄວ້ຖ້າທ່ານຕ້ອງການຈັບຄ່າເມື່ອ blur). ສະຖານະອື່ນໆແມ່ນ `empty`, `incomplete`, `before-min`, `after-max`, `disabled`, `unavailable`, `valid`, ບວກກັບ `end-before-start`, `too-short` ແລະ `too-long` ສຳລັບຊ່ວງ. ໃນໂໝດຂໍ້ຄວາມ `9`, `930`, `9:30`, `9.30`, `9h30`, `21:30`, `9:30 pm` ແລະ `9 PM` ທັງໝົດສາມາດ parse ໄດ້.

### Time popup recipes

ວາງແຜງໄວ້ໃນ popup library ໃດກໍໄດ້ຄືກັບແຜງ Date: ຕັ້ງ `autoFocus` ພາຍໃນ popup, ປິດເມື່ອ `onValueCommit` (ຖັນສຸດທ້າຍຂອງຊຸດສຸດທ້າຍສຳລັບຊ່ວງແບບຖັນ) ແລະ ໃຫ້ popup ກູ້ຄືນ focus. ປະເພດພື້ນຖານ `TimeInput` ຖືກ export ໂດຍ adapter ເປັນ `TimeInputValue`, ເພາະ `TimeInput` ຕອນນີ້ເປັນຄອມໂພເນັນແລ້ວ. `BookingSlot` ແມ່ນປະເພດຂອງຊ່ວງ (`TimeSlot` ຂອງພື້ນຖານແມ່ນຊ່ວງແກນເວລາຂອງ Calendar).

## DateTime

ສີ່ຄອມໂພເນັນທີ່ປະສົມ Date ແລະ Time: `DateTimeInput`, `DateTimePanel`, `DateTimeRangeInput` ແລະ `DateTimeRangePanel`. ພວກມັນໃຊ້ controller ແລະ ສ່ວນຕ່າງໆຂອງ Date ແລະ Time ຊ້ຳຄືນ ແລະ ເພີ່ມສະເພາະສິ່ງທີ່ຕ້ອງການທັງສອງ: ຂອບເຂດຂ້າມສ່ວນ, ເຂດເວລາ ແລະ ເວລາອອມແສງ (daylight saving time). ບໍ່ມີ popup ແລະ ບໍ່ມີຕົວເລືອກເຂດເວລາ; ການເລືອກເຂດແມ່ນ UI ຂອງທ່ານເອງ.

### DateTime quick start

ຊ່ອງ ແລະ ແຜງໃຊ້ຄ່າດຽວຮ່ວມກັນ. ເຂດເວລາເຮັດໃຫ້ຄ່າເປັນ `ZonedDateTime`; ຖ້າບໍ່ມີມັນຈະເປັນ `PlainDateTime` ຕາມໂມງຝາທຳມະດາ.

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

Container ໃຫ້ context ຂອງ Date ແລະ Time; ຕາຕະລາງ, ຊ່ອງ, ຖັນ ແລະ ຕົວເລືອກພາຍໃນແມ່ນສ່ວນທີ່ທ່ານ import ຈາກ `/date` ແລະ `/time`. `DateTimePanel` ເປົ່າຈະແຕ້ມຮູບແບບເລີ່ມຕົ້ນ.

| Part | Default element | Notes |
| --- | --- | --- |
| `DateTimeInput` | `div` | ໜຶ່ງກຸ່ມ segment, ຫຼື ຊ່ອງວັນທີ ແລະ ຊ່ອງເວລາ |
| `DateTimeInputSegment, DateTimeInputLiteral, DateTimeInputClearButton` | `span, span, button` | ສ່ວນວັນທີ ຫຼື ເວລາໃດກໍໄດ້, ແລະ ປຸ່ມລ້າງ |
| `DateTimeInputDateField, DateTimeInputTimeField` | `input, input` | ໂໝດຂໍ້ຄວາມ: ສອງຊ່ອງ |
| `DateTimeInputTimeZone` | `span` | ເຂດເວລາທີ່ສະແດງເປັນຂໍ້ຄວາມ |
| `DateTimeRangeInput, DateTimeRangeInputStart, DateTimeRangeInputEnd` | `div` | ສອງຊ່ອງໃນໜຶ່ງກຸ່ມ |
| `DateTimePanel, DateTimePanelDate, DateTimePanelTime` | `div` | Container ແລະ ສອງ context |
| `DateTimeRangePanel, DateTimeRangePanelDate` | `div` | Container ແລະ context ຊ່ວງວັນທີ |
| `DateTimeRangePanelStartTime, DateTimeRangePanelEndTime` | `div` | ສອງ context ເວລາຂອງຊ່ວງ |

### Time zones and daylight saving time

`timeZone` ແມ່ນເຂດທີ່ຜູ້ໃຊ້ເຫັນ ແລະ ແກ້ໄຂ. `valueTimeZone` (ຕົວຢ່າງ `"UTC"`) ແມ່ນເຂດຂອງຄ່າທີ່ສົ່ງອອກ: ຈຸດເວລາດຽວກັນ, ເກັບໄວ້ໃນແບບຂອງທ່ານ. `disambiguation` (`compatible`, `earlier`, `later`, `reject`) ຕັດສິນເວລາຕາມໂມງຝາທີ່ຕົກຢູ່ໃນຊ່ອງຫວ່າງ ຫຼື ການຊ້ອນທັບຂອງ daylight saving. ເວລາໃນຊ່ອງຫວ່າງຈະຮັກສາເວລາຕາມໂມງຝາທີ່ພິມໄວ້ເທິງໜ້າຈໍ ແລະ ຕັ້ງ `data-adjusted`; ດ້ວຍ `reject` ສະຖານະແມ່ນ `nonexistent-time`. `getDayInstants` ລາຍຊື່ຈຸດເວລາຈິງຂອງໜຶ່ງມື້ (ຊົ່ວໂມງທີ່ຊ້ຳກັນຈະປາກົດສອງຄັ້ງພ້ອມ offset ຂອງມັນ), ແລະ `resolveWall` ສະແດງວິທີແກ້ໄຂເວລາຕາມໂມງຝາໜຶ່ງໆ.

### Limits, default time and commit

`min` ແລະ `max` ຮັບຄ່າວັນທີ-ເວລາ: ມື້ທີ່ຢູ່ນອກຂອບເຂດຈະຖືກປິດໃຊ້ງານ ແລະ, ໃນມື້ຂອບເຂດ, ເວລາກ່ອນ `min` ຫຼື ຫຼັງ `max` ຈະຖືກປິດ. `disablePast` ເຮັດໃຫ້ `min` ເປັນເວລາປັດຈຸບັນໃນ `timeZone` (`now` ສາມາດສົ່ງເຂົ້າໄດ້). `isTimeDisabled(time, date)` ໄດ້ຮັບວັນທີທີ່ເລືອກ. `defaultTime` ຕື່ມເວລາເມື່ອເລືອກວັນທີກ່ອນ, ດັ່ງນັ້ນຄ່າຈຶ່ງສົມບູນທັນທີ. ການເລືອກວັນທີໃໝ່ຈະຮັກສາເວລາໄວ້; ຖ້າມັນຖືກປິດໃຊ້ງານຄ່າຈະກາຍເປັນ `null` ແລະ ຕົວເລືອກຈະຖືກໝາຍ. `onValueCommit` ເຮັດວຽກເມື່ອສ່ວນເວລາ commit, ບໍ່ເຄີຍເຮັດວຽກເມື່ອເລືອກວັນທີ. ຊ່ວງຈະ commit ເມື່ອເວລາສິ້ນສຸດ commit; `minDuration` ແລະ `maxDuration` (ນາທີ) ປິດໃຊ້ງານເວລາສິ້ນສຸດທີ່ຈະລະເມີດພວກມັນ.

### DateTime forms and text mode

ຕັ້ງ `name` ແລ້ວ root ຈະ render input ເຊື່ອງໄວ້: ຄ່າ ISO ພ້ອມ offset ສຳລັບຄ່າທີ່ມີເຂດເວລາ (`2026-11-17T09:30:00+07:00`), ຖ້າບໍ່ດັ່ງນັ້ນແມ່ນ `2026-11-17T09:30`. `formValue(value)` ແທນທີ່ມັນ (ຕົວຢ່າງເພື່ອສົ່ງ UTC). ຊ່ວງໃຊ້ `name-start` ແລະ `name-end`. ໃນໂໝດແບ່ງສ່ວນ, ສ່ວນວັນທີ ແລະ ເວລາເປັນໜຶ່ງຈຸດຢຸດ Tab; ໃນໂໝດຂໍ້ຄວາມມີສອງຊ່ອງ native ທີ່ມີປ້າຍກຳກັບ, ແຕ່ລະຊ່ອງ parse ດ້ວຍຕົວມັນເອງ, ແລະ ການວາງວັນທີ-ເວລາເຕັມເຊັ່ນ `2026-11-17T09:30` ຫຼື `17/11/2026 9:30` ຈະຕື່ມທັງສອງຊ່ອງ.

### Which component do I need?

ເລືອກຄອມໂພເນັນທີ່ນ້ອຍທີ່ສຸດທີ່ເກັບຄ່າຂອງທ່ານໄດ້. `DateTimeInputValue` ແມ່ນປະເພດພື້ນຖານ `DateTimeInput` (ຕອນນີ້ຄອມໂພເນັນມີຊື່ນັ້ນແລ້ວ).

| I need | Use |
| --- | --- |
| ໜຶ່ງມື້ | `DateInput`, `DatePanel` (`/date`) |
| ຊ່ວງຂອງມື້ ຫຼື ຫຼາຍມື້ | `DateRangeInput`, `DateRangePanel`, `MultiDatePanel` (`/date`) |
| ເວລາຂອງມື້ ຫຼື ຊ່ວງເວລາ | `TimeInput`, `TimePanel` (`/time`) |
| ເວລາເປີດບໍລິການ ຫຼື ກະເຮັດວຽກ | `TimeRangeInput`, `TimeRangePanel` (`/time`) |
| ຈຸດເວລາໜຶ່ງ, ພ້ອມເຂດເວລາ | `DateTimeInput`, `DateTimePanel` (`/datetime`) |
| ການຈອງຈາກຈຸດເວລາໜຶ່ງຫາອີກຈຸດເວລາໜຶ່ງ | `DateTimeRangeInput`, `DateTimeRangePanel` (`/datetime`) |
| ມຸມມອງຂອງມື້ພ້ອມເຫດການ | `Calendar`, `MiniCalendar` (`/calendar`) |

## Availability

ອະທິບາຍຄວາມພ້ອມໃຊ້ງານຄັ້ງດຽວ ແລະ ສົ່ງມັນເປັນ `availability`; Chrono ຈະແຮເງົາເວລາປິດໃນ calendar ແລະ ບລັອກເວລາດຽວກັນໃນທຸກຕົວເລືອກ. `blocked` ຊະນະ `open`, ກົດລະບຽບເຮັດວຽກໃນ `timeZone` ຂອງ spec, ແລະ `leadTime`, `cutoffTime` ກັບ `bookingWindow` ຈຳກັດວ່າການເລືອກສາມາດຕົກຢູ່ໃກ້ ແລະ ໄກສຸດໄດ້ເທົ່າໃດ.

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
| `availability` | Calendar ແລະ ທຸກສ່ວນ date, time ແລະ datetime | spec, model ທີ່ compile ແລ້ວ, ຫຼື ຟັງຊັນຂອງ drag context. |
| `backgrounds` | Calendar | `"unavailable"` (ຄ່າເລີ່ມຕົ້ນ), `"available"`, `"both"` ຫຼື `false`. |
| `availabilityBlocksInteraction` | Calendar | ຄ່າເລີ່ມຕົ້ນ `true`; ການເລືອກ ແລະ ການຍ້າຍຜ່ານເວລາປິດແມ່ນບໍ່ຖືກຕ້ອງ. |
| `getResourceAvailability` | Calendar | ຊົ່ວໂມງຕາມຊັບພະຍາກອນ, ສຳລັບມຸມມອງຊັບພະຍາກອນ. |
| `getAvailabilityLabel` | Calendar | ຂໍ້ຄວາມສຳລັບກົດລະບຽບທີ່ຖືກບລັອກ (`reason` ຂອງກົດລະບຽບທຳອິດໂດຍຄ່າເລີ່ມຕົ້ນ). |

Chrono ສະເໜີ; ແອັບຕັດສິນໃຈ. ຄວາມພ້ອມໃຊ້ງານຈິງ (ຫ້ອງ, ພະນັກງານ, ສະຕັອກ) ຍັງຄົງຢູ່ໃນ data layer ຂອງທ່ານ. ຊ່ອງເດືອນໄດ້ຮັບ `data-unavailable` ແລະ `data-partially-available`; ຊິ້ນສ່ວນພື້ນຫຼັງເປັນ `aria-hidden` ແລະ ມີ `data-status`, `data-rule-id` ກັບຕຳແໜ່ງ `--chrono-background-*`.

## Messages

ທຸກຊື່ສຳລັບການເຂົ້າເຖິງ ແລະ ຄຳບອກສະຖານະແມ່ນ message. ສົ່ງ `messages` ພ້ອມຄີໃດກໍໄດ້ເຫຼົ່ານີ້ເພື່ອຂຽນທັບພວກມັນ (ຄີອື່ນໆຍັງຄົງຄ່າເລີ່ມຕົ້ນພາສາອັງກິດ). ຄ່າທີ່ມີ placeholder `{name}` ຕ້ອງຮັກສາພວກມັນໄວ້.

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
| `data-chrono-calendar` | root | ໝາຍຮາກຂອງ calendar. `data-view` ແລະ `data-layout` ຖືມຸມມອງ ແລະ ຮູບແບບທີ່ກຳລັງໃຊ້ງານ. |
| `data-today` | cells, headers | ມື້ນີ້ແມ່ນວັນນີ້. `aria-current="date"` ກໍຖືກຕັ້ງຄ່າເຊັ່ນກັນ. |
| `data-selected`, `data-highlighted` | cells, headers | ຕັ້ງຄ່າຈາກ `selectedDate` ແລະ `highlightedDates`. |
| `data-outside-month`, `data-weekend`, `data-hidden` | cells | ມື້ນີ້ຢູ່ນອກເດືອນທີ່ສະແດງ, ຢູ່ທ້າຍອາທິດ, ຫຼື ຖືກເຊື່ອງຜ່ານ `hiddenDays`. |
| `data-focused` | cells, headers | ມື້ທີ່ມີ roving tabindex. ຕົກແຕ່ງ `:focus-visible` ສຳລັບວົງ focus ແປ້ນພິມ. |
| `data-disabled` | cells, nav buttons | ຢູ່ນອກ `min` ແລະ `max`, ຫຼື ການນຳທາງບໍ່ສາມາດໄປຕໍ່ໄດ້. `aria-disabled` ກໍຖືກຕັ້ງຄ່າເຊັ່ນກັນ. |
| `data-marked`, `data-in-range` | Mini Calendar cells | ຈາກ `isMarked`, ແລະ ຢູ່ພາຍໃນຊ່ວງທີ່ເຫັນໄດ້ທີ່ຊິງຄ໌ໄວ້. |
| `data-slot-start`, `data-working-hours` | time grid slots | ເວລາເລີ່ມຕົ້ນຂອງຊ່ວງ, ແລະ ມັນຢູ່ໃນຊົ່ວໂມງເຮັດວຽກຫຼືບໍ່. |
| `data-chrono-key` | cells, headers | ວັນທີ ISO ຂອງຊ່ອງ. ມີປະໂຫຍດສຳລັບການທົດສອບ ແລະ delegated listener. |

## Compatibility

**API ສາທາລະນະ** (ຕັ້ງແຕ່ 1.0) ແມ່ນທຸກ export ຂອງ adapter entry, props ແລະ ເຫດການຂອງຄອມໂພເນັນ, attribute `data-*` ແລະ ARIA role ທີ່ມີເອກະສານກຳກັບ, ທຸກ custom property `--chrono-*`, ພຶດຕິກຳແປ້ນພິມທີ່ມີເອກະສານກຳກັບ ແລະ ປະເພດຄ່າຕ່າງໆ. ການປ່ຽນແປງທີ່ແຕກຫັກຈະອອກສະເພາະໃນເວີຊັນ major, ແລະ ການປ່ຽນຊື່ ຫຼື ລຶບ attribute `data-*` ຫຼື custom property ນັບເປັນການປ່ຽນແປງທີ່ແຕກຫັກ. ການເລີກໃຊ້ຈະຖືກປະກາດໃນເວີຊັນ minor ພ້ອມຄຳເຕືອນໃນໂໝດພັດທະນາ ແລະ ບັນທຶກໃນ README, ແລະ ຈະຖືກລຶບອອກຢ່າງໄວທີ່ສຸດໃນເວີຊັນ major ຖັດໄປ. ພາກສ່ວນພາຍໃນຂອງ core, `src/shared/`, ໂຄງສ້າງໄຟລ໌ພາຍໃນ `dist` ແລະ ຂໍ້ຄວາມຄຳເຕືອນການພັດທະນາທີ່ແນ່ນອນບໍ່ແມ່ນ API ສາທາລະນະ.

**ສະພາບແວດລ້ອມທີ່ຮອງຮັບ:** ສອງເວີຊັນຫຼ້າສຸດຂອງ Chrome, Edge, Firefox ແລະ Safari, ບວກກັບ iOS Safari ແລະ Android Chrome ປັດຈຸບັນ. React 18 ແລະ 19, Vue 3.5 ແລະ ໃໝ່ກວ່າ, Svelte 5.

## Agent Skill

[ທັກສະ Chrono React](https://github.com/zealakit/chrono/blob/main/skills/chrono-react.md) ກວມເອົາຂັ້ນຕອນການເຊື່ອມຕໍ່ສຳລັບ agent.

## License

MIT © Zealakit

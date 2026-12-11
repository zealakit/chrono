# @zealakit/chrono-vanilla

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

ຕົວຄວບຄຸມ Calendar ແບບ headless ສຳລັບ DOM ທຳມະດາ: ມຸມມອງເດືອນ, ອາທິດ, ອາທິດເຮັດວຽກ, ມື້, ວາລະ, ຫຼາຍເດືອນ ແລະ ມຸມມອງແບບກຳນົດເອງ, ການນຳທາງ, ແລະ Mini Calendar. ທ່ານເປັນຜູ້ render markup ແລະ ຄວບຄຸມຮູບແບບການສະແດງຜົນເອງທັງໝົດ.

Chrono ບໍ່ໄດ້ແນບ CSS ມາໃຫ້ ແລະ ບໍ່ໄດ້ຕັ້ງຄ່າ style ການສະແດງຜົນໃດໆ. ແຕ່ລະສ່ວນຈະ render element ແລະ class ຂອງທ່ານເອງ; ສະຖານະຖືກເປີດເຜີຍຜ່ານຄຸນສົມບັດ `data-*` ແລະ ARIA, ດັ່ງນັ້ນ CSS ຂອງທ່ານຈຶ່ງກຳນົດໜ້າຕາທັງໝົດ.

ກ່ອນເວີຊັນ 1.0: API ອາດມີການປ່ຽນແປງລະຫວ່າງເວີຊັນ minor.

> **Note**
> Chrono ແມ່ນຊຸດມຸມມອງ Calendar ແບບ headless ທີ່ເນັ້ນສະເພາະ ແລະ ອົງປະກອບ Date, Time ແລະ DateTime. ມັນບໍ່ໄດ້ແນບ CSS ມາໃຫ້ ແລະ ບໍ່ໄດ້ render markup ທີ່ມີ style, ດັ່ງນັ້ນທ່ານຈຶ່ງຄວບຄຸມການສະແດງຜົນໄດ້ເຕັມທີ່. ເວີຊັນ 0.8.0 ເພີ່ມເຫດການທີ່ເກີດຊ້ຳເປັນແພັກເກັດທາງເລືອກ. entry `/date` ໃໝ່ເພີ່ມຊ່ອງປ້ອນ ແລະ ແຜງວັນທີ; entry `/time` ເພີ່ມຊ່ອງປ້ອນ ແລະ ແຜງເວລາ; entry `/datetime` ລວມທັງສອງເຂົ້າກັນ.
>
> Chrono ບໍ່ແມ່ນ UI library ຫຼື design system ທີ່ສົມບູນ, ແລະ ບໍ່ມີໂຄດສຳລັບ popup, overlay ຫຼື ການຈັດຕຳແໜ່ງ. ເມື່ອຕ້ອງການ, ໃຫ້ວາງແຜງຂອງມັນໄວ້ພາຍໃນ popup ຂອງທ່ານເອງ.

## Install

```bash
pnpm add @zealakit/chrono @zealakit/chrono-vanilla @zealakit/ui-engine
```

ບໍ່ມີ peer dependencies.

## Public API

| Export | ຈຸດປະສົງ |
| --- | --- |
| `createCalendar(root, options)` | listener ແບບມອບໝາຍ ແລະ ຕົວຄວບຄຸມສຳລັບປະຕິທິນຫຼັກ. ສົ່ງຄືນ `controller`, `getState`, `subscribe`, `setOptions`, `syncFocus` ແລະ `destroy`. |
| `createMiniCalendar(root, options)` | ແບບດຽວກັນສຳລັບ Mini Calendar. |
| `applyAttributes(element, attributes)` | ໃສ່ record ຄຸນສົມບັດຂອງຕົວຄວບຄຸມລົງໃນ element ແລະ ລຶບຄຸນສົມບັດເກົ່າອອກ. |
| `getCalendarTitle`, `getRange`, `getVisibleRange` | ຟັງຊັນຊ່ວຍບໍລິສຸດສຳລັບຫົວຂໍ້ ແລະ ຊ່ວງເວລາຂອງມຸມມອງ. |
| `toPlainDate`, `toIsoString`, `isSameDay` | ຕົວຊ່ວຍຄ່າທີ່ re-export ມາຈາກ core. |

`controller` ມີ getter ຂອງສະຖານະ ແລະ ຄຸນສົມບັດຄືກັບ adapter ອື່ນໆ. record ຂອງພວກມັນຖືກອະທິບາຍໄວ້ໃນ Styling hooks.

## Markup

ທ່ານຂຽນ markup ເອງ. ໃສ່ແຕ່ລະ record ຈາກ `calendar.controller` ດ້ວຍ `applyAttributes` ແລະ ເພີ່ມຄຸນສົມບັດ `data-chrono-action` ໃຫ້ປຸ່ມຄຳສັ່ງ; listener ແບບມອບໝາຍຈະຈັດການສ່ວນທີ່ເຫຼືອ.

## Usage

### Quick start

ສ້າງປະຕິທິນ ແລ້ວປະກອບສ່ວນຕ່າງໆຂອງມັນ. ທຸກສ່ວນແມ່ນທາງເລືອກ; render ສະເພາະສິ່ງທີ່ທ່ານຕ້ອງການ.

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

ທຸກໂດເມນສາມາດເຂົ້າເຖິງໄດ້ຈາກ root entry ແລະ ຈາກ subpath ຂອງຕົນເອງ. ທັງສອງໃຫ້ binding ດຽວກັນ, ດັ່ງນັ້ນທ່ານສາມາດໃຊ້ຮ່ວມກັນໄດ້ຢ່າງອິດສະຫຼະ.

```ts
// Domain subpath
import { applyAttributes, createCalendar } from "@zealakit/chrono-vanilla/calendar";

// Root entry: re-exports every domain, same bindings
import { createCalendar, getCalendarTitle } from "@zealakit/chrono-vanilla";
```

root ຍັງ re-export ຟັງຊັນຊ່ວຍດຽວກັນນີ້, ດັ່ງນັ້ນ Server Component ຫຼື server action ສາມາດເອີ້ນໃຊ້ໄດ້ໂດຍບໍ່ຕ້ອງໂຫຼດໂຄດອົງປະກອບໃດໆ.

### Views

ມຸມມອງແມ່ນຂໍ້ມູນ: ໂຄງຮ່າງ, ຄວາມຍາວ ແລະ ການຈັດແນວ. ເພີ່ມມຸມມອງຂອງທ່ານເອງຜ່ານ `views`.

| ມຸມມອງ | ໂຄງຮ່າງ | ຊ່ວງ |
| --- | --- | --- |
| `month` | month | ໜຶ່ງເດືອນພ້ອມມື້ໃກ້ຄຽງ, 6 ແຖວ. |
| `week` | time grid | ໜຶ່ງອາທິດ. |
| `workWeek` | time grid | ໜຶ່ງອາທິດໂດຍບໍ່ລວມທ້າຍອາທິດຂອງ locale. |
| `day` | time grid | ໜຶ່ງມື້. |
| `agenda` | list | ເຈັດມື້ນັບຈາກວັນທີນັ້ນ. |
| `multiMonth` | month | ສາມເດືອນ. |

```ts
createCalendar(root, {
  views: { threeDay: { layout: "time-grid", length: { days: 3 }, align: "day" } },
  defaultView: "threeDay",
});
```

### Controlled usage

ປະ `view` ແລະ `date` ໄວ້ໂດຍບໍ່ກຳນົດສຳລັບການໃຊ້ງານແບບ uncontrolled, ຫຼື ຄວບຄຸມພວກມັນເອງ. Calendar ພຽງແຕ່ລາຍງານການປ່ຽນແປງ ແລະ ບໍ່ເຄີຍບັນທຶກຫຍັງໄວ້.

```ts
const calendar = createCalendar(root, { view: "month", date: "2026-11-17" });
// You own the value: report it with onViewChange / onDateChange, apply it with setOptions.
calendar.setOptions({ view: "week" });
```

### Calendar options

| ຕົວເລືອກ | ປະເພດ | ຄ່າເລີ່ມຕົ້ນ | ຄຳອະທິບາຍ |
| --- | --- | --- | --- |
| `view` | `string` | — | id ມຸມມອງທີ່ຖືກຄວບຄຸມ: `month`, `week`, `workWeek`, `day`, `agenda`, `multiMonth` ຫຼື ແບບກຳນົດເອງ. |
| `defaultView` | `string` | `"month"` | ມຸມມອງເລີ່ມຕົ້ນເມື່ອເປັນ uncontrolled. |
| `date` | `DateInput` | — | ວັນທີທີ່ຖືກຄວບຄຸມເຊິ່ງຊ່ວງຖືກສ້າງອ້ອມຮອບ. |
| `defaultDate` | `DateInput` | today | ວັນທີເລີ່ມຕົ້ນເມື່ອເປັນ uncontrolled. |
| `onViewChange` | `(view) => void` | — | ມຸມມອງໄດ້ປ່ຽນແປງແລ້ວ. |
| `onDateChange` | `(date) => void` | — | ວັນທີທີ່ຊ່ວງສ້າງອ້ອມຮອບໄດ້ປ່ຽນແປງແລ້ວ. |
| `onVisibleRangeChange` | `(range, { view }) => void` | — | ເຮັດວຽກໜຶ່ງຄັ້ງຫຼັງຈາກ mount ແລະ ທຸກຄັ້ງທີ່ຊ່ວງທີ່ເຫັນໄດ້ປ່ຽນ. ໂຫຼດເຫດການສຳລັບຊ່ວງນີ້. |
| `onDateActivate` | `(date, { view, source }) => void` | — | ມີການຄລິກມື້ ຫຼື ກົດ Enter. Calendar ບໍ່ເຮັດຫຍັງອີກ; ທ່ານເປັນຜູ້ຕັດສິນໃຈຄວາມໝາຍ. |
| `views` | `Record<string, ViewDefinition>` | — | ມຸມມອງແບບກຳນົດເອງ, ລວມທັບໃສ່ມຸມມອງທີ່ມີມາໃຫ້. |
| `locale` | `string` | runtime locale | ແທັກ BCP 47. ສົ່ງຄ່ານີ້ສຳລັບການ render ຝັ່ງ server. |
| `weekStartsOn` | `1`–`7` | locale | ມື້ທຳອິດຂອງອາທິດ, 1 = ວັນຈັນ. |
| `hiddenDays` | `DayOfWeek[]` | `[]` | ເຊື່ອງມື້ໃນອາທິດໃນທຸກໂຄງຮ່າງ. |
| `timeZone` | `string` | runtime zone | ເຂດເວລາ IANA ທີ່ໃຊ້ຕັດສິນວ່າມື້ໃດແມ່ນມື້ນີ້. |
| `now` | `number` | `Date.now()` | epoch milliseconds ທີ່ໃຊ້ເປັນເວລາປັດຈຸບັນ. ສົ່ງຄ່ານີ້ສຳລັບການ render ຝັ່ງ server. |
| `min`, `max` | `DateInput` | — | ຈຳກັດການນຳທາງ. ມື້ທີ່ຢູ່ນອກຂອບເຂດຈະຖືກໝາຍດ້ວຍ `data-disabled`. |
| `timeGrid` | `{ start, end, step, workingHours }` | 30-minute slots | ແກນເວລາຂອງຕາຕະລາງເວລາ. `step` ເປັນນາທີ; `workingHours` ແມ່ນ `{ start, end, days }`. |
| `weekNumbers` | `"iso" \| "locale" \| false` | `false` | ສະແດງເລກອາທິດໃນຕາຕະລາງເດືອນ. |
| `messages` | `Partial<Messages>` | English | ຊື່ການເຂົ້າເຖິງ ແລະ ຄຳບອກສະຖານະ. ມີແຕ່ພາສາອັງກິດເທົ່ານັ້ນ; ສົ່ງຄ່າຂອງທ່ານເອງເພື່ອແປ. |
| `selectedDate` | `DateInput` | — | ໝາຍມື້ດ້ວຍ `data-selected`. Calendar ບໍ່ເຄີຍປ່ຽນມັນ; ທ່ານກຳນົດເອງ, ເຊັ່ນ ຈາກ `onDateActivate`. |
| `highlightedDates` | `DateInput[] \| (date) => boolean` | — | ໝາຍມື້ຕ່າງໆດ້ວຍ `data-highlighted`. |

### Mini Calendar

Mini Calendar ມີເດືອນຂອງຕົນເອງ. ສົ່ງ `syncWith` ແລ້ວມັນຈະຕິດຕາມປະຕິທິນຫຼັກເມື່ອວັນທີຫຼັກອອກຈາກເດືອນຂອງມັນ; ຜູ້ໃຊ້ຍັງສາມາດປ່ຽນໜ້າໄດ້ຢ່າງອິດສະຫຼະ.

```ts
const mini = createMiniCalendar(miniRoot, {
  isMarked: (day) => hasEvents(day),
  onNavigate: (day) => calendar.controller.goTo(day),
});
calendar.subscribe((state) => mini.setOptions({ syncWith: { date: state.date, visibleRange: state.visibleRange } }));
```

`MiniCalendar` ຮັບ `month` / `defaultMonth` / `onMonthChange`, `syncWith` (`{ date, visibleRange }` ຂອງປະຕິທິນຫຼັກ), `isMarked` (`(date) => boolean`, ເຊັ່ນ ມື້ທີ່ມີເຫດການ), `onNavigate` (`(date) => void`) ແລະ ຕົວເລືອກທີ່ໃຊ້ຮ່ວມກັນ `locale`, `weekStartsOn`, `timeZone`, `now`, `min`, `max`, `weekNumbers`, `messages`, `selectedDate` ແລະ `highlightedDates`.

### Keyboard

| ປຸ່ມ | ການກະທຳ |
| --- | --- |
| `←` `→` | ມື້ກ່ອນໜ້າ ຫຼື ມື້ຖັດໄປ. ສະຫຼັບທິດໃນ locale ຈາກຂວາຫາຊ້າຍ. |
| `↑` `↓` | ອາທິດກ່ອນໜ້າ ຫຼື ອາທິດຖັດໄປໃນຕາຕະລາງເດືອນ; ມື້ກ່ອນໜ້າ ຫຼື ມື້ຖັດໄປໃນວາລະ. |
| `Home` `End` | ຕົ້ນ ຫຼື ທ້າຍອາທິດ, ຫຼື ມື້ທຳອິດ ຫຼື ມື້ສຸດທ້າຍຂອງຕາຕະລາງເວລາ ຫຼື ວາລະ. |
| `PageUp` `PageDown` | ຊ່ວງກ່ອນໜ້າ ຫຼື ຊ່ວງຖັດໄປ (ເດືອນ, ອາທິດ, ...). ໃນຕາຕະລາງເດືອນ, `Shift` ຈະເລື່ອນເທື່ອລະປີ. |
| `Enter` | ເປີດໃຊ້ມື້ທີ່ກຳລັງໂຟກັສ (`onDateActivate`). |

### Server rendering

ສົ່ງ `now` ແລະ `locale` (ແລະ `timeZone`) ເພື່ອໃຫ້ server ແລະ client render markup ອັນດຽວກັນ. ຖ້າບໍ່ມີພວກມັນ Chrono ຈະອ່ານໂມງ ແລະ locale ຂອງ runtime, ເຊິ່ງແຕກຕ່າງກັນລະຫວ່າງ server ແລະ browser.

```ts
createCalendar(root, { now, locale: "en-US", timeZone: "UTC" });
```

## Lifecycle

`createCalendar` ເພີ່ມ listener ແບບມອບໝາຍ `click`, `keydown` ແລະ `keyup` ໃສ່ `root`. ເອີ້ນ `syncFocus()` ຫຼັງຈາກທຸກການ render ເພື່ອໃຫ້ roving `tabindex` ແລະ ໂຟກັສແປ້ນພິມຄົງຢູ່ຜ່ານການ render ໃໝ່, ແລະ ເອີ້ນ `destroy()` ເພື່ອລຶບ listener.

## Events

ສົ່ງ `events` ໃຫ້ `createCalendar`, render segment ຂອງຊ່ອງຈາກ `getCellEventSegments(day)`, ແລະ ໃສ່ຄຸນສົມບັດໃຫ້ແຕ່ລະອັນດ້ວຍ `getEventAttributes(segment)`. Chrono ຄຳນວນເລນ, ຖັນ, ການລົ້ນ ແລະ ທຸງຕໍ່ເນື່ອງ; template ຂອງທ່ານເປັນຜູ້ກຳນົດ markup. listener ຖືກມອບໝາຍໄວ້: ການຄລິກໃສ່ `[data-chrono-event-key]` ຈະເລືອກ, ດັບເບິລຄລິກຈະເປີດໃຊ້, ແລະ `[data-overflow]` ຈະເອີ້ນ `onMoreActivate`.

```ts
for (const segment of calendar.controller.getCellEventSegments(day)) {
  const element = document.createElement("div");
  applyAttributes(element, calendar.controller.getEventAttributes(segment));
  cell.append(element);
}
```

| ເມທອດ | ສົ່ງຄືນ | ຈຸດປະສົງ |
| --- | --- | --- |
| `getCellEventSegments(day)` | segments | segment ຕ່າງໆທີ່ຢູ່ໃນຊ່ອງມື້ດຽວ. |
| `getEventAttributes(segment)` | attributes | ຄຸນສົມບັດເຫດການ ແລະ ຕຳແໜ່ງ `--chrono-event-*`. |
| `getMoreAttributes(day)` | attributes | ປຸ່ມ "+N more"; `activateMore(day.key)` ເປັນຕົວສັ່ງໃຫ້ມັນເຮັດວຽກ. |
| `getAllDayCellAttributes(day)` | attributes | ຊ່ອງໝົດມື້ຂອງມື້ໜຶ່ງ. |
| `getSelectionPreviewAttributes(day)` | attributes | ຊິ້ນສ່ວນຕົວຢ່າງການເລືອກສຳລັບມື້ໜຶ່ງ. |
| `getNowIndicatorAttributes()` | attributes | ເສັ້ນເວລາປັດຈຸບັນ, ວ່າງເປົ່າເມື່ອຢູ່ນອກມຸມມອງ. |

ຕຳແໜ່ງເຫດການແມ່ນຕົວເລກທີ່ບໍ່ມີໜ່ວຍໃນ custom properties `--chrono-event-*`, ດັ່ງນັ້ນ CSS ຂອງທ່ານຈຶ່ງກຳນົດໜ່ວຍ ແລະ ວິທີຈັດວາງ. `applyAttributes` ຂຽນພວກມັນລົງໃນ `style` ຂອງ element. ການສ້າງຊ່ວງເວລາເລີ່ມຕົ້ນທີ່ root ຂອງປະຕິທິນເມື່ອຕັ້ງຄ່າ `selectable`.

### Recurring events

ເຫດການທີ່ເກີດຊ້ຳແມ່ນ **ແພັກເກັດທາງເລືອກ**: import `recurrence` ແລະ ສົ່ງເປັນຕົວເລືອກ `recurrence`. ແອັບທີ່ບໍ່ໄດ້ import ມັນຈະຮັກສາຂະໜາດພື້ນຖານ ແລະ ເຫັນພຽງຄັ້ງທຳອິດຂອງແຕ່ລະຊຸດເທົ່ານັ້ນ.

```ts
import { createCalendar, recurrence } from "@zealakit/chrono-vanilla";

const calendar = createCalendar(root, { recurrence, events });
// Your template renders state.layout and each segment.
```

ກຳນົດ `rrule` ໃຫ້ຊຸດ (ຄ່າ RFC 5545 ຫຼື ກົດທີ່ parse ແລ້ວ), ແລະ ເລືອກໃສ່ `exdates` ແລະ `rdates` ໄດ້. Chrono ຮອງຮັບ `FREQ` DAILY, WEEKLY, MONTHLY ແລະ YEARLY ພ້ອມດ້ວຍ `INTERVAL`, `COUNT`, `UNTIL`, `BYDAY` (ລວມທັງເລກລຳດັບເຊັ່ນ `-1FR`), `BYMONTHDAY`, `BYMONTH` ແລະ `WKST`. ສິ່ງໃດທີ່ຢູ່ນອກຊຸດຍ່ອຍນັ້ນຈະກັບໄປໃຊ້ຄັ້ງທຳອິດ ແລະ ເອີ້ນ `onRecurrenceError(event, error)` ໜຶ່ງຄັ້ງຕໍ່ຊຸດ ແລະ ລະຫັດຂໍ້ຜິດພາດ.

- ການເກີດຊ້ຳຮັກສາເວລາຕາມໂມງຂອງຊຸດໃນ `timeZone` ທີ່ສະແດງ, ດັ່ງນັ້ນການປະຊຸມ 09:00 ຍັງຄົງຢູ່ທີ່ 09:00 ຂ້າມ DST.
- `COUNT` ນັບຈຳນວນຄັ້ງທີ່ສ້າງກ່ອນ `exdates`; `UNTIL` ນັບລວມມື້ສຸດທ້າຍ. ວັນທີທີ່ບໍ່ຖືກຕ້ອງ (31 ກຸມພາ) ຈະຖືກຂ້າມ.
- ການແທນທີ່ແມ່ນເຫດການທີ່ມີ `recurringId` (id ຂອງຊຸດ) ແລະ `recurrenceId` (ເວລາເລີ່ມຕົ້ນເດີມຂອງຄັ້ງນັ້ນ). ມັນຈະແທນທີ່ຄັ້ງນັ້ນ.
- `segment.recurrence` ມີ `{ recurringId, occurrenceStart, isOverride, series }`; key ຂອງແຕ່ລະຄັ້ງແມ່ນ `${seriesId}:${occurrenceStart}`.
- ການແກ້ໄຂຍັງຄົງເປັນຂໍ້ສະເໜີ: `onEventChange` ຍັງໄດ້ຮັບ `change.recurrence` ນຳ. ຖາມຜູ້ໃຊ້ວ່າຈະປ່ຽນຄັ້ງນີ້, ຄັ້ງນີ້ ແລະ ຄັ້ງຕໍ່ໄປ, ຫຼື ທັງໝົດ, ແລ້ວເອີ້ນ `applyRecurrenceChange` ຫຼື `applyRecurrenceDelete` ແລະ ບັນທຶກເຫດການທີ່ສົ່ງຄືນມາເອງ. Chrono ບໍ່ເຄີຍຂຽນທັບ `events`.
- `expandRecurrence`, `parseRRule` ແລະ `stringifyRRule` ແມ່ນຟັງຊັນບໍລິສຸດ, ດັ່ງນັ້ນກົດດຽວກັນສາມາດຂະຫຍາຍຢູ່ server ໄດ້.

### Move and resize

ຕັ້ງຄ່າ `editable` ເພື່ອໃຫ້ຄົນສາມາດຍ້າຍ ແລະ ປັບຂະໜາດເຫດການໄດ້. Chrono ພຽງແຕ່ **ສະເໜີ** ການປ່ຽນແປງ: `onEventChange(proposal)` ໄດ້ຮັບ `{ kind, event, from, to, source }` ແລະ ແອັບຂອງທ່ານເປັນຜູ້ຕັດສິນໃຈ. ສົ່ງຄືນ `false` (ຫຼື promise ທີ່ resolve ເປັນ `false`) ເພື່ອປະຕິເສດ; ຄ່າອື່ນໆຖືວ່າຍອມຮັບ, ແລະ ເຫດການຈະຢູ່ໃນສະຖານະ `data-pending` ຈົນກວ່າ `events` ຂອງທ່ານຈະມີເວລາໃໝ່ (ຫຼື ໝົດເວລາ `pendingTimeout`, ຄ່າເລີ່ມຕົ້ນ 10 ວິນາທີ). Chrono ບໍ່ເຄີຍແກ້ໄຂ `events` ເອງ, ບໍ່ບັນທຶກ ຫຼື sync.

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

render ໃໝ່ຈາກ `calendar.subscribe`; ການຈັດການຕົວຊີ້ ແລະ ແປ້ນພິມຖືກເຊື່ອມຕໍ່ໄວ້ໃນ `root` ແລ້ວ.

| ຕົວເລືອກ | ຈຸດປະສົງ |
| --- | --- |
| `editable`, `isEventEditable` | ເປີດການແກ້ໄຂສຳລັບປະຕິທິນ ຫຼື ຕາມແຕ່ລະເຫດການ. ເຫດການຍັງສາມາດຕັ້ງ `editable`, `movable` ຫຼື `resizable` ເປັນ `false` ໄດ້. |
| `snapDuration`, `defaultTimedDuration` | ນາທີທີ່ຈະຈັບຍຶດ (ຄ່າເລີ່ມຕົ້ນ: ຄວາມຍາວຊ່ອງເວລາ) ແລະ ຄວາມຍາວຂອງເຫດການໝົດມື້ເມື່ອວາງລົງໃນຕາຕະລາງເວລາ (ຄ່າເລີ່ມຕົ້ນ 60). |
| `allowAllDayConversion` | ອະນຸຍາດໃຫ້ລາກລະຫວ່າງແຖວໝົດມື້ ແລະ ຕາຕະລາງເວລາ (ຄ່າເລີ່ມຕົ້ນ `true`). |
| `validateEventChange` | ສົ່ງຄືນ `false` ເພື່ອໝາຍເປົ້າໝາຍເປັນ `data-invalid` ແລະ ບລັອກການວາງ. |
| `autoScroll`, `scrollContainer` | ເລື່ອນ container ເມື່ອຕົວຊີ້ຢູ່ໃກ້ຂອບ. |
| `keyboardShortcuts` | `M` ຍ້າຍ, `R` ປັບຂະໜາດດ້ານທ້າຍ, `Shift+R` ປັບດ້ານຕົ້ນ; `false` ເພື່ອປິດ. ປຸ່ມລູກສອນເລື່ອນເທື່ອລະຂັ້ນ, `Enter` ວາງ, `Escape` ຍົກເລີກ. |

`getResizeHandleAttributes` ໃສ່ຄຸນສົມບັດໃຫ້ຕົວຈັບພາຍໃນເຫດການ, ແລະ `getCellDragPreviewSegments` ສົ່ງຊິ້ນສ່ວນຕົວຢ່າງ `aria-hidden` ໜຶ່ງອັນຕໍ່ແຕ່ລະຊ່ອງທີ່ຖືກປົກຄຸມໃນຂະນະທີ່ລາກ. Chrono ຂຽນສະເພາະສະຖານະ `data-*` ແລະ ຕົວເລກ `--chrono-*`: ກຳນົດ `touch-action: none` ໃຫ້ເຫດການ ແລະ ຕົວຈັບໃນ CSS ຂອງທ່ານ ແລະ ຕົກແຕ່ງ `[data-dragging]`, `[data-pending]` ແລະ `[data-invalid]` ເອງ. ການລາກຕ້ອງການການເຄື່ອນຍ້າຍ 4 px (ການສຳຜັດຕ້ອງກົດຄ້າງ 400 ms), ດັ່ງນັ້ນການຄລິກຈຶ່ງຍັງເປັນການເລືອກຢູ່.

### Resources

ມຸມມອງຊັບພະຍາກອນແມ່ນ **ຊຸດມຸມມອງທາງເລືອກ**: import `resourceViews` ແລະ ສົ່ງເປັນ `views`, ເພື່ອໃຫ້ແອັບທີ່ບໍ່ມີຊັບພະຍາກອນບໍ່ຕ້ອງລວມໂຄດນີ້. ສົ່ງ `resources` (ລາຍການແບບຮາບ; `parentId` ສ້າງເປັນຕົ້ນໄມ້) ແລະ ກຳນົດ `resourceId` ໃຫ້ເຫດການ (ໜຶ່ງ id, ຫຼື array ເພື່ອສະແດງເຫດການໃນຫຼາຍຊັບພະຍາກອນ). Chrono ຈັດວາງຖັນ, ແຖວ ແລະ ເຫດການ; ແອັບຂອງທ່ານເປັນເຈົ້າຂອງຊັບພະຍາກອນ, ສິດ ແລະ ກົດລະບຽບ.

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

ການຄລິກໃສ່ຫົວແຖວຂອງກຸ່ມ (`[role=rowheader][data-resource-group]`) ຈະສະຫຼັບມັນຜ່ານ listener ແບບມອບໝາຍ.

| ມຸມມອງ | ໂຄງຮ່າງ |
| --- | --- |
| `resourceDay`, `resourceWeek` | ຖັນແມ່ນ ມື້ × ຊັບພະຍາກອນ (`resourceGrouping`: `"resource-first"` ຫຼື `"date-first"`), ແຕ່ລະອັນຖືກຈັດວາງຄືກັບມື້ຕາຕະລາງເວລາປົກກະຕິ. |
| `timelineDay`, `timelineWeek`, `timelineMonth` | ໜຶ່ງແຖວຕໍ່ຊັບພະຍາກອນເທິງແກນນອນ. ຄຳນິຍາມກຳນົດ `slot` (`{ minutes }`, `{ days }` ຫຼື `{ weeks }`) ແລະ `headerRows` (ຕົວຢ່າງ `["day", "hour"]`). |

Getters: `getResourceHeaderAttributes`, `getResourceGroupHeaderAttributes`, `getTimelineAttributes`, `getTimelineHeaderCellAttributes`, `getTimelineRowAttributes`, `getTimelineRowHeaderAttributes`, `getTimelineCellAttributes` ແລະ `getResourcePieceAttributes`.

ເຫດການຈະມີ `--chrono-event-left` ແລະ `--chrono-event-width` (ອັດຕາສ່ວນຂອງແກນ) ໃນ timeline, ແລະ ແຕ່ລະແຖວຈະມີ `--chrono-row-lanes`, ດັ່ງນັ້ນ CSS ຂອງທ່ານຈຶ່ງກຳນົດຂະໜາດ. ຊັບພະຍາກອນທີ່ຈັດກຸ່ມໃຊ້ຮູບແບບ `treegrid` (`aria-level`, `aria-expanded`); `collapsedResourceIds` (ຫຼື `toggleResource`) ຫຍໍ້ກຸ່ມ. `zoomLevels` ລາຍຊື່ view id ຈາກລະອຽດສຸດຫາຫຍາບສຸດສຳລັບ `zoomIn()` ແລະ `zoomOut()`. `resourceWindow` ແລະ `slotWindow` (ເປີດເຄິ່ງໜຶ່ງ) ຈັດວາງພຽງແຕ່ໜ້າຕ່າງດຽວ ແລະ ເປີດເຜີຍຈຳນວນທັງໝົດ, ເພື່ອໃຫ້ virtualizer ຂອງແອັບສາມາດຂັບເຄື່ອນໄດ້; Chrono ບໍ່ໄດ້ແນບ virtualizer ມາໃຫ້. ເຫດການທີ່ບໍ່ມີ `resourceId` ຈະບໍ່ສະແດງໃນມຸມມອງຊັບພະຍາກອນ. ຍັງບໍ່ທັນຮອງຮັບ: ການລາກລະຫວ່າງຊັບພະຍາກອນ, ຊົ່ວໂມງເຮັດວຽກຕາມຊັບພະຍາກອນ, `scrollToTime` ແລະ ການນຳທາງດ້ວຍປຸ່ມລູກສອນໃນ treegrid.

## Date

ຫ້າອົງປະກອບທີ່ເປັນອິດສະຫຼະ ແລະ ບໍ່ມີ style: `DateInput`, `DatePanel`, `DateRangeInput`, `DateRangePanel` ແລະ `MultiDatePanel`. ພວກມັນເຮັດວຽກໄດ້ດ້ວຍຕົນເອງ, ຮ່ວມກັນຜ່ານຄ່າທີ່ໃຊ້ຮ່ວມກັນ, ແລະ ພາຍໃນ popup ໃດກໍໄດ້ທີ່ທ່ານເລືອກ. Chrono ບໍ່ມີ popup: ການເປີດ, ການຈັດຕຳແໜ່ງ ແລະ ການປິດເປັນຂອງແອັບທ່ານ.

### Date quick start

ໃຊ້ຄ່າດຽວຮ່ວມກັນລະຫວ່າງຊ່ອງພິມ ແລະ ແຜງ. ການພິມຈະເລື່ອນແຜງ; ການເລືອກມື້ຈະຕື່ມໃສ່ຊ່ອງ.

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

ທຸກສ່ວນແມ່ນທາງເລືອກ. ແຜງ ຫຼື ຊ່ອງປ້ອນທີ່ render ໂດຍບໍ່ມີ children ຈະແຕ້ມໂຄງຮ່າງເລີ່ມຕົ້ນ; ປະກອບສ່ວນຕ່າງໆຕາມໃຈທ່ານ.

| API | ຈຸດປະສົງ | ໝາຍເຫດ |
| --- | --- | --- |
| `initDateElements(root)` | ການຕັ້ງຄ່າແບບປະກາດ | ອ່ານຕົວເລືອກ `data-*`, render markup ທີ່ບໍ່ມີ style, ສົ່ງຄືນຟັງຊັນລຶບລ້າງ |
| `createDateInput`, `createDateRangeInput` | ຊ່ອງທີ່ມີສະເພາະຕົວຄວບຄຸມ | listener ແບບມອບໝາຍ; ທ່ານ render ແລະ ເອີ້ນ `applyAttributes` |
| `createDatePanel`, `createDateRangePanel`, `createMultiDatePanel` | ແຜງທີ່ມີສະເພາະຕົວຄວບຄຸມ | ການຄລິກ, ປຸ່ມ ແລະ hover ເທິງ `[data-chrono-key]`; `syncFocus()` ຫຼັງ render |

### Change and commit

`onValueChange` ເຮັດວຽກທຸກຄັ້ງທີ່ມີການປ່ຽນແປງ, ລວມທັງຊ່ວງທີ່ຍັງບໍ່ຄົບ. `onValueCommit` ເຮັດວຽກເມື່ອການເລືອກສົມບູນ: ເລືອກມື້ແລ້ວ, ຊ່ວງມີທັງສອງສົ້ນ, ຫຼື ຄ່າທີ່ພິມຖືກຕ້ອງເມື່ອ blur ຫຼື ກົດ Enter. ປິດ popup ຂອງທ່ານເມື່ອ commit. ການເລືອກຫຼາຍມື້ບໍ່ເຄີຍ commit ເອງ; ໃຫ້ເອີ້ນ `commit()`.

### Date keyboard

ປຸ່ມລູກສອນ, Home/End ແລະ PageUp/PageDown ເລື່ອນໂຟກັສ. Enter ຫຼື Space ເລືອກ (ສະຫຼັບໃນແຜງຫຼາຍມື້; Shift+Enter ເພີ່ມຊ່ວງຈາກມື້ສຸດທ້າຍ). Ctrl ຫຼື Cmd ກັບ ArrowUp ຂຶ້ນໜຶ່ງລະດັບ (ມື້, ເດືອນ, ປີ). Escape ຍົກເລີກຮ່າງຊ່ວງ ແລະ ຖ້າບໍ່ດັ່ງນັ້ນຈະປ່ອຍໄວ້ເພື່ອໃຫ້ popup ຂອງທ່ານປິດໄດ້. ໃນຊ່ອງປ້ອນ, ຕົວເລກຈະພິມ ແລະ ເລື່ອນໄປໜ້າ, ArrowUp ແລະ ArrowDown ປ່ຽນຄ່າແບບວົນຮອບ, Backspace ລຶບສ່ວນໜຶ່ງ ແລະ ArrowLeft ແລະ ArrowRight ຍ້າຍລະຫວ່າງສ່ວນຕ່າງໆ (ສະຫຼັບທິດໃນພາສາຂວາຫາຊ້າຍ).

### Forms and validity

ຕັ້ງ `name` ແລ້ວ root ຈະ render input ເຊື່ອງທີ່ມີຄ່າ ISO (`2026-11-17`). ຊ່ວງໃຊ້ `name-start` ແລະ `name-end` (ຫຼື `startName` ແລະ `endName`); ແຜງຫຼາຍມື້ບໍ່ແມ່ນ field. ການ reset ຟອມຈະຄືນຄ່າ `defaultValue`. ການປ້ອນທີ່ບໍ່ຖືກຕ້ອງຈະຮັກສາສິ່ງທີ່ພິມໄວ້ ແລະ ລາຍງານ `validity` (`empty`, `incomplete`, `invalid-date`, `before-min`, `after-max`, `disabled`, `unavailable`, `valid`) ເປັນ `aria-invalid` ແລະ `data-invalid`; ຂໍ້ຄວາມຜິດພາດແມ່ນຂອງທ່ານ.

### Range presets

`getPresetRange(preset, { today, weekStartsOn, fiscalYearStartMonth })` ສົ່ງຄືນຊ່ວງທີ່ນັບລວມຂອບຂອງ `today`, `yesterday`, `last7Days`, `last30Days`, `thisWeek`, `lastWeek`, `thisMonth`, `lastMonth`, `thisQuarter`, `lastQuarter`, `yearToDate`, `thisYear`, `lastYear` ຫຼື ແບບກຳນົດເອງ `{ unit, amount, align }`. `matchPreset` ບອກວ່າ preset ໃດເທົ່າກັບຄ່າປັດຈຸບັນ, ສຳລັບ `aria-pressed` ເທິງປຸ່ມຂອງທ່ານເອງ. preset ແມ່ນຕົວຊ່ວຍບໍລິສຸດ: ປຸ່ມເປັນຂອງທ່ານ.

### Popup recipes

ວາງແຜງໃນ popup library ໃດກໍໄດ້: ຕັ້ງ `autoFocus` ເພື່ອໃຫ້ໂຟກັສຍ້າຍເຂົ້າໄປໃນແຜງ (ມັນປິດໄວ້ໂດຍຄ່າເລີ່ມຕົ້ນເພື່ອບໍ່ໃຫ້ແຜງແບບ inline ຍາດໂຟກັສ), ປິດເມື່ອ `onValueCommit` ແລະ ໃຫ້ popup ຄືນໂຟກັສ. ແຜງບໍ່ເຄີຍຢຸດ Escape ເວັ້ນເສຍແຕ່ວ່າມັນຫາກໍຍົກເລີກຮ່າງຊ່ວງ. ປະເພດພື້ນຖານ `DateInput` ຖືກ export ໂດຍ adapter ເປັນ `DateInputValue`, ເພາະວ່າ `DateInput` ຕອນນີ້ເປັນອົງປະກອບແລ້ວ.

## Time

ສີ່ອົງປະກອບທີ່ເປັນອິດສະຫຼະ ແລະ ບໍ່ມີ style ໂດຍບໍ່ມີວັນທີ ແລະ ບໍ່ມີເຂດເວລາ: `TimeInput`, `TimePanel`, `TimeRangeInput` ແລະ `TimeRangePanel`. ພວກມັນເໝາະກັບເວລາເປີດ-ປິດ, ຊົ່ວໂມງເຮັດວຽກ, ຕາຕະລາງປະຈຳວັນ ແລະ ຊ່ວງນັດໝາຍ. ເຊັ່ນດຽວກັບອົງປະກອບ Date, ພວກມັນບໍ່ມີ popup ຂອງຕົນເອງ.

### Time quick start

ໃຊ້ຄ່າດຽວຮ່ວມກັນລະຫວ່າງຊ່ອງແບ່ງສ່ວນ ແລະ ແຜງ. ການພິມຈະເລື່ອນແຜງ; ການເລືອກຕົວເລືອກຈະຕື່ມໃສ່ຊ່ອງ.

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

ທຸກສ່ວນແມ່ນທາງເລືອກ. ແຜງທີ່ render ໂດຍບໍ່ມີ children ຈະແຕ້ມໂຄງຮ່າງເລີ່ມຕົ້ນຂອງມັນ.

| API | ຈຸດປະສົງ | ໝາຍເຫດ |
| --- | --- | --- |
| `initTimeElements(root)` | ການຕັ້ງຄ່າແບບປະກາດ | ອ່ານຕົວເລືອກ `data-*`, render markup ທີ່ບໍ່ມີ style, ສົ່ງຄືນຟັງຊັນລຶບລ້າງ |
| `createTimeInput`, `createTimeRangeInput` | ຊ່ອງທີ່ມີສະເພາະຕົວຄວບຄຸມ | listener ແບບມອບໝາຍ; ທ່ານ render ແລະ ເອີ້ນ `applyAttributes` |
| `createTimePanel`, `createTimeRangePanel` | ແຜງທີ່ມີສະເພາະຕົວຄວບຄຸມ | ການຄລິກ, ປຸ່ມ ແລະ hover ເທິງ `[role="option"]`; `syncFocus()` ຫຼັງ render |

### Layouts and slots

`layout="columns"` ສະແດງໜຶ່ງ listbox ຕໍ່ສ່ວນ (ຊົ່ວໂມງ, ນາທີ, ວິນາທີ, ຊ່ວງມື້). `layout="list"` ສະແດງໜຶ່ງ listbox ຂອງເວລາທຸກໆ `step`, ຫຼື ຂອງຊ່ວງເວລາດ້ວຍ `slotDuration` ຫຼື array `slots` ທີ່ລະບຸຊັດເຈນ (`{ start, end?, available?, data? }`). `data` ຂອງ slot ເປັນຂອງທ່ານ: ອ່ານມັນຈາກເນື້ອຫາຕົວເລືອກ. `groupBy` ຮັບ `"hour"`, `"dayPeriod"` (ປ້າຍຊື່ຈາກ `Intl`) ຫຼື ຟັງຊັນຂອງທ່ານເອງ. `granularity` ແມ່ນ `hour`, `minute` ຫຼື `second`, `hourCycle` ແມ່ນ `h12` ຫຼື `h23` (ຄ່າເລີ່ມຕົ້ນຈາກ locale) ແລະ `step` ກຳນົດໄລຍະຫ່າງນາທີ ຫຼື ວິນາທີ. ຊົ່ວໂມງ ຫຼື ຕົວເລືອກທີ່ບໍ່ອະນຸຍາດຍັງຄົງໂຟກັສໄດ້ ແຕ່ບໍ່ສາມາດເລືອກໄດ້.

### Overnight ranges

ຊ່ວງເວລາແມ່ນແບບເປີດເຄິ່ງໜຶ່ງ `[start, end)`. ດ້ວຍ `allowOvernight`, `end` ທີ່ກ່ອນ `start` ໝາຍເຖິງມື້ຖັດໄປ (`23:00` ຫາ `02:00`, `duration` 180 ນາທີ, `crossesMidnight` ເປັນ true). `09:00` ຫາ `09:00` ແມ່ນ `end-before-start` ສະເໝີ. `minDuration` ແລະ `maxDuration` (ນາທີ) ໝາຍຕົວເລືອກທີ່ຈະລະເມີດພວກມັນດ້ວຍ `data-range-blocked`. ໃນລາຍການ, ການເລືອກສອງຄັ້ງສ້າງເປັນຊ່ວງ: ດ້ວຍ `slotDuration` ຈຸດສິ້ນສຸດແມ່ນທ້າຍຂອງ slot ທີ່ເລືອກ.

### Time keyboard

ແຜງໜຶ່ງແມ່ນໜຶ່ງ Tab stop. ໃນແບບຖັນ, ລູກສອນຊ້າຍ ແລະ ຂວາປ່ຽນຖັນ, ຂຶ້ນ ແລະ ລົງເລື່ອນພາຍໃນຖັນ, Home ແລະ End ຂ້າມໄປສົ້ນທັງສອງ, PageUp ແລະ PageDown ເລື່ອນເທື່ອລະ 3 ຊົ່ວໂມງ ຫຼື 15 ນາທີ, ຕົວເລກພິມເພື່ອຂ້າມໄປຫາ (`1` ແລ້ວ `5` ໂຟກັສ 15) ແລະ Enter ຫຼື Space ເລືອກ. ໃນລາຍການ, ລູກສອນຂຶ້ນ ແລະ ລົງ, Home, End, PageUp ແລະ PageDown ເລື່ອນ ແລະ ຕົວເລກພິມເພື່ອຂ້າມໄປຫາ. Escape ຍົກເລີກພຽງແຕ່ຮ່າງຊ່ວງ. ໃນຊ່ອງປ້ອນ, ຕົວເລກຈະພິມ ແລະ ເລື່ອນໄປໜ້າ, ArrowUp ແລະ ArrowDown ເລື່ອນຕາມ `step` ແບບວົນຮອບ, ແລະ ການພິມ `a` ຫຼື `p` (ຕົວອັກສອນທຳອິດຂອງປ້າຍຊື່ທີ່ແປຕາມພາສາ) ຈະຕັ້ງຊ່ວງມື້.

### Time forms and validity

ຕັ້ງ `name` ແລ້ວ root ຈະ render input ເຊື່ອງທີ່ມີ `09:30` (`09:30:15` ເມື່ອ `granularity="second"`); ຊ່ວງໃຊ້ `name-start` ແລະ `name-end`. ຄ່າທີ່ພິມຈະບໍ່ຖືກຂຽນໃໝ່: ຄ່າທີ່ບໍ່ກົງກັບ `step` ຈະຖືກຮັກສາໄວ້ ແລະ ລາຍງານເປັນ `validity: "off-step"` (ມີ `snapTime` ຖ້າທ່ານຕ້ອງການປັດເມື່ອ blur). ສະຖານະອື່ນໆແມ່ນ `empty`, `incomplete`, `before-min`, `after-max`, `disabled`, `unavailable`, `valid`, ບວກກັບ `end-before-start`, `too-short` ແລະ `too-long` ສຳລັບຊ່ວງ. ໃນໂໝດຂໍ້ຄວາມ `9`, `930`, `9:30`, `9.30`, `9h30`, `21:30`, `9:30 pm` ແລະ `9 PM` ລ້ວນແຕ່ຖືກວິເຄາະໄດ້.

### Time popup recipes

ວາງແຜງໃນ popup library ໃດກໍໄດ້ຄືກັບແຜງ Date: ຕັ້ງ `autoFocus` ພາຍໃນ popup, ປິດເມື່ອ `onValueCommit` (ຖັນສຸດທ້າຍຂອງຊຸດສິ້ນສຸດສຳລັບຊ່ວງໃນແບບຖັນ) ແລະ ໃຫ້ popup ຄືນໂຟກັສ. ປະເພດພື້ນຖານ `TimeInput` ຖືກ export ໂດຍ adapter ເປັນ `TimeInputValue`, ເພາະວ່າ `TimeInput` ຕອນນີ້ເປັນອົງປະກອບແລ້ວ. `BookingSlot` ແມ່ນປະເພດ slot (`TimeSlot` ພື້ນຖານແມ່ນ slot ແກນເວລາຂອງ Calendar).

## DateTime

ສີ່ອົງປະກອບທີ່ປະກອບ Date ແລະ Time ເຂົ້າກັນ: `DateTimeInput`, `DateTimePanel`, `DateTimeRangeInput` ແລະ `DateTimeRangePanel`. ພວກມັນໃຊ້ຕົວຄວບຄຸມ ແລະ ສ່ວນຕ່າງໆຂອງ Date ແລະ Time ຄືນໃໝ່ ແລະ ເພີ່ມສະເພາະສິ່ງທີ່ຕ້ອງການທັງສອງ: ຂອບເຂດຂ້າມສ່ວນ, ເຂດເວລາ ແລະ ເວລາອອມແສງ. ບໍ່ມີ popup ແລະ ບໍ່ມີຕົວເລືອກເຂດເວລາ; ການເລືອກເຂດເວລາແມ່ນ UI ຂອງທ່ານ.

### DateTime quick start

ຊ່ອງ ແລະ ແຜງໃຊ້ຄ່າດຽວຮ່ວມກັນ. ເຂດເວລາເຮັດໃຫ້ຄ່າເປັນ `ZonedDateTime`; ຖ້າບໍ່ມີມັນຈະເປັນ `PlainDateTime` ຕາມໂມງທຳມະດາ.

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

container ໃຫ້ບໍລິບົດ Date ແລະ Time; ຕາຕະລາງ, ຊ່ອງ, ຖັນ ແລະ ຕົວເລືອກພາຍໃນແມ່ນສ່ວນຕ່າງໆທີ່ທ່ານ import ຈາກ `/date` ແລະ `/time`. `DateTimePanel` ເປົ່າຈະແຕ້ມໂຄງຮ່າງເລີ່ມຕົ້ນ.

| API | ຈຸດປະສົງ | ໝາຍເຫດ |
| --- | --- | --- |
| `initDateTimeElements(root)` | ການຕັ້ງຄ່າແບບປະກາດ | ອ່ານຕົວເລືອກ `data-*`, render markup ວັນທີ ແລະ ເວລາ, ສົ່ງຄືນຟັງຊັນລຶບລ້າງ |
| `createDateTimeInput`, `createDateTimeRangeInput` | ຊ່ອງທີ່ມີສະເພາະຕົວຄວບຄຸມ | listener ແບບມອບໝາຍ; ທ່ານ render ແລະ ເອີ້ນ `applyAttributes` |
| `createDateTimePanel`, `createDateTimeRangePanel` | ແຜງທີ່ມີສະເພາະຕົວຄວບຄຸມ | ໂຮສຕ໌ວັນທີ ແລະ ເວລາ: `[data-chrono-datetime-date]`, `[data-chrono-datetime-time]` |

### Time zones and daylight saving time

`timeZone` ແມ່ນເຂດເວລາທີ່ຜູ້ໃຊ້ເຫັນ ແລະ ແກ້ໄຂ. `valueTimeZone` (ຕົວຢ່າງ `"UTC"`) ແມ່ນເຂດເວລາຂອງຄ່າທີ່ສົ່ງອອກ: ຈຸດເວລາດຽວກັນ, ເກັບໄວ້ຕາມແບບຂອງທ່ານ. `disambiguation` (`compatible`, `earlier`, `later`, `reject`) ຕັດສິນເວລາຕາມໂມງທີ່ຕົກຢູ່ໃນຊ່ອງວ່າງ ຫຼື ການຊ້ອນທັບຂອງເວລາອອມແສງ. ເວລາໃນຊ່ອງວ່າງຈະຮັກສາເວລາທີ່ພິມໄວ້ເທິງໜ້າຈໍ ແລະ ຕັ້ງ `data-adjusted`; ດ້ວຍ `reject` ສະຖານະຈະເປັນ `nonexistent-time`. `getDayInstants` ລະບຸຈຸດເວລາຈິງຂອງມື້ (ຊົ່ວໂມງທີ່ຊ້ຳກັນຈະປະກົດສອງຄັ້ງພ້ອມ offset), ແລະ `resolveWall` ສະແດງວິທີການແກ້ໄຂເວລາຕາມໂມງໜຶ່ງ.

### Limits, default time and commit

`min` ແລະ `max` ຮັບຄ່າວັນທີ-ເວລາ: ມື້ທີ່ຢູ່ນອກຂອບເຂດຈະຖືກປິດໃຊ້ງານ ແລະ, ໃນມື້ຂອບເຂດ, ເວລາກ່ອນ `min` ຫຼື ຫຼັງ `max`. `disablePast` ເຮັດໃຫ້ `min` ເປັນປັດຈຸບັນໃນ `timeZone` (`now` ສາມາດສົ່ງເຂົ້າໄປໄດ້). `isTimeDisabled(time, date)` ໄດ້ຮັບວັນທີທີ່ເລືອກ. `defaultTime` ຕື່ມເວລາເມື່ອເລືອກວັນທີກ່ອນ, ດັ່ງນັ້ນຄ່າຈຶ່ງຄົບຖ້ວນທັນທີ. ການເລືອກວັນທີໃໝ່ຈະຮັກສາເວລາໄວ້; ຖ້າມັນຖືກປິດໃຊ້ງານ ຄ່າຈະກາຍເປັນ `null` ແລະ ຕົວເລືອກຈະຖືກໝາຍໄວ້. `onValueCommit` ເຮັດວຽກເມື່ອສ່ວນເວລາ commit, ບໍ່ເຄີຍເຮັດວຽກເມື່ອເລືອກວັນທີ. ຊ່ວງຈະ commit ເມື່ອເວລາສິ້ນສຸດ commit; `minDuration` ແລະ `maxDuration` (ນາທີ) ປິດໃຊ້ງານເວລາສິ້ນສຸດທີ່ຈະລະເມີດພວກມັນ.

### DateTime forms and text mode

ຕັ້ງ `name` ແລ້ວ root ຈະ render input ເຊື່ອງ: ຄ່າ ISO ພ້ອມ offset ສຳລັບຄ່າທີ່ມີເຂດເວລາ (`2026-11-17T09:30:00+07:00`), ຖ້າບໍ່ດັ່ງນັ້ນແມ່ນ `2026-11-17T09:30`. `formValue(value)` ແທນທີ່ມັນ (ຕົວຢ່າງ ເພື່ອສົ່ງ UTC). ຊ່ວງໃຊ້ `name-start` ແລະ `name-end`. ໃນໂໝດແບ່ງສ່ວນ, ສ່ວນວັນທີ ແລະ ເວລາແມ່ນໜຶ່ງ Tab stop; ໃນໂໝດຂໍ້ຄວາມມີສອງຊ່ອງ native ທີ່ມີປ້າຍຊື່, ແຕ່ລະອັນຖືກວິເຄາະດ້ວຍຕົນເອງ, ແລະ ການວາງວັນທີ-ເວລາເຕັມເຊັ່ນ `2026-11-17T09:30` ຫຼື `17/11/2026 9:30` ຈະຕື່ມທັງສອງຊ່ອງ.

### Which component do I need?

ເລືອກອົງປະກອບທີ່ນ້ອຍທີ່ສຸດທີ່ເກັບຄ່າຂອງທ່ານໄດ້. `DateTimeInputValue` ແມ່ນປະເພດພື້ນຖານ `DateTimeInput` (ຕອນນີ້ມີອົງປະກອບຊື່ນັ້ນແລ້ວ).

| ຂ້ອຍຕ້ອງການ | ໃຊ້ |
| --- | --- |
| ໜຶ່ງມື້ | `DateInput`, `DatePanel` (`/date`) |
| ຊ່ວງຂອງມື້ ຫຼື ຫຼາຍມື້ | `DateRangeInput`, `DateRangePanel`, `MultiDatePanel` (`/date`) |
| ເວລາຂອງມື້ ຫຼື ຊ່ວງເວລາ | `TimeInput`, `TimePanel` (`/time`) |
| ຊົ່ວໂມງເປີດ-ປິດ ຫຼື ກະເຮັດວຽກ | `TimeRangeInput`, `TimeRangePanel` (`/time`) |
| ຈຸດເວລາ, ພ້ອມເຂດເວລາ | `DateTimeInput`, `DateTimePanel` (`/datetime`) |
| ການຈອງຈາກຈຸດເວລາໜຶ່ງຫາອີກຈຸດເວລາໜຶ່ງ | `DateTimeRangeInput`, `DateTimeRangePanel` (`/datetime`) |
| ມຸມມອງຂອງມື້ພ້ອມເຫດການ | `Calendar`, `MiniCalendar` (`/calendar`) |

## Availability

ອະທິບາຍຄວາມພ້ອມໃຊ້ງານຄັ້ງດຽວ ແລະ ສົ່ງເປັນ `availability`; Chrono ຈະລະບາຍສີເວລາປິດໃນປະຕິທິນ ແລະ ບລັອກເວລາດຽວກັນໃນທຸກຕົວເລືອກ. `blocked` ຊະນະ `open`, ກົດເຮັດວຽກໃນ `timeZone` ຂອງ spec, ແລະ `leadTime`, `cutoffTime` ແລະ `bookingWindow` ຈຳກັດວ່າການເລືອກສາມາດເກີດຂຶ້ນໄດ້ໄວສຸດ ແລະ ໄກສຸດເທົ່າໃດ.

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

| ຕົວເລືອກ | ຢູ່ໃສ | ຈຸດປະສົງ |
| --- | --- | --- |
| `availability` | Calendar ແລະ ທຸກສ່ວນ date, time ແລະ datetime | spec, model ທີ່ compile ແລ້ວ, ຫຼື ຟັງຊັນຂອງບໍລິບົດການລາກ. |
| `backgrounds` | Calendar | `"unavailable"` (ຄ່າເລີ່ມຕົ້ນ), `"available"`, `"both"` ຫຼື `false`. |
| `availabilityBlocksInteraction` | Calendar | ຄ່າເລີ່ມຕົ້ນ `true`; ການເລືອກ ແລະ ການຍ້າຍຂ້າມເວລາປິດແມ່ນບໍ່ຖືກຕ້ອງ. |
| `getResourceAvailability` | Calendar | ຊົ່ວໂມງຕາມຊັບພະຍາກອນ, ສຳລັບມຸມມອງຊັບພະຍາກອນ. |
| `getAvailabilityLabel` | Calendar | ຂໍ້ຄວາມສຳລັບກົດທີ່ຖືກບລັອກ (`reason` ຂອງກົດທຳອິດໂດຍຄ່າເລີ່ມຕົ້ນ). |

Chrono ສະເໜີ; ແອັບຕັດສິນໃຈ. ຄວາມພ້ອມໃຊ້ງານຈິງ (ຫ້ອງ, ພະນັກງານ, ສະຕັອກ) ຢູ່ໃນຊັ້ນຂໍ້ມູນຂອງທ່ານ. ຊ່ອງເດືອນໄດ້ຮັບ `data-unavailable` ແລະ `data-partially-available`; ຊິ້ນສ່ວນພື້ນຫຼັງແມ່ນ `aria-hidden` ແລະ ມີ `data-status`, `data-rule-id` ແລະ ຕຳແໜ່ງ `--chrono-background-*`.

## Messages

ທຸກຊື່ການເຂົ້າເຖິງ ແລະ ຄຳບອກສະຖານະແມ່ນຂໍ້ຄວາມ. ສົ່ງ `messages` ພ້ອມຄີໃດກໍໄດ້ເຫຼົ່ານີ້ເພື່ອຂຽນທັບພວກມັນ (ຄີອື່ນໆຮັກສາຄ່າເລີ່ມຕົ້ນພາສາອັງກິດ). ຄ່າທີ່ມີຕົວແທນ `{name}` ຕ້ອງຮັກສາພວກມັນໄວ້.

| ຄີ | ຄ່າເລີ່ມຕົ້ນ |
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

| ຄຸນສົມບັດ | ຢູ່ໃສ | ຈຸດປະສົງ |
| --- | --- | --- |
| `data-chrono-calendar` | root | ໝາຍ root ຂອງປະຕິທິນ. `data-view` ແລະ `data-layout` ຖືມຸມມອງ ແລະ ໂຄງຮ່າງທີ່ໃຊ້ງານຢູ່. |
| `data-today` | cells, headers | ມື້ນີ້ແມ່ນມື້ນີ້. `aria-current="date"` ກໍຖືກຕັ້ງຄ່າເຊັ່ນກັນ. |
| `data-selected`, `data-highlighted` | cells, headers | ຕັ້ງຄ່າຈາກ `selectedDate` ແລະ `highlightedDates`. |
| `data-outside-month`, `data-weekend`, `data-hidden` | cells | ມື້ຢູ່ນອກເດືອນທີ່ສະແດງ, ຢູ່ໃນທ້າຍອາທິດ, ຫຼື ຖືກເຊື່ອງຜ່ານ `hiddenDays`. |
| `data-focused` | cells, headers | ມື້ທີ່ມີ roving tabindex. ຕົກແຕ່ງ `:focus-visible` ສຳລັບວົງໂຟກັສແປ້ນພິມ. |
| `data-disabled` | cells, nav buttons | ຢູ່ນອກ `min` ແລະ `max`, ຫຼື ການນຳທາງບໍ່ສາມາດໄປຕໍ່ໄດ້. `aria-disabled` ກໍຖືກຕັ້ງຄ່າເຊັ່ນກັນ. |
| `data-marked`, `data-in-range` | Mini Calendar cells | ຈາກ `isMarked`, ແລະ ຢູ່ພາຍໃນຊ່ວງທີ່ເຫັນໄດ້ທີ່ sync ແລ້ວ. |
| `data-slot-start`, `data-working-hours` | time grid slots | ເວລາເລີ່ມຕົ້ນຂອງຊ່ອງ, ແລະ ມັນຢູ່ໃນຊົ່ວໂມງເຮັດວຽກຫຼືບໍ່. |
| `data-chrono-key` | cells, headers | ວັນທີ ISO ຂອງຊ່ອງ. ມີປະໂຫຍດສຳລັບການທົດສອບ ແລະ listener ແບບມອບໝາຍ. |

## Compatibility

**API ສາທາລະນະ** (ຕັ້ງແຕ່ 1.0) ແມ່ນທຸກ export ຂອງ entry adapter, props ແລະ ເຫດການຂອງອົງປະກອບ, ຄຸນສົມບັດ `data-*` ແລະ ບົດບາດ ARIA ທີ່ບັນທຶກໄວ້, ທຸກ custom property `--chrono-*`, ພຶດຕິກຳແປ້ນພິມທີ່ບັນທຶກໄວ້ ແລະ ປະເພດຄ່າ. ການປ່ຽນແປງທີ່ແຕກຫັກຈະອອກສະເພາະໃນເວີຊັນ major ເທົ່ານັ້ນ, ແລະ ການປ່ຽນຊື່ ຫຼື ລຶບຄຸນສົມບັດ `data-*` ຫຼື custom property ນັບເປັນການປ່ຽນແປງທີ່ແຕກຫັກ. ການເລີກໃຊ້ຈະຖືກປະກາດໃນເວີຊັນ minor ພ້ອມຄຳເຕືອນການພັດທະນາ ແລະ ໝາຍເຫດໃນ README, ແລະ ລຶບອອກໃນເວີຊັນ major ຖັດໄປເປັນຢ່າງໄວທີ່ສຸດ. ພາຍໃນຂອງ core, `src/shared/`, ໂຄງສ້າງໄຟລ໌ພາຍໃນ `dist` ແລະ ຂໍ້ຄວາມທີ່ແນ່ນອນຂອງຄຳເຕືອນການພັດທະນາບໍ່ແມ່ນສາທາລະນະ.

**ສະພາບແວດລ້ອມທີ່ຮອງຮັບ:** ສອງເວີຊັນຫຼ້າສຸດຂອງ Chrome, Edge, Firefox ແລະ Safari, ບວກກັບ iOS Safari ແລະ Android Chrome ປັດຈຸບັນ. React 18 ແລະ 19, Vue 3.5 ແລະ ໃໝ່ກວ່າ, Svelte 5.

## Agent Skill

[ທັກສະ Chrono Vanilla](https://github.com/zealakit/chrono/blob/main/skills/chrono-vanilla.md) ກວມເອົາຂັ້ນຕອນການເຊື່ອມຕໍ່ສຳລັບ agent.

## License

MIT © Zealakit

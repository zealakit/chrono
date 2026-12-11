# @zealakit/chrono-svelte

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

ອົງປະກອບ Calendar ແບບ headless ສຳລັບ Svelte: ມຸມມອງເດືອນ, ອາທິດ, ອາທິດເຮັດວຽກ, ມື້, agenda, ຫຼາຍເດືອນ ແລະ ມຸມມອງທີ່ກຳນົດເອງ, ການນຳທາງ ແລະ Mini Calendar. ທ່ານເປັນເຈົ້າຂອງການຈັດຮູບແບບພາບທັງໝົດ.

Chrono ບໍ່ໄດ້ສົ່ງ CSS ມາໃຫ້ ແລະ ບໍ່ໄດ້ຕັ້ງຄ່າ style ການສະແດງຜົນໃດໆ. ສ່ວນຕ່າງໆຈະ render element ແລະ class ຂອງທ່ານເອງ; ສະຖານະຈະຖືກເປີດເຜີຍຜ່ານ attribute `data-*` ແລະ ARIA, ດັ່ງນັ້ນ CSS ຂອງທ່ານຈຶ່ງກຳນົດທຸກຮູບລັກສະນະ.

ກ່ອນ 1.0: API ອາດຈະປ່ຽນແປງລະຫວ່າງເວີຊັນ minor.

> **Note**
> Chrono ແມ່ນຊຸດມຸມມອງ Calendar ແບບ headless ທີ່ເນັ້ນສະເພາະ ແລະ ອົງປະກອບ Date, Time ແລະ DateTime. ມັນບໍ່ໄດ້ສົ່ງ CSS ມາໃຫ້ ແລະ ບໍ່ render markup ທີ່ມີ style, ດັ່ງນັ້ນທ່ານຈຶ່ງຄວບຄຸມຮູບລັກສະນະໄດ້ຢ່າງເຕັມທີ່. ເວີຊັນ 0.8.0 ເພີ່ມເຫດການຊ້ຳກັນເປັນແພັກເກັດທາງເລືອກ. ທາງເຂົ້າ `/date` ໃໝ່ເພີ່ມຊ່ອງປ້ອນ ແລະ ແຜງວັນທີ; `/time` ເພີ່ມຊ່ອງປ້ອນ ແລະ ແຜງເວລາ; `/datetime` ປະສົມພວກມັນເຂົ້າກັນ.
>
> Chrono ບໍ່ແມ່ນ UI library ຫຼື design system ທີ່ສົມບູນ ແລະ ບໍ່ມີໂຄດ popup, overlay ຫຼື ການຈັດຕຳແໜ່ງ. ເມື່ອຕ້ອງການ, ໃຫ້ວາງແຜງຂອງມັນໄວ້ພາຍໃນ popup ຂອງທ່ານເອງ.

## Install

```bash
pnpm add @zealakit/chrono @zealakit/chrono-svelte @zealakit/ui-engine
```

Peer dependencies: `svelte` `^5.20.0`.

## Calendar

### Quick start

ສ້າງປະຕິທິນແລ້ວປະກອບສ່ວນຕ່າງໆຂອງມັນ. ທຸກສ່ວນແມ່ນທາງເລືອກ; render ສະເພາະສິ່ງທີ່ທ່ານຕ້ອງການ.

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

ທຸກ domain ສາມາດເຂົ້າເຖິງໄດ້ທັງຈາກ root entry ແລະ ຈາກ subpath ຂອງຕົນເອງ. ທັງສອງໃຫ້ binding ດຽວກັນ, ດັ່ງນັ້ນທ່ານສາມາດໃຊ້ປະສົມກັນໄດ້ຢ່າງອິດສະຫຼະ.

```ts
// Domain subpath
import { Calendar, CalendarMonthGrid } from "@zealakit/chrono-svelte/calendar";

// Root entry: re-exports every domain, same bindings
import { Calendar, getCalendarTitle } from "@zealakit/chrono-svelte";
```

Root ຍັງ re-export utility ດຽວກັນນີ້, ດັ່ງນັ້ນ Server Component ຫຼື server action ສາມາດເອີ້ນໃຊ້ພວກມັນໄດ້ໂດຍບໍ່ຕ້ອງໂຫຼດໂຄດຂອງອົງປະກອບ.

### Parts

| Part | Renders | Purpose |
| --- | --- | --- |
| `Calendar` | `div` | ສ້າງປະຕິທິນ. ຮັບຕົວເລືອກຂ້າງລຸ່ມນີ້. |
| `CalendarTitle` | `h2` | ຂໍ້ຄວາມຫົວຂໍ້. ປະກາດຢ່າງສຸພາບເມື່ອມີການປ່ຽນແປງ. |
| `CalendarPrevButton`, `CalendarNextButton`, `CalendarTodayButton` | `button` | ການນຳທາງ. ປຸ່ມກ່ອນໜ້າ ແລະ ຖັດໄປຈະໄດ້ຮັບ `aria-disabled` ທີ່ `min` ແລະ `max`. |
| `CalendarViewButton` | `button` | ສະຫຼັບໄປຫາ `view` ຂອງມັນ. `aria-pressed` ໝາຍເຖິງອັນທີ່ກຳລັງໃຊ້ງານ. |
| `CalendarMonthGrid` | `table` | ຫົວຂໍ້ມື້ໃນອາທິດ, ເລກອາທິດທີ່ເລືອກໄດ້ ແລະ ໜຶ່ງຊ່ອງຕໍ່ມື້. `month` ເລືອກຕາຕະລາງຂອງມຸມມອງຫຼາຍເດືອນ. |
| `CalendarWeekdayHeader`, `CalendarWeekNumber`, `CalendarCell` | `th`, `th`, `td` | ສ່ວນປະກອບຂອງຕາຕະລາງເດືອນ. ໃຊ້ພວກມັນເພື່ອສ້າງຕາຕະລາງຂອງທ່ານເອງ. |
| `CalendarTimeGrid` | `div` | ຖັນມື້ ແລະ ຊ່ວງເວລາ, ຍັງບໍ່ມີເຫດການ. |
| `CalendarTimeGridColumnHeader` | `div` | ຫົວຂໍ້ມື້ທີ່ focus ໄດ້ຂອງຕາຕະລາງເວລາ. |
| `CalendarTimeGridSlot` | `div` | ໜຶ່ງຊ່ວງເວລາຂອງໜຶ່ງມື້. ຍັງບໍ່ສາມາດ focus ໄດ້. |
| `CalendarAgenda`, `CalendarAgendaDay` | `ul`, `li` | ລາຍການ agenda ແລະ ມື້ຕ່າງໆຂອງມັນ. |
| `MiniCalendar` | `div` | ປະຕິທິນເດືອນ, ສາມາດຊິ້ງກັບປະຕິທິນຫຼັກໄດ້ຕາມຕ້ອງການ. |
| `MiniCalendarTitle`, `MiniCalendarPrevButton`, `MiniCalendarNextButton` | `h2`, `button`, `button` | ຫົວຂໍ້ ແລະ ການປ່ຽນໜ້າຂອງ Mini Calendar. |
| `MiniCalendarGrid`, `MiniCalendarWeekdayHeader`, `MiniCalendarCell` | `table`, `th`, `td` | ຕາຕະລາງຂອງ Mini Calendar ແລະ ສ່ວນປະກອບຂອງມັນ. |

### Calendar options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `view` | `string` | — | id ມຸມມອງທີ່ຄວບຄຸມ: `month`, `week`, `workWeek`, `day`, `agenda`, `multiMonth` ຫຼື ມຸມມອງທີ່ກຳນົດເອງ. |
| `defaultView` | `string` | `"month"` | ມຸມມອງເລີ່ມຕົ້ນເມື່ອບໍ່ໄດ້ຄວບຄຸມ. |
| `date` | `DateInput` | — | ວັນທີທີ່ຄວບຄຸມເຊິ່ງຊ່ວງເວລາຖືກສ້າງອ້ອມຮອບ. |
| `defaultDate` | `DateInput` | today | ວັນທີເລີ່ມຕົ້ນເມື່ອບໍ່ໄດ້ຄວບຄຸມ. |
| `onViewChange` | `(view) => void` | — | ມຸມມອງໄດ້ປ່ຽນແປງແລ້ວ. |
| `onDateChange` | `(date) => void` | — | ວັນທີທີ່ຊ່ວງເວລາຖືກສ້າງອ້ອມຮອບໄດ້ປ່ຽນແປງແລ້ວ. |
| `onVisibleRangeChange` | `(range, { view }) => void` | — | ເຮັດວຽກໜຶ່ງຄັ້ງຫຼັງຈາກ mount ແລະ ທຸກຄັ້ງທີ່ຊ່ວງເວລາທີ່ເຫັນໄດ້ປ່ຽນແປງ. ໂຫຼດເຫດການສຳລັບຊ່ວງນີ້. |
| `onDateActivate` | `(date, { view, source }) => void` | — | ມື້ໜຶ່ງຖືກຄລິກ ຫຼື ກົດ Enter. Calendar ບໍ່ເຮັດຫຍັງອີກ; ທ່ານເປັນຜູ້ຕັດສິນໃຈຄວາມໝາຍ. |
| `views` | `Record<string, ViewDefinition>` | — | ມຸມມອງທີ່ກຳນົດເອງ, ຮວມທັບໃສ່ມຸມມອງທີ່ມີມາໃຫ້. |
| `locale` | `string` | runtime locale | ແທັກ BCP 47. ສົ່ງຄ່ານີ້ສຳລັບການ render ຝັ່ງ server. |
| `weekStartsOn` | `1`–`7` | locale | ມື້ທຳອິດຂອງອາທິດ, 1 = ວັນຈັນ. |
| `hiddenDays` | `DayOfWeek[]` | `[]` | ເຊື່ອງມື້ໃນອາທິດໃນທຸກຮູບແບບ. |
| `timeZone` | `string` | runtime zone | ເຂດເວລາ IANA ທີ່ໃຊ້ເພື່ອກຳນົດວ່າມື້ນີ້ແມ່ນມື້ໃດ. |
| `now` | `number` | `Date.now()` | Epoch milliseconds ທີ່ໃຊ້ເປັນເວລາປັດຈຸບັນ. ສົ່ງຄ່ານີ້ສຳລັບການ render ຝັ່ງ server. |
| `min`, `max` | `DateInput` | — | ຈຳກັດການນຳທາງ. ມື້ທີ່ຢູ່ນອກຂອບເຂດຈະຖືກໝາຍດ້ວຍ `data-disabled`. |
| `timeGrid` | `{ start, end, step, workingHours }` | 30-minute slots | ແກນເວລາຂອງຕາຕະລາງເວລາ. `step` ເປັນນາທີ; `workingHours` ແມ່ນ `{ start, end, days }`. |
| `weekNumbers` | `"iso" \| "locale" \| false` | `false` | ສະແດງເລກອາທິດໃນຕາຕະລາງເດືອນ. |
| `messages` | `Partial<Messages>` | English | ຊື່ສຳລັບການເຂົ້າເຖິງ ແລະ ຄຳສະຖານະ. ມີພຽງພາສາອັງກິດ; ສົ່ງຂໍ້ຄວາມຂອງທ່ານເອງເພື່ອແປ. |
| `selectedDate` | `DateInput` | — | ໝາຍມື້ດ້ວຍ `data-selected`. Calendar ບໍ່ເຄີຍປ່ຽນຄ່ານີ້; ທ່ານກຳນົດມັນເອງ, ຕົວຢ່າງຈາກ `onDateActivate`. |
| `highlightedDates` | `DateInput[] \| (date) => boolean` | — | ໝາຍມື້ດ້ວຍ `data-highlighted`. |

### Views

ມຸມມອງແມ່ນຂໍ້ມູນ: ຮູບແບບການຈັດວາງ, ຄວາມຍາວ ແລະ ການຈັດແນວ. ເພີ່ມມຸມມອງຂອງທ່ານເອງຜ່ານ `views`.

| View | Layout | Range |
| --- | --- | --- |
| `month` | month | ໜຶ່ງເດືອນພ້ອມມື້ຂ້າງຄຽງ, 6 ແຖວ. |
| `week` | time grid | ໜຶ່ງອາທິດ. |
| `workWeek` | time grid | ໜຶ່ງອາທິດໂດຍບໍ່ລວມທ້າຍອາທິດຂອງ locale. |
| `day` | time grid | ໜຶ່ງມື້. |
| `agenda` | list | ເຈັດມື້ນັບຈາກວັນທີນັ້ນ. |
| `multiMonth` | month | ສາມເດືອນ. |

```svelte
<Calendar
  views={{ threeDay: { layout: "time-grid", length: { days: 3 }, align: "day" } }}
  defaultView="threeDay"
/>
```

### Controlled usage

ປະໄວ້ `view` ແລະ `date` ໂດຍບໍ່ຕັ້ງຄ່າສຳລັບການໃຊ້ແບບ uncontrolled, ຫຼື ຄວບຄຸມພວກມັນດ້ວຍຕົວທ່ານເອງ. Calendar ພຽງແຕ່ລາຍງານການປ່ຽນແປງ ແລະ ບໍ່ເຄີຍບັນທຶກຫຍັງໄວ້.

```svelte
<script lang="ts">
  let view = $state("month");
  let date = $state(toPlainDate("2026-11-17"));
</script>

<Calendar bind:view {date} onDateChange={(next) => (date = next)} />
```

### Mini Calendar

Mini Calendar ມີເດືອນຂອງຕົນເອງ. ສົ່ງ `syncWith` ແລ້ວມັນຈະຕິດຕາມປະຕິທິນຫຼັກເມື່ອວັນທີຫຼັກອອກຈາກເດືອນຂອງມັນ; ຜູ້ໃຊ້ຍັງສາມາດປ່ຽນໜ້າໄດ້ຢ່າງອິດສະຫຼະ.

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

`MiniCalendar` ຮັບ `month` / `defaultMonth` / `onMonthChange`, `syncWith` (`{ date, visibleRange }` ຂອງປະຕິທິນຫຼັກ), `isMarked` (`(date) => boolean`, ຕົວຢ່າງມື້ທີ່ມີເຫດການ), `onNavigate` (`(date) => void`) ແລະ ຕົວເລືອກທີ່ໃຊ້ຮ່ວມກັນ `locale`, `weekStartsOn`, `timeZone`, `now`, `min`, `max`, `weekNumbers`, `messages`, `selectedDate` ແລະ `highlightedDates`.

### Keyboard

| Key | Action |
| --- | --- |
| `←` `→` | ມື້ກ່ອນໜ້າ ຫຼື ມື້ຖັດໄປ. ສະຫຼັບທິດທາງໃນ locale ຂວາຫາຊ້າຍ. |
| `↑` `↓` | ອາທິດກ່ອນໜ້າ ຫຼື ອາທິດຖັດໄປໃນຕາຕະລາງເດືອນ; ມື້ກ່ອນໜ້າ ຫຼື ມື້ຖັດໄປໃນ agenda. |
| `Home` `End` | ຕົ້ນ ຫຼື ທ້າຍອາທິດ, ຫຼື ມື້ທຳອິດ ຫຼື ມື້ສຸດທ້າຍຂອງຕາຕະລາງເວລາ ຫຼື agenda. |
| `PageUp` `PageDown` | ຊ່ວງກ່ອນໜ້າ ຫຼື ຊ່ວງຖັດໄປ (ເດືອນ, ອາທິດ, ...). ໃນຕາຕະລາງເດືອນ, `Shift` ຈະເລື່ອນເທື່ອລະປີ. |
| `Enter` | ເປີດໃຊ້ງານມື້ທີ່ກຳລັງ focus (`onDateActivate`). |

### Server rendering

ສົ່ງ `now` ແລະ `locale` (ແລະ `timeZone`) ເພື່ອໃຫ້ server ແລະ client render markup ອັນດຽວກັນ. ຖ້າບໍ່ມີພວກມັນ, Chrono ຈະອ່ານໂມງ ແລະ locale ຂອງ runtime, ເຊິ່ງແຕກຕ່າງກັນລະຫວ່າງ server ແລະ browser.

```svelte
<Calendar {now} locale="en-US" timeZone="UTC" />
```

## SvelteKit

ບໍ່ມີຫຍັງແຕະຕ້ອງ DOM ໃນລະຫວ່າງການ render. ໃນ SvelteKit, ໃຫ້ render ປະຕິທິນຕາມປົກກະຕິ ແລະ ສົ່ງ `now` ແລະ `locale` ຈາກ server.

```ts
// Utilities have no browser dependency and run on the server.
import { getCalendarTitle, getRange } from "@zealakit/chrono-svelte/calendar";
```

## Events

ສົ່ງ `events` ແລະ render segment ຂອງແຕ່ລະຊ່ອງດ້ວຍ `CalendarEvents` ແລະ `CalendarEvent`; Chrono ຈະຄຳນວນ lane, column, overflow ແລະ ທຸງການຕໍ່ເນື່ອງ ແລະ ທ່ານເປັນຜູ້ render ເນື້ອຫາ. ສົ່ງ `eventLimit="auto"` ເພື່ອວັດແທກຊ່ອງທີ່ເຫັນໄດ້ ແລະ ຟັງ `onSelectRange` ສຳລັບການລາກເພື່ອສ້າງ.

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
| `CalendarEvents` | `div` | ລາຍການເຫດການຂອງໜຶ່ງຊ່ອງ; snippet ຂອງມັນຮັບ segment ຂອງຊ່ອງນັ້ນ. |
| `CalendarEvent` | `div` | ໜຶ່ງ segment, ໂດຍ `segment.event` ແມ່ນ object ຕົ້ນສະບັບຂອງທ່ານ. |
| `CalendarMoreButton` | `button` | ປຸ່ມ "+N more"; ມັນເອີ້ນ `onMoreActivate`. |
| `CalendarAllDayRow` | `div` | ແຖວໝົດມື້ຂອງຕາຕະລາງເວລາ; snippet ຂອງມັນຮັບ `{ days, segments }`. |
| `CalendarNowIndicator` | `div` | ເສັ້ນເວລາປັດຈຸບັນ, render ສະເພາະເມື່ອມັນຢູ່ພາຍໃນແກນ. |
| `CalendarSelectionPreview` | `div` | ໜຶ່ງຊິ້ນສ່ວນ preview ການເລືອກຕໍ່ແຕ່ລະມື້ທີ່ຄອບຄຸມ. |

ຕຳແໜ່ງເຫດການແມ່ນຕົວເລກທີ່ບໍ່ມີໜ່ວຍໃນ custom property `--chrono-event-*`, ດັ່ງນັ້ນ CSS ຂອງທ່ານຈຶ່ງກຳນົດໜ່ວຍ ແລະ ວິທີການຈັດວາງ. `Enter` ຫຼື `F2` ເຂົ້າໄປໃນເຫດການຂອງຊ່ອງ, `Space` ເລືອກ, `Enter` ເປີດໃຊ້ງານ ແລະ `Escape` ກັບຄືນໄປຫາມື້.

### Recurring events

ເຫດການຊ້ຳກັນແມ່ນ **ແພັກເກັດທາງເລືອກ**: ນຳເຂົ້າ `recurrence` ແລະ ສົ່ງມັນເປັນຕົວເລືອກ `recurrence`. ແອັບທີ່ບໍ່ໄດ້ນຳເຂົ້າມັນຈະຮັກສາຂະໜາດພື້ນຖານໄວ້ ແລະ ເຫັນພຽງການເກີດຂຶ້ນຄັ້ງທຳອິດຂອງແຕ່ລະຊຸດ.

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

ກຳນົດ `rrule` ໃຫ້ຊຸດ (ຄ່າ RFC 5545 ຫຼື rule ທີ່ parse ແລ້ວ), ແລະ ທາງເລືອກ `exdates` ແລະ `rdates`. Chrono ຮອງຮັບ `FREQ` DAILY, WEEKLY, MONTHLY ແລະ YEARLY ພ້ອມ `INTERVAL`, `COUNT`, `UNTIL`, `BYDAY` (ລວມທັງລຳດັບເຊັ່ນ `-1FR`), `BYMONTHDAY`, `BYMONTH` ແລະ `WKST`. ອັນໃດກໍຕາມທີ່ຢູ່ນອກຊຸດຍ່ອຍນັ້ນຈະກັບໄປຫາການເກີດຂຶ້ນຄັ້ງທຳອິດ ແລະ ເອີ້ນ `onRecurrenceError(event, error)` ໜຶ່ງຄັ້ງຕໍ່ຊຸດ ແລະ ລະຫັດຂໍ້ຜິດພາດ.

- ການເກີດຂຶ້ນຈະຮັກສາເວລາຕາມຝາຂອງຊຸດໃນ `timeZone` ທີ່ສະແດງຜົນ, ດັ່ງນັ້ນການປະຊຸມ 09:00 ຍັງຄົງຢູ່ທີ່ 09:00 ເມື່ອຂ້າມ DST.
- `COUNT` ນັບການເກີດຂຶ້ນທີ່ສ້າງຂຶ້ນກ່ອນ `exdates`; `UNTIL` ແມ່ນລວມເອົາທັງວັນທ້າຍ. ວັນທີທີ່ບໍ່ຖືກຕ້ອງ (31 ກຸມພາ) ຈະຖືກຂ້າມ.
- ການແທນທີ່ແມ່ນເຫດການທີ່ມີ `recurringId` (id ຂອງຊຸດ) ແລະ `recurrenceId` (ເວລາເລີ່ມຕົ້ນເດີມຂອງການເກີດຂຶ້ນ). ມັນແທນທີ່ການເກີດຂຶ້ນນັ້ນ.
- `segment.recurrence` ເກັບ `{ recurringId, occurrenceStart, isOverride, series }`; key ຂອງການເກີດຂຶ້ນແມ່ນ `${seriesId}:${occurrenceStart}`.
- ການແກ້ໄຂຍັງຄົງເປັນຂໍ້ສະເໜີ: `onEventChange` ຍັງໄດ້ຮັບ `change.recurrence` ເຊັ່ນກັນ. ຖາມຜູ້ໃຊ້ວ່າຈະປ່ຽນອັນນີ້, ອັນນີ້ ແລະ ອັນຕໍ່ໄປ, ຫຼື ທັງໝົດ, ແລ້ວເອີ້ນ `applyRecurrenceChange` ຫຼື `applyRecurrenceDelete` ແລະ ບັນທຶກເຫດການທີ່ສົ່ງຄືນມາດ້ວຍຕົວທ່ານເອງ. Chrono ບໍ່ເຄີຍຂຽນທັບ `events`.
- `expandRecurrence`, `parseRRule` ແລະ `stringifyRRule` ແມ່ນຟັງຊັນບໍລິສຸດ, ດັ່ງນັ້ນຈຶ່ງສາມາດຂະຫຍາຍ rule ດຽວກັນຢູ່ຝັ່ງ server ໄດ້.

### Move and resize

ຕັ້ງຄ່າ `editable` ເພື່ອໃຫ້ຜູ້ໃຊ້ສາມາດຍ້າຍ ແລະ ປັບຂະໜາດເຫດການໄດ້. Chrono ພຽງແຕ່ **ສະເໜີ** ການປ່ຽນແປງ: `onEventChange(proposal)` ຈະໄດ້ຮັບ `{ kind, event, from, to, source }` ແລະ ແອັບຂອງທ່ານເປັນຜູ້ຕັດສິນໃຈ. ສົ່ງຄືນ `false` (ຫຼື promise ທີ່ resolve ເປັນ `false`) ເພື່ອປະຕິເສດ; ຄ່າອື່ນໆຈະຍອມຮັບ ແລະ ເຫດການຈະຢູ່ໃນສະຖານະ `data-pending` ຈົນກວ່າ `events` ຂອງທ່ານຈະມີເວລາໃໝ່ (ຫຼື ໝົດເວລາ `pendingTimeout`, ຄ່າເລີ່ມຕົ້ນ 10 ວິນາທີ). Chrono ບໍ່ເຄີຍປ່ຽນ `events` ດ້ວຍຕົວມັນເອງ, ບໍ່ບັນທຶກ ຫຼື ຊິ້ງຂໍ້ມູນ.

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
| `editable`, `isEventEditable` | ເປີດໃຊ້ການແກ້ໄຂສຳລັບປະຕິທິນທັງໝົດ ຫຼື ແຕ່ລະເຫດການ. ເຫດການຍັງສາມາດຕັ້ງ `editable`, `movable` ຫຼື `resizable` ເປັນ `false` ໄດ້. |
| `snapDuration`, `defaultTimedDuration` | ຈຳນວນນາທີທີ່ຈະຈັບຄູ່ (ຄ່າເລີ່ມຕົ້ນ: ຄວາມຍາວຂອງຊ່ອງເວລາ) ແລະ ຄວາມຍາວຂອງເຫດການໝົດມື້ເມື່ອວາງລົງໃນຕາຕະລາງເວລາ (ຄ່າເລີ່ມຕົ້ນ 60). |
| `allowAllDayConversion` | ອະນຸຍາດໃຫ້ລາກລະຫວ່າງແຖວໝົດມື້ ແລະ ຕາຕະລາງເວລາ (ຄ່າເລີ່ມຕົ້ນ `true`). |
| `validateEventChange` | ສົ່ງຄືນ `false` ເພື່ອໝາຍເປົ້າໝາຍເປັນ `data-invalid` ແລະ ບລັອກການວາງ. |
| `autoScroll`, `scrollContainer` | ເລື່ອນ container ເມື່ອຕົວຊີ້ຢູ່ໃກ້ຂອບຂອງມັນ. |
| `keyboardShortcuts` | `M` ຍ້າຍ, `R` ປັບຂະໜາດສ່ວນທ້າຍ, `Shift+R` ສ່ວນຕົ້ນ; `false` ປິດພວກມັນ. ລູກສອນເລື່ອນເທື່ອລະຂັ້ນ, `Enter` ວາງ, `Escape` ຍົກເລີກ. |

`CalendarEventResizeHandle` render ຕົວຈັບພາຍໃນເຫດການ, ແລະ `CalendarEventDragPreview` render ໜຶ່ງຊິ້ນສ່ວນ preview `aria-hidden` ຕໍ່ແຕ່ລະຊ່ອງທີ່ຄອບຄຸມໃນຂະນະທີ່ກຳລັງລາກ. Chrono ຂຽນພຽງສະຖານະ `data-*` ແລະ ຕົວເລກ `--chrono-*`: ໃຫ້ກຳນົດ `touch-action: none` ໃຫ້ເຫດການ ແລະ ຕົວຈັບໃນ CSS ຂອງທ່ານ ແລະ ຈັດຮູບແບບ `[data-dragging]`, `[data-pending]` ແລະ `[data-invalid]` ດ້ວຍຕົວທ່ານເອງ. ການລາກຕ້ອງເລື່ອນ 4 px (ການສຳຜັດຕ້ອງກົດຄ້າງ 400 ms), ດັ່ງນັ້ນການຄລິກຈຶ່ງຍັງເປັນການເລືອກຢູ່.

### Resources

ມຸມມອງຊັບພະຍາກອນແມ່ນ **ແພັກເກັດມຸມມອງທາງເລືອກ**: ນຳເຂົ້າ `resourceViews` ແລະ ສົ່ງເປັນ `views`, ເພື່ອໃຫ້ແອັບທີ່ບໍ່ມີຊັບພະຍາກອນບໍ່ຕ້ອງລວມໂຄດນີ້. ສົ່ງ `resources` (ລາຍການຮາບພຽງ; `parentId` ສ້າງຕົ້ນໄມ້) ແລະ ກຳນົດ `resourceId` ໃຫ້ເຫດການ (ໜຶ່ງ id, ຫຼື array ເພື່ອສະແດງເຫດການໃນຫຼາຍຊັບພະຍາກອນ). Chrono ຈັດວາງຖັນ, ແຖວ ແລະ ເຫດການ; ແອັບຂອງທ່ານເປັນເຈົ້າຂອງຊັບພະຍາກອນ, ສິດ ແລະ ກົດລະບຽບ.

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

ສະຖານະການພັບແມ່ນ `bind:collapsedResourceIds`.

| View | Layout |
| --- | --- |
| `resourceDay`, `resourceWeek` | ຖັນແມ່ນ ມື້ × ຊັບພະຍາກອນ (`resourceGrouping`: `"resource-first"` ຫຼື `"date-first"`), ແຕ່ລະຖັນຈັດວາງຄືກັບມື້ຕາຕະລາງເວລາປົກກະຕິ. |
| `timelineDay`, `timelineWeek`, `timelineMonth` | ໜຶ່ງແຖວຕໍ່ຊັບພະຍາກອນເທິງແກນແນວນອນ. ຄຳນິຍາມກຳນົດ `slot` (`{ minutes }`, `{ days }` ຫຼື `{ weeks }`) ແລະ `headerRows` (ຕົວຢ່າງ `["day", "hour"]`). |

ສ່ວນປະກອບ: `CalendarResourceGrid`, `CalendarResourceHeader`, `CalendarResourceGroupHeader`, `CalendarTimeline`, `CalendarTimelineHeaderCell`, `CalendarTimelineRow`, `CalendarTimelineRowHeader`, `CalendarTimelineCell` ແລະ `CalendarResourceEvent`.

ໃນ timeline, ເຫດການຈະຖື `--chrono-event-left` ແລະ `--chrono-event-width` (ສ່ວນແບ່ງຂອງແກນ), ແລະ ແຕ່ລະແຖວຖື `--chrono-row-lanes`, ດັ່ງນັ້ນ CSS ຂອງທ່ານຈຶ່ງກຳນົດຂະໜາດ. ຊັບພະຍາກອນທີ່ຈັດກຸ່ມໃຊ້ຮູບແບບ `treegrid` (`aria-level`, `aria-expanded`); `collapsedResourceIds` (ຫຼື `toggleResource`) ພັບກຸ່ມ. `zoomLevels` ລະບຸ id ມຸມມອງຈາກລະອຽດສຸດຫາຫຍາບສຸດສຳລັບ `zoomIn()` ແລະ `zoomOut()`. `resourceWindow` ແລະ `slotWindow` (ເຄິ່ງເປີດ) ຈັດວາງສະເພາະໜ້າຕ່າງໜຶ່ງ ແລະ ເປີດເຜີຍຈຳນວນທັງໝົດ, ເພື່ອໃຫ້ virtualizer ຂອງແອັບສາມາດຂັບເຄື່ອນພວກມັນໄດ້; Chrono ບໍ່ໄດ້ສົ່ງ virtualizer ມາໃຫ້. ເຫດການທີ່ບໍ່ມີ `resourceId` ຈະບໍ່ສະແດງໃນມຸມມອງຊັບພະຍາກອນ. ຍັງບໍ່ມີເທື່ອ: ການລາກລະຫວ່າງຊັບພະຍາກອນ, ຊົ່ວໂມງເຮັດວຽກຕາມຊັບພະຍາກອນ, `scrollToTime` ແລະ ການນຳທາງດ້ວຍປຸ່ມລູກສອນໃນ treegrid.

## Date

ຫ້າອົງປະກອບທີ່ເປັນອິດສະຫຼະ ແລະ ບໍ່ມີ style: `DateInput`, `DatePanel`, `DateRangeInput`, `DateRangePanel` ແລະ `MultiDatePanel`. ພວກມັນເຮັດວຽກແຍກກັນ, ຮ່ວມກັນຜ່ານຄ່າທີ່ໃຊ້ຮ່ວມກັນ ແລະ ພາຍໃນ popup ໃດກໍໄດ້ທີ່ທ່ານເລືອກ. Chrono ບໍ່ມີ popup: ການເປີດ, ການຈັດຕຳແໜ່ງ ແລະ ການປິດເປັນຂອງແອັບຂອງທ່ານ.

### Date quick start

ໃຊ້ຄ່າດຽວຮ່ວມກັນລະຫວ່າງຊ່ອງພິມ ແລະ ແຜງ. ການພິມຈະເລື່ອນແຜງ; ການເລືອກມື້ຈະຕື່ມໃສ່ຊ່ອງ.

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

ທຸກສ່ວນແມ່ນທາງເລືອກ. ແຜງ ຫຼື ຊ່ອງປ້ອນທີ່ render ໂດຍບໍ່ມີ children ຈະແຕ້ມຮູບແບບເລີ່ມຕົ້ນ; ປະກອບສ່ວນຕ່າງໆສຳລັບຮູບແບບຂອງທ່ານເອງ.

| Part | Default element | Notes |
| --- | --- | --- |
| `DateInput` | `div` | ກຸ່ມຂອງ segment, ຫຼື ຊ່ອງຂໍ້ຄວາມດ້ວຍ `mode="text"` |
| `DateInputSegment, DateInputLiteral` | `span` | ໜຶ່ງສ່ວນ (spinbutton) ແລະ ຕົວຂັ້ນ |
| `DateInputTextField, DateInputClearButton` | `input, button` | ຊ່ອງໂໝດຂໍ້ຄວາມ ແລະ ປຸ່ມລ້າງ |
| `DateRangeInput, DateRangeInputStart, DateRangeInputEnd` | `div` | ສອງຊ່ອງໃນໜຶ່ງກຸ່ມ |
| `DatePanel, DateRangePanel, MultiDatePanel` | `div` | ຮາກຂອງແຜງທັງສາມ; ຊ່ວງສະແດງສອງເດືອນ |
| `DatePanelTitle, DatePanelLevelButton` | `h2, button` | ຫົວຂໍ້, ແລະ ຫົວຂໍ້ເປັນປຸ່ມສະຫຼັບລະດັບ |
| `DatePanelPrevButton, DatePanelNextButton, DatePanelTodayButton` | `button` | ການປ່ຽນໜ້າ ແລະ ມື້ນີ້ |
| `DatePanelGrid, DatePanelWeekdayHeader, DatePanelWeekNumber, DatePanelCell` | `table, th, td` | ຕາຕະລາງຂອງລະດັບປັດຈຸບັນ |

### Change and commit

`onValueChange` ເຮັດວຽກໃນທຸກການປ່ຽນແປງ, ລວມທັງຊ່ວງທີ່ຍັງບໍ່ຄົບ. `onValueCommit` ເຮັດວຽກເມື່ອການເລືອກສຳເລັດ: ເລືອກມື້ໜຶ່ງແລ້ວ, ຊ່ວງມີທັງສອງສົ້ນແລ້ວ, ຫຼື ຄ່າທີ່ພິມຖືກຕ້ອງເມື່ອ blur ຫຼື ກົດ Enter. ປິດ popup ຂອງທ່ານເມື່ອ commit. ການເລືອກຫຼາຍມື້ບໍ່ເຄີຍ commit ເອງ; ໃຫ້ເອີ້ນ `commit()`.

### Date keyboard

ປຸ່ມລູກສອນ, Home/End ແລະ PageUp/PageDown ເລື່ອນ focus. Enter ຫຼື Space ເລືອກ (ສະຫຼັບໃນແຜງຫຼາຍມື້; Shift+Enter ເພີ່ມຊ່ວງຈາກມື້ສຸດທ້າຍ). Ctrl ຫຼື Cmd ກັບ ArrowUp ຂຶ້ນໄປໜຶ່ງລະດັບ (ມື້, ເດືອນ, ປີ). Escape ຍົກເລີກຮ່າງຊ່ວງ ແລະ ໃນກໍລະນີອື່ນຈະປະໄວ້ເພື່ອໃຫ້ popup ຂອງທ່ານປິດໄດ້. ໃນຊ່ອງປ້ອນ, ຕົວເລກຈະພິມ ແລະ ເລື່ອນໄປຂ້າງໜ້າ, ArrowUp ແລະ ArrowDown ເພີ່ມຫຼຸດແບບວົນຮອບ, Backspace ລຶບໜຶ່ງສ່ວນ ແລະ ArrowLeft ກັບ ArrowRight ເລື່ອນລະຫວ່າງສ່ວນຕ່າງໆ (ສະຫຼັບໃນພາສາຂວາຫາຊ້າຍ).

### Forms and validity

ຕັ້ງ `name` ແລ້ວຮາກຈະ render input ທີ່ເຊື່ອງໄວ້ພ້ອມຄ່າ ISO (`2026-11-17`). ຊ່ວງໃຊ້ `name-start` ແລະ `name-end` (ຫຼື `startName` ແລະ `endName`); ແຜງຫຼາຍມື້ບໍ່ແມ່ນ field. ການ reset ຟອມຈະກູ້ຄືນ `defaultValue`. ການປ້ອນທີ່ບໍ່ຖືກຕ້ອງຈະຮັກສາສິ່ງທີ່ພິມໄວ້ ແລະ ລາຍງານ `validity` (`empty`, `incomplete`, `invalid-date`, `before-min`, `after-max`, `disabled`, `unavailable`, `valid`) ເປັນ `aria-invalid` ແລະ `data-invalid`; ຂໍ້ຄວາມຜິດພາດເປັນຂອງທ່ານ.

### Range presets

`getPresetRange(preset, { today, weekStartsOn, fiscalYearStartMonth })` ສົ່ງຄືນຊ່ວງແບບລວມທັງສອງສົ້ນຂອງ `today`, `yesterday`, `last7Days`, `last30Days`, `thisWeek`, `lastWeek`, `thisMonth`, `lastMonth`, `thisQuarter`, `lastQuarter`, `yearToDate`, `thisYear`, `lastYear` ຫຼື ແບບກຳນົດເອງ `{ unit, amount, align }`. `matchPreset` ບອກວ່າ preset ໃດກົງກັບຄ່າປັດຈຸບັນ, ສຳລັບ `aria-pressed` ເທິງປຸ່ມຂອງທ່ານເອງ. Preset ແມ່ນ helper ບໍລິສຸດ: ປຸ່ມເປັນຂອງທ່ານ.

### Popup recipes

ວາງແຜງໃນ library popup ໃດກໍໄດ້: ຕັ້ງ `autoFocus` ເພື່ອໃຫ້ focus ເຂົ້າໄປໃນແຜງ (ມັນປິດໄວ້ໂດຍຄ່າເລີ່ມຕົ້ນເພື່ອບໍ່ໃຫ້ແຜງ inline ແຍ່ງ focus), ປິດເມື່ອ `onValueCommit` ແລະ ໃຫ້ popup ກູ້ຄືນ focus. ແຜງບໍ່ເຄີຍຢຸດ Escape ເວັ້ນເສຍແຕ່ວ່າມັນຫາກໍຍົກເລີກຮ່າງຊ່ວງ. ປະເພດພື້ນຖານ `DateInput` ຖືກ export ໂດຍ adapter ເປັນ `DateInputValue`, ເພາະວ່າ `DateInput` ຕອນນີ້ເປັນອົງປະກອບແລ້ວ.

## Time

ສີ່ອົງປະກອບທີ່ເປັນອິດສະຫຼະ ແລະ ບໍ່ມີ style ໂດຍບໍ່ມີວັນທີ ແລະ ບໍ່ມີເຂດເວລາ: `TimeInput`, `TimePanel`, `TimeRangeInput` ແລະ `TimeRangePanel`. ພວກມັນເໝາະກັບໂມງເປີດ, ໂມງເຮັດວຽກ, ຕາຕະລາງປະຈຳວັນ ແລະ ຊ່ວງນັດໝາຍ. ເຊັ່ນດຽວກັບອົງປະກອບ Date, ພວກມັນບໍ່ມີ popup ຂອງຕົນເອງ.

### Time quick start

ໃຊ້ຄ່າດຽວຮ່ວມກັນລະຫວ່າງຊ່ອງແບ່ງສ່ວນ ແລະ ແຜງ. ການພິມຈະອັບເດດແຜງ; ການເລືອກຕົວເລືອກຈະຕື່ມໃສ່ຊ່ອງ.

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

ທຸກສ່ວນແມ່ນທາງເລືອກ. ແຜງທີ່ render ໂດຍບໍ່ມີ children ຈະແຕ້ມຮູບແບບເລີ່ມຕົ້ນຂອງມັນ.

| Part | Default element | Notes |
| --- | --- | --- |
| `TimeInput` | `div` | ກຸ່ມຂອງ segment, ຫຼື ຊ່ອງຂໍ້ຄວາມດ້ວຍ `mode="text"` |
| `TimeInputSegment, TimeInputLiteral` | `span` | ໜຶ່ງສ່ວນ (spinbutton) ແລະ ຕົວຂັ້ນ |
| `TimeInputTextField, TimeInputClearButton` | `input, button` | ຊ່ອງໂໝດຂໍ້ຄວາມ ແລະ ປຸ່ມລ້າງ |
| `TimeRangeInput, TimeRangeInputStart, TimeRangeInputEnd` | `div` | ສອງຊ່ອງໃນໜຶ່ງກຸ່ມ |
| `TimePanel, TimeRangePanel` | `div` | ທັງສອງຮູບແບບ; ລາຍການຊ່ວງແມ່ນຄ່າເລີ່ມຕົ້ນ |
| `TimePanelColumn` | `div` | ຮູບແບບຖັນ: ໜຶ່ງ listbox ຕໍ່ສ່ວນ |
| `TimePanelList, TimePanelGroup, TimePanelGroupLabel` | `div` | ຮູບແບບລາຍການ ແລະ ກຸ່ມຂອງມັນ |
| `TimePanelOption` | `div` | ໜຶ່ງເວລາ ຫຼື ຊ່ວງ; ເນື້ອຫາທີ່ກຳນົດເອງສາມາດອ່ານ `slot.data` |
| `TimeRangePanelStart, TimeRangePanelEnd` | `div` | ຮູບແບບຖັນຂອງຊ່ວງ: ໜຶ່ງຊຸດຖັນຕໍ່ແຕ່ລະສົ້ນ |

### Layouts and slots

`layout="columns"` ສະແດງໜຶ່ງ listbox ຕໍ່ສ່ວນ (ຊົ່ວໂມງ, ນາທີ, ວິນາທີ, ຊ່ວງຂອງມື້). `layout="list"` ສະແດງໜຶ່ງ listbox ຂອງເວລາທຸກໆ `step`, ຫຼື ຂອງຊ່ວງດ້ວຍ `slotDuration` ຫຼື array `slots` ທີ່ລະບຸຊັດເຈນ (`{ start, end?, available?, data? }`). `data` ຂອງຊ່ວງເປັນຂອງທ່ານ: ອ່ານມັນຈາກເນື້ອຫາຕົວເລືອກ. `groupBy` ຮັບ `"hour"`, `"dayPeriod"` (ປ້າຍຈາກ `Intl`) ຫຼື ຟັງຊັນຂອງທ່ານເອງ. `granularity` ແມ່ນ `hour`, `minute` ຫຼື `second`, `hourCycle` ແມ່ນ `h12` ຫຼື `h23` (ຄ່າເລີ່ມຕົ້ນຈາກ locale) ແລະ `step` ກຳນົດໄລຍະຫ່າງນາທີ ຫຼື ວິນາທີ. ຊົ່ວໂມງ ຫຼື ຕົວເລືອກທີ່ບໍ່ອະນຸຍາດຍັງສາມາດ focus ໄດ້ແຕ່ເລືອກບໍ່ໄດ້.

### Overnight ranges

ຊ່ວງເວລາແມ່ນເຄິ່ງເປີດ `[start, end)`. ດ້ວຍ `allowOvernight`, `end` ທີ່ຢູ່ກ່ອນ `start` ໝາຍເຖິງມື້ຖັດໄປ (`23:00` ຫາ `02:00`, `duration` 180 ນາທີ, `crossesMidnight` ເປັນ true). `09:00` ຫາ `09:00` ແມ່ນ `end-before-start` ສະເໝີ. `minDuration` ແລະ `maxDuration` (ນາທີ) ໝາຍຕົວເລືອກທີ່ຈະລະເມີດພວກມັນດ້ວຍ `data-range-blocked`. ໃນລາຍການ, ການເລືອກສອງຄັ້ງສ້າງເປັນໜຶ່ງຊ່ວງ: ດ້ວຍ `slotDuration` ຈຸດສິ້ນສຸດແມ່ນຈຸດສິ້ນສຸດຂອງຊ່ວງທີ່ເລືອກ.

### Time keyboard

ແຜງແມ່ນໜຶ່ງ tab stop. ໃນຮູບແບບຖັນ, ລູກສອນຊ້າຍ ແລະ ຂວາປ່ຽນຖັນ, ລູກສອນຂຶ້ນ ແລະ ລົງເລື່ອນພາຍໃນຖັນ, Home ແລະ End ໂດດໄປຫາສົ້ນ, PageUp ແລະ PageDown ເລື່ອນເທື່ອລະ 3 ຊົ່ວໂມງ ຫຼື 15 ນາທີ, ຕົວເລກພິມເພື່ອຄົ້ນຫາ (`1` ແລ້ວ `5` focus 15) ແລະ Enter ຫຼື Space ເລືອກ. ໃນລາຍການ, ລູກສອນຂຶ້ນ ແລະ ລົງ, Home, End, PageUp ແລະ PageDown ເລື່ອນ ແລະ ຕົວເລກພິມເພື່ອຄົ້ນຫາ. Escape ພຽງແຕ່ຍົກເລີກຮ່າງຊ່ວງ. ໃນຊ່ອງປ້ອນ, ຕົວເລກຈະພິມ ແລະ ເລື່ອນໄປຂ້າງໜ້າ, ArrowUp ແລະ ArrowDown ເພີ່ມຫຼຸດຕາມ `step` ແບບວົນຮອບ, ແລະ ການພິມ `a` ຫຼື `p` (ຕົວອັກສອນທຳອິດຂອງປ້າຍທີ່ແປແລ້ວ) ຈະຕັ້ງຊ່ວງຂອງມື້.

### Time forms and validity

ຕັ້ງ `name` ແລ້ວຮາກຈະ render input ທີ່ເຊື່ອງໄວ້ພ້ອມ `09:30` (`09:30:15` ເມື່ອ `granularity="second"`); ຊ່ວງໃຊ້ `name-start` ແລະ `name-end`. ຄ່າທີ່ພິມຈະບໍ່ຖືກຂຽນທັບເລີຍ: ຄ່າທີ່ບໍ່ກົງກັບ `step` ຈະຖືກຮັກສາໄວ້ ແລະ ລາຍງານເປັນ `validity: "off-step"` (ມີ `snapTime` ຖ້າທ່ານຕ້ອງການປັດເມື່ອ blur). ສະຖານະອື່ນໆແມ່ນ `empty`, `incomplete`, `before-min`, `after-max`, `disabled`, `unavailable`, `valid`, ບວກກັບ `end-before-start`, `too-short` ແລະ `too-long` ສຳລັບຊ່ວງ. ໃນໂໝດຂໍ້ຄວາມ `9`, `930`, `9:30`, `9.30`, `9h30`, `21:30`, `9:30 pm` ແລະ `9 PM` ທັງໝົດສາມາດ parse ໄດ້.

### Time popup recipes

ວາງແຜງໃນ library popup ໃດກໍໄດ້ຄືກັບແຜງ Date: ຕັ້ງ `autoFocus` ພາຍໃນ popup, ປິດເມື່ອ `onValueCommit` (ຖັນສຸດທ້າຍຂອງຊຸດສິ້ນສຸດສຳລັບຊ່ວງໃນຮູບແບບຖັນ) ແລະ ໃຫ້ popup ກູ້ຄືນ focus. ປະເພດພື້ນຖານ `TimeInput` ຖືກ export ໂດຍ adapter ເປັນ `TimeInputValue`, ເພາະວ່າ `TimeInput` ຕອນນີ້ເປັນອົງປະກອບແລ້ວ. `BookingSlot` ແມ່ນປະເພດຂອງຊ່ວງ (`TimeSlot` ພື້ນຖານແມ່ນຊ່ວງແກນເວລາຂອງ Calendar).

## DateTime

ສີ່ອົງປະກອບທີ່ປະສົມ Date ແລະ Time: `DateTimeInput`, `DateTimePanel`, `DateTimeRangeInput` ແລະ `DateTimeRangePanel`. ພວກມັນໃຊ້ controller ແລະ ສ່ວນຕ່າງໆຂອງ Date ແລະ Time ຄືນໃໝ່ ແລະ ເພີ່ມສະເພາະສິ່ງທີ່ຕ້ອງການທັງສອງ: ຂອບເຂດຂ້າມສ່ວນ, ເຂດເວລາ ແລະ ເວລາອອມແສງ (daylight saving time). ບໍ່ມີ popup ແລະ ບໍ່ມີຕົວເລືອກເຂດເວລາ; ການເລືອກເຂດເວລາແມ່ນ UI ຂອງທ່ານ.

### DateTime quick start

ຊ່ອງ ແລະ ແຜງໃຊ້ຄ່າດຽວຮ່ວມກັນ. ເຂດເວລາເຮັດໃຫ້ຄ່າເປັນ `ZonedDateTime`; ຖ້າບໍ່ມີມັນຈະເປັນ `PlainDateTime` ຕາມໂມງຝາທຳມະດາ.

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

Container ສະໜອງ context ຂອງ Date ແລະ Time; ຕາຕະລາງ, ຊ່ອງ, ຖັນ ແລະ ຕົວເລືອກພາຍໃນແມ່ນສ່ວນທີ່ທ່ານນຳເຂົ້າຈາກ `/date` ແລະ `/time`. `DateTimePanel` ເປົ່າຈະແຕ້ມຮູບແບບເລີ່ມຕົ້ນ.

| Part | Default element | Notes |
| --- | --- | --- |
| `DateTimeInput` | `div` | ໜຶ່ງກຸ່ມ segment, ຫຼື ຊ່ອງວັນທີ ແລະ ຊ່ອງເວລາ |
| `DateTimeInputSegment, DateTimeInputLiteral, DateTimeInputClearButton` | `span, span, button` | ສ່ວນວັນທີ ຫຼື ເວລາໃດກໍໄດ້ ແລະ ປຸ່ມລ້າງ |
| `DateTimeInputDateField, DateTimeInputTimeField` | `input, input` | ໂໝດຂໍ້ຄວາມ: ສອງຊ່ອງ |
| `DateTimeInputTimeZone` | `span` | ເຂດເວລາທີ່ສະແດງເປັນຂໍ້ຄວາມ |
| `DateTimeRangeInput, DateTimeRangeInputStart, DateTimeRangeInputEnd` | `div` | ສອງຊ່ອງໃນໜຶ່ງກຸ່ມ |
| `DateTimePanel, DateTimePanelDate, DateTimePanelTime` | `div` | Container ແລະ ສອງ context |
| `DateTimeRangePanel, DateTimeRangePanelDate` | `div` | Container ແລະ context ຊ່ວງວັນທີ |
| `DateTimeRangePanelStartTime, DateTimeRangePanelEndTime` | `div` | ສອງ context ເວລາຂອງຊ່ວງ |

### Time zones and daylight saving time

`timeZone` ແມ່ນເຂດເວລາທີ່ຜູ້ໃຊ້ເຫັນ ແລະ ແກ້ໄຂ. `valueTimeZone` (ຕົວຢ່າງ `"UTC"`) ແມ່ນເຂດເວລາຂອງຄ່າທີ່ສົ່ງອອກ: ຊ່ວງເວລາດຽວກັນ, ເກັບໄວ້ຕາມວິທີຂອງທ່ານ. `disambiguation` (`compatible`, `earlier`, `later`, `reject`) ຕັດສິນເວລາຕາມຝາທີ່ຕົກຢູ່ໃນຊ່ອງຫວ່າງ ຫຼື ການຊ້ອນທັບຂອງເວລາອອມແສງ. ເວລາໃນຊ່ອງຫວ່າງຈະຮັກສາເວລາຕາມຝາທີ່ພິມໄວ້ເທິງໜ້າຈໍ ແລະ ຕັ້ງ `data-adjusted`; ດ້ວຍ `reject` ສະຖານະແມ່ນ `nonexistent-time`. `getDayInstants` ລະບຸຊ່ວງເວລາຈິງຂອງມື້ (ຊົ່ວໂມງທີ່ຊ້ຳກັນຈະປາກົດສອງຄັ້ງພ້ອມ offset ຂອງມັນ), ແລະ `resolveWall` ສະແດງໃຫ້ເຫັນວ່າເວລາຕາມຝາໜຶ່ງຖືກແກ້ໄຂແນວໃດ.

### Limits, default time and commit

`min` ແລະ `max` ຮັບ date-time: ມື້ທີ່ຢູ່ນອກພວກມັນຈະຖືກປິດໃຊ້ງານ ແລະ, ໃນມື້ຂອບເຂດ, ເວລາກ່ອນ `min` ຫຼື ຫຼັງ `max` ຈະຖືກປິດໃຊ້ງານ. `disablePast` ເຮັດໃຫ້ `min` ເປັນເວລາປັດຈຸບັນໃນ `timeZone` (`now` ສາມາດສົ່ງເຂົ້າໄປໄດ້). `isTimeDisabled(time, date)` ໄດ້ຮັບວັນທີທີ່ເລືອກ. `defaultTime` ຕື່ມເວລາເມື່ອເລືອກວັນທີກ່ອນ, ເພື່ອໃຫ້ຄ່າສົມບູນທັນທີ. ການເລືອກວັນທີໃໝ່ຈະຮັກສາເວລາໄວ້; ຖ້າມັນຖືກປິດໃຊ້ງານ ຄ່າຈະກາຍເປັນ `null` ແລະ ຕົວເລືອກຈະຖືກໝາຍໄວ້. `onValueCommit` ເຮັດວຽກເມື່ອສ່ວນເວລາ commit, ບໍ່ເຄີຍເຮັດວຽກເມື່ອເລືອກວັນທີ. ຊ່ວງຈະ commit ເມື່ອເວລາສິ້ນສຸດ commit; `minDuration` ແລະ `maxDuration` (ນາທີ) ປິດໃຊ້ງານເວລາສິ້ນສຸດທີ່ຈະລະເມີດພວກມັນ.

### DateTime forms and text mode

ຕັ້ງ `name` ແລ້ວຮາກຈະ render input ທີ່ເຊື່ອງໄວ້: ຄ່າ ISO ພ້ອມ offset ສຳລັບຄ່າທີ່ມີເຂດເວລາ (`2026-11-17T09:30:00+07:00`), ຖ້າບໍ່ດັ່ງນັ້ນແມ່ນ `2026-11-17T09:30`. `formValue(value)` ແທນທີ່ມັນ (ຕົວຢ່າງເພື່ອສົ່ງ UTC). ຊ່ວງໃຊ້ `name-start` ແລະ `name-end`. ໃນໂໝດແບ່ງສ່ວນ, ສ່ວນວັນທີ ແລະ ເວລາແມ່ນໜຶ່ງ tab stop; ໃນໂໝດຂໍ້ຄວາມມີສອງຊ່ອງ native ທີ່ມີປ້າຍຊື່, ແຕ່ລະຊ່ອງ parse ດ້ວຍຕົນເອງ, ແລະ ການວາງວັນທີ-ເວລາເຕັມເຊັ່ນ `2026-11-17T09:30` ຫຼື `17/11/2026 9:30` ຈະຕື່ມໃສ່ທັງສອງຊ່ອງ.

### Which component do I need?

ເລືອກອົງປະກອບທີ່ນ້ອຍທີ່ສຸດທີ່ບັນຈຸຄ່າຂອງທ່ານໄດ້. `DateTimeInputValue` ແມ່ນປະເພດພື້ນຖານ `DateTimeInput` (ຕອນນີ້ມີອົງປະກອບຊື່ນັ້ນແລ້ວ).

| I need | Use |
| --- | --- |
| ໜຶ່ງມື້ | `DateInput`, `DatePanel` (`/date`) |
| ຊ່ວງຂອງມື້ ຫຼື ຫຼາຍມື້ | `DateRangeInput`, `DateRangePanel`, `MultiDatePanel` (`/date`) |
| ເວລາຂອງມື້ ຫຼື ຊ່ວງເວລາ | `TimeInput`, `TimePanel` (`/time`) |
| ໂມງເປີດ ຫຼື ກະເຮັດວຽກ | `TimeRangeInput`, `TimeRangePanel` (`/time`) |
| ຊ່ວງເວລາສະເພາະ, ພ້ອມເຂດເວລາ | `DateTimeInput`, `DateTimePanel` (`/datetime`) |
| ການຈອງຈາກຊ່ວງເວລາໜຶ່ງຫາຊ່ວງເວລາໜຶ່ງ | `DateTimeRangeInput`, `DateTimeRangePanel` (`/datetime`) |
| ມຸມມອງຂອງມື້ຕ່າງໆພ້ອມເຫດການ | `Calendar`, `MiniCalendar` (`/calendar`) |

## Availability

ອະທິບາຍຄວາມພ້ອມໃຊ້ງານໜຶ່ງຄັ້ງ ແລະ ສົ່ງເປັນ `availability`; Chrono ຈະແຮເງົາເວລາປິດໃນປະຕິທິນ ແລະ ບລັອກເວລາດຽວກັນໃນທຸກຕົວເລືອກ. `blocked` ຊະນະ `open`, ກົດລະບຽບເຮັດວຽກໃນ `timeZone` ຂອງ spec, ແລະ `leadTime`, `cutoffTime` ແລະ `bookingWindow` ຈຳກັດວ່າສາມາດເລືອກໄດ້ໄວສຸດ ແລະ ໄກສຸດເທົ່າໃດ.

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
| `availability` | Calendar ແລະ ທຸກສ່ວນ date, time ແລະ datetime | spec, model ທີ່ compile ແລ້ວ, ຫຼື ຟັງຊັນຂອງ context ການລາກ. |
| `backgrounds` | Calendar | `"unavailable"` (ຄ່າເລີ່ມຕົ້ນ), `"available"`, `"both"` ຫຼື `false`. |
| `availabilityBlocksInteraction` | Calendar | ຄ່າເລີ່ມຕົ້ນ `true`; ການເລືອກ ແລະ ການຍ້າຍຜ່ານເວລາປິດແມ່ນບໍ່ຖືກຕ້ອງ. |
| `getResourceAvailability` | Calendar | ຊົ່ວໂມງຕາມຊັບພະຍາກອນ, ສຳລັບມຸມມອງຊັບພະຍາກອນ. |
| `getAvailabilityLabel` | Calendar | ຂໍ້ຄວາມສຳລັບກົດລະບຽບທີ່ຖືກບລັອກ (`reason` ຂອງກົດລະບຽບທຳອິດໂດຍຄ່າເລີ່ມຕົ້ນ). |

Chrono ສະເໜີ; ແອັບຕັດສິນໃຈ. ຄວາມພ້ອມໃຊ້ງານຕົວຈິງ (ຫ້ອງ, ພະນັກງານ, ສິນຄ້າຄົງຄັງ) ຍັງຄົງຢູ່ໃນຊັ້ນຂໍ້ມູນຂອງທ່ານ. ຊ່ອງເດືອນໄດ້ຮັບ `data-unavailable` ແລະ `data-partially-available`; ຊິ້ນສ່ວນພື້ນຫຼັງແມ່ນ `aria-hidden` ແລະ ຖື `data-status`, `data-rule-id` ແລະ ຕຳແໜ່ງ `--chrono-background-*`.

## Messages

ທຸກຊື່ສຳລັບການເຂົ້າເຖິງ ແລະ ຄຳສະຖານະແມ່ນຂໍ້ຄວາມ. ສົ່ງ `messages` ພ້ອມ key ໃດກໍໄດ້ເຫຼົ່ານີ້ເພື່ອຂຽນທັບພວກມັນ (key ອື່ນໆຮັກສາຄ່າເລີ່ມຕົ້ນພາສາອັງກິດ). ຄ່າທີ່ມີ placeholder `{name}` ຕ້ອງຮັກສາພວກມັນໄວ້.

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
| `data-chrono-calendar` | root | ໝາຍຮາກຂອງປະຕິທິນ. `data-view` ແລະ `data-layout` ຖືມຸມມອງ ແລະ ຮູບແບບທີ່ກຳລັງໃຊ້ງານ. |
| `data-today` | cells, headers | ມື້ນີ້ແມ່ນມື້ນີ້. `aria-current="date"` ກໍຖືກຕັ້ງເຊັ່ນກັນ. |
| `data-selected`, `data-highlighted` | cells, headers | ຕັ້ງຈາກ `selectedDate` ແລະ `highlightedDates`. |
| `data-outside-month`, `data-weekend`, `data-hidden` | cells | ມື້ຢູ່ນອກເດືອນທີ່ສະແດງ, ຢູ່ທ້າຍອາທິດ, ຫຼື ຖືກເຊື່ອງຜ່ານ `hiddenDays`. |
| `data-focused` | cells, headers | ມື້ທີ່ມີ roving tabindex. ຈັດຮູບແບບ `:focus-visible` ສຳລັບວົງແຫວນ focus ຂອງແປ້ນພິມ. |
| `data-disabled` | cells, nav buttons | ຢູ່ນອກ `min` ແລະ `max`, ຫຼື ການນຳທາງບໍ່ສາມາດໄປຕໍ່ໄດ້. `aria-disabled` ກໍຖືກຕັ້ງເຊັ່ນກັນ. |
| `data-marked`, `data-in-range` | Mini Calendar cells | ຈາກ `isMarked`, ແລະ ຢູ່ພາຍໃນຊ່ວງທີ່ເຫັນໄດ້ທີ່ຊິ້ງໄວ້. |
| `data-slot-start`, `data-working-hours` | time grid slots | ເວລາເລີ່ມຕົ້ນຂອງຊ່ວງເວລາ, ແລະ ວ່າມັນຢູ່ໃນຊົ່ວໂມງເຮັດວຽກຫຼືບໍ່. |
| `data-chrono-key` | cells, headers | ວັນທີ ISO ຂອງຊ່ອງ. ເປັນປະໂຫຍດສຳລັບການທົດສອບ ແລະ listener ທີ່ມອບໝາຍ. |

## Compatibility

**Public API** (ຕັ້ງແຕ່ 1.0) ແມ່ນທຸກ export ຂອງ entry ຂອງ adapter, props ແລະ event ຂອງອົງປະກອບ, attribute `data-*` ແລະ ບົດບາດ ARIA ທີ່ລະບຸໃນເອກະສານ, ທຸກ custom property `--chrono-*`, ພຶດຕິກຳແປ້ນພິມທີ່ລະບຸໃນເອກະສານ ແລະ ປະເພດຄ່າ. ການປ່ຽນແປງທີ່ແຕກຫັກຈະອອກສະເພາະໃນເວີຊັນ major ເທົ່ານັ້ນ, ແລະ ການປ່ຽນຊື່ ຫຼື ລຶບ attribute `data-*` ຫຼື custom property ນັບເປັນການປ່ຽນແປງທີ່ແຕກຫັກ. ການເລີກໃຊ້ຈະຖືກປະກາດໃນເວີຊັນ minor ພ້ອມຄຳເຕືອນໃນໂໝດພັດທະນາ ແລະ ບັນທຶກໃນ README, ແລະ ລຶບອອກຢ່າງໄວທີ່ສຸດໃນເວີຊັນ major ຖັດໄປ. ພາຍໃນຂອງ core, `src/shared/`, ໂຄງສ້າງໄຟລ໌ພາຍໃນ `dist` ແລະ ຂໍ້ຄວາມທີ່ແນ່ນອນຂອງຄຳເຕືອນການພັດທະນາບໍ່ແມ່ນ public.

**ສະພາບແວດລ້ອມທີ່ຮອງຮັບ:** ສອງເວີຊັນຫຼ້າສຸດຂອງ Chrome, Edge, Firefox ແລະ Safari, ບວກກັບ iOS Safari ແລະ Android Chrome ປັດຈຸບັນ. React 18 ແລະ 19, Vue 3.5 ແລະ ໃໝ່ກວ່າ, Svelte 5.

## Agent Skill

[Chrono Svelte skill](https://github.com/zealakit/chrono/blob/main/skills/chrono-svelte.md) ກວມເອົາຂັ້ນຕອນການເຊື່ອມຕໍ່ສຳລັບ agent.

## License

MIT © Zealakit

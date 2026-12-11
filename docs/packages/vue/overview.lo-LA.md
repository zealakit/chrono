# @zealakit/chrono-vue

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

ຄອມໂພເນັນ Calendar ແບບ headless ສຳລັບ Vue: ມຸມມອງເດືອນ, ອາທິດ, ອາທິດເຮັດວຽກ, ມື້, ກຳນົດການ, ຫຼາຍເດືອນ ແລະ ມຸມມອງແບບກຳນົດເອງ, ການນຳທາງ ແລະ Mini Calendar. ທ່ານເປັນເຈົ້າຂອງການຈັດຮູບແບບໜ້າຕາທັງໝົດ.

Chrono ບໍ່ໄດ້ມາພ້ອມ CSS ແລະ ບໍ່ໄດ້ຕັ້ງຄ່າສະໄຕລ໌ການສະແດງຜົນໃດໆ. ແຕ່ລະສ່ວນຈະ render element ແລະ class ຂອງທ່ານເອງ; ສະຖານະຖືກເປີດເຜີຍຜ່ານ attribute `data-*` ແລະ ARIA, ດັ່ງນັ້ນ CSS ຂອງທ່ານຈຶ່ງກຳນົດຮູບລັກສະນະທຸກຢ່າງ.

ກ່ອນ 1.0: API ອາດມີການປ່ຽນແປງລະຫວ່າງເວີຊັນ minor.

> **Note**
> Chrono ແມ່ນຊຸດຄອມໂພເນັນ Calendar view ແບບ headless ທີ່ເນັ້ນສະເພາະທາງ ແລະ ຄອມໂພເນັນ Date, Time ແລະ DateTime. ມັນບໍ່ໄດ້ມາພ້ອມ CSS ແລະ ບໍ່ໄດ້ render markup ທີ່ມີສະໄຕລ໌, ດັ່ງນັ້ນທ່ານຈຶ່ງຄວບຄຸມຮູບລັກສະນະໄດ້ຢ່າງເຕັມທີ່. ເວີຊັນ 0.8.0 ເພີ່ມເຫດການຊ້ຳກັນເປັນແພັກເກັດທາງເລືອກ. ຈຸດເຂົ້າ `/date` ໃໝ່ເພີ່ມຊ່ອງປ້ອນຂໍ້ມູນ ແລະ ແຜງວັນທີ; `/time` ເພີ່ມຊ່ອງປ້ອນຂໍ້ມູນ ແລະ ແຜງເວລາ; `/datetime` ລວມທັງສອງເຂົ້າກັນ.
>
> Chrono ບໍ່ແມ່ນ UI library ຫຼື design system ທີ່ສົມບູນ, ແລະ ບໍ່ມີໂຄດ popup, overlay ຫຼື ການຈັດຕຳແໜ່ງ. ໃຫ້ນຳແຜງຂອງມັນໄປໃສ່ໃນ popup ຂອງທ່ານເອງເມື່ອຕ້ອງການ.

## Install

```bash
pnpm add @zealakit/chrono @zealakit/chrono-vue @zealakit/ui-engine
```

Peer dependencies: `vue` `^3.5.0`.

## Calendar

### Quick start

ສ້າງ calendar ແລ້ວປະກອບສ່ວນຕ່າງໆຂອງມັນເຂົ້າກັນ. ທຸກສ່ວນເປັນທາງເລືອກ; render ສະເພາະສິ່ງທີ່ທ່ານຕ້ອງການ.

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

ທຸກ domain ສາມາດນຳເຂົ້າໄດ້ທັງຈາກ root entry ແລະ ຈາກ subpath ຂອງຕົນເອງ. ທັງສອງໃຫ້ binding ດຽວກັນ, ດັ່ງນັ້ນທ່ານສາມາດໃຊ້ປະສົມກັນໄດ້ຢ່າງອິດສະຫຼະ.

```ts
// Domain subpath
import { Calendar, CalendarMonthGrid } from "@zealakit/chrono-vue/calendar";

// Root entry: re-exports every domain, same bindings
import { Calendar, getCalendarTitle } from "@zealakit/chrono-vue";
```

Root ຍັງ re-export ຟັງຊັນຊ່ວຍເຫຼືອດຽວກັນນີ້, ດັ່ງນັ້ນ Server Component ຫຼື server action ສາມາດເອີ້ນໃຊ້ໄດ້ໂດຍບໍ່ຕ້ອງໂຫຼດໂຄດຄອມໂພເນັນ.

### Parts

| Part | Renders | Purpose |
| --- | --- | --- |
| `Calendar` | `div` | ສ້າງ calendar. ຮັບຕົວເລືອກຂ້າງລຸ່ມນີ້. |
| `CalendarTitle` | `h2` | ຂໍ້ຄວາມຫົວຂໍ້. ປະກາດຢ່າງສຸພາບເມື່ອມີການປ່ຽນແປງ. |
| `CalendarPrevButton`, `CalendarNextButton`, `CalendarTodayButton` | `button` | ການນຳທາງ. ປຸ່ມກ່ອນໜ້າ ແລະ ຖັດໄປຈະໄດ້ຮັບ `aria-disabled` ທີ່ `min` ແລະ `max`. |
| `CalendarViewButton` | `button` | ປ່ຽນໄປຫາ `view` ຂອງມັນ. `aria-pressed` ໝາຍເຖິງອັນທີ່ກຳລັງໃຊ້ຢູ່. |
| `CalendarMonthGrid` | `table` | ຫົວຂໍ້ມື້ໃນອາທິດ, ເລກອາທິດ (ທາງເລືອກ) ແລະ ໜຶ່ງຊ່ອງຕໍ່ມື້. `month` ເລືອກຕາຕະລາງຂອງມຸມມອງຫຼາຍເດືອນ. |
| `CalendarWeekdayHeader`, `CalendarWeekNumber`, `CalendarCell` | `th`, `th`, `td` | ສ່ວນປະກອບຂອງຕາຕະລາງເດືອນ. ໃຊ້ພວກມັນເພື່ອສ້າງຕາຕະລາງຂອງທ່ານເອງ. |
| `CalendarTimeGrid` | `div` | ຖັນມື້ ແລະ ຊ່ອງເວລາ, ຍັງບໍ່ມີເຫດການເທື່ອ. |
| `CalendarTimeGridColumnHeader` | `div` | ຫົວຂໍ້ມື້ທີ່ສາມາດ focus ໄດ້ຂອງຕາຕະລາງເວລາ. |
| `CalendarTimeGridSlot` | `div` | ໜຶ່ງຊ່ອງເວລາຂອງໜຶ່ງມື້. ຍັງບໍ່ສາມາດ focus ໄດ້ເທື່ອ. |
| `CalendarAgenda`, `CalendarAgendaDay` | `ul`, `li` | ລາຍການກຳນົດການ ແລະ ມື້ຕ່າງໆຂອງມັນ. |
| `MiniCalendar` | `div` | ປະຕິທິນເດືອນ, ສາມາດຊິ້ງກັບອັນຫຼັກໄດ້ຕາມຕ້ອງການ. |
| `MiniCalendarTitle`, `MiniCalendarPrevButton`, `MiniCalendarNextButton` | `h2`, `button`, `button` | ຫົວຂໍ້ ແລະ ການປ່ຽນໜ້າຂອງ Mini Calendar. |
| `MiniCalendarGrid`, `MiniCalendarWeekdayHeader`, `MiniCalendarCell` | `table`, `th`, `td` | ຕາຕະລາງຂອງ Mini Calendar ແລະ ສ່ວນປະກອບຂອງມັນ. |

### Calendar options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `view` | `string` | — | ID ມຸມມອງທີ່ຄວບຄຸມ: `month`, `week`, `workWeek`, `day`, `agenda`, `multiMonth` ຫຼື ແບບກຳນົດເອງ. |
| `defaultView` | `string` | `"month"` | ມຸມມອງເລີ່ມຕົ້ນເມື່ອບໍ່ໄດ້ຄວບຄຸມ. |
| `date` | `DateInput` | — | ວັນທີທີ່ຄວບຄຸມເຊິ່ງຊ່ວງເວລາຖືກສ້າງອ້ອມຮອບ. |
| `defaultDate` | `DateInput` | today | ວັນທີເລີ່ມຕົ້ນເມື່ອບໍ່ໄດ້ຄວບຄຸມ. |
| `onViewChange` | `(view) => void` | — | ມຸມມອງໄດ້ປ່ຽນແປງແລ້ວ. |
| `onDateChange` | `(date) => void` | — | ວັນທີທີ່ຊ່ວງເວລາຖືກສ້າງອ້ອມຮອບໄດ້ປ່ຽນແປງແລ້ວ. |
| `onVisibleRangeChange` | `(range, { view }) => void` | — | ເອີ້ນໃຊ້ໜຶ່ງຄັ້ງຫຼັງ mount ແລະ ທຸກຄັ້ງທີ່ຊ່ວງທີ່ເບິ່ງເຫັນປ່ຽນແປງ. ໂຫຼດເຫດການສຳລັບຊ່ວງນີ້. |
| `onDateActivate` | `(date, { view, source }) => void` | — | ມີການຄລິກມື້ ຫຼື ກົດ Enter. Calendar ບໍ່ເຮັດຫຍັງອີກ; ທ່ານເປັນຜູ້ຕັດສິນວ່າມັນໝາຍເຖິງຫຍັງ. |
| `views` | `Record<string, ViewDefinition>` | — | ມຸມມອງກຳນົດເອງ, ລວມທັບໃສ່ມຸມມອງທີ່ມີມາໃຫ້. |
| `locale` | `string` | runtime locale | ແທັກ BCP 47. ສົ່ງຄ່ານີ້ສຳລັບການ render ຝັ່ງ server. |
| `weekStartsOn` | `1`–`7` | locale | ມື້ທຳອິດຂອງອາທິດ, 1 = ວັນຈັນ. |
| `hiddenDays` | `DayOfWeek[]` | `[]` | ເຊື່ອງມື້ໃນອາທິດໃນທຸກຮູບແບບ. |
| `timeZone` | `string` | runtime zone | ເຂດເວລາ IANA ທີ່ໃຊ້ເພື່ອຕັດສິນວ່າມື້ໃດແມ່ນມື້ນີ້. |
| `now` | `number` | `Date.now()` | Epoch milliseconds ທີ່ໃຊ້ເປັນເວລາປັດຈຸບັນ. ສົ່ງຄ່ານີ້ສຳລັບການ render ຝັ່ງ server. |
| `min`, `max` | `DateInput` | — | ຈຳກັດການນຳທາງ. ມື້ທີ່ຢູ່ນອກຂອບເຂດຈະຖືກໝາຍ `data-disabled`. |
| `timeGrid` | `{ start, end, step, workingHours }` | 30-minute slots | ແກນເວລາຂອງຕາຕະລາງເວລາ. `step` ເປັນນາທີ; `workingHours` ແມ່ນ `{ start, end, days }`. |
| `weekNumbers` | `"iso" \| "locale" \| false` | `false` | ສະແດງເລກອາທິດໃນຕາຕະລາງເດືອນ. |
| `messages` | `Partial<Messages>` | English | ຊື່ການເຂົ້າເຖິງ ແລະ ຄຳສະຖານະ. ມີພຽງພາສາອັງກິດເທົ່ານັ້ນ; ສົ່ງຄ່າຂອງທ່ານເອງເພື່ອແປ. |
| `selectedDate` | `DateInput` | — | ໝາຍມື້ດ້ວຍ `data-selected`. Calendar ບໍ່ເຄີຍປ່ຽນມັນ; ທ່ານເປັນຜູ້ກຳນົດ, ເຊັ່ນຈາກ `onDateActivate`. |
| `highlightedDates` | `DateInput[] \| (date) => boolean` | — | ໝາຍມື້ດ້ວຍ `data-highlighted`. |

### Views

ມຸມມອງແມ່ນຂໍ້ມູນ: ຮູບແບບການຈັດວາງ, ຄວາມຍາວ ແລະ ການຈັດແນວ. ເພີ່ມມຸມມອງຂອງທ່ານເອງຜ່ານ `views`.

| View | Layout | Range |
| --- | --- | --- |
| `month` | month | ໜຶ່ງເດືອນພ້ອມມື້ໃກ້ຄຽງ, 6 ແຖວ. |
| `week` | time grid | ໜຶ່ງອາທິດ. |
| `workWeek` | time grid | ໜຶ່ງອາທິດໂດຍບໍ່ລວມທ້າຍອາທິດຂອງ locale. |
| `day` | time grid | ໜຶ່ງມື້. |
| `agenda` | list | ເຈັດມື້ຈາກວັນທີນັ້ນ. |
| `multiMonth` | month | ສາມເດືອນ. |

```vue
<Calendar
  :views="{ threeDay: { layout: 'time-grid', length: { days: 3 }, align: 'day' } }"
  default-view="threeDay"
/>
```

### Controlled usage

ປະ `view` ແລະ `date` ໄວ້ໂດຍບໍ່ຕ້ອງຕັ້ງຄ່າສຳລັບການໃຊ້ແບບ uncontrolled, ຫຼື ຄວບຄຸມພວກມັນດ້ວຍຕົວທ່ານເອງ. Calendar ພຽງແຕ່ລາຍງານການປ່ຽນແປງ ແລະ ບໍ່ເຄີຍບັນທຶກຫຍັງເລີຍ.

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

Mini Calendar ມີເດືອນຂອງຕົນເອງ. ສົ່ງ `syncWith` ແລ້ວມັນຈະຕິດຕາມ calendar ຫຼັກເມື່ອວັນທີຫຼັກອອກຈາກເດືອນຂອງມັນ; ຜູ້ໃຊ້ຍັງສາມາດປ່ຽນໜ້າໄດ້ຢ່າງອິດສະຫຼະ.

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

`MiniCalendar` ຮັບ `month` / `defaultMonth` / `onMonthChange`, `syncWith` (`{ date, visibleRange }` ຂອງ calendar ຫຼັກ), `isMarked` (`(date) => boolean`, ເຊັ່ນ ມື້ທີ່ມີເຫດການ), `onNavigate` (`(date) => void`) ແລະ ຄ່າທີ່ໃຊ້ຮ່ວມກັນ `locale`, `weekStartsOn`, `timeZone`, `now`, `min`, `max`, `weekNumbers`, `messages`, `selectedDate` ແລະ `highlightedDates`.

### Keyboard

| Key | Action |
| --- | --- |
| `←` `→` | ມື້ກ່ອນໜ້າ ຫຼື ມື້ຖັດໄປ. ສະຫຼັບທິດໃນ locale ຈາກຂວາຫາຊ້າຍ. |
| `↑` `↓` | ອາທິດກ່ອນໜ້າ ຫຼື ຖັດໄປໃນຕາຕະລາງເດືອນ; ມື້ກ່ອນໜ້າ ຫຼື ຖັດໄປໃນກຳນົດການ. |
| `Home` `End` | ເລີ່ມຕົ້ນ ຫຼື ສິ້ນສຸດອາທິດ, ຫຼື ມື້ທຳອິດ ຫຼື ມື້ສຸດທ້າຍຂອງຕາຕະລາງເວລາ ຫຼື ກຳນົດການ. |
| `PageUp` `PageDown` | ຊ່ວງກ່ອນໜ້າ ຫຼື ຖັດໄປ (ເດືອນ, ອາທິດ, ...). ໃນຕາຕະລາງເດືອນ, `Shift` ຈະຍ້າຍໄປໜຶ່ງປີ. |
| `Enter` | ເປີດໃຊ້ງານມື້ທີ່ກຳລັງ focus (`onDateActivate`). |

### Server rendering

ສົ່ງ `now` ແລະ `locale` (ແລະ `timeZone`) ເພື່ອໃຫ້ server ແລະ client render markup ດຽວກັນ. ຖ້າບໍ່ມີພວກມັນ Chrono ຈະອ່ານໂມງ ແລະ locale ຂອງ runtime, ເຊິ່ງແຕກຕ່າງກັນລະຫວ່າງ server ແລະ browser.

```vue
<Calendar :now="now" locale="en-US" time-zone="UTC" />
```

## Nuxt

ບໍ່ມີຫຍັງແຕະຕ້ອງ DOM ໃນລະຫວ່າງການ render. ໃນ Nuxt, render calendar ຕາມປົກກະຕິ ແລະ ສົ່ງ `now` ແລະ `locale` ຈາກ server.

```ts
// Utilities have no browser dependency and run on the server.
import { getCalendarTitle, getRange } from "@zealakit/chrono-vue/calendar";
```

## Events

ສົ່ງ `events` ແລະ render segment ຂອງແຕ່ລະຊ່ອງດ້ວຍ `CalendarEvents` ແລະ `CalendarEvent`; Chrono ຈະຄິດໄລ່ແຖວ, ຖັນ, ການລົ້ນ ແລະ ທຸງຕໍ່ເນື່ອງ ແລະ ທ່ານ render ເນື້ອຫາ. ສົ່ງ `event-limit="auto"` ເພື່ອວັດແທກຊ່ອງທີ່ເບິ່ງເຫັນ ແລະ ຟັງ `select-range` ສຳລັບການລາກເພື່ອສ້າງ.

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
| `CalendarEvents` | `div` | ລາຍການເຫດການຂອງໜຶ່ງຊ່ອງ; scoped slot ຂອງມັນຮັບ segment ຂອງຊ່ອງນັ້ນ. |
| `CalendarEvent` | `div` | ໜຶ່ງ segment, ໂດຍມີ `segment.event` ເປັນ object ເດີມຂອງທ່ານ. |
| `CalendarMoreButton` | `button` | ປຸ່ມ "+N more"; ມັນຈະ emit `moreActivate`. |
| `CalendarAllDayRow` | `div` | ແຖວໝົດມື້ຂອງຕາຕະລາງເວລາ; scoped slot ຂອງມັນຮັບ `{ days, segments }`. |
| `CalendarNowIndicator` | `div` | ເສັ້ນເວລາປັດຈຸບັນ, render ສະເພາະເມື່ອຢູ່ພາຍໃນແກນ. |
| `CalendarSelectionPreview` | `div` | ໜຶ່ງຊິ້ນສ່ວນຕົວຢ່າງການເລືອກຕໍ່ແຕ່ລະມື້ທີ່ກວມເອົາ. |

ຕຳແໜ່ງເຫດການແມ່ນຕົວເລກທີ່ບໍ່ມີໜ່ວຍໃນ custom properties `--chrono-event-*`, ດັ່ງນັ້ນ CSS ຂອງທ່ານຈຶ່ງກຳນົດໜ່ວຍ ແລະ ວິທີຈັດວາງ. `Enter` ຫຼື `F2` ເຂົ້າໄປໃນເຫດການຂອງຊ່ອງ, `Space` ເລືອກ, `Enter` ເປີດໃຊ້ງານ ແລະ `Escape` ກັບຄືນໄປຫາມື້.

### Recurring events

ເຫດການຊ້ຳກັນແມ່ນ **ແພັກເກັດທາງເລືອກ**: ນຳເຂົ້າ `recurrence` ແລະ ສົ່ງເປັນຕົວເລືອກ `recurrence`. ແອັບທີ່ບໍ່ໄດ້ນຳເຂົ້າມັນຈະຮັກສາຂະໜາດພື້ນຖານໄວ້ ແລະ ເຫັນພຽງການເກີດຂຶ້ນຄັ້ງທຳອິດຂອງແຕ່ລະຊຸດ.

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

ກຳນົດ `rrule` ໃຫ້ຊຸດ (ຄ່າ RFC 5545 ຫຼື ກົດທີ່ແຍກແລ້ວ), ແລະ ທາງເລືອກ `exdates` ແລະ `rdates`. Chrono ຮອງຮັບ `FREQ` DAILY, WEEKLY, MONTHLY ແລະ YEARLY ພ້ອມ `INTERVAL`, `COUNT`, `UNTIL`, `BYDAY` (ລວມທັງລຳດັບເຊັ່ນ `-1FR`), `BYMONTHDAY`, `BYMONTH` ແລະ `WKST`. ອັນໃດທີ່ຢູ່ນອກກຸ່ມຍ່ອຍນັ້ນຈະກັບໄປຫາການເກີດຂຶ້ນຄັ້ງທຳອິດ ແລະ ເອີ້ນ `onRecurrenceError(event, error)` ໜຶ່ງຄັ້ງຕໍ່ຊຸດ ແລະ ລະຫັດຂໍ້ຜິດພາດ.

- ການເກີດຂຶ້ນຮັກສາເວລາຕາມໂມງຂອງຊຸດໃນ `timeZone` ທີ່ສະແດງ, ດັ່ງນັ້ນປະຊຸມ 09:00 ຍັງຄົງຢູ່ 09:00 ຂ້າມ DST.
- `COUNT` ນັບການເກີດຂຶ້ນທີ່ສ້າງກ່ອນ `exdates`; `UNTIL` ແມ່ນລວມທັງຂອບເຂດ. ວັນທີທີ່ບໍ່ຖືກຕ້ອງ (31 ກຸມພາ) ຈະຖືກຂ້າມ.
- ການແທນທີ່ແມ່ນເຫດການທີ່ມີ `recurringId` (ID ຂອງຊຸດ) ແລະ `recurrenceId` (ເວລາເລີ່ມຕົ້ນເດີມຂອງການເກີດຂຶ້ນ). ມັນຈະແທນທີ່ການເກີດຂຶ້ນນັ້ນ.
- `segment.recurrence` ມີ `{ recurringId, occurrenceStart, isOverride, series }`; key ຂອງການເກີດຂຶ້ນແມ່ນ `${seriesId}:${occurrenceStart}`.
- ການແກ້ໄຂຍັງຄົງເປັນຂໍ້ສະເໜີ: `onEventChange` ໄດ້ຮັບ `change.recurrence` ເຊັ່ນກັນ. ຖາມຜູ້ໃຊ້ວ່າຈະປ່ຽນອັນນີ້, ອັນນີ້ ແລະ ອັນຕໍ່ໄປ, ຫຼື ທັງໝົດ, ຈາກນັ້ນເອີ້ນ `applyRecurrenceChange` ຫຼື `applyRecurrenceDelete` ແລະ ບັນທຶກເຫດການທີ່ສົ່ງຄືນດ້ວຍຕົວທ່ານເອງ. Chrono ບໍ່ເຄີຍຂຽນທັບ `events`.
- `expandRecurrence`, `parseRRule` ແລະ `stringifyRRule` ແມ່ນຟັງຊັນບໍລິສຸດ, ດັ່ງນັ້ນກົດດຽວກັນສາມາດຂະຫຍາຍຢູ່ server ໄດ້.

### Move and resize

ຕັ້ງ `editable` ເພື່ອໃຫ້ຜູ້ໃຊ້ຍ້າຍ ແລະ ປັບຂະໜາດເຫດການໄດ້. Chrono ພຽງແຕ່ **ສະເໜີ** ການປ່ຽນແປງ: `onEventChange(proposal)` ຮັບ `{ kind, event, from, to, source }` ແລະ ແອັບຂອງທ່ານເປັນຜູ້ຕັດສິນ. ສົ່ງຄືນ `false` (ຫຼື promise ທີ່ resolve ເປັນ `false`) ເພື່ອປະຕິເສດ; ອັນອື່ນໆແມ່ນຍອມຮັບ, ແລະ ເຫດການຈະຢູ່ໃນສະຖານະ `data-pending` ຈົນກວ່າ `events` ຂອງທ່ານຈະມີເວລາໃໝ່ (ຫຼື `pendingTimeout`, ຄ່າເລີ່ມຕົ້ນ 10 ວິນາທີ, ໝົດເວລາ). Chrono ບໍ່ເຄີຍປ່ຽນ `events` ດ້ວຍຕົນເອງ, ບັນທຶກ, ຫຼື ຊິ້ງ.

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

ໃນ Vue `onEventChange` ແມ່ນ prop, ບໍ່ແມ່ນ emitted event, ດັ່ງນັ້ນຄ່າທີ່ສົ່ງຄືນຈຶ່ງໄປເຖິງ Chrono.

| Option | Purpose |
| --- | --- |
| `editable`, `isEventEditable` | ເປີດການແກ້ໄຂສຳລັບ calendar ຫຼື ຕໍ່ເຫດການ. ເຫດການຍັງສາມາດຕັ້ງ `editable`, `movable` ຫຼື `resizable` ເປັນ `false` ໄດ້. |
| `snapDuration`, `defaultTimedDuration` | ຈຳນວນນາທີທີ່ຈະຈັບຄູ່ (ຄ່າເລີ່ມຕົ້ນ: ໄລຍະເວລາຂອງຊ່ອງ) ແລະ ຄວາມຍາວຂອງເຫດການໝົດມື້ເມື່ອວາງລົງໃນຕາຕະລາງເວລາ (ຄ່າເລີ່ມຕົ້ນ 60). |
| `allowAllDayConversion` | ອະນຸຍາດໃຫ້ລາກລະຫວ່າງແຖວໝົດມື້ ແລະ ຕາຕະລາງເວລາ (ຄ່າເລີ່ມຕົ້ນ `true`). |
| `validateEventChange` | ສົ່ງຄືນ `false` ເພື່ອໝາຍເປົ້າໝາຍເປັນ `data-invalid` ແລະ ບລັອກການວາງ. |
| `autoScroll`, `scrollContainer` | ເລື່ອນ container ໃນຂະນະທີ່ຕົວຊີ້ຢູ່ໃກ້ຂອບຂອງມັນ. |
| `keyboardShortcuts` | `M` ຍ້າຍ, `R` ປັບຂະໜາດຕອນທ້າຍ, `Shift+R` ຕອນເລີ່ມ; `false` ປິດພວກມັນ. ລູກສອນຍ້າຍເທື່ອລະຂັ້ນ, `Enter` ວາງ, `Escape` ຍົກເລີກ. |

`CalendarEventResizeHandle` render ຕົວຈັບພາຍໃນເຫດການ, ແລະ `CalendarEventDragPreview` render ໜຶ່ງຊິ້ນສ່ວນຕົວຢ່າງ `aria-hidden` ຕໍ່ແຕ່ລະຊ່ອງທີ່ກວມເອົາໃນຂະນະທີ່ລາກ. Chrono ຂຽນພຽງສະຖານະ `data-*` ແລະ ຕົວເລກ `--chrono-*`: ໃຫ້ກຳນົດ `touch-action: none` ໃຫ້ເຫດການ ແລະ ຕົວຈັບໃນ CSS ຂອງທ່ານ ແລະ ຈັດສະໄຕລ໌ `[data-dragging]`, `[data-pending]` ແລະ `[data-invalid]` ດ້ວຍຕົວທ່ານເອງ. ການລາກຕ້ອງການການເຄື່ອນຍ້າຍ 4 px (ການສຳຜັດຕ້ອງກົດຄ້າງ 400 ms), ດັ່ງນັ້ນການຄລິກຍັງຄົງເປັນການເລືອກ.

### Resources

ມຸມມອງຊັບພະຍາກອນແມ່ນ **ແພັກເກັດມຸມມອງທາງເລືອກ**: ນຳເຂົ້າ `resourceViews` ແລະ ສົ່ງເປັນ `views`, ດັ່ງນັ້ນແອັບທີ່ບໍ່ມີຊັບພະຍາກອນຈະບໍ່ຕ້ອງສົ່ງໂຄດນີ້. ສົ່ງ `resources` (ລາຍການແບບຮາບ; `parentId` ສ້າງເປັນຕົ້ນໄມ້) ແລະ ໃຫ້ເຫດການມີ `resourceId` (ໜຶ່ງ ID, ຫຼື array ເພື່ອສະແດງເຫດການໃນຫຼາຍຊັບພະຍາກອນ). Chrono ຈັດວາງຖັນ, ແຖວ ແລະ ເຫດການ; ແອັບຂອງທ່ານເປັນເຈົ້າຂອງຊັບພະຍາກອນ, ສິດ ແລະ ກົດລະບຽບ.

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

ສະຖານະການຫຍໍ້ແມ່ນ `v-model:collapsed-resource-ids`.

| View | Layout |
| --- | --- |
| `resourceDay`, `resourceWeek` | ຖັນແມ່ນມື້ × ຊັບພະຍາກອນ (`resourceGrouping`: `"resource-first"` ຫຼື `"date-first"`), ແຕ່ລະອັນຈັດວາງຄືມື້ປົກກະຕິຂອງຕາຕະລາງເວລາ. |
| `timelineDay`, `timelineWeek`, `timelineMonth` | ໜຶ່ງແຖວຕໍ່ຊັບພະຍາກອນໃນແກນນອນ. ຄຳນິຍາມຕັ້ງ `slot` (`{ minutes }`, `{ days }` ຫຼື `{ weeks }`) ແລະ `headerRows` (ເຊັ່ນ `["day", "hour"]`). |

ສ່ວນຕ່າງໆ: `CalendarResourceGrid`, `CalendarResourceHeader`, `CalendarResourceGroupHeader`, `CalendarTimeline`, `CalendarTimelineHeaderCell`, `CalendarTimelineRow`, `CalendarTimelineRowHeader`, `CalendarTimelineCell` ແລະ `CalendarResourceEvent`.

ເຫດການມີ `--chrono-event-left` ແລະ `--chrono-event-width` (ສ່ວນແບ່ງຂອງແກນ) ໃນ timeline, ແລະ ແຕ່ລະແຖວມີ `--chrono-row-lanes`, ດັ່ງນັ້ນ CSS ຂອງທ່ານຈຶ່ງກຳນົດຂະໜາດ. ຊັບພະຍາກອນທີ່ຈັດກຸ່ມໃຊ້ຮູບແບບ `treegrid` (`aria-level`, `aria-expanded`); `collapsedResourceIds` (ຫຼື `toggleResource`) ຫຍໍ້ກຸ່ມ. `zoomLevels` ລາຍຊື່ ID ມຸມມອງຈາກລະອຽດສຸດຫາຫຍາບສຸດສຳລັບ `zoomIn()` ແລະ `zoomOut()`. `resourceWindow` ແລະ `slotWindow` (ເປີດເຄິ່ງໜຶ່ງ) ຈັດວາງພຽງໜ້າຕ່າງດຽວ ແລະ ເປີດເຜີຍຈຳນວນທັງໝົດ, ເພື່ອໃຫ້ virtualizer ຂອງແອັບສາມາດຂັບເຄື່ອນໄດ້; Chrono ບໍ່ມີ virtualizer. ເຫດການທີ່ບໍ່ມີ `resourceId` ຈະບໍ່ສະແດງໃນມຸມມອງຊັບພະຍາກອນ. ຍັງບໍ່ມີເທື່ອ: ການລາກລະຫວ່າງຊັບພະຍາກອນ, ຊົ່ວໂມງເຮັດວຽກຕໍ່ຊັບພະຍາກອນ, `scrollToTime` ແລະ ການນຳທາງດ້ວຍປຸ່ມລູກສອນຂອງ treegrid.

## Date

ຫ້າຄອມໂພເນັນອິດສະຫຼະ, ບໍ່ມີສະໄຕລ໌: `DateInput`, `DatePanel`, `DateRangeInput`, `DateRangePanel` ແລະ `MultiDatePanel`. ພວກມັນເຮັດວຽກໄດ້ດ້ວຍຕົນເອງ, ຮ່ວມກັນຜ່ານຄ່າທີ່ໃຊ້ຮ່ວມກັນ, ແລະ ພາຍໃນ popup ໃດກໍໄດ້ທີ່ທ່ານເລືອກ. Chrono ບໍ່ມີ popup: ການເປີດ, ການຈັດຕຳແໜ່ງ ແລະ ການປິດເປັນໜ້າທີ່ຂອງແອັບທ່ານ.

### Date quick start

ໃຊ້ຄ່າດຽວຮ່ວມກັນລະຫວ່າງຊ່ອງພິມ ແລະ ແຜງ. ການພິມຈະຍ້າຍແຜງ; ການເລືອກມື້ຈະຕື່ມໃສ່ຊ່ອງພິມ.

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

ທຸກສ່ວນເປັນທາງເລືອກ. ແຜງ ຫຼື ຊ່ອງປ້ອນຂໍ້ມູນທີ່ render ໂດຍບໍ່ມີ children ຈະແຕ້ມຮູບແບບເລີ່ມຕົ້ນ; ປະກອບສ່ວນຕ່າງໆເຂົ້າກັນເພື່ອຮູບແບບຂອງທ່ານເອງ.

| Part | Default element | Notes |
| --- | --- | --- |
| `DateInput` | `div` | ກຸ່ມຂອງ segment, ຫຼື ຊ່ອງຂໍ້ຄວາມດ້ວຍ `mode="text"` |
| `DateInputSegment, DateInputLiteral` | `span` | ໜຶ່ງສ່ວນ (spinbutton) ແລະ ຕົວຂັ້ນ |
| `DateInputTextField, DateInputClearButton` | `input, button` | ຊ່ອງໂໝດຂໍ້ຄວາມ ແລະ ປຸ່ມລ້າງ |
| `DateRangeInput, DateRangeInputStart, DateRangeInputEnd` | `div` | ສອງຊ່ອງໃນໜຶ່ງກຸ່ມ |
| `DatePanel, DateRangePanel, MultiDatePanel` | `div` | ຮາກຂອງແຜງທັງສາມ; ຊ່ວງສະແດງສອງເດືອນ |
| `DatePanelTitle, DatePanelLevelButton` | `h2, button` | ຫົວຂໍ້, ແລະ ຫົວຂໍ້ເປັນປຸ່ມປ່ຽນລະດັບ |
| `DatePanelPrevButton, DatePanelNextButton, DatePanelTodayButton` | `button` | ການປ່ຽນໜ້າ ແລະ ມື້ນີ້ |
| `DatePanelGrid, DatePanelWeekdayHeader, DatePanelWeekNumber, DatePanelCell` | `table, th, td` | ຕາຕະລາງຂອງລະດັບປັດຈຸບັນ |

### Change and commit

`onValueChange` ເອີ້ນໃຊ້ໃນທຸກການປ່ຽນແປງ, ລວມທັງຊ່ວງທີ່ຍັງບໍ່ສົມບູນ. `onValueCommit` ເອີ້ນໃຊ້ເມື່ອການເລືອກສຳເລັດ: ເລືອກມື້ແລ້ວ, ຊ່ວງມີທັງສອງດ້ານ, ຫຼື ຄ່າທີ່ພິມຖືກຕ້ອງເມື່ອ blur ຫຼື Enter. ປິດ popup ຂອງທ່ານເມື່ອ commit. ການເລືອກຫຼາຍມື້ບໍ່ເຄີຍ commit ດ້ວຍຕົວມັນເອງ; ໃຫ້ເອີ້ນ `commit()`.

### Date keyboard

ປຸ່ມລູກສອນ, Home/End ແລະ PageUp/PageDown ຍ້າຍ focus. Enter ຫຼື Space ເລືອກ (ສະຫຼັບໃນແຜງຫຼາຍມື້; Shift+Enter ເພີ່ມຊ່ວງຈາກມື້ສຸດທ້າຍ). Ctrl ຫຼື Cmd ກັບ ArrowUp ຂຶ້ນໜຶ່ງລະດັບ (ມື້, ເດືອນ, ປີ). Escape ຍົກເລີກຮ່າງຊ່ວງ ແລະ ນອກນັ້ນຈະປ່ອຍໄວ້ເພື່ອໃຫ້ popup ຂອງທ່ານປິດໄດ້. ໃນຊ່ອງປ້ອນຂໍ້ມູນ, ຕົວເລກຈະພິມ ແລະ ເລື່ອນໄປຂ້າງໜ້າ, ArrowUp ແລະ ArrowDown ເພີ່ມ/ຫຼຸດແບບວົນຮອບ, Backspace ລຶບສ່ວນໜຶ່ງ ແລະ ArrowLeft ແລະ ArrowRight ຍ້າຍລະຫວ່າງສ່ວນຕ່າງໆ (ສະຫຼັບກັນໃນພາສາຂວາຫາຊ້າຍ).

### Forms and validity

ຕັ້ງ `name` ແລ້ວ root ຈະ render input ທີ່ເຊື່ອງໄວ້ພ້ອມຄ່າ ISO (`2026-11-17`). ຊ່ວງໃຊ້ `name-start` ແລະ `name-end` (ຫຼື `startName` ແລະ `endName`); ແຜງຫຼາຍມື້ບໍ່ແມ່ນ field. ການ reset ຟອມຈະຄືນຄ່າ `defaultValue`. ຂໍ້ມູນທີ່ບໍ່ຖືກຕ້ອງຈະຮັກສາສິ່ງທີ່ພິມໄວ້ ແລະ ລາຍງານ `validity` (`empty`, `incomplete`, `invalid-date`, `before-min`, `after-max`, `disabled`, `unavailable`, `valid`) ເປັນ `aria-invalid` ແລະ `data-invalid`; ຂໍ້ຄວາມຜິດພາດເປັນຂອງທ່ານ.

### Range presets

`getPresetRange(preset, { today, weekStartsOn, fiscalYearStartMonth })` ສົ່ງຄືນຊ່ວງລວມທັງສອງດ້ານຂອງ `today`, `yesterday`, `last7Days`, `last30Days`, `thisWeek`, `lastWeek`, `thisMonth`, `lastMonth`, `thisQuarter`, `lastQuarter`, `yearToDate`, `thisYear`, `lastYear` ຫຼື ແບບກຳນົດເອງ `{ unit, amount, align }`. `matchPreset` ບອກວ່າ preset ໃດເທົ່າກັບຄ່າປັດຈຸບັນ, ສຳລັບ `aria-pressed` ໃນປຸ່ມຂອງທ່ານເອງ. Preset ແມ່ນ helper ບໍລິສຸດ: ປຸ່ມແມ່ນຂອງທ່ານ.

### Popup recipes

ວາງແຜງໃນ popup library ໃດກໍໄດ້: ຕັ້ງ `autoFocus` ເພື່ອໃຫ້ focus ຍ້າຍເຂົ້າໄປໃນແຜງ (ມັນປິດໄວ້ໂດຍຄ່າເລີ່ມຕົ້ນເພື່ອບໍ່ໃຫ້ແຜງແບບ inline ດຶງ focus), ປິດເມື່ອ `onValueCommit` ແລະ ໃຫ້ popup ຄືນ focus. ແຜງບໍ່ເຄີຍຢຸດ Escape ເວັ້ນເສຍແຕ່ຫາກໍຍົກເລີກຮ່າງຊ່ວງ. ປະເພດພື້ນຖານ `DateInput` ຖືກ export ໂດຍ adapter ເປັນ `DateInputValue`, ເພາະວ່າ `DateInput` ຕອນນີ້ເປັນຄອມໂພເນັນແລ້ວ.

## Time

ສີ່ຄອມໂພເນັນອິດສະຫຼະ, ບໍ່ມີສະໄຕລ໌ ໂດຍບໍ່ມີວັນທີ ແລະ ບໍ່ມີເຂດເວລາ: `TimeInput`, `TimePanel`, `TimeRangeInput` ແລະ `TimeRangePanel`. ເໝາະສຳລັບເວລາເປີດບໍລິການ, ຊົ່ວໂມງເຮັດວຽກ, ຕາຕະລາງປະຈຳວັນ ແລະ ຊ່ອງນັດໝາຍ. ເຊັ່ນດຽວກັບຄອມໂພເນັນ Date, ພວກມັນບໍ່ມີ popup ຂອງຕົນເອງ.

### Time quick start

ໃຊ້ຄ່າດຽວຮ່ວມກັນລະຫວ່າງຊ່ອງແບບແບ່ງສ່ວນ ແລະ ແຜງ. ການພິມຈະຍ້າຍແຜງ; ການເລືອກຕົວເລືອກຈະຕື່ມໃສ່ຊ່ອງ.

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

ທຸກສ່ວນເປັນທາງເລືອກ. ແຜງທີ່ render ໂດຍບໍ່ມີ children ຈະແຕ້ມຮູບແບບເລີ່ມຕົ້ນ.

| Part | Default element | Notes |
| --- | --- | --- |
| `TimeInput` | `div` | ກຸ່ມຂອງ segment, ຫຼື ຊ່ອງຂໍ້ຄວາມດ້ວຍ `mode="text"` |
| `TimeInputSegment, TimeInputLiteral` | `span` | ໜຶ່ງສ່ວນ (spinbutton) ແລະ ຕົວຂັ້ນ |
| `TimeInputTextField, TimeInputClearButton` | `input, button` | ຊ່ອງໂໝດຂໍ້ຄວາມ ແລະ ປຸ່ມລ້າງ |
| `TimeRangeInput, TimeRangeInputStart, TimeRangeInputEnd` | `div` | ສອງຊ່ອງໃນໜຶ່ງກຸ່ມ |
| `TimePanel, TimeRangePanel` | `div` | ທັງສອງຮູບແບບ; ຊ່ວງແມ່ນລາຍການໂດຍຄ່າເລີ່ມຕົ້ນ |
| `TimePanelColumn` | `div` | ຮູບແບບຖັນ: ໜຶ່ງ listbox ຕໍ່ສ່ວນ |
| `TimePanelList, TimePanelGroup, TimePanelGroupLabel` | `div` | ຮູບແບບລາຍການ ແລະ ກຸ່ມຂອງມັນ |
| `TimePanelOption` | `div` | ໜຶ່ງເວລາ ຫຼື ຊ່ອງ; ເນື້ອຫາກຳນົດເອງສາມາດອ່ານ `slot.data` |
| `TimeRangePanelStart, TimeRangePanelEnd` | `div` | ຮູບແບບຖັນຂອງຊ່ວງ: ໜຶ່ງຊຸດຖັນຕໍ່ດ້ານ |

### Layouts and slots

`layout="columns"` ສະແດງໜຶ່ງ listbox ຕໍ່ສ່ວນ (ຊົ່ວໂມງ, ນາທີ, ວິນາທີ, ຊ່ວງມື້). `layout="list"` ສະແດງໜຶ່ງ listbox ຂອງເວລາທຸກໆ `step`, ຫຼື ຂອງຊ່ອງດ້ວຍ `slotDuration` ຫຼື array `slots` ທີ່ຊັດເຈນ (`{ start, end?, available?, data? }`). `data` ຂອງຊ່ອງເປັນຂອງທ່ານ: ອ່ານມັນຈາກເນື້ອຫາຕົວເລືອກ. `groupBy` ຮັບ `"hour"`, `"dayPeriod"` (ປ້າຍຊື່ຈາກ `Intl`) ຫຼື ຟັງຊັນຂອງທ່ານເອງ. `granularity` ແມ່ນ `hour`, `minute` ຫຼື `second`, `hourCycle` ແມ່ນ `h12` ຫຼື `h23` (ຄ່າເລີ່ມຕົ້ນຈາກ locale) ແລະ `step` ຕັ້ງຊ່ວງນາທີ ຫຼື ວິນາທີ. ຊົ່ວໂມງ ຫຼື ຕົວເລືອກທີ່ບໍ່ໄດ້ຮັບອະນຸຍາດຍັງຄົງ focus ໄດ້ ແຕ່ບໍ່ສາມາດເລືອກໄດ້.

### Overnight ranges

ຊ່ວງເວລາແມ່ນເປີດເຄິ່ງໜຶ່ງ `[start, end)`. ດ້ວຍ `allowOvernight`, `end` ກ່ອນ `start` ໝາຍເຖິງມື້ຕໍ່ມາ (`23:00` ຫາ `02:00`, `duration` 180 ນາທີ, `crossesMidnight` true). `09:00` ຫາ `09:00` ແມ່ນ `end-before-start` ສະເໝີ. `minDuration` ແລະ `maxDuration` (ນາທີ) ໝາຍຕົວເລືອກທີ່ຈະລະເມີດພວກມັນດ້ວຍ `data-range-blocked`. ໃນລາຍການ, ສອງການເລືອກສ້າງເປັນໜຶ່ງຊ່ວງ: ດ້ວຍ `slotDuration` ຈຸດສິ້ນສຸດແມ່ນຈຸດສິ້ນສຸດຂອງຊ່ອງທີ່ເລືອກ.

### Time keyboard

ແຜງແມ່ນໜຶ່ງຈຸດຢຸດ Tab. ໃນຖັນ, ລູກສອນຊ້າຍ ແລະ ຂວາປ່ຽນຖັນ, ລູກສອນຂຶ້ນ ແລະ ລົງຍ້າຍພາຍໃນຖັນ, Home ແລະ End ໂດດໄປຫາສົ້ນສຸດ, PageUp ແລະ PageDown ຍ້າຍ 3 ຊົ່ວໂມງ ຫຼື 15 ນາທີ, ຕົວເລກພິມລ່ວງໜ້າ (`1` ແລ້ວ `5` focus 15) ແລະ Enter ຫຼື Space ເລືອກ. ໃນລາຍການ, ລູກສອນຂຶ້ນ ແລະ ລົງ, Home, End, PageUp ແລະ PageDown ຍ້າຍ ແລະ ຕົວເລກພິມລ່ວງໜ້າ. Escape ພຽງແຕ່ຍົກເລີກຮ່າງຊ່ວງ. ໃນຊ່ອງປ້ອນຂໍ້ມູນ, ຕົວເລກພິມ ແລະ ເລື່ອນໄປຂ້າງໜ້າ, ArrowUp ແລະ ArrowDown ເພີ່ມ/ຫຼຸດຕາມ `step` ແບບວົນຮອບ, ແລະ ການພິມ `a` ຫຼື `p` (ຕົວອັກສອນທຳອິດຂອງປ້າຍຊື່ທີ່ແປແລ້ວ) ຕັ້ງຊ່ວງມື້.

### Time forms and validity

ຕັ້ງ `name` ແລ້ວ root ຈະ render input ທີ່ເຊື່ອງໄວ້ພ້ອມ `09:30` (`09:30:15` ດ້ວຍ `granularity="second"`); ຊ່ວງໃຊ້ `name-start` ແລະ `name-end`. ຄ່າທີ່ພິມບໍ່ເຄີຍຖືກຂຽນທັບ: ຄ່າທີ່ບໍ່ຢູ່ໃນ `step` ຈະຖືກຮັກສາໄວ້ ແລະ ລາຍງານເປັນ `validity: "off-step"` (ມີ `snapTime` ຖ້າທ່ານຕ້ອງການປັບໃຫ້ກົງເມື່ອ blur). ສະຖານະອື່ນໆແມ່ນ `empty`, `incomplete`, `before-min`, `after-max`, `disabled`, `unavailable`, `valid`, ບວກກັບ `end-before-start`, `too-short` ແລະ `too-long` ສຳລັບຊ່ວງ. ໃນໂໝດຂໍ້ຄວາມ `9`, `930`, `9:30`, `9.30`, `9h30`, `21:30`, `9:30 pm` ແລະ `9 PM` ທັງໝົດສາມາດແຍກໄດ້.

### Time popup recipes

ວາງແຜງໃນ popup library ໃດກໍໄດ້ຄືກັບແຜງ Date: ຕັ້ງ `autoFocus` ພາຍໃນ popup, ປິດເມື່ອ `onValueCommit` (ຖັນສຸດທ້າຍຂອງຊຸດສິ້ນສຸດສຳລັບຊ່ວງໃນຖັນ) ແລະ ໃຫ້ popup ຄືນ focus. ປະເພດພື້ນຖານ `TimeInput` ຖືກ export ໂດຍ adapter ເປັນ `TimeInputValue`, ເພາະວ່າ `TimeInput` ຕອນນີ້ເປັນຄອມໂພເນັນແລ້ວ. `BookingSlot` ແມ່ນປະເພດຊ່ອງ (`TimeSlot` ພື້ນຖານແມ່ນຊ່ອງແກນເວລາຂອງ Calendar).

## DateTime

ສີ່ຄອມໂພເນັນທີ່ປະກອບ Date ແລະ Time: `DateTimeInput`, `DateTimePanel`, `DateTimeRangeInput` ແລະ `DateTimeRangePanel`. ພວກມັນໃຊ້ controller ແລະ ສ່ວນຕ່າງໆຂອງ Date ແລະ Time ຄືນໃໝ່ ແລະ ເພີ່ມສະເພາະສິ່ງທີ່ຕ້ອງການທັງສອງ: ຂອບເຂດຂ້າມສ່ວນ, ເຂດເວລາ ແລະ ເວລາອອມແສງ (DST). ບໍ່ມີ popup ແລະ ບໍ່ມີຕົວເລືອກເຂດເວລາ; ການເລືອກເຂດແມ່ນ UI ຂອງທ່ານ.

### DateTime quick start

ຊ່ອງ ແລະ ແຜງໃຊ້ຄ່າດຽວຮ່ວມກັນ. ເຂດເວລາເຮັດໃຫ້ຄ່າເປັນ `ZonedDateTime`; ຖ້າບໍ່ມີຈະເປັນ `PlainDateTime` ຕາມໂມງຝາທຳມະດາ.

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

Container ໃຫ້ context ຂອງ Date ແລະ Time; ຕາຕະລາງ, ຊ່ອງ, ຖັນ ແລະ ຕົວເລືອກພາຍໃນແມ່ນສ່ວນຕ່າງໆທີ່ທ່ານນຳເຂົ້າຈາກ `/date` ແລະ `/time`. `DateTimePanel` ເປົ່າຈະແຕ້ມຮູບແບບເລີ່ມຕົ້ນ.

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

`timeZone` ແມ່ນເຂດທີ່ຜູ້ໃຊ້ເຫັນ ແລະ ແກ້ໄຂ. `valueTimeZone` (ເຊັ່ນ `"UTC"`) ແມ່ນເຂດຂອງຄ່າທີ່ສົ່ງອອກ: ຊ່ວງເວລາດຽວກັນ, ເກັບໄວ້ໃນແບບຂອງທ່ານ. `disambiguation` (`compatible`, `earlier`, `later`, `reject`) ຕັດສິນເວລາຕາມໂມງຝາທີ່ຕົກຢູ່ໃນຊ່ອງຫວ່າງ ຫຼື ການທັບຊ້ອນຂອງເວລາອອມແສງ. ເວລາໃນຊ່ອງຫວ່າງຈະຮັກສາເວລາທີ່ພິມໄວ້ເທິງໜ້າຈໍ ແລະ ຕັ້ງ `data-adjusted`; ດ້ວຍ `reject` ສະຖານະແມ່ນ `nonexistent-time`. `getDayInstants` ລາຍຊື່ຊ່ວງເວລາຈິງຂອງໜຶ່ງມື້ (ຊົ່ວໂມງທີ່ຊ້ຳກັນຈະປາກົດສອງຄັ້ງພ້ອມ offset ຂອງມັນ), ແລະ `resolveWall` ສະແດງໃຫ້ເຫັນວ່າເວລາຕາມໂມງຝາໜຶ່ງຖືກແກ້ໄຂແນວໃດ.

### Limits, default time and commit

`min` ແລະ `max` ຮັບ date-time: ມື້ທີ່ຢູ່ນອກພວກມັນຈະຖືກປິດໃຊ້ງານ ແລະ, ໃນມື້ຂອບເຂດ, ເວລາກ່ອນ `min` ຫຼື ຫຼັງ `max` ຈະຖືກປິດໃຊ້ງານ. `disablePast` ເຮັດໃຫ້ `min` ເປັນເວລາປັດຈຸບັນໃນ `timeZone` (`now` ສາມາດສົ່ງເຂົ້າໄດ້). `isTimeDisabled(time, date)` ໄດ້ຮັບວັນທີທີ່ເລືອກ. `defaultTime` ຕື່ມເວລາເມື່ອເລືອກວັນທີກ່ອນ, ດັ່ງນັ້ນຄ່າຈຶ່ງສົມບູນທັນທີ. ການເລືອກວັນທີໃໝ່ຈະຮັກສາເວລາໄວ້; ຖ້າມັນຖືກປິດໃຊ້ງານຄ່າຈະກາຍເປັນ `null` ແລະ ຕົວເລືອກຈະຖືກໝາຍ. `onValueCommit` ເອີ້ນໃຊ້ເມື່ອສ່ວນເວລາ commit, ບໍ່ເຄີຍເມື່ອເລືອກວັນທີ. ຊ່ວງຈະ commit ເມື່ອເວລາສິ້ນສຸດ commit; `minDuration` ແລະ `maxDuration` (ນາທີ) ປິດໃຊ້ງານເວລາສິ້ນສຸດທີ່ຈະລະເມີດພວກມັນ.

### DateTime forms and text mode

ຕັ້ງ `name` ແລ້ວ root ຈະ render input ທີ່ເຊື່ອງໄວ້: ຄ່າ ISO ພ້ອມ offset ສຳລັບຄ່າທີ່ມີເຂດເວລາ (`2026-11-17T09:30:00+07:00`), ນອກນັ້ນແມ່ນ `2026-11-17T09:30`. `formValue(value)` ແທນທີ່ມັນ (ເຊັ່ນ ເພື່ອສົ່ງ UTC). ຊ່ວງໃຊ້ `name-start` ແລະ `name-end`. ໃນໂໝດແບ່ງສ່ວນ, ສ່ວນວັນທີ ແລະ ເວລາແມ່ນໜຶ່ງຈຸດຢຸດ Tab; ໃນໂໝດຂໍ້ຄວາມມີສອງຊ່ອງ native ທີ່ມີປ້າຍກຳກັບ, ແຕ່ລະອັນແຍກດ້ວຍຕົນເອງ, ແລະ ການວາງວັນທີ-ເວລາເຕັມເຊັ່ນ `2026-11-17T09:30` ຫຼື `17/11/2026 9:30` ຈະຕື່ມທັງສອງ.

### Which component do I need?

ເລືອກຄອມໂພເນັນທີ່ນ້ອຍທີ່ສຸດທີ່ເກັບຄ່າຂອງທ່ານໄດ້. `DateTimeInputValue` ແມ່ນປະເພດພື້ນຖານ `DateTimeInput` (ຕອນນີ້ມີຄອມໂພເນັນຊື່ນັ້ນແລ້ວ).

| I need | Use |
| --- | --- |
| ໜຶ່ງມື້ | `DateInput`, `DatePanel` (`/date`) |
| ຊ່ວງຂອງມື້ ຫຼື ຫຼາຍມື້ | `DateRangeInput`, `DateRangePanel`, `MultiDatePanel` (`/date`) |
| ເວລາຂອງມື້ ຫຼື ຊ່ອງເວລາ | `TimeInput`, `TimePanel` (`/time`) |
| ເວລາເປີດບໍລິການ ຫຼື ກະເຮັດວຽກ | `TimeRangeInput`, `TimeRangePanel` (`/time`) |
| ຊ່ວງເວລາ, ພ້ອມເຂດເວລາ | `DateTimeInput`, `DateTimePanel` (`/datetime`) |
| ການຈອງຈາກຊ່ວງເວລາໜຶ່ງຫາອີກຊ່ວງເວລາໜຶ່ງ | `DateTimeRangeInput`, `DateTimeRangePanel` (`/datetime`) |
| ມຸມມອງຂອງມື້ພ້ອມເຫດການ | `Calendar`, `MiniCalendar` (`/calendar`) |

## Availability

ອະທິບາຍຄວາມພ້ອມໃຫ້ບໍລິການຄັ້ງດຽວ ແລະ ສົ່ງເປັນ `availability`; Chrono ຈະທາສີເວລາປິດໃນ calendar ແລະ ບລັອກເວລາດຽວກັນໃນທຸກຕົວເລືອກ. `blocked` ຊະນະ `open`, ກົດລະບຽບເຮັດວຽກໃນ `timeZone` ຂອງ spec, ແລະ `leadTime`, `cutoffTime` ແລະ `bookingWindow` ຈຳກັດວ່າການເລືອກສາມາດເລີ່ມໄດ້ໄວສຸດ ແລະ ໄກສຸດເທົ່າໃດ.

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
| `availability` | Calendar ແລະ ທຸກສ່ວນ date, time ແລະ datetime | spec, ໂມເດວທີ່ compile ແລ້ວ, ຫຼື ຟັງຊັນຂອງ drag context. |
| `backgrounds` | Calendar | `"unavailable"` (ຄ່າເລີ່ມຕົ້ນ), `"available"`, `"both"` ຫຼື `false`. |
| `availabilityBlocksInteraction` | Calendar | ຄ່າເລີ່ມຕົ້ນ `true`; ການເລືອກ ແລະ ການຍ້າຍຜ່ານເວລາປິດແມ່ນບໍ່ຖືກຕ້ອງ. |
| `getResourceAvailability` | Calendar | ຊົ່ວໂມງຕໍ່ຊັບພະຍາກອນ, ສຳລັບມຸມມອງຊັບພະຍາກອນ. |
| `getAvailabilityLabel` | Calendar | ຂໍ້ຄວາມສຳລັບກົດທີ່ຖືກບລັອກ (`reason` ຂອງກົດທຳອິດໂດຍຄ່າເລີ່ມຕົ້ນ). |

Chrono ສະເໜີ; ແອັບຕັດສິນໃຈ. ຄວາມພ້ອມໃຫ້ບໍລິການຈິງ (ຫ້ອງ, ພະນັກງານ, ສະຕັອກ) ຢູ່ໃນຊັ້ນຂໍ້ມູນຂອງທ່ານ. ຊ່ອງເດືອນໄດ້ຮັບ `data-unavailable` ແລະ `data-partially-available`; ຊິ້ນສ່ວນພື້ນຫຼັງແມ່ນ `aria-hidden` ແລະ ມີ `data-status`, `data-rule-id` ແລະ ຕຳແໜ່ງ `--chrono-background-*`.

## Messages

ທຸກຊື່ການເຂົ້າເຖິງ ແລະ ຄຳສະຖານະແມ່ນ message. ສົ່ງ `messages` ພ້ອມ key ໃດກໍໄດ້ເຫຼົ່ານີ້ເພື່ອຂຽນທັບພວກມັນ (key ອື່ນໆຮັກສາຄ່າເລີ່ມຕົ້ນພາສາອັງກິດ). ຄ່າທີ່ມີ placeholder `{name}` ຕ້ອງຮັກສາພວກມັນໄວ້.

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
| `data-chrono-calendar` | root | ໝາຍຮາກຂອງ calendar. `data-view` ແລະ `data-layout` ມີມຸມມອງ ແລະ ຮູບແບບທີ່ກຳລັງໃຊ້. |
| `data-today` | cells, headers | ມື້ນີ້ແມ່ນມື້ນີ້. `aria-current="date"` ຖືກຕັ້ງໄວ້ເຊັ່ນກັນ. |
| `data-selected`, `data-highlighted` | cells, headers | ຕັ້ງຈາກ `selectedDate` ແລະ `highlightedDates`. |
| `data-outside-month`, `data-weekend`, `data-hidden` | cells | ມື້ຢູ່ນອກເດືອນທີ່ສະແດງ, ໃນທ້າຍອາທິດ, ຫຼື ຖືກເຊື່ອງຜ່ານ `hiddenDays`. |
| `data-focused` | cells, headers | ມື້ roving-tabindex. ຈັດສະໄຕລ໌ `:focus-visible` ສຳລັບວົງ focus ແປ້ນພິມ. |
| `data-disabled` | cells, nav buttons | ຢູ່ນອກ `min` ແລະ `max`, ຫຼື ການນຳທາງບໍ່ສາມາດໄປຕໍ່ໄດ້. `aria-disabled` ຖືກຕັ້ງໄວ້ເຊັ່ນກັນ. |
| `data-marked`, `data-in-range` | Mini Calendar cells | ຈາກ `isMarked`, ແລະ ຢູ່ໃນຊ່ວງທີ່ເບິ່ງເຫັນທີ່ຊິ້ງໄວ້. |
| `data-slot-start`, `data-working-hours` | time grid slots | ເວລາເລີ່ມຕົ້ນຂອງຊ່ອງ, ແລະ ມັນຢູ່ໃນຊົ່ວໂມງເຮັດວຽກຫຼືບໍ່. |
| `data-chrono-key` | cells, headers | ວັນທີ ISO ຂອງຊ່ອງ. ເປັນປະໂຫຍດສຳລັບການທົດສອບ ແລະ delegated listeners. |

## Compatibility

**Public API** (ຕັ້ງແຕ່ 1.0) ແມ່ນທຸກ export ຂອງ adapter entry, props ແລະ events ຂອງຄອມໂພເນັນ, attribute `data-*` ແລະ ARIA roles ທີ່ມີໃນເອກະສານ, ທຸກ custom property `--chrono-*`, ພຶດຕິກຳແປ້ນພິມທີ່ມີໃນເອກະສານ ແລະ ປະເພດຄ່າ. Breaking changes ຈະອອກໃນເວີຊັນ major ເທົ່ານັ້ນ, ແລະ ການປ່ຽນຊື່ ຫຼື ລຶບ attribute `data-*` ຫຼື custom property ຖືວ່າເປັນ breaking change. ການຍົກເລີກຈະປະກາດໃນເວີຊັນ minor ພ້ອມຄຳເຕືອນໃນໂໝດພັດທະນາ ແລະ ບັນທຶກໃນ README, ແລະ ລຶບອອກໃນເວີຊັນ major ຖັດໄປເປັນຢ່າງໄວທີ່ສຸດ. ໂຄດພາຍໃນຂອງ core, `src/shared/`, ໂຄງສ້າງໄຟລ໌ພາຍໃນ `dist` ແລະ ຂໍ້ຄວາມທີ່ແນ່ນອນຂອງຄຳເຕືອນໃນໂໝດພັດທະນາບໍ່ແມ່ນ public.

**ສະພາບແວດລ້ອມທີ່ຮອງຮັບ:** ສອງເວີຊັນຫຼ້າສຸດຂອງ Chrome, Edge, Firefox ແລະ Safari, ບວກກັບ iOS Safari ແລະ Android Chrome ປັດຈຸບັນ. React 18 ແລະ 19, Vue 3.5 ຂຶ້ນໄປ, Svelte 5.

## Agent Skill

[Chrono Vue skill](https://github.com/zealakit/chrono/blob/main/skills/chrono-vue.md) ກວມເອົາຂັ້ນຕອນການເຊື່ອມຕໍ່ສຳລັບ agent.

## License

MIT © Zealakit

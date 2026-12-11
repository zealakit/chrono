# @zealakit/chrono

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Kernel calendar ແລະ date/time ແບບ headless ທີ່ບໍ່ຂຶ້ນກັບ framework ສຳລັບ Zealakit Chrono. ຕິດຕັ້ງແຍກເພື່ອໃຊ້ແບບ headless ຫຼື ໃຊ້ຮ່ວມກັບອະແດັບເຕີຂອງ framework (`@zealakit/chrono-react`, `@zealakit/chrono-vue`, `@zealakit/chrono-svelte`, `@zealakit/chrono-vanilla`).

Core ບໍ່ render ຫຍັງ, ບໍ່ມີ CSS ແລະ ບໍ່ມີ runtime dependency.

> **Note**
> Chrono ແມ່ນຊຸດ headless ທີ່ເນັ້ນໃສ່ມຸມມອງ Calendar ແລະ ໃນເວີຊັນຕໍ່ໄປຈະມີອົງປະກອບ Date, Time ແລະ DateTime. ມັນບໍ່ມີ CSS ແລະ ບໍ່ render markup ທີ່ມີ style, ດັ່ງນັ້ນທ່ານຈຶ່ງຄວບຄຸມຮູບລັກສະນະໄດ້ເຕັມທີ່. ເວີຊັນ 0.2.0 ມີມຸມມອງ Calendar ແລະ Mini Calendar. ເຫດການ, input ແລະ panel ສຳລັບວັນທີ/ເວລາຍັງບໍ່ທັນໄດ້ສ້າງເທື່ອ.
>
> Chrono ບໍ່ແມ່ນ UI library ຫຼື design system ຄົບຊຸດ, ແລະ ບໍ່ມີໂຄດ popup, overlay ຫຼື ການຈັດຕຳແໜ່ງ. ວາງ panel ຂອງມັນໄວ້ໃນ popup ຂອງທ່ານເອງເມື່ອຕ້ອງການ.

## Install

```bash
pnpm add @zealakit/chrono @zealakit/ui-engine
```

Core ມີ peer dependency ກັບ `@zealakit/ui-engine` (`^1.0.0-beta.3`).

## Public API

Core ເປີດໃຫ້ໃຊ້ entry `.` (re-export ທຸກໂດເມນ), `./foundation` ແລະ `./calendar`. ໂດເມນ Calendar import ສະເພາະ foundation ເທົ່ານັ້ນ. ອະແດັບເຕີ import subpath ທີ່ກົງກັນ.

| Module | Folder | Contents |
| --- | --- | --- |
| `values` | `foundation/values/` | `PlainDate`, `PlainTime`, `PlainDateTime`, `ZonedDateTime`; ການຄຳນວນ epoch-day, ບວກລົບ, ຂອບເຂດ, ການປຽບທຽບ, ISO 8601, ການແປງ `Date`, `today()` ແລະ `nowZoned()`. |
| `locale` | `foundation/locale/` | Wrapper ຂອງ `Intl`: ຂໍ້ມູນອາທິດພ້ອມຕາຕະລາງສຳຮອງ CLDR, ຊື່ເດືອນ ແລະ ມື້, ຮອບຊົ່ວໂມງ, ທິດທາງຂໍ້ຄວາມ, ການຈັດຮູບແບບ, ລຳດັບສ່ວນວັນທີ. |
| `constraints` | `foundation/constraints/` | `getDateStatus`, `getTimeStatus`, `snapTime`, `checkDateRange`, `checkTimeRange`, `createAvailability`. |
| `ranges` | `foundation/ranges/` | ຊ່ວງວັນທີປິດສອງດ້ານ, ຊ່ວງເຄິ່ງເປີດ, `splitIntervalByDay`. |
| `grid` | `foundation/grid/` | `getMonthGrid`, `getMonths`, `getYearGrid`, `getDecadeGrid`, `getWeekdayHeaders`, `getTimeAxis`. |
| `a11y` | `foundation/a11y/` | `nextFocusedDate` ບໍລິສຸດ, ປ້າຍວັນທີ ແລະ ເວລາ, ຂໍ້ຄວາມພາສາອັງກິດເລີ່ມຕົ້ນ. |
| `store` | `foundation/store/` | `createStore`, `createControllable`, `getGlobalState`, `isBrowser`. |
| `calendar` | `calendar/` | ນິຍາມມຸມມອງ, ຟັງຊັນຊ່ວງ, ການນຳທາງ ແລະ ຫົວຂໍ້, ການຈັດວາງເດືອນ, ຕາຕະລາງເວລາ, ລາຍການ ແລະ Mini Calendar, `createCalendarController`, `createMiniCalendarController`. |

## Conventions

- ເດືອນເລີ່ມຈາກ 1 ແລະ ວັນຈັນແມ່ນ 1. ກົດລະບຽບອາທິດມາຈາກ `Intl` ພ້ອມຕົວສຳຮອງໃນຕົວ.
- ຄ່າແມ່ນ plain object ທີ່ຖືກແຊ່ແຂງ ຈັດການດ້ວຍຟັງຊັນອິດສະຫຼະ. ບໍ່ມີ class.
- ຊ່ວງວັນທີແມ່ນປິດສອງດ້ານ. ຊ່ວງວັນທີ-ເວລາແມ່ນເຄິ່ງເປີດ.
- ບໍ່ມີຟັງຊັນໃດໃນ `values/` ໃຊ້ເຂດເວລາຂອງເຄື່ອງໂຮສ. ໃຫ້ສົ່ງ `timeZone`, `now` ແລະ `locale` ຢ່າງຊັດເຈນ, ໂດຍສະເພາະສຳລັບ SSR.
- ມີສະເພາະຄຳສະຖານະພາສາອັງກິດ (`today`, `selected`, ...). ແອັບແປໂດຍການສົ່ງ `messages`.
- `pnpm check:domains` ບັງຄັບວ່າໂຟນເດີໃດສາມາດ import ໂຟນເດີໃດໄດ້. ຊຸດທົດສອບຂອງ core ຈະຣັນໜຶ່ງຄັ້ງຕໍ່ເຂດເວລາ ແລະ ຕ້ອງການ ICU ຄົບຊຸດ.

## License

MIT © Zealakit

# @zealakit/chrono-picker-vanilla

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Picker ວັນທີ, ເວລາ ແລະ ວັນທີ-ເວລາ (ພ້ອມແບບຊ່ວງ) ສຳເລັດຮູບສຳລັບ plain DOM: ປະກອບ input ຂອງ Chrono, popover ຂອງ Overlay ແລະ panel ຂອງ Chrono ໃຫ້ທ່ານແລ້ວ. ທ່ານເປັນເຈົ້າຂອງ styling ທັງໝົດ.

Picker ບໍ່ມີ CSS ແລະ ບໍ່ກຳນົດ style ການສະແດງຜົນ. ແຕ່ລະສ່ວນຈະ render element ແລະ class ຂອງທ່ານເອງ; ສະຖານະຖືກເປີດເຜີຍຜ່ານ attribute `data-*` ແລະ ARIA. ມັນສ້າງຈາກ public API ຂອງ Chrono ແລະ Overlay ເທົ່ານັ້ນ, ດັ່ງນັ້ນທ່ານຈຶ່ງສາມາດປະກອບແບບດຽວກັນເອງໄດ້ສະເໝີ.

ກ່ອນ 1.0: API ອາດປ່ຽນແປງລະຫວ່າງເວີຊັນ minor.

> **Note**
> ແພັກເກັດນີ້ແມ່ນທາງເລືອກ. ມັນປະສົມ `@zealakit/chrono-vanilla` ກັບ primitive floating ຂອງ engine; ບໍ່ຕ້ອງການ component ອື່ນຂອງ Chrono.
>
> Chrono ບໍ່ແມ່ນ UI library ຫຼື design system ຄົບຊຸດ. ສຳລັບ popup library ອື່ນ, ໃຫ້ປະກອບ input ແລະ panel ຂອງ Chrono ດ້ວຍຕົນເອງ.

## Install

```bash
pnpm add @zealakit/chrono @zealakit/chrono-vanilla @zealakit/chrono-picker-vanilla @zealakit/ui-engine
```

Peer dependencies: `@zealakit/chrono-vanilla` ແລະ `@zealakit/ui-engine`. ທັງສອງແມ່ນຈຳເປັນ; ແອັບເປັນຜູ້ເລືອກເວີຊັນ.

Picker ປະກາດ peer ຂອງ engine ເອງ; ມັນ import ສະເພາະ entry ສາທາລະນະຂອງ engine (`/floating`, `/position`) ແລະ ບໍ່ເຄີຍ import ແພັກເກັດ component ອື່ນ. Id ທີ່ສ້າງຂຶ້ນໃຊ້ຮູບແບບ `createId` ຂອງ engine (`zealakit-picker-N`).

## Picker

### Quick start

ວາງຊ່ອງປ້ອນ, ປຸ່ມກະຕຸ້ນ ແລະ popup ໄວ້ໃນ root ດຽວ. Root ເປັນເຈົ້າຂອງຄ່າ ແລະ ສະຖານະເປີດ; ສ່ວນຕ່າງໆອ່ານພວກມັນ.

```html
<div data-chrono-picker="date">
  <div id="check-in" data-chrono-date-input data-locale="en-US"></div>
  <button data-trigger type="button">Open</button>
  <div data-content hidden>
    <div data-chrono-date-panel data-chrono-for="check-in"></div>
  </div>
</div>
```

```ts
import { initPickers } from "@zealakit/chrono-picker-vanilla";

const stop = initPickers();
```

### Parts

ທຸກ picker ມີຫ້າສ່ວນດຽວກັນ, ພ້ອມ props ດຽວກັນກັບສ່ວນທີ່ມັນຫໍ່. ວັນທີ, ເວລາ ແລະ ວັນທີ-ເວລາ ແຕ່ລະອັນມີ picker ດ່ຽວ ແລະ ແບບຊ່ວງ.

| Part | Wraps | Notes |
| --- | --- | --- |
| `Root` | state | ຄ່າ ແລະ ສະຖານະເປີດ, ພ້ອມ option ທີ່ໃຊ້ຮ່ວມກັນລະຫວ່າງຊ່ອງປ້ອນ ແລະ panel (`locale`, `timeZone`, `min`, `max`, `disabled`, `readOnly`, `now`). |
| `Input` | input Chrono | ຊ່ອງປ້ອນ. `Alt+ArrowDown` ເປີດ popup; ການພິມບໍ່ເຄີຍເປີດ. |
| `Trigger` | trigger Overlay | ປຸ່ມທີ່ມີ `aria-haspopup="dialog"` ແລະ `aria-expanded`. |
| `Content` | popup Overlay | `role="dialog"` ທີ່ມີຊື່ເຂົ້າເຖິງໄດ້; ບັນຈຸ panel. |
| `Panel` | panel Chrono | ຮັບໂຟກັສເມື່ອເປີດ; ການເລືອກຈະ commit ແລະ ປິດ. |

`createDatePicker(host, options)` ແລະ ຫ້າຟັງຊັນຮ່ວມກຸ່ມ (`createDateRangePicker`, `createTimePicker`, ...) ສ້າງໜຶ່ງ picker ເທິງ markup ຂອງທ່ານ; `initPickers(root)` ອ່ານ `data-chrono-picker="date|date-range|time|time-range|datetime|datetime-range"`. ຕົວເລືອກແມ່ນ `placement`, `offset`, `alignOffset`, `portal`, `defaultOpen`, `onOpenChange` ແລະ `onValueCommit`; ຮູບແບບປະກາດອ່ານ `data-placement`, `data-offset`, `data-align-offset` ແລະ `data-portal`.

### Components

`DatePicker`, `DateRangePicker`, `TimePicker`, `TimeRangePicker`, `DateTimePicker` ແລະ `DateTimeRangePicker`.

### Root options

ຕົວເລືອກຄ່າສົ່ງຜ່ານໄປ Chrono ໂດຍບໍ່ປ່ຽນແປງ; ຕົວເລືອກການເປີດສົ່ງຜ່ານໄປ Overlay.

| Option | Type | Description |
| --- | --- | --- |
| `value`, `defaultValue` | ຄ່າ Chrono | ແບບ controlled ຫຼື uncontrolled; `null` ແມ່ນຄ່າຈິງ. |
| `onValueChange` | `(value) => void` | ທຸກການປ່ຽນແປງ, ລວມທັງຊ່ວງທີ່ຍັງບໍ່ຄົບ. |
| `onValueCommit` | `(value) => void` | ການເລືອກສຳເລັດແລ້ວ; popup ຈະປິດທັນທີຫຼັງຈາກນັ້ນ. |
| `open`, `defaultOpen` | `boolean` | ການສະແດງຜົນແບບ controlled ຫຼື uncontrolled. |
| `onOpenChange` | `(open, reason) => void` | `reason` ແມ່ນ `trigger`, `input-key`, `outside-press`, `escape` ຫຼື `commit`. |

### Behavior

ເມື່ອເປີດ, ໂຟກັສຈະຍ້າຍເຂົ້າໄປໃນ panel. ການປິດຫຼັງຈາກເລືອກ ຫຼື ກົດ Escape ຈະສົ່ງໂຟກັສກັບຄືນຫາສິ່ງທີ່ເປີດ popup (trigger ຫຼື ຊ່ອງປ້ອນຫຼັງ `Alt+ArrowDown`). ໂຟກັສບໍ່ຖືກກັກໄວ້, ແລະ ການກົດຊ່ອງປ້ອນຈະບໍ່ປິດ popup. ໃນແບບຊ່ວງ, Escape ທຳອິດຈະຍົກເລີກຕົວຢ່າງ ແລະ ຄັ້ງຕໍ່ໄປຈະປິດ popup. Outside press ຂອງ Overlay ບໍ່ຮູ້ວ່າຊ່ອງປ້ອນເປັນສ່ວນໜຶ່ງຂອງ picker, ດັ່ງນັ້ນ picker ຈຶ່ງຕັດສິນໃຈເອງ.

## Agent Skill

[Skill Chrono Vanilla](https://github.com/zealakit/chrono/blob/main/skills/chrono-vanilla.md) ອະທິບາຍຂັ້ນຕອນການເຊື່ອມຕໍ່ສຳລັບ agent.

## License

MIT © Zealakit

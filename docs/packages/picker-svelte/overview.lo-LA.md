# @zealakit/chrono-picker-svelte

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

ຕົວເລືອກວັນທີ, ເວລາ ແລະ ວັນທີ-ເວລາ ທີ່ພ້ອມໃຊ້ງານ (ພ້ອມຮູບແບບຊ່ວງເວລາ) ສຳລັບ Svelte: input ຂອງ Chrono, popover ຂອງ Overlay ແລະ panel ຂອງ Chrono ທີ່ປະກອບໄວ້ໃຫ້ທ່ານແລ້ວ. ທ່ານເປັນຜູ້ກຳນົດ styling ດ້ານໜ້າຕາທັງໝົດ.

ຕົວເລືອກນີ້ບໍ່ໄດ້ແຖມ CSS ແລະ ບໍ່ໄດ້ຕັ້ງຄ່າ style ການສະແດງຜົນໃດໆ. ແຕ່ລະ part ຈະ render element ແລະ class ຂອງທ່ານເອງ; ສະຖານະຈະຖືກເປີດເຜີຍຜ່ານ attribute `data-*` ແລະ ARIA. ມັນຖືກສ້າງຂຶ້ນຈາກ API ສາທາລະນະຂອງ Chrono ແລະ Overlay ເທົ່ານັ້ນ, ດັ່ງນັ້ນທ່ານສາມາດປະກອບແບບດຽວກັນນີ້ເອງໄດ້ສະເໝີ.

ກ່ອນ 1.0: API ອາດມີການປ່ຽນແປງລະຫວ່າງເວີຊັນ minor.

> **Note**
> ແພັກເກັດນີ້ແມ່ນທາງເລືອກເສີມ. ມັນປະກອບ `@zealakit/chrono-svelte` ເຂົ້າກັບ floating primitive ຂອງ engine; ບໍ່ຈຳເປັນຕ້ອງມີ component ອື່ນຂອງ Chrono.
>
> Chrono ບໍ່ແມ່ນ UI library ຫຼື design system ແບບເຕັມຮູບແບບ. ສຳລັບ popup library ອື່ນ, ໃຫ້ປະກອບ input ແລະ panel ຂອງ Chrono ດ້ວຍຕົວທ່ານເອງ.

## Install

```bash
pnpm add @zealakit/chrono @zealakit/chrono-svelte @zealakit/chrono-picker-svelte @zealakit/ui-engine
```

Peer dependencies: `@zealakit/chrono-svelte`, `@zealakit/ui-engine`, `svelte`. ບັນດາ peer ເຫຼົ່ານີ້ແມ່ນຈຳເປັນ; ແອັບເປັນຜູ້ເລືອກເວີຊັນຂອງພວກມັນ. ID ທີ່ສ້າງຂຶ້ນຈະໃຊ້ຮູບແບບ `createId` ຂອງ engine (`zealakit-picker-N`).

ບັນດາ adapter ແລະ Overlay ຕ່າງກໍ peer-depend ກັບ `@zealakit/ui-engine`; ແອັບທີ່ໃຊ້ picker ຈະຕິດຕັ້ງມັນພຽງຄັ້ງດຽວໃນເວີຊັນທີ່ຕອບສະໜອງທັງສອງ (ເວີຊັນ engine ຂອງ Overlay ຫຼື ໃໝ່ກວ່າ).

## Picker

### Quick start

ວາງຊ່ອງປ້ອນຂໍ້ມູນ, ປຸ່ມກະຕຸ້ນ ແລະ popup ໄວ້ໃນ root ດຽວ. root ຈະເປັນຜູ້ຖືຄ່າ ແລະ ສະຖານະການເປີດ; ແຕ່ລະ part ຈະອ່ານຄ່າເຫຼົ່ານັ້ນ.

```svelte
<script lang="ts">
  import {
    DatePickerContent,
    DatePickerInput,
    DatePickerRoot,
    DatePickerTrigger,
  } from "@zealakit/chrono-picker-svelte";
  let value = $state(null);
</script>

<DatePickerRoot bind:value>
  <DatePickerInput />
  <DatePickerTrigger>Open</DatePickerTrigger>
  <DatePickerContent />
</DatePickerRoot>
```

### Parts

ທຸກ picker ມີຫ້າ part ດຽວກັນ, ພ້ອມກັບ props ດຽວກັນກັບ part ທີ່ມັນຫໍ່ຫຸ້ມ. ວັນທີ, ເວລາ ແລະ ວັນທີ-ເວລາ ແຕ່ລະອັນມີທັງແບບຄ່າດຽວ ແລະ ແບບຊ່ວງ.

| Part | ຫໍ່ຫຸ້ມ | ໝາຍເຫດ |
| --- | --- | --- |
| `Root` | state | ຄ່າ ແລະ ສະຖານະການເປີດ, ພ້ອມກັບ option ທີ່ໃຊ້ຮ່ວມກັນລະຫວ່າງຊ່ອງປ້ອນ ແລະ panel (`locale`, `timeZone`, `min`, `max`, `disabled`, `readOnly`, `now`). |
| `Input` | input ຂອງ Chrono | ຊ່ອງປ້ອນຂໍ້ມູນ. `Alt+ArrowDown` ຈະເປີດ popup; ການພິມຈະບໍ່ເປີດເດັດຂາດ. |
| `Trigger` | trigger ຂອງ Overlay | ປຸ່ມທີ່ມີ `aria-haspopup="dialog"` ແລະ `aria-expanded`. |
| `Content` | popup ຂອງ Overlay | `role="dialog"` ທີ່ມີຊື່ສຳລັບການເຂົ້າເຖິງ; ບັນຈຸ panel. |
| `Panel` | panel ຂອງ Chrono | ຮັບ focus ເມື່ອເປີດ; ການເລືອກຈະຢືນຢັນ ແລະ ປິດ. |

ແຕ່ລະ part ແມ່ນ named export (`DatePickerRoot`, `DatePickerInput`, ...). props ຂອງ popover (`placement`, `offset`, `portal`, `animation`) ຈະໃສ່ໄວ້ເທິງ root ແລະ ສົ່ງຕໍ່ໄປຫາ Overlay, ເຊິ່ງຈັດຕຳແໜ່ງທຽບກັບ trigger.

### Components

`DatePicker`, `DateRangePicker`, `TimePicker`, `TimeRangePicker`, `DateTimePicker` ແລະ `DateTimeRangePicker`.

### Root options

option ກ່ຽວກັບຄ່າຈະຖືກສົ່ງຜ່ານໄປຍັງ Chrono ໂດຍບໍ່ປ່ຽນແປງ; option ກ່ຽວກັບການເປີດຈະຖືກສົ່ງຜ່ານໄປຍັງ Overlay.

| Option | ປະເພດ | ຄຳອະທິບາຍ |
| --- | --- | --- |
| `value`, `defaultValue` | ຄ່າຂອງ Chrono | ແບບ controlled ຫຼື uncontrolled; `null` ແມ່ນຄ່າຈິງ. |
| `onValueChange` | `(value) => void` | ທຸກການປ່ຽນແປງ, ລວມທັງຊ່ວງທີ່ຍັງບໍ່ຄົບຖ້ວນ. |
| `onValueCommit` | `(value) => void` | ການເລືອກສຳເລັດແລ້ວ; popup ຈະປິດທັນທີຫຼັງຈາກນັ້ນ. |
| `open`, `defaultOpen` | `boolean` | ການສະແດງຜົນແບບ controlled ຫຼື uncontrolled. |
| `onOpenChange` | `(open, reason) => void` | `reason` ແມ່ນ `trigger`, `input-key`, `outside-press`, `escape` ຫຼື `commit`. |

### Behavior

ເມື່ອເປີດ, focus ຈະຍ້າຍເຂົ້າໄປໃນ panel. ການປິດຫຼັງຈາກເລືອກ ຫຼື ກົດ Escape ຈະສົ່ງ focus ກັບຄືນໄປຫາສິ່ງທີ່ເປີດ popup (trigger, ຫຼື ຊ່ອງປ້ອນຫຼັງຈາກ `Alt+ArrowDown`). focus ຈະບໍ່ຖືກກັກໄວ້, ແລະ ການກົດໃສ່ຊ່ອງປ້ອນຈະບໍ່ປິດ popup ເດັດຂາດ. ໃນແບບຊ່ວງ, Escape ຄັ້ງທຳອິດຈະຍົກເລີກການສະແດງຕົວຢ່າງ ແລະ ຄັ້ງຕໍ່ໄປຈະປິດ popup. ການກົດພາຍນອກຂອງ Overlay ບໍ່ຮູ້ວ່າຊ່ອງປ້ອນເປັນສ່ວນໜຶ່ງຂອງ picker, ດັ່ງນັ້ນ picker ຈຶ່ງຕັດສິນໃຈເອງ.

## Agent Skill

[Chrono Svelte skill](https://github.com/zealakit/chrono/blob/main/skills/chrono-svelte.md) ກວມເອົາຂັ້ນຕອນການເຊື່ອມຕໍ່ສຳລັບ agent.

## License

MIT © Zealakit

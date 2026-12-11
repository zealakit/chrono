# @zealakit/chrono-picker-vue

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

ຕົວເລືອກວັນທີ, ເວລາ ແລະ ວັນທີ-ເວລາ (ພ້ອມແບບ range) ທີ່ພ້ອມໃຊ້ສຳລັບ Vue: ຊ່ອງປ້ອນ Chrono, popover ຂອງ Overlay ແລະ panel ຂອງ Chrono ທີ່ປະກອບໃຫ້ທ່ານແລ້ວ. ທ່ານເປັນຜູ້ກຳນົດ styling ດ້ານການສະແດງຜົນເອງ.

ຕົວເລືອກບໍ່ໄດ້ມາພ້ອມ CSS ແລະ ບໍ່ໄດ້ຕັ້ງ style ການສະແດງຜົນໃດໆ. ແຕ່ລະສ່ວນຈະ render element ແລະ class ຂອງທ່ານເອງ; ສະຖານະຈະຖືກເປີດເຜີຍຜ່ານ attribute `data-*` ແລະ ARIA. ມັນຖືກສ້າງຂຶ້ນຈາກ API ສາທາລະນະຂອງ Chrono ແລະ Overlay ເທົ່ານັ້ນ, ດັ່ງນັ້ນທ່ານສາມາດປະກອບແບບດຽວກັນນີ້ດ້ວຍຕົວເອງໄດ້ສະເໝີ.

ກ່ອນ 1.0: API ອາດມີການປ່ຽນແປງລະຫວ່າງເວີຊັນ minor.

> **Note**
> ແພັກເກັດນີ້ເປັນທາງເລືອກເສີມ. ມັນປະກອບ `@zealakit/chrono-vue` ເຂົ້າກັບ floating primitive ຂອງ engine; ບໍ່ຈຳເປັນຕ້ອງໃຊ້ component Chrono ອື່ນອີກ.
>
> Chrono ບໍ່ແມ່ນ UI library ຫຼື design system ແບບຄົບຊຸດ. ສຳລັບ library popup ອື່ນ, ໃຫ້ປະກອບຊ່ອງປ້ອນ ແລະ panel ຂອງ Chrono ດ້ວຍຕົວທ່ານເອງ.

## Install

```bash
pnpm add @zealakit/chrono @zealakit/chrono-vue @zealakit/chrono-picker-vue @zealakit/ui-engine
```

Peer dependencies: `@zealakit/chrono-vue`, `@zealakit/ui-engine`, `vue`. Peer ເຫຼົ່ານີ້ແມ່ນຈຳເປັນ; ແອັບຈະເປັນຜູ້ເລືອກເວີຊັນເອງ. id ທີ່ສ້າງຂຶ້ນຈະໃຊ້ຮູບແບບ `createId` ຂອງ engine (`zealakit-picker-N`).

ທັງ adapter ແລະ Overlay ຕ່າງກໍ peer-depend ກັບ `@zealakit/ui-engine`; ແອັບທີ່ໃຊ້ picker ຈະຕິດຕັ້ງມັນພຽງຄັ້ງດຽວໃນເວີຊັນທີ່ຕອບສະໜອງທັງສອງຝ່າຍ (ເວີຊັນ engine ຂອງ Overlay ຫຼື ໃໝ່ກວ່າ).

## Picker

### Quick start

ວາງຊ່ອງປ້ອນ, ປຸ່ມກະຕຸ້ນ ແລະ popup ໄວ້ໃນ root ດຽວກັນ. root ເປັນຜູ້ຖືຄ່າ ແລະ ສະຖານະການເປີດ; ແຕ່ລະສ່ວນຈະອ່ານຄ່າເຫຼົ່ານັ້ນ.

```vue
<script setup lang="ts">
import { DatePicker } from "@zealakit/chrono-picker-vue";
</script>

<template>
  <DatePicker.Root v-model:value="value">
    <DatePicker.Input />
    <DatePicker.Trigger>Open</DatePicker.Trigger>
    <DatePicker.Content />
  </DatePicker.Root>
</template>
```

### Parts

ທຸກ picker ມີຫ້າສ່ວນຄືກັນ, ພ້ອມ props ດຽວກັນກັບສ່ວນທີ່ມັນຫຸ້ມຢູ່. ວັນທີ, ເວລາ ແລະ ວັນທີ-ເວລາ ແຕ່ລະປະເພດມີທັງແບບດ່ຽວ ແລະ ແບບ range.

| Part | ຫຸ້ມ | ໝາຍເຫດ |
| --- | --- | --- |
| `Root` | state | ຄ່າ ແລະ ສະຖານະການເປີດ, ພ້ອມທັງ option ທີ່ໃຊ້ຮ່ວມກັນລະຫວ່າງຊ່ອງປ້ອນ ແລະ panel (`locale`, `timeZone`, `min`, `max`, `disabled`, `readOnly`, `now`). |
| `Input` | ຊ່ອງປ້ອນ Chrono | ຊ່ອງປ້ອນຂໍ້ມູນ. `Alt+ArrowDown` ຈະເປີດ popup; ການພິມຈະບໍ່ເປີດຈັກເທື່ອ. |
| `Trigger` | ຕົວກະຕຸ້ນ Overlay | ປຸ່ມທີ່ມີ `aria-haspopup="dialog"` ແລະ `aria-expanded`. |
| `Content` | popup ຂອງ Overlay | `role="dialog"` ທີ່ມີຊື່ສຳລັບການເຂົ້າເຖິງ; ບັນຈຸ panel. |
| `Panel` | panel ຂອງ Chrono | ຮັບ focus ເມື່ອເປີດ; ການເລືອກຈະຢືນຢັນຄ່າ ແລະ ປິດລົງ. |

ໃນ React ແລະ Vue ທຸກສ່ວນຍັງເປັນ named export (`DatePickerRoot`, `DatePickerInput`, ...). props ສຳລັບການຈັດຕຳແໜ່ງ (`placement`, `offset`, `portal`, `animation`) ຈະໃສ່ໄວ້ທີ່ `Root` ແລະ ສົ່ງຕໍ່ໄປຫາ popover ຂອງ Overlay, ເຊິ່ງຈັດຕຳແໜ່ງທຽບກັບ trigger.

### Components

`DatePicker`, `DateRangePicker`, `TimePicker`, `TimeRangePicker`, `DateTimePicker` ແລະ `DateTimeRangePicker`.

### Root options

option ກ່ຽວກັບຄ່າຈະຖືກສົ່ງຜ່ານໄປຫາ Chrono ໂດຍບໍ່ປ່ຽນແປງ; option ກ່ຽວກັບການເປີດຈະຖືກສົ່ງຜ່ານໄປຫາ Overlay.

| Option | ປະເພດ | ຄຳອະທິບາຍ |
| --- | --- | --- |
| `value`, `defaultValue` | ຄ່າຂອງ Chrono | ແບບ controlled ຫຼື uncontrolled; `null` ແມ່ນຄ່າທີ່ແທ້ຈິງ. |
| `onValueChange` | `(value) => void` | ທຸກການປ່ຽນແປງ, ລວມທັງ range ທີ່ຍັງບໍ່ຄົບ. |
| `onValueCommit` | `(value) => void` | ການເລືອກສຳເລັດແລ້ວ; popup ຈະປິດທັນທີຫຼັງຈາກນັ້ນ. |
| `open`, `defaultOpen` | `boolean` | ການສະແດງຜົນແບບ controlled ຫຼື uncontrolled. |
| `onOpenChange` | `(open, reason) => void` | `reason` ແມ່ນ `trigger`, `input-key`, `outside-press`, `escape` ຫຼື `commit`. |

### Behavior

ການເປີດຈະຍ້າຍ focus ເຂົ້າໄປໃນ panel. ການປິດຫຼັງຈາກເລືອກ ຫຼື ກົດ Escape ຈະສົ່ງ focus ກັບຄືນໄປຫາສິ່ງທີ່ເປີດ popup (trigger, ຫຼື ຊ່ອງປ້ອນຫຼັງຈາກກົດ `Alt+ArrowDown`). Focus ບໍ່ໄດ້ຖືກກັກໄວ້, ແລະ ການກົດໃສ່ຊ່ອງປ້ອນຈະບໍ່ປິດ popup ຈັກເທື່ອ. ໃນແບບ range, ການກົດ Escape ຄັ້ງທຳອິດຈະຍົກເລີກ preview ແລະ ຄັ້ງຕໍ່ໄປຈະປິດ popup. ການກົດດ້ານນອກຂອງ Overlay ບໍ່ຮູ້ວ່າຊ່ອງປ້ອນເປັນສ່ວນໜຶ່ງຂອງ picker, ດັ່ງນັ້ນ picker ຈຶ່ງຕັດສິນໃຈດ້ວຍຕົວເອງ.

## Agent Skill

[Chrono Vue skill](https://github.com/zealakit/chrono/blob/main/skills/chrono-vue.md) ອະທິບາຍຂັ້ນຕອນການເຊື່ອມຕໍ່ສຳລັບ agent.

## License

MIT © Zealakit

# Zealakit Chrono

[English](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

ອົງປະກອບ calendar ແລະ date/time ແບບ headless ສຳລັບສ້າງປະສົບການຈັດຕາຕະລາງ ແລະ ເລືອກວັນທີທີ່ປັບແຕ່ງໄດ້ເຕັມຮູບແບບໃນ Vanilla TypeScript, React, Vue ແລະ Svelte.

- **ໂດເມນແຍກອິດສະຫຼະ** — Calendar, Date, Time ແລະ DateTime, ແຕ່ລະສ່ວນສາມາດໃຊ້ແຍກໄດ້.
- **Core (`@zealakit/chrono`)** — kernel ທີ່ໃຊ້ຮ່ວມກັນໂດຍບໍ່ຂຶ້ນກັບ framework ສຳລັບ logic ວັນທີ/ເວລາ, ເຜີຍແຜ່ເທິງ npm ແລະ ໃຊ້ແບບ headless ໂດຍກົງໄດ້.
- **ອະແດັບເຕີ** — ໜຶ່ງແພັກເກັດຕໍ່ framework, ແຕ່ລະແພັກເກັດມີ root entry ແລະ subpath ສຳລັບແຕ່ລະໂດເມນ.

Chrono ແມ່ນພື້ນຖານໂຄງລ່າງ UI. ມັນສະເໜີການປ່ຽນແປງເຊັ່ນຊ່ວງທີ່ເລືອກ ຫຼື ເຫດການທີ່ຍ້າຍ; ມັນບໍ່ເຄີຍບັນທຶກ, ດຶງຂໍ້ມູນ ຫຼື ນຳໃຊ້ກົດລະບຽບທຸລະກິດ, ແລະ ບໍ່ມີ style ຫຼື theme ຕິດມາ.

> **Note**
> Chrono ແມ່ນຊຸດ headless ທີ່ເນັ້ນໃສ່ມຸມມອງ Calendar ແລະ ອົງປະກອບ Date, Time ແລະ DateTime. ມັນບໍ່ມີ CSS ແລະ ບໍ່ render markup ທີ່ມີ style, ດັ່ງນັ້ນທ່ານຈຶ່ງຄວບຄຸມຮູບລັກສະນະໄດ້ເຕັມທີ່. ເວີຊັນ 1.0.0-beta.4 ເພີ່ມເຫດການຊ້ຳແບບແພັກເກັດທາງເລືອກ (ກົດ RFC 5545, ຂໍ້ຍົກເວັ້ນ, ການແທນທີ່ ແລະ ຕົວຊ່ວຍ this/following/all), ມຸມມອງຊັບພະຍາກອນ ແລະ ການແກ້ໄຂດ້ວຍການລາກວາງ. ໂມເດວຄວາມພ້ອມດຽວ (ໂມງເປີດ, ພັກທ່ຽງ, ວັນພັກ, ເວລາລ່ວງໜ້າ) ຈະລະບາຍສີ calendar ແລະ ບລັອກເວລາດຽວກັນໃນທຸກ picker. ເອັນທຣີ `/date` ໃໝ່ເພີ່ມ input ແລະ panel ວັນທີ; `/time` ເພີ່ມ input ແລະ panel ເວລາ; `/datetime` ລວມທັງສອງເຂົ້າກັນ.
>
> Chrono ບໍ່ແມ່ນ UI library ຫຼື design system ຄົບຊຸດ: `@zealakit/chrono` ແລະ ອະແດັບເຕີຂອງ framework ບໍ່ມີໂຄດ popup, overlay ຫຼື ການຈັດຕຳແໜ່ງ. ວາງ panel ຂອງພວກມັນໄວ້ໃນ popup ຂອງທ່ານເອງເມື່ອຕ້ອງການ, ຫຼື ໃຊ້ແພັກເກັດ `@zealakit/chrono-picker-*` ທາງເລືອກທີ່ສ້າງເທິງ `@zealakit/ui-engine`.

## Packages

| Package | Framework/Runtime | Documentation |
| --- | --- | --- |
| `@zealakit/chrono` | ບໍ່ຂຶ້ນກັບ framework — 1.0.0-beta.4 — Kernel ວັນທີ/ເວລາແບບ headless | [ພາບລວມ](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.lo-LA.md) |
| `@zealakit/chrono-vanilla` | Vanilla JS / TS — 1.0.0-beta.4 — ມຸມມອງ calendar ແລະ ເຫດການ | [ພາບລວມ](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.lo-LA.md) |
| `@zealakit/chrono-react` | React 18 / 19 — 1.0.0-beta.4 — ມຸມມອງ calendar ແລະ ເຫດການ | [ພາບລວມ](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.lo-LA.md) |
| `@zealakit/chrono-vue` | Vue 3.5+ — 1.0.0-beta.4 — ມຸມມອງ calendar ແລະ ເຫດການ | [ພາບລວມ](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.lo-LA.md) |
| `@zealakit/chrono-svelte` | Svelte 5.20+ — 1.0.0-beta.4 — ມຸມມອງ calendar ແລະ ເຫດການ | [ພາບລວມ](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.lo-LA.md) |
| `@zealakit/chrono-picker-vanilla` | Vanilla JS / TS — 1.0.0-beta.4 — Picker ວັນທີ, ເວລາ ແລະ ວັນທີ-ເວລາ (ທາງເລືອກ, ຕ້ອງການ @zealakit/ui-engine) | [ພາບລວມ](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.lo-LA.md) |
| `@zealakit/chrono-picker-react` | React 18 / 19 — 1.0.0-beta.4 — Picker ວັນທີ, ເວລາ ແລະ ວັນທີ-ເວລາ (ທາງເລືອກ, ຕ້ອງການ @zealakit/ui-engine) | [ພາບລວມ](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.lo-LA.md) |
| `@zealakit/chrono-picker-vue` | Vue 3.5+ — 1.0.0-beta.4 — Picker ວັນທີ, ເວລາ ແລະ ວັນທີ-ເວລາ (ທາງເລືອກ, ຕ້ອງການ @zealakit/ui-engine) | [ພາບລວມ](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.lo-LA.md) |
| `@zealakit/chrono-picker-svelte` | Svelte 5.20+ — 1.0.0-beta.4 — Picker ວັນທີ, ເວລາ ແລະ ວັນທີ-ເວລາ (ທາງເລືອກ, ຕ້ອງການ @zealakit/ui-engine) | [ພາບລວມ](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.lo-LA.md) |

ຕິດຕັ້ງ `@zealakit/chrono`, ອະແດັບເຕີສຳລັບ framework ຂອງທ່ານ ແລະ `@zealakit/ui-engine` (ຫຼື ພຽງ `@zealakit/chrono` ແລະ `@zealakit/ui-engine` ສຳລັບການໃຊ້ headless). API ອາດປ່ຽນແປງລະຫວ່າງເວີຊັນ minor ຈົນກວ່າຈະຮອດ 1.0.

## Installation

```bash
# Headless core only
pnpm add @zealakit/chrono @zealakit/ui-engine

# With a framework adapter
pnpm add @zealakit/chrono @zealakit/chrono-vanilla @zealakit/ui-engine
pnpm add @zealakit/chrono @zealakit/chrono-react @zealakit/ui-engine
pnpm add @zealakit/chrono @zealakit/chrono-vue @zealakit/ui-engine
pnpm add @zealakit/chrono @zealakit/chrono-svelte @zealakit/ui-engine

# or npm, yarn, ...
```

ທຸກອະແດັບເຕີມີ peer dependency ກັບ `@zealakit/ui-engine`. ແພັກເກັດ picker ທາງເລືອກກໍມີ peer dependency ໂດຍກົງກັບ `@zealakit/ui-engine` (ບໍ່ຕ້ອງການ `@zealakit/overlay`); ຕິດຕັ້ງ engine ພຽງຄັ້ງດຽວ.

## Available now

- **ມຸມມອງ calendar** — ເດືອນ, ອາທິດ, ອາທິດເຮັດວຽກ, ມື້, agenda, ຫຼາຍເດືອນ ແລະ ມຸມມອງກຳນົດເອງ ພ້ອມການນຳທາງ, ສ່ວນຫົວ, ເລກອາທິດ ແລະ ການຮອງຮັບແປ້ນພິມ.
- **Mini Calendar** — ປະຕິທິນເດືອນທີ່ຊິງຄ໌ກັບປະຕິທິນຫຼັກ ແລະ ໝາຍວັນທີທີ່ທ່ານເລືອກ.
- **ເຫດການ** — ການຈັດວາງໃນທຸກມຸມມອງ (ຊ່ອງເດືອນ, ຖັນ time-grid, ແຖວທັງມື້ ແລະ agenda), ການລົ້ນ "+N more", ເສັ້ນບອກເວລາປັດຈຸບັນ, ໂຟກັສແປ້ນພິມເທິງເຫດການ ແລະ ການສ້າງຊ່ວງ.
- **ການແກ້ໄຂ** — ລາກ, ວາງ ແລະ ປັບຂະໜາດໃນມຸມມອງເດືອນ, time grid ແລະ ແຖວທັງມື້; Chrono ສະເໜີການປ່ຽນແປງ ແລະ ແອັບຂອງທ່ານເປັນຜູ້ບັນທຶກ.
- **ມຸມມອງຊັບພະຍາກອນ** — ແພັກເກັດ `resourceViews` ທາງເລືອກ: time-grid ແລະ timeline ຂອງຊັບພະຍາກອນ, ກຸ່ມ, ການພັບ ແລະ ການຊູມ.
- **ເຫດການຊ້ຳ** — ແພັກເກັດ `recurrence` ທາງເລືອກ: ສ່ວນຍ່ອຍ RFC 5545, EXDATE/RDATE, ການແທນທີ່, ຕົວຊ່ວຍນຳໃຊ້ຕາມຂອບເຂດ ແລະ ການຂະຫຍາຍຝັ່ງເຊີບເວີ.
- **ຊ່ອງປ້ອນ ແລະ panel ວັນທີ** — `DateInput` ແລະ `DateRangeInput` ແບບແບ່ງສ່ວນ ຫຼື ຂໍ້ຄວາມ, `DatePanel`, `DateRangePanel` ແລະ `MultiDatePanel`, ຊ່ວງທີ່ຕັ້ງໄວ້ລ່ວງໜ້າ, ຄ່າຟອມທີ່ເຊື່ອງໄວ້ ແລະ ການຮອງຮັບແປ້ນພິມ ໂດຍບໍ່ມີ popup ຂອງຕົນເອງ.
- **ຊ່ອງປ້ອນ ແລະ panel ເວລາ** — `TimeInput` ແລະ `TimeRangeInput` ແບບແບ່ງສ່ວນ ຫຼື ຂໍ້ຄວາມ, `TimePanel` ແລະ `TimeRangePanel` ແບບຖັນ ຫຼື ລາຍການຊ່ອງເວລາ, 12/24 ຊົ່ວໂມງ, ຂັ້ນນາທີ, ຊ່ວງຂ້າມຄືນ ແລະ ຄ່າຟອມທີ່ເຊື່ອງໄວ້ ໂດຍບໍ່ມີວັນທີ ແລະ popup.
- **ຊ່ອງປ້ອນ ແລະ panel ວັນທີ-ເວລາ** — `DateTimeInput` ແລະ `DateTimeRangeInput`, `DateTimePanel` ແລະ `DateTimeRangePanel` ທີ່ປະກອບສ່ວນ Date ແລະ Time ເຂົ້າກັນ ພ້ອມເຂດເວລາ, ການຈັດການເວລາອອມແສງ, `disablePast` ແລະ ກົດ commit ອັນດຽວ.
- **ຄວາມພ້ອມໃຊ້ງານ** — ໂມເດວກົດ `open`/`blocked` ອັນດຽວພ້ອມກົດຕາມຊັບພະຍາກອນ, ເຂດເວລາ, ເວລາລ່ວງໜ້າ, ເວລາຕັດຮອບ ແລະ ໜ້າຕ່າງການຈອງ ທີ່ໃຊ້ຮ່ວມກັນລະຫວ່າງພື້ນຫຼັງ calendar, ການບລັອກການເລືອກ ແລະ ທຸກ picker.

ຍັງບໍ່ທັນມີ: UI ແກ້ໄຂເຫດການຊ້ຳ, ຄຳອະທິບາຍການຊ້ຳແບບພາສາທຳມະຊາດ, ການຍ້າຍເຫດການລະຫວ່າງຊັບພະຍາກອນ ແລະ ໂມເດວແປ້ນພິມ treegrid. ສິ່ງເຫຼົ່ານີ້ຈະມາໃນເວີຊັນຕໍ່ໄປ.

## Examples

ໂຟນເດີ [`examples/`](https://github.com/zealakit/chrono/blob/main/examples) ເກັບໂປຣເຈັກການເຊື່ອມຕໍ່ສຳລັບ Vanilla, React, Vue, Svelte ແລະ Next.js: ໜ້າຕາຄ້າຍຄື Outlook ດ້ວຍ CSS ລ້ວນ. ພວກມັນ import ແພັກເກັດ workspace ທີ່ຄອມໄພແລ້ວ, ດັ່ງນັ້ນໃຫ້ build ກ່ອນ. ຕົວຢ່າງ Vanilla, React, Vue ແລະ Svelte ຍັງສະແດງ picker ວັນທີ ແລະ ຊ່ວງວັນທີຈາກ `@zealakit/chrono-picker-<fw>`.

```bash
pnpm install
pnpm build
pnpm dev:vanilla   # or dev:react, dev:vue, dev:svelte, dev:nextjs
```

## Compatibility

**Public API** (ຕັ້ງແຕ່ 1.0) ແມ່ນທຸກ export ຂອງ adapter entry, props ແລະ event ຂອງ component, attribute `data-*` ແລະ ບົດບາດ ARIA ທີ່ລະບຸໃນເອກະສານ, ທຸກ custom property `--chrono-*`, ພຶດຕິກຳແປ້ນພິມທີ່ລະບຸໃນເອກະສານ ແລະ ປະເພດຄ່າ. ການປ່ຽນແປງທີ່ແຕກຫັກຈະປ່ອຍສະເພາະໃນເວີຊັນ major ເທົ່ານັ້ນ, ແລະ ການປ່ຽນຊື່ ຫຼື ລຶບ attribute `data-*` ຫຼື custom property ຖືວ່າເປັນການປ່ຽນແປງທີ່ແຕກຫັກ. ການຍົກເລີກຈະປະກາດໃນເວີຊັນ minor ພ້ອມຄຳເຕືອນໃນໂໝດພັດທະນາ ແລະ ໝາຍເຫດໃນ README, ແລະ ຈະຖືກລຶບອອກໃນເວີຊັນ major ຖັດໄປຢ່າງໄວທີ່ສຸດ. ສ່ວນພາຍໃນຂອງ core, `src/shared/`, ໂຄງສ້າງໄຟລ໌ພາຍໃນ `dist` ແລະ ຂໍ້ຄວາມຄຳເຕືອນການພັດທະນາທີ່ແນ່ນອນບໍ່ແມ່ນ public API.

**ສະພາບແວດລ້ອມທີ່ຮອງຮັບ:** ສອງເວີຊັນຫຼ້າສຸດຂອງ Chrome, Edge, Firefox ແລະ Safari, ລວມທັງ iOS Safari ແລະ Android Chrome ປັດຈຸບັນ. React 18 ແລະ 19, Vue 3.5 ຂຶ້ນໄປ, Svelte 5.

## Agent Skills

ເພີ່ມ skill ການເຊື່ອມຕໍ່ສຳລັບ framework ຂອງທ່ານໃສ່ໄດເຣັກທໍຣີ skills ຂອງ agent:

- [Chrono React](https://github.com/zealakit/chrono/blob/main/skills/chrono-react.md) — Components, controlled state, styling hooks ແລະ Server Components.
- [Chrono Vue](https://github.com/zealakit/chrono/blob/main/skills/chrono-vue.md) — Components, v-model state ແລະ ບັນທຶກ Nuxt.
- [Chrono Svelte](https://github.com/zealakit/chrono/blob/main/skills/chrono-svelte.md) — Components, snippets, bound state ແລະ ບັນທຶກ SvelteKit.
- [Chrono Vanilla](https://github.com/zealakit/chrono/blob/main/skills/chrono-vanilla.md) — Controllers, delegated listeners ແລະ lifecycle.

## License

MIT © Zealakit

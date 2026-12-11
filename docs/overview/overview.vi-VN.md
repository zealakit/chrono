# Zealakit Chrono

[English](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Các component calendar và date/time headless để xây trải nghiệm lập lịch và chọn ngày tùy biến hoàn toàn bằng Vanilla TypeScript, React, Vue và Svelte.

- **Domain độc lập** — Calendar, Date, Time và DateTime, mỗi domain dùng riêng được.
- **Core (`@zealakit/chrono`)** — kernel dùng chung độc lập framework cho logic date/time, được publish trên npm và dùng được trực tiếp ở chế độ headless.
- **Adapter** — một package cho mỗi framework, mỗi package có root entry và một subpath cho mỗi domain.

Chrono là hạ tầng UI. Nó đề xuất thay đổi như một khoảng ngày được chọn hay một sự kiện được di chuyển; nó không bao giờ lưu trữ, fetch dữ liệu hay áp dụng business rule, và không kèm style hay theme.

> **Note**
> Chrono là bộ Calendar view headless tập trung và các component Date, Time và DateTime. Nó không kèm CSS và không render markup có kiểu dáng, nên mọi quyết định visual đều thuộc về bạn. Bản 1.0.0-beta.4 thêm sự kiện lặp dưới dạng pack tùy chọn (rule RFC 5545, ngoại lệ, override và helper áp dụng this/following/all), resource view và chỉnh sửa bằng kéo thả. Một mô hình availability (giờ mở cửa, nghỉ trưa, ngày lễ, lead time) tô nền calendar và chặn đúng những thời điểm đó trong mọi picker. Entry `/date` mới thêm input và panel ngày; entry `/time` thêm input và panel giờ; entry `/datetime` kết hợp chúng.
>
> Chrono không phải là một UI library hay design system đầy đủ: `@zealakit/chrono` và các framework adapter không kèm code popup, overlay hay định vị. Hãy đặt panel của chúng vào popup riêng khi cần, hoặc dùng các gói `@zealakit/chrono-picker-*` tùy chọn xây trên `@zealakit/ui-engine`.

## Packages

| Package | Framework/Runtime | Documentation |
| --- | --- | --- |
| `@zealakit/chrono` | Độc lập framework — 1.0.0-beta.4 — Kernel date/time headless | [Tổng quan](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.vi-VN.md) |
| `@zealakit/chrono-vanilla` | Vanilla JS / TS — 1.0.0-beta.4 — Calendar view và event | [Tổng quan](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.vi-VN.md) |
| `@zealakit/chrono-react` | React 18 / 19 — 1.0.0-beta.4 — Calendar view và event | [Tổng quan](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.vi-VN.md) |
| `@zealakit/chrono-vue` | Vue 3.5+ — 1.0.0-beta.4 — Calendar view và event | [Tổng quan](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.vi-VN.md) |
| `@zealakit/chrono-svelte` | Svelte 5.20+ — 1.0.0-beta.4 — Calendar view và event | [Tổng quan](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.vi-VN.md) |
| `@zealakit/chrono-picker-vanilla` | Vanilla JS / TS — 1.0.0-beta.4 — Picker ngày, giờ và ngày-giờ (tùy chọn, cần @zealakit/ui-engine) | [Tổng quan](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.vi-VN.md) |
| `@zealakit/chrono-picker-react` | React 18 / 19 — 1.0.0-beta.4 — Picker ngày, giờ và ngày-giờ (tùy chọn, cần @zealakit/ui-engine) | [Tổng quan](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.vi-VN.md) |
| `@zealakit/chrono-picker-vue` | Vue 3.5+ — 1.0.0-beta.4 — Picker ngày, giờ và ngày-giờ (tùy chọn, cần @zealakit/ui-engine) | [Tổng quan](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.vi-VN.md) |
| `@zealakit/chrono-picker-svelte` | Svelte 5.20+ — 1.0.0-beta.4 — Picker ngày, giờ và ngày-giờ (tùy chọn, cần @zealakit/ui-engine) | [Tổng quan](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.vi-VN.md) |

Cài `@zealakit/chrono`, adapter cho framework của bạn, và `@zealakit/ui-engine` (hoặc chỉ `@zealakit/chrono` và `@zealakit/ui-engine` để dùng headless). API có thể thay đổi giữa các bản minor cho đến 1.0.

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

Mọi adapter đều peer-depend vào `@zealakit/ui-engine`. Các gói picker tùy chọn cũng peer-depend trực tiếp vào `@zealakit/ui-engine` (không cần `@zealakit/overlay`); chỉ cần cài engine một lần.

## Available now

- **Calendar view** — tháng, tuần, tuần làm việc, ngày, agenda, nhiều tháng và view tùy chỉnh, kèm điều hướng, tiêu đề, số tuần và hỗ trợ bàn phím.
- **Mini Calendar** — calendar tháng đồng bộ với calendar chính và đánh dấu các ngày bạn chọn.
- **Event** — bố cục trong mọi view (lane tháng, cột time-grid, hàng all-day và agenda), tràn "+N more", vạch thời gian hiện tại, focus bàn phím trên event và tạo khoảng chọn.
- **Chỉnh sửa** — kéo, thả và thay đổi kích thước trong view tháng, time grid và hàng all-day; Chrono chỉ đề xuất thay đổi và app của bạn lưu.
- **Resource view** — pack `resourceViews` tùy chọn: resource time-grid và timeline, nhóm, thu gọn và zoom.
- **Sự kiện lặp** — pack `recurrence` tùy chọn: tập con RFC 5545, EXDATE/RDATE, override, helper áp dụng theo scope và mở rộng phía server.
- **Input và panel ngày** — `DateInput` và `DateRangeInput` dạng ô hoặc dạng text, `DatePanel`, `DateRangePanel` và `MultiDatePanel`, preset khoảng ngày, giá trị form ẩn và hỗ trợ bàn phím, không kèm popup.
- **Input và panel giờ** — `TimeInput` và `TimeRangeInput` dạng ô hoặc dạng text, `TimePanel` và `TimeRangePanel` dạng cột hoặc danh sách slot, 12/24 giờ, bước phút, khoảng giờ qua đêm và giá trị form ẩn, không kèm ngày và popup.
- **Input và panel ngày-giờ** — `DateTimeInput` và `DateTimeRangeInput`, `DateTimePanel` và `DateTimeRangePanel` kết hợp các part Date và Time, có múi giờ, xử lý giờ mùa hè, `disablePast` và một quy tắc commit.
- **Availability** — một mô hình rule `open`/`blocked` với rule theo resource, múi giờ, lead time, cutoff và booking window, dùng chung cho nền calendar, chặn chọn và mọi picker.

Chưa có: UI chỉnh sửa recurrence, mô tả recurrence bằng ngôn ngữ tự nhiên, di chuyển event giữa resource và mô hình bàn phím treegrid. Chúng sẽ có ở các bản sau.

## Examples

Thư mục [`examples/`](https://github.com/zealakit/chrono/blob/main/examples) chứa các dự án tích hợp cho Vanilla, React, Vue, Svelte và Next.js: một giao diện giống Outlook với CSS thuần. Chúng import package workspace đã build, nên hãy build trước. Các example Vanilla, React, Vue và Svelte cũng hiển thị picker ngày và khoảng ngày từ `@zealakit/chrono-picker-<fw>`.

```bash
pnpm install
pnpm build
pnpm dev:vanilla   # or dev:react, dev:vue, dev:svelte, dev:nextjs
```

## Compatibility

**API công khai** (từ 1.0) gồm mọi export của một entry adapter, props và sự kiện của component, các thuộc tính `data-*` và vai trò ARIA đã được tài liệu hóa, mọi custom property `--chrono-*`, hành vi bàn phím đã được tài liệu hóa và các kiểu giá trị. Thay đổi phá vỡ chỉ xuất hiện ở phiên bản major, và đổi tên hay xóa một thuộc tính `data-*` hoặc custom property được tính là phá vỡ. Một tính năng bị deprecated được thông báo ở bản minor kèm cảnh báo trong môi trường phát triển và ghi chú trong README, sớm nhất là bị gỡ ở bản major kế tiếp. Phần nội bộ của core, `src/shared/`, cấu trúc tệp trong `dist` và nội dung chính xác của cảnh báo phát triển không thuộc API công khai.

**Môi trường được hỗ trợ:** hai phiên bản gần nhất của Chrome, Edge, Firefox và Safari, cùng iOS Safari và Android Chrome hiện tại. React 18 và 19, Vue 3.5 trở lên, Svelte 5.

## Agent Skills

Thêm skill tích hợp cho framework của bạn vào thư mục skills của agent:

- [Chrono React](https://github.com/zealakit/chrono/blob/main/skills/chrono-react.md) — Component, controlled state, styling hook và Server Component.
- [Chrono Vue](https://github.com/zealakit/chrono/blob/main/skills/chrono-vue.md) — Component, state v-model và ghi chú Nuxt.
- [Chrono Svelte](https://github.com/zealakit/chrono/blob/main/skills/chrono-svelte.md) — Component, snippet, state bind và ghi chú SvelteKit.
- [Chrono Vanilla](https://github.com/zealakit/chrono/blob/main/skills/chrono-vanilla.md) — Controller, listener ủy quyền và lifecycle.

## License

MIT © Zealakit

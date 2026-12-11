# @zealakit/chrono-picker-react

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Các picker ngày, giờ và ngày-giờ (kèm bản range) dựng sẵn cho React: một input Chrono, một popover Overlay và một panel Chrono được ghép giúp bạn. Bạn sở hữu toàn bộ styling.

Picker không kèm CSS và không đặt style hiển thị. Các part render chính element và class của bạn; trạng thái được phơi bày qua thuộc tính `data-*` và ARIA. Nó chỉ dùng API công khai của Chrono và Overlay, nên bạn luôn có thể tự ghép cùng thứ đó.

Trước 1.0: API có thể thay đổi giữa các bản minor.

> **Note**
> Package này là tùy chọn. Nó ghép `@zealakit/chrono-react` với primitive floating của engine; không cần component Chrono nào khác.
>
> Chrono không phải thư viện UI đầy đủ hay design system. Với thư viện popup khác, hãy tự ghép input và panel của Chrono.

## Install

```bash
pnpm add @zealakit/chrono @zealakit/chrono-react @zealakit/chrono-picker-react @zealakit/ui-engine
```

Peer dependencies: `@zealakit/chrono-react`, `@zealakit/ui-engine`, `react` and `react-dom`. Các peer là bắt buộc; ứng dụng chọn phiên bản. Id sinh ra dùng định dạng `createId` của engine (`zealakit-picker-N`).

Các adapter và Overlay đều peer-depend vào `@zealakit/ui-engine`; ứng dụng dùng picker cài một lần với phiên bản thỏa mãn cả hai (bản engine của Overlay trở lên).

## Picker

### Quick start

Đặt trường nhập, nút kích hoạt và popup trong một root. Root giữ giá trị và trạng thái mở; các part chỉ đọc chúng.

```tsx
import { DatePicker } from "@zealakit/chrono-picker-react";

export function CheckIn() {
  const [value, setValue] = useState<DateValue>(null);
  return (
    <DatePicker.Root value={value} onValueChange={setValue}>
      <DatePicker.Input />
      <DatePicker.Trigger>Open</DatePicker.Trigger>
      <DatePicker.Content />
    </DatePicker.Root>
  );
}
```

### Parts

Mọi picker có cùng năm part, với cùng props như part mà nó bọc. Date, time và date-time đều có bản đơn và bản range.

| Part | Bọc | Ghi chú |
| --- | --- | --- |
| `Root` | state | Giá trị và trạng thái mở, cùng các option chung cho trường nhập và panel (`locale`, `timeZone`, `min`, `max`, `disabled`, `readOnly`, `now`). |
| `Input` | input Chrono | Trường nhập. `Alt+ArrowDown` mở popup; gõ phím không bao giờ mở. |
| `Trigger` | trigger Overlay | Một button có `aria-haspopup="dialog"` và `aria-expanded`. |
| `Content` | popup Overlay | `role="dialog"` có tên truy cập; chứa panel. |
| `Panel` | panel Chrono | Nhận focus khi mở; chọn xong sẽ commit và đóng. |

Trong React và Vue, mỗi part cũng là một named export (`DatePickerRoot`, `DatePickerInput`, ...). `Content` nhận các props định vị của Overlay (`side`, `align`, `sideOffset`, `portal`, `animation`) và neo vào trường nhập.

### Components

`DatePicker`, `DateRangePicker`, `TimePicker`, `TimeRangePicker`, `DateTimePicker` và `DateTimeRangePicker`.

### Root options

Các option giá trị được chuyển nguyên cho Chrono; các option mở được chuyển cho Overlay.

| Option | Kiểu | Mô tả |
| --- | --- | --- |
| `value`, `defaultValue` | giá trị Chrono | Controlled hoặc uncontrolled; `null` là một giá trị thật. |
| `onValueChange` | `(value) => void` | Mọi thay đổi, kể cả range chưa đủ. |
| `onValueCommit` | `(value) => void` | Một lựa chọn đã hoàn tất; popup đóng ngay sau đó. |
| `open`, `defaultOpen` | `boolean` | Hiển thị controlled hoặc uncontrolled. |
| `onOpenChange` | `(open, reason) => void` | `reason` là `trigger`, `input-key`, `outside-press`, `escape` hoặc `commit`. |

### Behavior

Khi mở, focus chuyển vào panel. Đóng sau khi chọn hoặc nhấn Escape sẽ trả focus về phần tử đã mở popup (trigger, hoặc trường nhập sau `Alt+ArrowDown`). Focus không bị giữ, và bấm vào trường nhập không bao giờ đóng popup. Với range, Escape đầu tiên hủy bản xem trước và lần tiếp theo đóng popup. Outside press của Overlay không biết trường nhập thuộc picker, nên picker tự quyết định.

## Agent Skill

[Skill Chrono React](https://github.com/zealakit/chrono/blob/main/skills/chrono-react.md) mô tả các bước tích hợp cho agent.

## License

MIT © Zealakit

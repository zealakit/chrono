# @zealakit/chrono-picker-react

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

React向けの既製の日付・時刻・日時ピッカー（範囲版含む）：Chrono入力、Overlayポップオーバー、Chronoパネルを組み合わせて提供します。見た目のスタイリングはすべてあなたが所有します。

ピッカーにはCSSも視覚的スタイルも含まれません。各パーツは独自の要素とクラスを描画し、状態は`data-*`属性とARIA属性として公開されます。公開されているChronoとOverlayのAPIのみで構築されているため、同じものをいつでも自作できます。

1.0未満：マイナーバージョン間でAPIが変更される場合があります。

> **Note**
> このパッケージは任意です。`@zealakit/chrono-react`とエンジンのfloatingプリミティブを組み合わせます。他のChronoコンポーネントは不要です。
>
> Chronoは総合的なUIライブラリやデザインシステムではありません。別のポップアップライブラリを使う場合は、Chronoの入力とパネルを自分で組み合わせてください。

## Install

```bash
pnpm add @zealakit/chrono @zealakit/chrono-react @zealakit/chrono-picker-react @zealakit/ui-engine
```

Peer依存関係：`@zealakit/chrono-react`、`@zealakit/ui-engine`、`react`、`react-dom`。これらは必須で、バージョンはアプリ側が選択します。生成されるidはエンジンの`createId`形式（`zealakit-picker-N`）を使用します。

アダプターとOverlayは`@zealakit/ui-engine`にpeer依存しています。ピッカーアプリでは両方を満たすバージョン（Overlayのエンジンリリース以降）を1度だけインストールします。

## Picker

### Quick start

フィールド、トリガー、ポップアップを1つのrootに配置します。rootが値と開閉状態を所有し、各パーツがそれを読み取ります。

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

すべてのピッカーは同じ5つのパーツを持ち、ラップするパーツと同じpropsを備えます。日付、時刻、日時にはそれぞれ単体ピッカーと範囲ピッカーがあります。

| Part | Wraps | Notes |
| --- | --- | --- |
| `Root` | state | 値と開閉状態、およびフィールドとパネルで共有するオプション（`locale`、`timeZone`、`min`、`max`、`disabled`、`readOnly`、`now`）。 |
| `Input` | Chrono入力 | フィールド。`Alt+ArrowDown`でポップアップを開きます。文字入力では開きません。 |
| `Trigger` | Overlayトリガー | `aria-haspopup="dialog"`と`aria-expanded`を持つボタン。 |
| `Content` | Overlayポップアップ | アクセシブルな名前を持つ`role="dialog"`。パネルを保持します。 |
| `Panel` | Chronoパネル | 開くとフォーカスを受け取り、選択すると確定して閉じます。 |

ReactとVueではすべてのパーツが名前付きエクスポート（`DatePickerRoot`、`DatePickerInput`など）でもあります。`Content`はOverlayの配置props（`side`、`align`、`sideOffset`、`portal`、`animation`）を受け取り、フィールドにアンカー配置されます。

### Components

`DatePicker`、`DateRangePicker`、`TimePicker`、`TimeRangePicker`、`DateTimePicker`、`DateTimeRangePicker`。

### Root options

値オプションはそのままChronoに渡され、開閉オプションはOverlayに渡されます。

| Option | Type | Description |
| --- | --- | --- |
| `value`, `defaultValue` | Chronoの値 | 制御または非制御。`null`は有効な値です。 |
| `onValueChange` | `(value) => void` | 部分的な範囲を含むすべての変更。 |
| `onValueCommit` | `(value) => void` | 選択が完了したとき。直後にポップアップが閉じます。 |
| `open`, `defaultOpen` | `boolean` | 制御または非制御の表示状態。 |
| `onOpenChange` | `(open, reason) => void` | `reason`は`trigger`、`input-key`、`outside-press`、`escape`、または`commit`です。 |

### Behavior

開くとフォーカスがパネルに移動します。選択またはEscapeで閉じると、ポップアップを開いた要素（トリガー、または`Alt+ArrowDown`後はフィールド）にフォーカスが戻ります。フォーカスはトラップされず、フィールドを押してもポップアップは閉じません。範囲選択では、最初のEscapeでプレビューがキャンセルされ、次のEscapeでポップアップが閉じます。Overlayの外部クリック判定はフィールドがピッカーの一部であることを知らないため、ピッカー自身が判断します。

## Agent Skill

[Chrono Reactスキル](https://github.com/zealakit/chrono/blob/main/skills/chrono-react.md)でエージェント向けの統合手順を確認できます。

## License

MIT © Zealakit

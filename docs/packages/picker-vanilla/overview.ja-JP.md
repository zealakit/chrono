# @zealakit/chrono-picker-vanilla

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

プレーンDOM向けの既製の日付・時刻・日時ピッカー（範囲版含む）：Chrono入力、Overlayポップオーバー、Chronoパネルを組み合わせて提供します。見た目のスタイリングはすべてあなたが所有します。

ピッカーにはCSSも視覚的スタイルも含まれません。各パーツは独自の要素とクラスを描画し、状態は`data-*`属性とARIA属性として公開されます。公開されているChronoとOverlayのAPIのみで構築されているため、同じものをいつでも自作できます。

1.0未満：マイナーバージョン間でAPIが変更される場合があります。

> **Note**
> このパッケージは任意です。`@zealakit/chrono-vanilla`とエンジンのfloatingプリミティブを組み合わせます。他のChronoコンポーネントは不要です。
>
> Chronoは総合的なUIライブラリやデザインシステムではありません。別のポップアップライブラリを使う場合は、Chronoの入力とパネルを自分で組み合わせてください。

## Install

```bash
pnpm add @zealakit/chrono @zealakit/chrono-vanilla @zealakit/chrono-picker-vanilla @zealakit/ui-engine
```

Peer依存関係：`@zealakit/chrono-vanilla`と`@zealakit/ui-engine`。どちらも必須で、バージョンはアプリ側が選択します。

ピッカーはエンジンpeerを自身で宣言します。エンジンの公開エントリー（`/floating`、`/position`）のみをインポートし、他のコンポーネントパッケージはインポートしません。生成されるidはエンジンの`createId`形式（`zealakit-picker-N`）を使用します。

## Picker

### Quick start

フィールド、トリガー、ポップアップを1つのrootに配置します。rootが値と開閉状態を所有し、各パーツがそれを読み取ります。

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

すべてのピッカーは同じ5つのパーツを持ち、ラップするパーツと同じpropsを備えます。日付、時刻、日時にはそれぞれ単体ピッカーと範囲ピッカーがあります。

| Part | Wraps | Notes |
| --- | --- | --- |
| `Root` | state | 値と開閉状態、およびフィールドとパネルで共有するオプション（`locale`、`timeZone`、`min`、`max`、`disabled`、`readOnly`、`now`）。 |
| `Input` | Chrono入力 | フィールド。`Alt+ArrowDown`でポップアップを開きます。文字入力では開きません。 |
| `Trigger` | Overlayトリガー | `aria-haspopup="dialog"`と`aria-expanded`を持つボタン。 |
| `Content` | Overlayポップアップ | アクセシブルな名前を持つ`role="dialog"`。パネルを保持します。 |
| `Panel` | Chronoパネル | 開くとフォーカスを受け取り、選択すると確定して閉じます。 |

`createDatePicker(host, options)`および5つの兄弟関数（`createDateRangePicker`、`createTimePicker`など）は独自のマークアップ上に1つのピッカーを構築します。`initPickers(root)`は`data-chrono-picker="date|date-range|time|time-range|datetime|datetime-range"`を読み取ります。オプションは`placement`、`offset`、`alignOffset`、`portal`、`defaultOpen`、`onOpenChange`、`onValueCommit`です。宣言的形式では`data-placement`、`data-offset`、`data-align-offset`、`data-portal`を読み取ります。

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

[Chrono Vanillaスキル](https://github.com/zealakit/chrono/blob/main/skills/chrono-vanilla.md)でエージェント向けの統合手順を確認できます。

## License

MIT © Zealakit

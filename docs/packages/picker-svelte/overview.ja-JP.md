# @zealakit/chrono-picker-svelte

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Svelte 向けのすぐに使える日付・時刻・日時ピッカー（範囲選択バリアント付き）です。Chrono の入力欄、Overlay のポップオーバー、Chrono のパネルがあらかじめ組み合わされています。見た目のスタイリングはすべてユーザーが管理します。

ピッカーには CSS が含まれておらず、視覚的なスタイルも設定されません。各パーツはユーザー自身の要素とクラスを描画し、状態は `data-*` 属性と ARIA 属性として公開されます。Chrono と Overlay の公開 API のみで構築されているため、いつでも同じものを自分で組み合わせることができます。

1.0 未満：マイナーバージョン間で API が変更される場合があります。

> **Note**
> このパッケージは任意です。`@zealakit/chrono-svelte` と engine のフローティングプリミティブを組み合わせており、他の Chrono コンポーネントは不要です。
>
> Chrono は完全な UI ライブラリやデザインシステムではありません。別のポップアップライブラリを使う場合は、Chrono の入力欄とパネルを自分で組み合わせてください。

## Install

```bash
pnpm add @zealakit/chrono @zealakit/chrono-svelte @zealakit/chrono-picker-svelte @zealakit/ui-engine
```

Peer dependencies: `@zealakit/chrono-svelte`、`@zealakit/ui-engine`、`svelte`。これらの peer 依存関係は必須であり、バージョンはアプリ側で選択します。生成される ID は engine の `createId` 形式（`zealakit-picker-N`）を使用します。

アダプターと Overlay はどちらも `@zealakit/ui-engine` に peer 依存しています。ピッカーを使うアプリでは、両方を満たすバージョン（Overlay の engine リリース以降）を一度だけインストールします。

## Picker

### Quick start

フィールド、トリガー、ポップアップを 1 つの root 内に配置します。root が値と開閉状態を保持し、各パーツはそれらを読み取ります。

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

すべてのピッカーには同じ 5 つのパーツがあり、ラップするパーツと同じ props を持ちます。日付・時刻・日時にはそれぞれ単一ピッカーと範囲ピッカーがあります。

| Part | ラップ対象 | 備考 |
| --- | --- | --- |
| `Root` | state | 値と開閉状態、およびフィールドとパネルで共有されるオプション（`locale`、`timeZone`、`min`、`max`、`disabled`、`readOnly`、`now`）。 |
| `Input` | Chrono 入力欄 | 入力フィールド。`Alt+ArrowDown` でポップアップを開きます。文字入力では決して開きません。 |
| `Trigger` | Overlay トリガー | `aria-haspopup="dialog"` と `aria-expanded` を持つボタン。 |
| `Content` | Overlay ポップアップ | アクセシブルな名前を持つ `role="dialog"`。パネルを保持します。 |
| `Panel` | Chrono パネル | 開くとフォーカスを受け取ります。選択すると確定して閉じます。 |

パーツは名前付きエクスポートです（`DatePickerRoot`、`DatePickerInput` など）。ポップオーバーの props（`placement`、`offset`、`portal`、`animation`）は root に指定すると Overlay に渡され、トリガーを基準に位置決めされます。

### Components

`DatePicker`、`DateRangePicker`、`TimePicker`、`TimeRangePicker`、`DateTimePicker`、`DateTimeRangePicker`。

### Root options

値に関するオプションはそのまま Chrono に渡され、開閉に関するオプションは Overlay に渡されます。

| Option | 型 | 説明 |
| --- | --- | --- |
| `value`, `defaultValue` | Chrono の値 | 制御または非制御。`null` は有効な値です。 |
| `onValueChange` | `(value) => void` | 未確定の範囲を含むすべての変更。 |
| `onValueCommit` | `(value) => void` | 選択が完了したとき。直後にポップアップが閉じます。 |
| `open`, `defaultOpen` | `boolean` | 制御または非制御の表示状態。 |
| `onOpenChange` | `(open, reason) => void` | `reason` は `trigger`、`input-key`、`outside-press`、`escape`、または `commit`。 |

### Behavior

開くとフォーカスがパネルに移動します。選択または Escape で閉じると、ポップアップを開いた要素（トリガー、または `Alt+ArrowDown` の場合はフィールド）にフォーカスが戻ります。フォーカスはトラップされず、フィールドを押してもポップアップは閉じません。範囲選択では、最初の Escape でプレビューがキャンセルされ、次の Escape でポップアップが閉じます。Overlay の外側クリック判定はフィールドがピッカーの一部であることを知らないため、ピッカー自身が判断します。

## Agent Skill

[Chrono Svelte skill](https://github.com/zealakit/chrono/blob/main/skills/chrono-svelte.md) でエージェント向けの統合手順を解説しています。

## License

MIT © Zealakit

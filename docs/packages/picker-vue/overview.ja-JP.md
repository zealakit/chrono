# @zealakit/chrono-picker-vue

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Vue 向けのすぐ使える日付・時刻・日時ピッカー（範囲選択バリアント付き）です。Chrono の入力欄、Overlay のポップオーバー、Chrono のパネルをあらかじめ組み合わせて提供します。ビジュアルスタイリングは利用者側で管理します。

このピッカーには CSS が含まれず、ビジュアルスタイルも設定しません。各パートは利用者自身の要素とクラスをレンダリングし、状態は `data-*` 属性および ARIA 属性として公開されます。Chrono と Overlay の公開 API のみで構築されているため、いつでも同じものを自分で組み立てることができます。

1.0 未満：マイナーバージョン間で API が変更される可能性があります。

> **Note**
> このパッケージは任意です。`@zealakit/chrono-vue` とエンジンのフローティングプリミティブを組み合わせたものであり、他の Chrono コンポーネントは不要です。
>
> Chrono は総合的な UI ライブラリやデザインシステムではありません。別のポップアップライブラリを使う場合は、Chrono の入力欄とパネルを自分で組み合わせてください。

## Install

```bash
pnpm add @zealakit/chrono @zealakit/chrono-vue @zealakit/chrono-picker-vue @zealakit/ui-engine
```

ピア依存関係：`@zealakit/chrono-vue`、`@zealakit/ui-engine`、`vue`。ピア依存関係は必須であり、バージョンはアプリ側で選択します。生成される id にはエンジンの `createId` 形式（`zealakit-picker-N`）が使われます。

アダプターと Overlay はどちらも `@zealakit/ui-engine` をピア依存関係としているため、ピッカーを使うアプリでは両方を満たすバージョン（Overlay のエンジンリリース以降）を一度だけインストールします。

## Picker

### Quick start

フィールド、トリガー、ポップアップを 1 つのルート内に配置します。ルートが値と開閉状態を所有し、各パートはそれらを読み取ります。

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

すべてのピッカーは同じ 5 つのパートを持ち、ラップするパートと同じ props を受け取ります。日付、時刻、日時それぞれに単一選択と範囲選択のピッカーがあります。

| Part | ラップ対象 | 備考 |
| --- | --- | --- |
| `Root` | state | 値と開閉状態、およびフィールドとパネルで共有されるオプション（`locale`、`timeZone`、`min`、`max`、`disabled`、`readOnly`、`now`）。 |
| `Input` | Chrono 入力欄 | 入力フィールド。`Alt+ArrowDown` でポップアップを開きます。文字入力では開きません。 |
| `Trigger` | Overlay トリガー | `aria-haspopup="dialog"` と `aria-expanded` を持つボタン。 |
| `Content` | Overlay ポップアップ | アクセシブルな名前を持つ `role="dialog"`。パネルを格納します。 |
| `Panel` | Chrono パネル | 開いたときにフォーカスを受け取ります。選択すると確定して閉じます。 |

React と Vue では、すべてのパートが名前付きエクスポート（`DatePickerRoot`、`DatePickerInput` など）としても提供されます。配置用 props（`placement`、`offset`、`portal`、`animation`）は `Root` に指定すると Overlay のポップオーバーに届き、トリガーを基準に配置されます。

### Components

`DatePicker`、`DateRangePicker`、`TimePicker`、`TimeRangePicker`、`DateTimePicker`、`DateTimeRangePicker`。

### Root options

値に関するオプションはそのまま Chrono に渡され、開閉に関するオプションは Overlay に渡されます。

| Option | 型 | 説明 |
| --- | --- | --- |
| `value`, `defaultValue` | Chrono の値 | 制御または非制御。`null` は有効な値です。 |
| `onValueChange` | `(value) => void` | 未完了の範囲を含むすべての変更。 |
| `onValueCommit` | `(value) => void` | 選択が完了したとき。直後にポップアップが閉じます。 |
| `open`, `defaultOpen` | `boolean` | 制御または非制御の表示状態。 |
| `onOpenChange` | `(open, reason) => void` | `reason` は `trigger`、`input-key`、`outside-press`、`escape`、または `commit`。 |

### Behavior

開くとフォーカスはパネル内に移動します。選択または Escape キーで閉じると、ポップアップを開いた要素（トリガー、または `Alt+ArrowDown` の場合はフィールド）にフォーカスが戻ります。フォーカスはトラップされず、フィールドを押してもポップアップは閉じません。範囲選択では、最初の Escape でプレビューがキャンセルされ、次の Escape でポップアップが閉じます。Overlay の外側クリック判定はフィールドがピッカーの一部であることを知らないため、ピッカー自身が判定を行います。

## Agent Skill

[Chrono Vue skill](https://github.com/zealakit/chrono/blob/main/skills/chrono-vue.md) ではエージェント向けの統合手順を解説しています。

## License

MIT © Zealakit

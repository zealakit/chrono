# Zealakit Chrono

[English](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Vanilla TypeScript、React、Vue、Svelte向けに、完全にカスタマイズ可能なスケジューリングおよび日付選択体験を構築するためのheadlessなカレンダー・日時コンポーネント群です。

- **独立したドメイン** — Calendar、Date、Time、DateTimeはそれぞれ単体で利用できます。
- **Core (`@zealakit/chrono`)** — 日時ロジック向けのフレームワーク非依存の共有カーネルで、npmに公開されており単体でheadlessに利用できます。
- **アダプター** — フレームワークごとに1パッケージを提供し、ルートエントリーとドメインごとのサブパスを備えます。

ChronoはUIインフラストラクチャです。選択された範囲や移動されたイベントなどの変更を提案しますが、永続化、フェッチ、ビジネスルールの適用は行わず、スタイルやテーマも含みません。

> **Note**
> Chronoは、CalendarビューおよびDate、Time、DateTimeコンポーネントに特化したheadlessセットです。CSSを含まずスタイル付きマークアップも描画しないため、見た目は完全にあなたが制御できます。リリース1.0.0-beta.4では、オプトインパックとしての繰り返しイベント（RFC 5545ルール、例外、オーバーライド、this/following/all適用ヘルパー）、リソースビュー、ドラッグ編集を追加しました。単一の可用性モデル（営業時間、昼休み、祝日、リードタイム）がカレンダーを網掛け表示し、すべてのpickerで同じ時間帯をブロックします。新しい`/date`エントリーは日付入力とパネルを、`/time`エントリーは時刻入力とパネルを、`/datetime`エントリーはそれらを組み合わせて提供します。
>
> Chronoは総合的なUIライブラリやデザインシステムではありません。`@zealakit/chrono`と各フレームワークアダプターにはポップアップ、overlay、配置コードは含まれません。必要な場合は独自のポップアップ内にパネルを配置するか、`@zealakit/ui-engine`上に構築されたオプションの`@zealakit/chrono-picker-*`パッケージを使用してください。

## Packages

| Package | Framework/Runtime | Documentation |
| --- | --- | --- |
| `@zealakit/chrono` | フレームワーク非依存 — 1.0.0-beta.4 — Headless日時カーネル | [概要](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.ja-JP.md) |
| `@zealakit/chrono-vanilla` | Vanilla JS / TS — 1.0.0-beta.4 — カレンダービューとイベント | [概要](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.ja-JP.md) |
| `@zealakit/chrono-react` | React 18 / 19 — 1.0.0-beta.4 — カレンダービューとイベント | [概要](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.ja-JP.md) |
| `@zealakit/chrono-vue` | Vue 3.5+ — 1.0.0-beta.4 — カレンダービューとイベント | [概要](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.ja-JP.md) |
| `@zealakit/chrono-svelte` | Svelte 5.20+ — 1.0.0-beta.4 — カレンダービューとイベント | [概要](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.ja-JP.md) |
| `@zealakit/chrono-picker-vanilla` | Vanilla JS / TS — 1.0.0-beta.4 — 日付・時刻・日時picker（任意、@zealakit/ui-engineが必要） | [概要](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.ja-JP.md) |
| `@zealakit/chrono-picker-react` | React 18 / 19 — 1.0.0-beta.4 — 日付・時刻・日時picker（任意、@zealakit/ui-engineが必要） | [概要](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.ja-JP.md) |
| `@zealakit/chrono-picker-vue` | Vue 3.5+ — 1.0.0-beta.4 — 日付・時刻・日時picker（任意、@zealakit/ui-engineが必要） | [概要](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.ja-JP.md) |
| `@zealakit/chrono-picker-svelte` | Svelte 5.20+ — 1.0.0-beta.4 — 日付・時刻・日時picker（任意、@zealakit/ui-engineが必要） | [概要](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.ja-JP.md) |

`@zealakit/chrono`、お使いのフレームワーク用アダプター、`@zealakit/ui-engine`をインストールしてください（headless利用のみの場合は`@zealakit/chrono`と`@zealakit/ui-engine`のみ）。1.0まではマイナーバージョン間でAPIが変更される場合があります。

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

すべてのアダプターは`@zealakit/ui-engine`にpeer依存しています。オプションのpickerパッケージも`@zealakit/ui-engine`に直接peer依存しており（`@zealakit/overlay`は不要）、エンジンを1度だけインストールすれば動作します。

## Available now

- **カレンダービュー** — 月、週、稼働週、日、アジェンダ、複数月、カスタムビューを、ナビゲーション、ヘッダー、週番号、キーボード操作付きで提供します。
- **Mini Calendar** — メインカレンダーと同期し、任意の日をマークできる月間カレンダーです。
- **イベント** — すべてのビューでのレイアウト（月レーン、時間グリッド列、終日行、アジェンダ）、"+N more"オーバーフロー、現在時刻インジケーター、イベントへのキーボードフォーカス、範囲作成に対応します。
- **編集** — 月ビュー、時間グリッド、終日行でのドラッグ＆ドロップおよびリサイズ。Chronoは変更を提案し、アプリ側で保存します。
- **リソースビュー** — オプトインの`resourceViews`パック：リソース時間グリッドとタイムライン、グループ、折りたたみ、ズームを提供します。
- **繰り返しイベント** — オプトインの`recurrence`パック：RFC 5545サブセット、EXDATE/RDATE、オーバーライド、スコープ対応の適用ヘルパー、サーバーサイド展開を提供します。
- **日付入力とパネル** — セグメントまたはテキスト形式の`DateInput`と`DateRangeInput`、`DatePanel`、`DateRangePanel`、`MultiDatePanel`、範囲プリセット、隠しフォーム値、キーボード対応（独自ポップアップなし）。
- **時刻入力とパネル** — セグメントまたはテキスト形式の`TimeInput`と`TimeRangeInput`、列またはスロットリスト形式の`TimePanel`と`TimeRangePanel`、12/24時間制、分ステップ、日をまたぐ範囲、隠しフォーム値（日付・ポップアップなし）。
- **日時入力とパネル** — DateとTime部品を組み合わせた`DateTimeInput`と`DateTimeRangeInput`、`DateTimePanel`と`DateTimeRangePanel`。タイムゾーン、夏時間処理、`disablePast`、統一されたコミットルールを備えます。
- **可用性** — リソース別ルール、タイムゾーン、リードタイム、締切時刻、予約ウィンドウを備えた単一の`open`/`blocked`ルールモデルを、カレンダー背景、選択ブロック、すべてのpickerで共有します。

未実装：繰り返し編集UI、自然言語での繰り返し説明、リソース間のイベント移動、treegridキーボードモデル。これらは今後のリリースで追加されます。

## Examples

[`examples/`](https://github.com/zealakit/chrono/blob/main/examples)フォルダーにはVanilla、React、Vue、Svelte、Next.js向けの統合プロジェクト（プレーンCSSによるOutlook風シェル）があります。ビルド済みのワークスペースパッケージをインポートするため、先にビルドしてください。Vanilla、React、Vue、Svelteの例では`@zealakit/chrono-picker-<fw>`の日付・日付範囲pickerも確認できます。

```bash
pnpm install
pnpm build
pnpm dev:vanilla   # or dev:react, dev:vue, dev:svelte, dev:nextjs
```

## Compatibility

**パブリックAPI**（1.0以降）は、アダプターエントリーのすべてのエクスポート、コンポーネントのpropsとイベント、ドキュメント化された`data-*`属性とARIAロール、すべての`--chrono-*`カスタムプロパティ、ドキュメント化されたキーボード動作、および値型です。破壊的変更はメジャーバージョンのみで提供され、`data-*`属性やカスタムプロパティの名前変更または削除も破壊的変更とみなされます。非推奨化はマイナーバージョンで開発時警告とREADMEの注記により告知され、早くとも次のメジャーバージョンで削除されます。coreの内部実装、`src/shared/`、`dist`内のファイル構成、開発時警告の正確な文言はパブリックAPIではありません。

**サポート環境：** Chrome、Edge、Firefox、Safariの最新2バージョン、および最新のiOS SafariとAndroid Chrome。React 18および19、Vue 3.5以降、Svelte 5。

## Agent Skills

お使いのフレームワーク用の統合スキルをエージェントのスキルディレクトリに追加してください：

- [Chrono React](https://github.com/zealakit/chrono/blob/main/skills/chrono-react.md) — コンポーネント、制御状態、スタイリングフック、Server Components。
- [Chrono Vue](https://github.com/zealakit/chrono/blob/main/skills/chrono-vue.md) — コンポーネント、v-model状態、Nuxtの注意点。
- [Chrono Svelte](https://github.com/zealakit/chrono/blob/main/skills/chrono-svelte.md) — コンポーネント、スニペット、バインド状態、SvelteKitの注意点。
- [Chrono Vanilla](https://github.com/zealakit/chrono/blob/main/skills/chrono-vanilla.md) — コントローラー、委任リスナー、ライフサイクル。

## License

MIT © Zealakit

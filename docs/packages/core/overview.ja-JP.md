# @zealakit/chrono

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Zealakit Chrono向けのフレームワーク非依存のheadlessカレンダー・日時カーネルです。headless利用のために単体でインストールするか、フレームワークアダプター（`@zealakit/chrono-react`、`@zealakit/chrono-vue`、`@zealakit/chrono-svelte`、`@zealakit/chrono-vanilla`）と併用してください。

Coreは何も描画せず、CSSも含まず、ランタイム依存もありません。

> **Note**
> ChronoはCalendarビューおよび今後のリリースで追加されるDate、Time、DateTimeコンポーネントに特化したheadlessセットです。CSSを含まずスタイル付きマークアップも描画しないため、見た目は完全にあなたが制御できます。リリース0.2.0にはCalendarビューとMini Calendarが含まれます。イベントや日時の入力・パネルはまだ実装されていません。
>
> Chronoは総合的なUIライブラリやデザインシステムではなく、ポップアップ、overlay、配置コードも含みません。必要な場合は独自のポップアップ内にパネルを配置してください。

## Install

```bash
pnpm add @zealakit/chrono @zealakit/ui-engine
```

Coreは`@zealakit/ui-engine`（`^1.0.0-beta.2`）にpeer依存しています。

## Public API

Coreは`.`エントリー（すべてのドメインの再エクスポート）、`./foundation`、`./calendar`を公開します。Calendarドメインはfoundationのみをインポートします。アダプターは対応するサブパスをインポートします。

| Module | Folder | Contents |
| --- | --- | --- |
| `values` | `foundation/values/` | `PlainDate`、`PlainTime`、`PlainDateTime`、`ZonedDateTime`；epoch-day計算、演算、境界、比較、ISO 8601、`Date`変換、`today()`、`nowZoned()`。 |
| `locale` | `foundation/locale/` | `Intl`ラッパー：CLDRフォールバック表付きの週情報、月名・曜日名、時刻表記、文字方向、フォーマット、日付パーツ順。 |
| `constraints` | `foundation/constraints/` | `getDateStatus`, `getTimeStatus`, `snapTime`, `checkDateRange`, `checkTimeRange`, `createAvailability`. |
| `ranges` | `foundation/ranges/` | 閉区間の日付範囲、半開区間、`splitIntervalByDay`。 |
| `grid` | `foundation/grid/` | `getMonthGrid`, `getMonths`, `getYearGrid`, `getDecadeGrid`, `getWeekdayHeaders`, `getTimeAxis`. |
| `a11y` | `foundation/a11y/` | 純粋関数`nextFocusedDate`、日付と時刻のラベル、デフォルトの英語メッセージ。 |
| `store` | `foundation/store/` | `createStore`, `createControllable`, `getGlobalState`, `isBrowser`. |
| `calendar` | `calendar/` | ビュー定義、範囲・ナビゲーション・タイトル関数、月・時間グリッド・リスト・Mini Calendarレイアウト、`createCalendarController`、`createMiniCalendarController`。 |

## Conventions

- 月は1始まり、月曜日は1です。週ルールは`Intl`から取得し、組み込みフォールバックを備えます。
- 値はフリー関数で扱う凍結されたプレーンオブジェクトです。クラスはありません。
- 日付範囲は閉区間、日時区間は半開区間です。
- `values/`のどの関数もホストのタイムゾーンを使用しません。特にSSRでは`timeZone`、`now`、`locale`を明示的に渡してください。
- 英語の状態語（`today`、`selected`など）のみが同梱されます。アプリは`messages`を渡して翻訳します。
- `pnpm check:domains`がどのフォルダーがどのフォルダーをインポートできるかを強制します。coreのテストスイートはタイムゾーンごとに1回実行され、完全なICUが必要です。

## License

MIT © Zealakit

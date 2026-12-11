# @zealakit/chrono-vanilla

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

プレーンな DOM 向けのヘッドレス Calendar コントローラー：月、週、稼働週、日、アジェンダ、複数月、およびカスタムビュー、ナビゲーション、そして Mini Calendar を提供します。マークアップのレンダリングと視覚的なスタイリングはすべてあなたが制御します。

Chrono は CSS を同梱せず、視覚スタイルも設定しません。各パーツはあなた自身の要素とクラスをレンダリングし、状態は `data-*` および ARIA 属性として公開されるため、見た目はすべてあなたの CSS が所有します。

1.0 未満：マイナーバージョン間で API が変更される可能性があります。

> **Note**
> Chrono は、Calendar ビューと Date、Time、DateTime コンポーネントに特化したヘッドレスセットです。CSS を同梱せず、スタイル付きのマークアップもレンダリングしないため、見た目を完全にコントロールできます。リリース 0.8.0 では、オプトインのパックとして繰り返しイベントが追加されました。新しい `/date` エントリーは日付入力とパネルを、`/time` エントリーは時刻入力とパネルを、`/datetime` エントリーはそれらを組み合わせたものを提供します。
>
> Chrono は完全な UI ライブラリやデザインシステムではなく、ポップアップ、オーバーレイ、位置決めのコードも含みません。必要な場合は、独自のポップアップ内にパネルを配置してください。

## Install

```bash
pnpm add @zealakit/chrono @zealakit/chrono-vanilla @zealakit/ui-engine
```

ピア依存関係はありません。

## Public API

| エクスポート | 用途 |
| --- | --- |
| `createCalendar(root, options)` | メインカレンダー用の委譲リスナーとコントローラー。`controller`、`getState`、`subscribe`、`setOptions`、`syncFocus`、`destroy` を返します。 |
| `createMiniCalendar(root, options)` | Mini Calendar 用の同等の関数。 |
| `applyAttributes(element, attributes)` | コントローラーの属性レコードを要素に適用し、古い属性を削除します。 |
| `getCalendarTitle`, `getRange`, `getVisibleRange` | ビューのタイトルと範囲のための純粋なユーティリティ。 |
| `toPlainDate`, `toIsoString`, `isSameDay` | core から再エクスポートされた値ヘルパー。 |

`controller` には他のアダプターと同じ状態および属性ゲッターがあります。これらのレコードは Styling hooks で説明されています。

## Markup

マークアップは自分で記述します。`calendar.controller` の各レコードを `applyAttributes` で適用し、アクションボタンに `data-chrono-action` 属性を付与すると、残りは委譲リスナーが処理します。

## Usage

### Quick start

カレンダーを作成し、そのパーツを組み合わせます。すべてのパーツは任意であり、必要なものだけをレンダリングしてください。

```ts
import { applyAttributes, createCalendar } from "@zealakit/chrono-vanilla";

const root = document.getElementById("calendar") as HTMLElement;
const calendar = createCalendar(root, { locale: "en-US", weekStartsOn: 1 });

function render() {
  const { controller } = calendar;
  const state = calendar.getState();
  applyAttributes(root, controller.getRootAttributes());
  // Build the markup with any templating, then stamp the records:
  //   applyAttributes(titleEl, controller.getTitleAttributes());
  //   applyAttributes(cellEl, controller.getCellAttributes(day));
  root.replaceChildren(/* ... */);
  calendar.syncFocus();
}

calendar.subscribe(render);
render();
```

### Import styles

すべてのドメインはルートエントリーからも独自のサブパスからもインポートできます。どちらも同じバインディングを提供するため、自由に混在させられます。

```ts
// Domain subpath
import { applyAttributes, createCalendar } from "@zealakit/chrono-vanilla/calendar";

// Root entry: re-exports every domain, same bindings
import { createCalendar, getCalendarTitle } from "@zealakit/chrono-vanilla";
```

ルートは同じユーティリティも再エクスポートしているため、Server Component やサーバーアクションからコンポーネントコードを読み込まずに呼び出せます。

### Views

ビューはデータです：レイアウト、長さ、整列方法で構成されます。`views` を使って独自のビューを追加できます。

| ビュー | レイアウト | 範囲 |
| --- | --- | --- |
| `month` | month | 前後の日付を含む 1 か月、6 行。 |
| `week` | time grid | 1 週間。 |
| `workWeek` | time grid | ロケールの週末を除いた 1 週間。 |
| `day` | time grid | 1 日。 |
| `agenda` | list | 指定日からの 7 日間。 |
| `multiMonth` | month | 3 か月。 |

```ts
createCalendar(root, {
  views: { threeDay: { layout: "time-grid", length: { days: 3 }, align: "day" } },
  defaultView: "threeDay",
});
```

### Controlled usage

非制御として使う場合は `view` と `date` を未指定のままにするか、自分で制御してください。Calendar は変更を通知するだけで、何も永続化しません。

```ts
const calendar = createCalendar(root, { view: "month", date: "2026-11-17" });
// You own the value: report it with onViewChange / onDateChange, apply it with setOptions.
calendar.setOptions({ view: "week" });
```

### Calendar options

| オプション | 型 | デフォルト | 説明 |
| --- | --- | --- | --- |
| `view` | `string` | — | 制御されたビュー ID：`month`、`week`、`workWeek`、`day`、`agenda`、`multiMonth`、またはカスタムビュー。 |
| `defaultView` | `string` | `"month"` | 非制御時の初期ビュー。 |
| `date` | `DateInput` | — | 範囲の基準となる制御された日付。 |
| `defaultDate` | `DateInput` | today | 非制御時の初期日付。 |
| `onViewChange` | `(view) => void` | — | ビューが変更されたときに呼ばれます。 |
| `onDateChange` | `(date) => void` | — | 範囲の基準日が変更されたときに呼ばれます。 |
| `onVisibleRangeChange` | `(range, { view }) => void` | — | マウント後に 1 回、および表示範囲が変わるたびに呼ばれます。この範囲のイベントを読み込んでください。 |
| `onDateActivate` | `(date, { view, source }) => void` | — | 日付がクリックされたか Enter が押されました。Calendar はそれ以外何もしません。意味はあなたが決めます。 |
| `views` | `Record<string, ViewDefinition>` | — | 組み込みビューにマージされるカスタムビュー。 |
| `locale` | `string` | runtime locale | BCP 47 タグ。サーバーレンダリング時に渡してください。 |
| `weekStartsOn` | `1`–`7` | locale | 週の最初の曜日。1 = 月曜日。 |
| `hiddenDays` | `DayOfWeek[]` | `[]` | すべてのレイアウトで指定した曜日を非表示にします。 |
| `timeZone` | `string` | runtime zone | 今日がどの日かを判定するための IANA タイムゾーン。 |
| `now` | `number` | `Date.now()` | 現在時刻として使うエポックミリ秒。サーバーレンダリング時に渡してください。 |
| `min`, `max` | `DateInput` | — | ナビゲーションを制限します。範囲外の日付には `data-disabled` が付きます。 |
| `timeGrid` | `{ start, end, step, workingHours }` | 30-minute slots | タイムグリッドの時間軸。`step` は分単位、`workingHours` は `{ start, end, days }` です。 |
| `weekNumbers` | `"iso" \| "locale" \| false` | `false` | 月グリッドに週番号を表示します。 |
| `messages` | `Partial<Messages>` | English | アクセシブルな名前と状態語。英語のみ同梱されているため、翻訳するには独自の値を渡してください。 |
| `selectedDate` | `DateInput` | — | 日付に `data-selected` を付けます。Calendar 自体は変更しません。たとえば `onDateActivate` から設定します。 |
| `highlightedDates` | `DateInput[] \| (date) => boolean` | — | 日付に `data-highlighted` を付けます。 |

### Mini Calendar

Mini Calendar には独自の月があります。`syncWith` を渡すと、メインの日付がその月から外れたときにメインカレンダーに追従します。ユーザーは引き続き独立してページ送りできます。

```ts
const mini = createMiniCalendar(miniRoot, {
  isMarked: (day) => hasEvents(day),
  onNavigate: (day) => calendar.controller.goTo(day),
});
calendar.subscribe((state) => mini.setOptions({ syncWith: { date: state.date, visibleRange: state.visibleRange } }));
```

`MiniCalendar` は `month` / `defaultMonth` / `onMonthChange`、`syncWith`（メインカレンダーの `{ date, visibleRange }`）、`isMarked`（`(date) => boolean`、例：イベントのある日）、`onNavigate`（`(date) => void`）、および共通の `locale`、`weekStartsOn`、`timeZone`、`now`、`min`、`max`、`weekNumbers`、`messages`、`selectedDate`、`highlightedDates` を受け取ります。

### Keyboard

| キー | 操作 |
| --- | --- |
| `←` `→` | 前の日または次の日。右から左のロケールでは入れ替わります。 |
| `↑` `↓` | 月グリッドでは前の週または次の週、アジェンダでは前の日または次の日。 |
| `Home` `End` | 週の最初または最後、あるいはタイムグリッドやアジェンダの最初または最後の日。 |
| `PageUp` `PageDown` | 前または次の範囲（月、週、...）。月グリッドでは `Shift` を押すと 1 年単位で移動します。 |
| `Enter` | フォーカスされている日を確定します（`onDateActivate`）。 |

### Server rendering

サーバーとクライアントで同じマークアップをレンダリングするために `now` と `locale`（および `timeZone`）を渡してください。指定しない場合、Chrono はサーバーとブラウザーで異なるランタイムの時計とロケールを読み取ります。

```ts
createCalendar(root, { now, locale: "en-US", timeZone: "UTC" });
```

## Lifecycle

`createCalendar` は `root` に委譲された `click`、`keydown`、`keyup` リスナーを追加します。再レンダリング後もロービング `tabindex` とキーボードフォーカスを維持するために毎回のレンダリング後に `syncFocus()` を呼び出し、リスナーを削除するには `destroy()` を呼び出してください。

## Events

`createCalendar` に `events` を渡し、`getCellEventSegments(day)` からセルのセグメントをレンダリングして、`getEventAttributes(segment)` でそれぞれに属性を適用します。Chrono はレーン、列、オーバーフロー、継続フラグを計算し、マークアップはテンプレートが担います。リスナーは委譲されており、`[data-chrono-event-key]` のクリックで選択、ダブルクリックでアクティベート、`[data-overflow]` で `onMoreActivate` が発火します。

```ts
for (const segment of calendar.controller.getCellEventSegments(day)) {
  const element = document.createElement("div");
  applyAttributes(element, calendar.controller.getEventAttributes(segment));
  cell.append(element);
}
```

| メソッド | 戻り値 | 用途 |
| --- | --- | --- |
| `getCellEventSegments(day)` | segments | 1 つの日セルに配置されるセグメント。 |
| `getEventAttributes(segment)` | attributes | イベント属性と `--chrono-event-*` の位置。 |
| `getMoreAttributes(day)` | attributes | 「+N more」ボタン。`activateMore(day.key)` で発火します。 |
| `getAllDayCellAttributes(day)` | attributes | 1 日の終日セル。 |
| `getSelectionPreviewAttributes(day)` | attributes | 1 日分の選択プレビュー片。 |
| `getNowIndicatorAttributes()` | attributes | 現在時刻ライン。表示範囲外のときは空です。 |

イベントの位置は `--chrono-event-*` カスタムプロパティ内の単位なし数値であるため、単位とレイアウト手法はあなたの CSS が決定します。`applyAttributes` はそれらを要素の `style` に書き込みます。`selectable` が設定されている間、範囲作成はカレンダーのルートから開始されます。

### Recurring events

繰り返しイベントは**オプトインパック**です：`recurrence` をインポートして `recurrence` オプションとして渡してください。インポートしないアプリは基本サイズを維持し、各シリーズの最初のオカレンスのみが表示されます。

```ts
import { createCalendar, recurrence } from "@zealakit/chrono-vanilla";

const calendar = createCalendar(root, { recurrence, events });
// Your template renders state.layout and each segment.
```

シリーズに `rrule`（RFC 5545 の値またはパース済みルール）と、任意で `exdates` および `rdates` を指定します。Chrono は `FREQ` の DAILY、WEEKLY、MONTHLY、YEARLY と、`INTERVAL`、`COUNT`、`UNTIL`、`BYDAY`（`-1FR` のような序数を含む）、`BYMONTHDAY`、`BYMONTH`、`WKST` をサポートします。このサブセット外のものは最初のオカレンスにフォールバックし、シリーズとエラーコードごとに 1 回 `onRecurrenceError(event, error)` を呼び出します。

- オカレンスは表示 `timeZone` でのシリーズのウォールタイムを保持するため、09:00 のスタンドアップは夏時間をまたいでも 09:00 のままです。
- `COUNT` は `exdates` 適用前に生成されたオカレンスを数えます。`UNTIL` は境界を含みます。無効な日付（2 月 31 日）はスキップされます。
- オーバーライドは `recurringId`（シリーズ ID）と `recurrenceId`（元のオカレンス開始時刻）を持つイベントです。そのオカレンスを置き換えます。
- `segment.recurrence` には `{ recurringId, occurrenceStart, isOverride, series }` が含まれ、オカレンスキーは `${seriesId}:${occurrenceStart}` になります。
- 編集は提案のままです：`onEventChange` は `change.recurrence` も受け取ります。この回のみ、この回以降、またはすべてのオカレンスを変更するかをユーザーに尋ね、その後 `applyRecurrenceChange` または `applyRecurrenceDelete` を呼び出して返されたイベントを自分で永続化してください。Chrono は `events` を直接書き換えません。
- `expandRecurrence`、`parseRRule`、`stringifyRRule` は純粋関数であるため、サーバー側でも同じルールを展開できます。

### Move and resize

`editable` を設定すると、ユーザーがイベントを移動・リサイズできるようになります。Chrono は変更を**提案**するだけです：`onEventChange(proposal)` が `{ kind, event, from, to, source }` を受け取り、あなたのアプリが判断します。`false`（または `false` に解決される Promise）を返すと拒否され、それ以外を返すと承認され、`events` に新しい時刻が含まれるまで（または `pendingTimeout`、デフォルト 10 秒が経過するまで）イベントは `data-pending` 状態に留まります。Chrono 自身が `events` を変更したり、永続化・同期したりすることはありません。

```ts
const calendar = createCalendar(root, {
  editable: true,
  events,
  onEventChange: (change) => save(change),
});
// Per cell, next to the event segments:
const { controller } = calendar;
for (const segment of controller.getCellEventSegments(day)) {
  const element = document.createElement("div");
  applyAttributes(element, controller.getEventAttributes(segment));
  const handle = document.createElement("div");
  applyAttributes(handle, controller.getResizeHandleAttributes(segment, "end"));
  element.append(handle);
}
for (const piece of controller.getCellDragPreviewSegments(day)) {
  const ghost = document.createElement("div");
  applyAttributes(ghost, controller.getDragPreviewAttributes(piece));
}
```

`calendar.subscribe` から再レンダリングしてください。ポインターとキーボードの処理はすでに `root` に接続されています。

| オプション | 用途 |
| --- | --- |
| `editable`, `isEventEditable` | カレンダー全体またはイベント単位で編集を有効にします。イベント側でも `editable`、`movable`、`resizable` を `false` に設定できます。 |
| `snapDuration`, `defaultTimedDuration` | スナップ間隔の分数（デフォルト：スロット長）と、終日イベントをタイムグリッドにドロップしたときの長さ（デフォルト 60）。 |
| `allowAllDayConversion` | 終日行とタイムグリッド間のドラッグを許可します（デフォルト `true`）。 |
| `validateEventChange` | `false` を返すとターゲットに `data-invalid` を付け、ドロップをブロックします。 |
| `autoScroll`, `scrollContainer` | ポインターが端に近いときにコンテナーをスクロールします。 |
| `keyboardShortcuts` | `M` で移動、`R` で終了時刻をリサイズ、`Shift+R` で開始時刻をリサイズします。`false` で無効化。矢印キーでステップ移動、`Enter` でドロップ、`Escape` でキャンセルします。 |

`getResizeHandleAttributes` はイベント内のハンドルに属性を適用し、`getCellDragPreviewSegments` はドラッグ中に覆われた各セルにつき 1 つの `aria-hidden` プレビュー片を返します。Chrono が書き込むのは `data-*` 状態と `--chrono-*` 数値のみです：CSS でイベントとハンドルに `touch-action: none` を指定し、`[data-dragging]`、`[data-pending]`、`[data-invalid]` は自分でスタイル設定してください。ドラッグ開始には 4 px の移動（タッチでは 400 ms の長押し）が必要なため、クリックは引き続き選択として機能します。

### Resources

リソースビューは**オプトインのビューパック**です：`resourceViews` をインポートして `views` として渡すことで、リソースを使わないアプリにコードを含めずに済みます。`resources`（フラットなリスト、`parentId` でツリーを構成）を渡し、イベントに `resourceId`（1 つの ID、または複数のリソースに表示するための配列）を指定します。Chrono が列・行・イベントをレイアウトし、リソース・権限・ルールはアプリ側が管理します。

```ts
import { applyAttributes, createCalendar, resourceViews } from "@zealakit/chrono-vanilla/calendar";

const calendar = createCalendar(root, { views: resourceViews, defaultView: "timelineWeek", resources: rooms, events: bookings });
const { controller } = calendar;
const layout = calendar.getState().resources; // { kind: "timeline", axis, rows, pieces, window }
for (const row of layout.rows) {
  const element = document.createElement("div");
  applyAttributes(element, controller.getTimelineRowAttributes(row));
  // header: getTimelineRowHeaderAttributes(row); pieces: getResourcePieceAttributes(piece)
}
```

グループ行ヘッダー（`[role=rowheader][data-resource-group]`）をクリックすると、委譲リスナーによって開閉が切り替わります。

| ビュー | レイアウト |
| --- | --- |
| `resourceDay`, `resourceWeek` | 列は日 × リソース（`resourceGrouping`：`"resource-first"` または `"date-first"`）で、各列は通常のタイムグリッドの 1 日と同様にレイアウトされます。 |
| `timelineDay`, `timelineWeek`, `timelineMonth` | 水平軸上にリソースごとに 1 行を配置します。定義では `slot`（`{ minutes }`、`{ days }`、または `{ weeks }`）と `headerRows`（例：`["day", "hour"]`）を設定します。 |

ゲッター：`getResourceHeaderAttributes`、`getResourceGroupHeaderAttributes`、`getTimelineAttributes`、`getTimelineHeaderCellAttributes`、`getTimelineRowAttributes`、`getTimelineRowHeaderAttributes`、`getTimelineCellAttributes`、`getResourcePieceAttributes`。

タイムラインではイベントが `--chrono-event-left` と `--chrono-event-width`（軸に対する割合）を持ち、各行が `--chrono-row-lanes` を持つため、サイズはあなたの CSS が決めます。グループ化されたリソースは `treegrid` パターン（`aria-level`、`aria-expanded`）を使い、`collapsedResourceIds`（または `toggleResource`）でグループを折りたたみます。`zoomLevels` は `zoomIn()` と `zoomOut()` 用に最も細かいものから粗いものへビュー ID を並べます。`resourceWindow` と `slotWindow`（半開区間）はウィンドウ分だけをレイアウトして全体の件数を公開するため、アプリの仮想スクロールから駆動できます（Chrono は仮想スクロールを同梱しません）。`resourceId` のないイベントはリソースビューに表示されません。未対応：リソース間のドラッグ、リソースごとの稼働時間、`scrollToTime`、treegrid の矢印キーナビゲーション。

## Date

独立したスタイルなしの 5 つのコンポーネント：`DateInput`、`DatePanel`、`DateRangeInput`、`DateRangePanel`、`MultiDatePanel`。単体でも、共有値で連携させても、任意のポップアップ内でも動作します。Chrono にはポップアップがありません。開く・配置する・閉じる処理はあなたのアプリが担当します。

### Date quick start

入力フィールドとパネルで 1 つの値を共有します。入力するとパネルが移動し、日を選ぶとフィールドが埋まります。

```html
<div id="check-in" data-chrono-date-input data-name="check-in"></div>
<div data-chrono-date-panel data-chrono-for="check-in"></div>

<script type="module">
  import { initDateElements } from "@zealakit/chrono-vanilla/date";

  const stop = initDateElements(document);
  document.addEventListener("chrono:valuecommit", (event) => {
    console.log(event.detail.value); // "2026-11-17"
  });
</script>
```

### API

すべてのパーツは任意です。子要素なしでレンダリングされたパネルや入力はデフォルトレイアウトを描画します。独自にパーツを組み合わせることもできます。

| API | 用途 | 備考 |
| --- | --- | --- |
| `initDateElements(root)` | 宣言的セットアップ | `data-*` オプションを読み取り、スタイルなしのマークアップをレンダリングし、クリーンアップ関数を返します |
| `createDateInput`, `createDateRangeInput` | コントローラー専用フィールド | 委譲リスナー。あなたがレンダリングして `applyAttributes` を呼び出します |
| `createDatePanel`, `createDateRangePanel`, `createMultiDatePanel` | コントローラー専用パネル | `[data-chrono-key]` でのクリック・キー・ホバー。レンダリング後に `syncFocus()` を呼び出します |

### Change and commit

`onValueChange` は未確定の範囲を含めすべての変更で発火します。`onValueCommit` は選択が完了したときに発火します：日付が選ばれたとき、範囲の両端が揃ったとき、または入力された値がフォーカスアウトや Enter 時に有効なときです。確定時にポップアップを閉じてください。複数選択は自動では確定しないため、`commit()` を呼び出してください。

### Date keyboard

矢印キー、Home/End、PageUp/PageDown でフォーカスを移動します。Enter または Space で選択します（マルチパネルでは切り替え、Shift+Enter で最後の日からの範囲を追加）。Ctrl または Cmd と ArrowUp で上の階層（日、月、年）へ移動します。Escape は範囲の下書きをキャンセルし、それ以外の場合はポップアップが閉じられるようそのまま残します。入力欄では数字を入力すると次のパートへ進み、ArrowUp と ArrowDown で循環しながら増減し、Backspace でパートを消去し、ArrowLeft と ArrowRight でパート間を移動します（右から左の言語では反転します）。

### Forms and validity

`name` を設定すると、ルートが ISO 値（`2026-11-17`）を持つ隠し入力をレンダリングします。範囲では `name-start` と `name-end`（または `startName` と `endName`）を使い、マルチパネルはフィールドではありません。フォームのリセットで `defaultValue` に戻ります。無効な入力は入力内容を保持したまま、`validity`（`empty`、`incomplete`、`invalid-date`、`before-min`、`after-max`、`disabled`、`unavailable`、`valid`）を `aria-invalid` と `data-invalid` として報告します。エラーテキストはあなたが用意します。

### Range presets

`getPresetRange(preset, { today, weekStartsOn, fiscalYearStartMonth })` は、`today`、`yesterday`、`last7Days`、`last30Days`、`thisWeek`、`lastWeek`、`thisMonth`、`lastMonth`、`thisQuarter`、`lastQuarter`、`yearToDate`、`thisYear`、`lastYear`、またはカスタム `{ unit, amount, align }` の両端を含む範囲を返します。`matchPreset` は現在の値に一致するプリセットを判定し、独自のボタンの `aria-pressed` に使えます。プリセットは純粋なヘルパーであり、ボタンはあなたが作成します。

### Popup recipes

任意のポップアップライブラリにパネルを配置できます：フォーカスがパネルへ移るように `autoFocus` を設定し（インラインパネルがフォーカスを奪わないようデフォルトではオフです）、`onValueCommit` で閉じてポップアップにフォーカスを戻させます。パネルは範囲の下書きをキャンセルした直後を除き Escape を止めません。基盤型 `DateInput` は、`DateInput` がコンポーネントになったため、アダプターから `DateInputValue` としてエクスポートされます。

## Time

日付もタイムゾーンも持たない、独立したスタイルなしの 4 つのコンポーネント：`TimeInput`、`TimePanel`、`TimeRangeInput`、`TimeRangePanel`。営業時間、勤務時間、日次スケジュール、予約枠に適しています。Date コンポーネントと同様に独自のポップアップは持ちません。

### Time quick start

セグメント化されたフィールドとパネルで 1 つの値を共有します。入力するとパネルが移動し、選択肢を選ぶとフィールドが埋まります。

```html
<div id="opens" data-chrono-time-input data-name="opens"></div>
<div data-chrono-time-panel data-chrono-for="opens" data-step="15"></div>

<script type="module">
  import { initTimeElements } from "@zealakit/chrono-vanilla/time";

  const stop = initTimeElements(document);
  document.addEventListener("chrono:valuecommit", (event) => {
    console.log(event.detail.value); // "21:30"
  });
</script>
```

### Time API

すべてのパーツは任意です。子要素なしでレンダリングされたパネルはデフォルトレイアウトを描画します。

| API | 用途 | 備考 |
| --- | --- | --- |
| `initTimeElements(root)` | 宣言的セットアップ | `data-*` オプションを読み取り、スタイルなしのマークアップをレンダリングし、クリーンアップ関数を返します |
| `createTimeInput`, `createTimeRangeInput` | コントローラー専用フィールド | 委譲リスナー。あなたがレンダリングして `applyAttributes` を呼び出します |
| `createTimePanel`, `createTimeRangePanel` | コントローラー専用パネル | `[role="option"]` でのクリック・キー・ホバー。レンダリング後に `syncFocus()` を呼び出します |

### Layouts and slots

`layout="columns"` はパートごと（時、分、秒、午前/午後）に 1 つのリストボックスを表示します。`layout="list"` は `step` ごとの時刻リストボックス、または `slotDuration` や明示的な `slots` 配列（`{ start, end?, available?, data? }`）によるスロットのリストボックスを表示します。スロットの `data` はあなたのものなので、選択肢の内容から読み取ってください。`groupBy` は `"hour"`、`"dayPeriod"`（`Intl` からのラベル）、または独自の関数を受け取ります。`granularity` は `hour`、`minute`、`second`、`hourCycle` は `h12` または `h23`（デフォルトはロケール依存）、`step` は分または秒の間隔を設定します。許可されない時刻や選択肢はフォーカス可能のままですが選択できません。

### Overnight ranges

時刻範囲は半開区間 `[start, end)` です。`allowOvernight` を使うと、`start` より前の `end` は翌日を意味します（`23:00` から `02:00`、`duration` は 180 分、`crossesMidnight` は true）。`09:00` から `09:00` は常に `end-before-start` です。`minDuration` と `maxDuration`（分）はそれらに違反する選択肢に `data-range-blocked` を付けます。リストでは 2 回の選択で範囲が作られ、`slotDuration` がある場合は選択されたスロットの終了時刻が範囲の終わりになります。

### Time keyboard

パネルは 1 つの Tab ストップです。列モードでは左右の矢印で列を切り替え、上下の矢印で列内を移動し、Home と End で両端にジャンプし、PageUp と PageDown で 3 時間または 15 分移動し、数字で先行入力（`1` の次に `5` で 15 にフォーカス）し、Enter または Space で選択します。リストモードでは上下の矢印、Home、End、PageUp、PageDown で移動し、数字で先行入力できます。Escape は範囲の下書きのみをキャンセルします。入力欄では数字を入力すると次のパートへ進み、ArrowUp と ArrowDown で `step` 単位に循環増減し、`a` または `p`（ローカライズされたラベルの頭文字）を入力すると午前/午後が設定されます。

### Time forms and validity

`name` を設定すると、ルートが `09:30`（`granularity="second"` の場合は `09:30:15`）の隠し入力をレンダリングします。範囲では `name-start` と `name-end` を使います。入力された値は書き換えられません：`step` に乗らない値はそのまま保持され、`validity: "off-step"` として報告されます（フォーカスアウト時に丸めたい場合は `snapTime` があります）。その他の状態は `empty`、`incomplete`、`before-min`、`after-max`、`disabled`、`unavailable`、`valid` に加え、範囲用の `end-before-start`、`too-short`、`too-long` です。テキストモードでは `9`、`930`、`9:30`、`9.30`、`9h30`、`21:30`、`9:30 pm`、`9 PM` がすべて解析されます。

### Time popup recipes

Date パネルと同様に任意のポップアップライブラリにパネルを配置できます：ポップアップ内で `autoFocus` を設定し、`onValueCommit`（列モードの範囲では終了側セットの最後の列）で閉じてポップアップにフォーカスを戻させます。基盤型 `TimeInput` は、`TimeInput` がコンポーネントになったため、アダプターから `TimeInputValue` としてエクスポートされます。`BookingSlot` がスロット型です（基盤の `TimeSlot` は Calendar の時間軸スロットです）。

## DateTime

Date と Time を組み合わせる 4 つのコンポーネント：`DateTimeInput`、`DateTimePanel`、`DateTimeRangeInput`、`DateTimeRangePanel`。Date と Time のコントローラーとパーツを再利用し、両方を必要とする部分（パート間の制限、タイムゾーン、夏時間）だけを追加します。ポップアップもタイムゾーンピッカーもありません。ゾーンの選択はあなたの UI です。

### DateTime quick start

フィールドとパネルで 1 つの値を共有します。タイムゾーンを指定すると値は `ZonedDateTime` になり、指定しないとプレーンな壁時計時刻 `PlainDateTime` になります。

```html
<div id="at" data-chrono-datetime-input data-time-zone="Asia/Ho_Chi_Minh" data-name="at"></div>
<div data-chrono-datetime-panel data-chrono-for="at" data-time-zone="Asia/Ho_Chi_Minh" data-disable-past data-default-time="09:00"></div>

<script type="module">
  import { initDateTimeElements } from "@zealakit/chrono-vanilla/datetime";

  const stop = initDateTimeElements(document);
  document.addEventListener("chrono:valuecommit", (event) => {
    console.log(event.detail.value); // "2026-11-17T09:30:00+07:00[Asia/Ho_Chi_Minh]"
  });
</script>
```

### DateTime API

コンテナーは Date と Time のコンテキストを提供し、内部のグリッド・セル・列・選択肢は `/date` と `/time` からインポートするパーツです。空の `DateTimePanel` はデフォルトレイアウトを描画します。

| API | 用途 | 備考 |
| --- | --- | --- |
| `initDateTimeElements(root)` | 宣言的セットアップ | `data-*` オプションを読み取り、日付と時刻のマークアップをレンダリングし、クリーンアップ関数を返します |
| `createDateTimeInput`, `createDateTimeRangeInput` | コントローラー専用フィールド | 委譲リスナー。あなたがレンダリングして `applyAttributes` を呼び出します |
| `createDateTimePanel`, `createDateTimeRangePanel` | コントローラー専用パネル | 日付と時刻のホスト：`[data-chrono-datetime-date]`、`[data-chrono-datetime-time]` |

### Time zones and daylight saving time

`timeZone` はユーザーが見て編集するゾーンです。`valueTimeZone`（例：`"UTC"`）は出力される値のゾーンであり、同じ瞬間をあなたの方法で保存します。`disambiguation`（`compatible`、`earlier`、`later`、`reject`）は夏時間のギャップまたは重複に入った壁時計時刻の扱いを決めます。ギャップ内の時刻は入力された壁時計時刻を画面に保ち `data-adjusted` を設定し、`reject` では状態が `nonexistent-time` になります。`getDayInstants` はその日の実際の瞬間を列挙し（繰り返される時刻はオフセット付きで 2 回現れます）、`resolveWall` は 1 つの壁時計時刻がどう解決されるかを示します。

### Limits, default time and commit

`min` と `max` は日時を受け取り、範囲外の日は無効化され、境界日には `min` より前または `max` より後の時刻が無効化されます。`disablePast` は `timeZone` における現在時刻を `min` にします（`now` は注入可能）。`isTimeDisabled(time, date)` は選択された日付を受け取ります。`defaultTime` は先に日付が選ばれたときに時刻を埋めるため、値が即座に完結します。新しい日付を選ぶと時刻は維持され、無効になる場合は値が `null` になって選択肢がマークされます。`onValueCommit` は時刻パートが確定したときに発火し、日付を選んだときには発火しません。範囲は終了時刻が確定したときに確定し、`minDuration` と `maxDuration`（分）は違反する終了時刻を無効化します。

### DateTime forms and text mode

`name` を設定すると、ルートが隠し入力をレンダリングします：ゾーン付き値ではオフセット付き ISO 値（`2026-11-17T09:30:00+07:00`）、それ以外は `2026-11-17T09:30` です。`formValue(value)` で置き換えられます（例：UTC を送信する場合）。範囲は `name-start` と `name-end` を使います。セグメントモードでは日付と時刻のパートが 1 つの Tab ストップになり、テキストモードではラベル付きの 2 つのネイティブ入力がそれぞれ独立して解析され、`2026-11-17T09:30` や `17/11/2026 9:30` のような完全な日時を貼り付けると両方が埋まります。

### Which component do I need?

あなたの値を保持できる最小のコンポーネントを選んでください。`DateTimeInputValue` は基盤型 `DateTimeInput` です（現在は同名のコンポーネントがあります）。

| 必要なもの | 使用するコンポーネント |
| --- | --- |
| 1 つの日付 | `DateInput`, `DatePanel` (`/date`) |
| 日付の範囲または複数の日付 | `DateRangeInput`, `DateRangePanel`, `MultiDatePanel` (`/date`) |
| 時刻またはスロット | `TimeInput`, `TimePanel` (`/time`) |
| 営業時間またはシフト | `TimeRangeInput`, `TimeRangePanel` (`/time`) |
| タイムゾーン付きの瞬間 | `DateTimeInput`, `DateTimePanel` (`/datetime`) |
| ある瞬間から別の瞬間までの予約 | `DateTimeRangeInput`, `DateTimeRangePanel` (`/datetime`) |
| イベント付きの日別ビュー | `Calendar`, `MiniCalendar` (`/calendar`) |

## Availability

可用性を一度記述して `availability` として渡すと、Chrono はカレンダー上で休業時間を網掛けし、すべてのピッカーで同じ時間帯をブロックします。`blocked` は `open` より優先され、ルールは仕様の `timeZone` で実行され、`leadTime`、`cutoffTime`、`bookingWindow` は選択できる最短・最遠のタイミングを制限します。

```ts
const calendar = createCalendar(root, {
  availability: { blocked: [{ type: "daily", start: "18:00", end: "08:00" }] },
});
for (const piece of calendar.getState().backgrounds) {
  const element = document.createElement("div");
  applyAttributes(element, calendar.getBackgroundAttributes(piece));
  overlay.append(element);
}
```

| オプション | 場所 | 用途 |
| --- | --- | --- |
| `availability` | Calendar およびすべての date、time、datetime パーツ | 仕様、コンパイル済みモデル、またはドラッグコンテキストの関数。 |
| `backgrounds` | Calendar | `"unavailable"`（デフォルト）、`"available"`、`"both"`、または `false`。 |
| `availabilityBlocksInteraction` | Calendar | デフォルト `true`。休業時間をまたぐ選択や移動は無効になります。 |
| `getResourceAvailability` | Calendar | リソースビュー用のリソースごとの営業時間。 |
| `getAvailabilityLabel` | Calendar | ブロックされたルールの文言（デフォルトでは最初のルールの `reason`）。 |

Chrono は提案し、アプリが決定します。実際の空き状況（部屋、スタッフ、在庫）はあなたのデータ層に留まります。月セルには `data-unavailable` と `data-partially-available` が付き、背景片は `aria-hidden` で `data-status`、`data-rule-id`、`--chrono-background-*` の位置を持ちます。

## Messages

すべてのアクセシブルな名前と状態語はメッセージです。以下のキーのいずれかを `messages` に渡して上書きできます（他のキーは英語のデフォルトのままになります）。`{name}` プレースホルダーを含む値はそれを保持してください。

| キー | デフォルト |
| --- | --- |
| `today` | `today` |
| `selected` | `selected` |
| `unavailable` | `unavailable` |
| `partiallyAvailable` | `partially available` |
| `disabled` | `disabled` |
| `rangeStart` | `range start` |
| `rangeEnd` | `range end` |
| `inRange` | `in range` |
| `previous` | `Previous` |
| `next` | `Next` |
| `goToToday` | `Today` |
| `calendar` | `Calendar` |
| `weekNumber` | `Week {number}` |
| `hasEvents` | `has events` |
| `events` | `events` |
| `moreEvents` | `{count} more events` |
| `allDay` | `All day` |
| `cellEvents` | `{count} events` |
| `selectionCreated` | `Selected {range}` |
| `selectionCancelled` | `Selection cancelled` |
| `eventSelected` | `Event selected` |
| `recurring` | `recurring event` |
| `editInstructions` | `Press M to move, R to resize` |
| `moving` | `Moving {event}, {range}` |
| `resizing` | `Resizing {event}, {range}` |
| `movedTo` | `Moved to {range}` |
| `resizedTo` | `Resized to {range}` |
| `changeCancelled` | `Change cancelled` |
| `notAllowedHere` | `Not allowed here` |
| `chooseMonth` | `Choose month` |
| `chooseYear` | `Choose year` |
| `clear` | `Clear` |
| `startDate` | `Start date` |
| `endDate` | `End date` |
| `selectedCount` | `{count} dates selected` |
| `placeholderDay` | `dd` |
| `placeholderMonth` | `mm` |
| `placeholderYear` | `yyyy` |
| `day` | `Day` |
| `month` | `Month` |
| `year` | `Year` |
| `empty` | `Empty` |
| `placeholderHour` | `hh` |
| `placeholderMinute` | `mm` |
| `placeholderSecond` | `ss` |
| `placeholderDayPeriod` | `--` |
| `hour` | `Hour` |
| `minute` | `Minute` |
| `second` | `Second` |
| `dayPeriod` | `AM/PM` |
| `startTime` | `Start time` |
| `endTime` | `End time` |
| `time` | `Time` |
| `date` | `Date` |
| `adjustedTime` | `adjusted for daylight saving time` |
| `timeZone` | `Time zone` |
| `startDateTime` | `Start date and time` |
| `endDateTime` | `End date and time` |

## Styling hooks

| 属性 | 場所 | 用途 |
| --- | --- | --- |
| `data-chrono-calendar` | root | カレンダーのルートを示します。`data-view` と `data-layout` がアクティブなビューとレイアウトを保持します。 |
| `data-today` | cells, headers | その日が今日であることを示します。`aria-current="date"` も設定されます。 |
| `data-selected`, `data-highlighted` | cells, headers | `selectedDate` と `highlightedDates` から設定されます。 |
| `data-outside-month`, `data-weekend`, `data-hidden` | cells | 表示中の月以外の日、週末、または `hiddenDays` で非表示の日。 |
| `data-focused` | cells, headers | ロービング tabindex の日。キーボードフォーカスリング用に `:focus-visible` をスタイル設定してください。 |
| `data-disabled` | cells, nav buttons | `min` と `max` の範囲外、またはそれ以上移動できない状態。`aria-disabled` も設定されます。 |
| `data-marked`, `data-in-range` | Mini Calendar cells | `isMarked` によるマーク、および同期された表示範囲内。 |
| `data-slot-start`, `data-working-hours` | time grid slots | スロットの開始時刻と、稼働時間内かどうか。 |
| `data-chrono-key` | cells, headers | セルの ISO 日付。テストや委譲リスナーに便利です。 |

## Compatibility

**パブリック API**（1.0 以降）は、アダプターエントリーのすべてのエクスポート、コンポーネントの props とイベント、文書化された `data-*` 属性と ARIA ロール、すべての `--chrono-*` カスタムプロパティ、文書化されたキーボード操作、および値型です。破壊的変更はメジャーバージョンでのみ出荷され、`data-*` 属性やカスタムプロパティの名前変更・削除も破壊的変更とみなされます。非推奨化はマイナーバージョンで開発時警告と README の注記によって告知され、早くとも次のメジャーバージョンで削除されます。core の内部実装、`src/shared/`、`dist` 内のファイル構成、開発時警告の正確な文言はパブリックではありません。

**サポート環境：** Chrome、Edge、Firefox、Safari の最新 2 バージョン、および現在の iOS Safari と Android Chrome。React 18 と 19、Vue 3.5 以降、Svelte 5。

## Agent Skill

[Chrono Vanilla スキル](https://github.com/zealakit/chrono/blob/main/skills/chrono-vanilla.md)では、エージェント向けの統合手順を解説しています。

## License

MIT © Zealakit

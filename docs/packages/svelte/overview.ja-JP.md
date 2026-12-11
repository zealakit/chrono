# @zealakit/chrono-svelte

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Svelte 向けのヘッドレス Calendar コンポーネント：月、週、稼働週、日、アジェンダ、複数月、カスタムビュー、ナビゲーション、および Mini Calendar。見た目のスタイリングはすべてあなたの管理下にあります。

Chrono は CSS を同梱せず、視覚スタイルを一切設定しません。各パーツはあなた自身の要素とクラスを描画し、状態は `data-*` と ARIA 属性として公開されるため、すべての見た目はあなたの CSS が決めます。

1.0 未満：API はマイナーバージョン間で変更される可能性があります。

> **Note**
> Chrono は、焦点を絞ったヘッドレスな Calendar ビューと Date、Time、DateTime コンポーネントのセットです。CSS を同梱せず、スタイル付きのマークアップも描画しないため、見た目を完全にコントロールできます。リリース 0.8.0 ではオプトインのパックとして繰り返しイベントが追加されました。新しい `/date` エントリーは日付入力とパネルを、`/time` エントリーは時刻入力とパネルを、`/datetime` エントリーはそれらを組み合わせて提供します。
>
> Chrono は完全な UI ライブラリやデザインシステムではなく、ポップアップ、オーバーレイ、位置決めのコードも含みません。必要な場合は独自のポップアップの中にパネルを配置してください。

## Install

```bash
pnpm add @zealakit/chrono @zealakit/chrono-svelte @zealakit/ui-engine
```

ピア依存関係：`svelte` `^5.20.0`。

## Calendar

### Quick start

カレンダーを作成し、各パーツを組み合わせます。すべてのパーツは任意であり、必要なものだけを描画します。

```svelte
<script lang="ts">
  import {
    Calendar,
    CalendarMonthGrid,
    CalendarNextButton,
    CalendarPrevButton,
    CalendarTitle,
  } from "@zealakit/chrono-svelte";
</script>

<Calendar locale="en-US" weekStartsOn={1}>
  <CalendarPrevButton>Prev</CalendarPrevButton>
  <CalendarTitle />
  <CalendarNextButton>Next</CalendarNextButton>
  <CalendarMonthGrid class="month" />
</Calendar>
```

### Import styles

すべてのドメインはルートエントリーからも、独自のサブパスからもインポートできます。どちらも同じバインディングを返すため、自由に混在できます。

```ts
// Domain subpath
import { Calendar, CalendarMonthGrid } from "@zealakit/chrono-svelte/calendar";

// Root entry: re-exports every domain, same bindings
import { Calendar, getCalendarTitle } from "@zealakit/chrono-svelte";
```

ルートは同じユーティリティも再エクスポートしているため、Server Component やサーバーアクションからコンポーネントコードを読み込まずに呼び出せます。

### Parts

| Part | Renders | Purpose |
| --- | --- | --- |
| `Calendar` | `div` | カレンダーを作成します。以下のオプションを受け取ります。 |
| `CalendarTitle` | `h2` | タイトルテキスト。変更時に polite にアナウンスされます。 |
| `CalendarPrevButton`, `CalendarNextButton`, `CalendarTodayButton` | `button` | ナビゲーション。前へ・次へボタンは `min` と `max` で `aria-disabled` を受け取ります。 |
| `CalendarViewButton` | `button` | その `view` に切り替えます。`aria-pressed` がアクティブなビューを示します。 |
| `CalendarMonthGrid` | `table` | 曜日ヘッダー、任意の週番号、1 日 1 セル。`month` は複数月ビューのグリッドを選択します。 |
| `CalendarWeekdayHeader`, `CalendarWeekNumber`, `CalendarCell` | `th`, `th`, `td` | 月グリッドの構成要素。独自のグリッドを構築するときに使います。 |
| `CalendarTimeGrid` | `div` | 日付列とタイムスロット。イベントはまだ含まれません。 |
| `CalendarTimeGridColumnHeader` | `div` | タイムグリッドのフォーカス可能な日付ヘッダー。 |
| `CalendarTimeGridSlot` | `div` | ある日の 1 つのスロット。まだフォーカス不可です。 |
| `CalendarAgenda`, `CalendarAgendaDay` | `ul`, `li` | アジェンダリストとその日付。 |
| `MiniCalendar` | `div` | メインのカレンダーと任意で同期できる月間カレンダー。 |
| `MiniCalendarTitle`, `MiniCalendarPrevButton`, `MiniCalendarNextButton` | `h2`, `button`, `button` | Mini Calendar のタイトルとページ送り。 |
| `MiniCalendarGrid`, `MiniCalendarWeekdayHeader`, `MiniCalendarCell` | `table`, `th`, `td` | Mini Calendar のグリッドとその構成要素。 |

### Calendar options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `view` | `string` | — | 制御されたビュー id：`month`、`week`、`workWeek`、`day`、`agenda`、`multiMonth`、またはカスタムビュー。 |
| `defaultView` | `string` | `"month"` | 非制御時の初期ビュー。 |
| `date` | `DateInput` | — | 範囲を構築する基準となる制御された日付。 |
| `defaultDate` | `DateInput` | today | 非制御時の初期日付。 |
| `onViewChange` | `(view) => void` | — | ビューが変更されました。 |
| `onDateChange` | `(date) => void` | — | 範囲の基準となる日付が変更されました。 |
| `onVisibleRangeChange` | `(range, { view }) => void` | — | マウント後に 1 回、および表示範囲が変わるたびに発火します。この範囲のイベントを読み込んでください。 |
| `onDateActivate` | `(date, { view, source }) => void` | — | 日付がクリックされたか Enter が押されました。Calendar はそれ以外何もしません。意味はあなたが決めます。 |
| `views` | `Record<string, ViewDefinition>` | — | 組み込みビューにマージされるカスタムビュー。 |
| `locale` | `string` | runtime locale | BCP 47 タグ。サーバーレンダリング時に渡してください。 |
| `weekStartsOn` | `1`–`7` | locale | 週の最初の曜日、1 = 月曜日。 |
| `hiddenDays` | `DayOfWeek[]` | `[]` | すべてのレイアウトで指定の曜日を非表示にします。 |
| `timeZone` | `string` | runtime zone | 今日がどの日かを判定するための IANA タイムゾーン。 |
| `now` | `number` | `Date.now()` | 現在時刻として使う epoch ミリ秒。サーバーレンダリング時に渡してください。 |
| `min`, `max` | `DateInput` | — | ナビゲーションを制限します。範囲外の日付には `data-disabled` が付きます。 |
| `timeGrid` | `{ start, end, step, workingHours }` | 30-minute slots | タイムグリッドの時間軸。`step` は分単位、`workingHours` は `{ start, end, days }`。 |
| `weekNumbers` | `"iso" \| "locale" \| false` | `false` | 月グリッドに週番号を表示します。 |
| `messages` | `Partial<Messages>` | English | アクセシブルな名前と状態語。英語のみ同梱されているため、翻訳するには独自の値を渡してください。 |
| `selectedDate` | `DateInput` | — | 日付に `data-selected` を付けます。Calendar 自体は変更せず、たとえば `onDateActivate` などから設定します。 |
| `highlightedDates` | `DateInput[] \| (date) => boolean` | — | 日付に `data-highlighted` を付けます。 |

### Views

ビューはデータであり、レイアウト、長さ、配置で構成されます。`views` を通じて独自のビューを追加できます。

| View | Layout | Range |
| --- | --- | --- |
| `month` | month | 前後の日付を含む 1 か月、6 行。 |
| `week` | time grid | 1 週間。 |
| `workWeek` | time grid | ロケールの週末を除いた 1 週間。 |
| `day` | time grid | 1 日。 |
| `agenda` | list | 基準日から 7 日間。 |
| `multiMonth` | month | 3 か月。 |

```svelte
<Calendar
  views={{ threeDay: { layout: "time-grid", length: { days: 3 }, align: "day" } }}
  defaultView="threeDay"
/>
```

### Controlled usage

非制御で使う場合は `view` と `date` を未指定にし、自分で制御することもできます。Calendar は変更を通知するだけで、何も永続化しません。

```svelte
<script lang="ts">
  let view = $state("month");
  let date = $state(toPlainDate("2026-11-17"));
</script>

<Calendar bind:view {date} onDateChange={(next) => (date = next)} />
```

### Mini Calendar

Mini Calendar は独自の月を持ちます。`syncWith` を渡すと、メインの日付がその月を離れたときにメインカレンダーに追従します。ユーザーは引き続き独立してページ送りできます。

```svelte
<MiniCalendar
  syncWith={range ? { date, visibleRange: range } : undefined}
  isMarked={hasEvents}
  onNavigate={(next) => (date = next)}
>
  <MiniCalendarPrevButton />
  <MiniCalendarTitle />
  <MiniCalendarNextButton />
  <MiniCalendarGrid />
</MiniCalendar>
```

`MiniCalendar` は `month` / `defaultMonth` / `onMonthChange`、`syncWith`（メインカレンダーの `{ date, visibleRange }`）、`isMarked`（`(date) => boolean`、例：イベントがある日）、`onNavigate`（`(date) => void`）、および共通の `locale`、`weekStartsOn`、`timeZone`、`now`、`min`、`max`、`weekNumbers`、`messages`、`selectedDate`、`highlightedDates` を受け取ります。

### Keyboard

| Key | Action |
| --- | --- |
| `←` `→` | 前日または翌日。右から左のロケールでは反転します。 |
| `↑` `↓` | 月グリッドでは前週または翌週、アジェンダでは前日または翌日。 |
| `Home` `End` | 週の先頭または末尾、あるいはタイムグリッドやアジェンダの最初または最後の日。 |
| `PageUp` `PageDown` | 前または次の範囲（月、週など）。月グリッドでは `Shift` で 1 年単位の移動。 |
| `Enter` | フォーカス中の日付をアクティベートします（`onDateActivate`）。 |

### Server rendering

サーバーとクライアントが同じマークアップを描画するように `now` と `locale`（および `timeZone`）を渡してください。これらがないと、Chrono はランタイムの時計とロケールを読み取り、サーバーとブラウザで結果が異なります。

```svelte
<Calendar {now} locale="en-US" timeZone="UTC" />
```

## SvelteKit

描画中に DOM に触れる処理はありません。SvelteKit では通常どおりカレンダーを描画し、サーバーから `now` と `locale` を渡してください。

```ts
// Utilities have no browser dependency and run on the server.
import { getCalendarTitle, getRange } from "@zealakit/chrono-svelte/calendar";
```

## Events

`events` を渡し、`CalendarEvents` と `CalendarEvent` で各セルのセグメントを描画します。Chrono はレーン、列、オーバーフロー、継続フラグを計算し、あなたが中身を描画します。`eventLimit="auto"` を渡すと表示セルを計測し、`onSelectRange` をリッスンするとドラッグ作成ができます。

```svelte
<Calendar {events} eventLimit="auto" onSelectRange={create}>
  <CalendarMonthGrid>
    {#snippet children(day)}
      <CalendarEvents {day}>
        {#snippet children(segments)}
          {#each segments as segment (segment.key)}<CalendarEvent {segment} />{/each}
        {/snippet}
      </CalendarEvents>
    {/snippet}
  </CalendarMonthGrid>
</Calendar>
```

| Part | Renders | Purpose |
| --- | --- | --- |
| `CalendarEvents` | `div` | 1 つのセルのイベントリスト。スニペットはそのセルのセグメントを受け取ります。 |
| `CalendarEvent` | `div` | 1 つのセグメント。`segment.event` に元のオブジェクトが入ります。 |
| `CalendarMoreButton` | `button` | 「+N more」コントロール。`onMoreActivate` を呼び出します。 |
| `CalendarAllDayRow` | `div` | タイムグリッドの終日行。スニペットは `{ days, segments }` を受け取ります。 |
| `CalendarNowIndicator` | `div` | 現在時刻ライン。時間軸の内側にあるときのみ描画されます。 |
| `CalendarSelectionPreview` | `div` | 対象となる日ごとに 1 つの選択プレビュー片。 |

イベントの位置は `--chrono-event-*` カスタムプロパティの単位なし数値であり、単位とレイアウト手法はあなたの CSS が決めます。`Enter` または `F2` でセルのイベントに入り、`Space` で選択、`Enter` でアクティベート、`Escape` で日付に戻ります。

### Recurring events

繰り返しイベントは**オプトインのパック**です。`recurrence` をインポートして `recurrence` オプションとして渡します。インポートしないアプリは基本サイズのままとなり、各シリーズの最初のオカレンスのみが表示されます。

```svelte
<script>
  import { Calendar, CalendarEvent, CalendarEvents, CalendarMonthGrid, recurrence } from "@zealakit/chrono-svelte";
</script>

<Calendar {recurrence} {events}>
  <CalendarMonthGrid>
    {#snippet children(day)}
      <CalendarEvents {day}>
        {#snippet children(segments)}
          {#each segments as segment (segment.key)}<CalendarEvent {segment} />{/each}
        {/snippet}
      </CalendarEvents>
    {/snippet}
  </CalendarMonthGrid>
</Calendar>
```

シリーズに `rrule`（RFC 5545 値またはパース済みルール）と、任意で `exdates` および `rdates` を設定します。Chrono は `FREQ` の DAILY、WEEKLY、MONTHLY、YEARLY と、`INTERVAL`、`COUNT`、`UNTIL`、`BYDAY`（`-1FR` のような序数付きを含む）、`BYMONTHDAY`、`BYMONTH`、`WKST` をサポートします。このサブセット外のものは最初のオカレンスにフォールバックし、シリーズとエラーコードごとに 1 回 `onRecurrenceError(event, error)` を呼び出します。

- オカレンスは表示 `timeZone` におけるシリーズの壁時計時刻を維持するため、09:00 のスタンドアップは夏時間をまたいでも 09:00 のままです。
- `COUNT` は `exdates` の前に生成されたオカレンスを数えます。`UNTIL` は両端を含みます。無効な日付（2 月 31 日）はスキップされます。
- オーバーライドは `recurringId`（シリーズ id）と `recurrenceId`（元のオカレンス開始時刻）を持つイベントです。そのオカレンスを置き換えます。
- `segment.recurrence` は `{ recurringId, occurrenceStart, isOverride, series }` を保持します。オカレンスキーは `${seriesId}:${occurrenceStart}` です。
- 編集は依然として提案です：`onEventChange` も `change.recurrence` を受け取ります。この回のみ、これ以降すべて、またはすべてのオカレンスを変更するかをユーザーに尋ねたうえで、`applyRecurrenceChange` または `applyRecurrenceDelete` を呼び出し、返されたイベントを自分で永続化してください。Chrono は `events` を決して書き換えません。
- `expandRecurrence`、`parseRRule`、`stringifyRRule` は純粋関数であるため、サーバー側でも同じルールを展開できます。

### Move and resize

`editable` を設定すると、イベントの移動とリサイズが可能になります。Chrono は変更を**提案**するだけです：`onEventChange(proposal)` が `{ kind, event, from, to, source }` を受け取り、あなたのアプリが判断します。`false`（または `false` に解決する Promise）を返すと拒否され、それ以外は承認されて、あなたの `events` に新しい時刻が含まれるまで（または `pendingTimeout`、既定 10 秒が切れるまで）イベントは `data-pending` 状態になります。Chrono 自身が `events` を変更したり、永続化や同期を行ったりすることはありません。

```svelte
<Calendar editable {events} onEventChange={(change) => save(change)}>
  <CalendarMonthGrid>
    {#snippet children(day)}
      <CalendarEvents {day}>
        {#snippet children(segments)}
          {#each segments as segment (segment.key)}
            <CalendarEvent {segment}>
              <CalendarEventResizeHandle {segment} edge="end" />
            </CalendarEvent>
          {/each}
        {/snippet}
      </CalendarEvents>
      <CalendarEventDragPreview {day} />
    {/snippet}
  </CalendarMonthGrid>
</Calendar>
```

| Option | Purpose |
| --- | --- |
| `editable`, `isEventEditable` | カレンダー全体またはイベント単位で編集を有効にします。イベント側でも `editable`、`movable`、`resizable` を `false` に設定できます。 |
| `snapDuration`, `defaultTimedDuration` | スナップする分数（既定：スロット長）と、終日イベントをタイムグリッドにドロップしたときの長さ（既定 60）。 |
| `allowAllDayConversion` | 終日行とタイムグリッド間のドラッグを許可します（既定 `true`）。 |
| `validateEventChange` | `false` を返すとターゲットに `data-invalid` を付け、ドロップをブロックします。 |
| `autoScroll`, `scrollContainer` | ポインターが端に近いときにコンテナをスクロールします。 |
| `keyboardShortcuts` | `M` で移動、`R` で終了時刻をリサイズ、`Shift+R` で開始時刻をリサイズ。`false` で無効化。矢印でステップ移動、`Enter` で確定、`Escape` でキャンセル。 |

`CalendarEventResizeHandle` はイベント内にハンドルを描画し、`CalendarEventDragPreview` はドラッグ中に対象セルごとに 1 つの `aria-hidden` プレビュー片を描画します。Chrono は `data-*` 状態と `--chrono-*` 数値のみを書き込むため、CSS でイベントとハンドルに `touch-action: none` を指定し、`[data-dragging]`、`[data-pending]`、`[data-invalid]` を自分でスタイル付けしてください。ドラッグ開始には 4 px の移動（タッチでは 400 ms の長押し）が必要なため、クリックは引き続き選択として動作します。

### Resources

リソースビューは**オプトインのビューパック**です。`resourceViews` をインポートして `views` に渡すことで、リソースを使わないアプリにコードを含めずに済みます。`resources`（フラットなリスト、`parentId` でツリーを構成）を渡し、イベントに `resourceId`（1 つの id、または複数リソースに表示する場合は配列）を指定します。Chrono は列、行、イベントのレイアウトを行い、リソース、権限、ルールはあなたのアプリが管理します。

```svelte
<Calendar views={resourceViews} defaultView="timelineWeek" resources={rooms} events={bookings}>
  <CalendarTimeline>
    {#snippet children(layout)}
      {#each layout.rows as row (row.key)}
        <CalendarTimelineRow {row}>
          <CalendarTimelineRowHeader {row} />
          {#each layout.pieces.filter((p) => p.rowKey === row.key) as piece (piece.key)}
            <CalendarResourceEvent {piece} />
          {/each}
        </CalendarTimelineRow>
      {/each}
    {/snippet}
  </CalendarTimeline>
</Calendar>
```

折りたたみ状態は `bind:collapsedResourceIds` です。

| View | Layout |
| --- | --- |
| `resourceDay`, `resourceWeek` | 列は 日付 × リソース（`resourceGrouping`：`"resource-first"` または `"date-first"`）となり、各列は通常のタイムグリッドの 1 日としてレイアウトされます。 |
| `timelineDay`, `timelineWeek`, `timelineMonth` | 水平軸上にリソースごとに 1 行。定義では `slot`（`{ minutes }`、`{ days }`、`{ weeks }`）と `headerRows`（例：`["day", "hour"]`）を設定します。 |

パーツ：`CalendarResourceGrid`、`CalendarResourceHeader`、`CalendarResourceGroupHeader`、`CalendarTimeline`、`CalendarTimelineHeaderCell`、`CalendarTimelineRow`、`CalendarTimelineRowHeader`、`CalendarTimelineCell`、`CalendarResourceEvent`。

タイムラインではイベントが `--chrono-event-left` と `--chrono-event-width`（軸に対する割合）を持ち、各行が `--chrono-row-lanes` を持つため、サイズはあなたの CSS が決めます。グループ化されたリソースは `treegrid` パターン（`aria-level`、`aria-expanded`）を使い、`collapsedResourceIds`（または `toggleResource`）でグループを折りたたみます。`zoomLevels` は `zoomIn()` と `zoomOut()` 用にビュー id を最も細かいものから最も粗いものへ並べます。`resourceWindow` と `slotWindow`（半開区間）はウィンドウ内のみをレイアウトして全体の件数を公開するため、アプリの仮想化ライブラリから駆動できます。Chrono は仮想化機能を含みません。`resourceId` を持たないイベントはリソースビューには表示されません。未実装：リソース間のドラッグ、リソースごとの稼働時間、`scrollToTime`、treegrid の矢印キーナビゲーション。

## Date

独立したスタイルなしの 5 つのコンポーネント：`DateInput`、`DatePanel`、`DateRangeInput`、`DateRangePanel`、`MultiDatePanel`。単体でも、共有値を介して連携しても、任意のポップアップ内でも動作します。Chrono にはポップアップがありません。開く・位置決め・閉じる処理はアプリ側で行います。

### Date quick start

入力欄とパネルで 1 つの値を共有します。入力するとパネルが移動し、日付を選ぶと入力欄が埋まります。

```svelte
<script lang="ts">
import { DateInput, DatePanel } from "@zealakit/chrono-svelte/date";
import type { DateValue } from "@zealakit/chrono-svelte/date";

let value = $state<DateValue>(null);
</script>

<DateInput bind:value name="check-in" />
<DatePanel bind:value />
```

### Date parts

すべてのパーツは任意です。子要素なしで描画したパネルや入力はデフォルトのレイアウトを描画します。パーツを組み合わせて独自のレイアウトを作れます。

| Part | Default element | Notes |
| --- | --- | --- |
| `DateInput` | `div` | セグメントのグループ、または `mode="text"` のテキストフィールド |
| `DateInputSegment, DateInputLiteral` | `span` | 1 つのパート（spinbutton）と区切り文字 |
| `DateInputTextField, DateInputClearButton` | `input, button` | テキストモードの入力欄とクリアボタン |
| `DateRangeInput, DateRangeInputStart, DateRangeInputEnd` | `div` | 1 つのグループ内の 2 つのフィールド |
| `DatePanel, DateRangePanel, MultiDatePanel` | `div` | 3 つのパネルルート。範囲パネルは 2 か月表示 |
| `DatePanelTitle, DatePanelLevelButton` | `h2, button` | タイトル、およびレベル切り替えとしてのタイトル |
| `DatePanelPrevButton, DatePanelNextButton, DatePanelTodayButton` | `button` | ページ送りと今日ボタン |
| `DatePanelGrid, DatePanelWeekdayHeader, DatePanelWeekNumber, DatePanelCell` | `table, th, td` | 現在のレベルのグリッド |

### Change and commit

`onValueChange` は未完成の範囲を含め、あらゆる変更で発火します。`onValueCommit` は選択が完了したときに発火します：日付が選ばれたとき、範囲の両端が揃ったとき、または入力された値がフォーカスアウトや Enter 時に有効なときです。確定時にポップアップを閉じてください。複数選択は自動的には確定しないため、`commit()` を呼び出してください。

### Date keyboard

矢印キー、Home/End、PageUp/PageDown でフォーカスを移動します。Enter または Space で選択します（複数選択パネルではトグル、Shift+Enter で最後の日付からの範囲を追加）。Ctrl または Cmd と ArrowUp で 1 つ上のレベル（日、月、年）に移動します。Escape は範囲の下書きをキャンセルし、それ以外ではポップアップが閉じられるようそのままにします。入力欄では数字を入力すると次のパートへ進み、ArrowUp と ArrowDown で折り返しながら増減し、Backspace でパートをクリアし、ArrowLeft と ArrowRight でパート間を移動します（右から左の言語では反転）。

### Forms and validity

`name` を設定すると、ルートが ISO 値（`2026-11-17`）を持つ隠し input を描画します。範囲では `name-start` と `name-end`（または `startName` と `endName`）を使い、複数選択パネルはフォームフィールドではありません。フォームのリセットで `defaultValue` が復元されます。無効な入力は入力内容を保持したまま `validity`（`empty`、`incomplete`、`invalid-date`、`before-min`、`after-max`、`disabled`、`unavailable`、`valid`）を `aria-invalid` と `data-invalid` として報告します。エラーテキストはあなたの側で用意します。

### Range presets

`getPresetRange(preset, { today, weekStartsOn, fiscalYearStartMonth })` は、`today`、`yesterday`、`last7Days`、`last30Days`、`thisWeek`、`lastWeek`、`thisMonth`、`lastMonth`、`thisQuarter`、`lastQuarter`、`yearToDate`、`thisYear`、`lastYear`、またはカスタムの `{ unit, amount, align }` の閉区間を返します。`matchPreset` は現在の値と一致するプリセットを判定し、独自のボタンの `aria-pressed` に使えます。プリセットは純粋ヘルパーであり、ボタン自体はあなたが作成します。

### Popup recipes

任意のポップアップライブラリにパネルを配置できます：`autoFocus` を設定してフォーカスをパネルへ移し（インラインパネルがフォーカスを奪わないよう既定ではオフ）、`onValueCommit` で閉じ、ポップアップにフォーカスを戻させます。パネルは範囲の下書きをキャンセルした直後を除き Escape を止めません。`DateInput` がコンポーネントになったため、基盤型の `DateInput` はアダプターから `DateInputValue` としてエクスポートされます。

## Time

日付もタイムゾーンも持たない、独立したスタイルなしの 4 つのコンポーネント：`TimeInput`、`TimePanel`、`TimeRangeInput`、`TimeRangePanel`。営業時間、勤務時間、日次スケジュール、予約枠に適しています。Date コンポーネントと同様に独自のポップアップは持ちません。

### Time quick start

セグメント化された入力欄とパネルで 1 つの値を共有します。入力するとパネルが更新され、オプションを選ぶと入力欄が埋まります。

```svelte
<script lang="ts">
import { TimeInput, TimePanel } from "@zealakit/chrono-svelte/time";
import type { TimeValue } from "@zealakit/chrono-svelte/time";

let value = $state<TimeValue>(null);
</script>

<TimeInput bind:value name="opens" />
<TimePanel bind:value step={{ minutes: 15 }} />
```

### Time parts

すべてのパーツは任意です。子要素なしで描画したパネルはデフォルトのレイアウトを描画します。

| Part | Default element | Notes |
| --- | --- | --- |
| `TimeInput` | `div` | セグメントのグループ、または `mode="text"` のテキストフィールド |
| `TimeInputSegment, TimeInputLiteral` | `span` | 1 つのパート（spinbutton）と区切り文字 |
| `TimeInputTextField, TimeInputClearButton` | `input, button` | テキストモードの入力欄とクリアボタン |
| `TimeRangeInput, TimeRangeInputStart, TimeRangeInputEnd` | `div` | 1 つのグループ内の 2 つのフィールド |
| `TimePanel, TimeRangePanel` | `div` | 両方のレイアウト。範囲リストがデフォルト |
| `TimePanelColumn` | `div` | 列レイアウト：パートごとに 1 つの listbox |
| `TimePanelList, TimePanelGroup, TimePanelGroupLabel` | `div` | リストレイアウトとそのグループ |
| `TimePanelOption` | `div` | 1 つの時刻またはスロット。カスタムコンテンツは `slot.data` を読めます |
| `TimeRangePanelStart, TimeRangePanelEnd` | `div` | 範囲の列レイアウト：開始と終了にそれぞれ 1 組の列 |

### Layouts and slots

`layout="columns"` はパート（時、分、秒、午前/午後）ごとに 1 つの listbox を表示します。`layout="list"` は `step` ごとの時刻、または `slotDuration` や明示的な `slots` 配列（`{ start, end?, available?, data? }`）によるスロットの listbox を 1 つ表示します。スロットの `data` は自由に使え、オプションのコンテンツから読み取れます。`groupBy` は `"hour"`、`"dayPeriod"`（`Intl` からのラベル）、または独自関数を受け取ります。`granularity` は `hour`、`minute`、`second`、`hourCycle` は `h12` または `h23`（既定はロケール由来）、`step` は分または秒の間隔を設定します。許可されていない時刻やオプションもフォーカス可能ですが選択できません。

### Overnight ranges

時刻範囲は半開区間 `[start, end)` です。`allowOvernight` を有効にすると、`start` より前の `end` は翌日を意味します（`23:00` から `02:00`、`duration` 180 分、`crossesMidnight` は true）。`09:00` から `09:00` は常に `end-before-start` です。`minDuration` と `maxDuration`（分）は違反するオプションに `data-range-blocked` を付けます。リストでは 2 回の選択で範囲を作り、`slotDuration` がある場合は選択したスロットの終了時刻が範囲の終了になります。

### Time keyboard

パネルは 1 つのタブストップです。列レイアウトでは左右矢印で列を切り替え、上下矢印で列内を移動し、Home と End で両端にジャンプし、PageUp と PageDown で 3 時間または 15 分移動し、数字で先行入力検索（`1` の次に `5` で 15 にフォーカス）し、Enter または Space で選択します。リストでは上下矢印、Home、End、PageUp、PageDown で移動し、数字で先行入力検索します。Escape は範囲の下書きのみをキャンセルします。入力欄では数字を入力すると進み、ArrowUp と ArrowDown で `step` 単位で折り返しながら増減し、`a` または `p`（ローカライズされたラベルの頭文字）を入力すると午前/午後を設定します。

### Time forms and validity

`name` を設定すると、ルートが `09:30`（`granularity="second"` では `09:30:15`）を持つ隠し input を描画します。範囲では `name-start` と `name-end` を使います。入力された値は決して書き換えられません：`step` に乗らない値はそのまま保持され、`validity: "off-step"` として報告されます（フォーカスアウト時に丸めたい場合は `snapTime` があります）。他の状態は `empty`、`incomplete`、`before-min`、`after-max`、`disabled`、`unavailable`、`valid`、および範囲用の `end-before-start`、`too-short`、`too-long` です。テキストモードでは `9`、`930`、`9:30`、`9.30`、`9h30`、`21:30`、`9:30 pm`、`9 PM` がすべてパースされます。

### Time popup recipes

Date パネルと同様に任意のポップアップライブラリにパネルを配置できます：ポップアップ内で `autoFocus` を設定し、`onValueCommit`（列レイアウトの範囲では終了側の最後の列）で閉じ、ポップアップにフォーカスを戻させます。`TimeInput` がコンポーネントになったため、基盤型の `TimeInput` はアダプターから `TimeInputValue` としてエクスポートされます。`BookingSlot` がスロット型です（基盤の `TimeSlot` は Calendar の時間軸スロットです）。

## DateTime

Date と Time を組み合わせた 4 つのコンポーネント：`DateTimeInput`、`DateTimePanel`、`DateTimeRangeInput`、`DateTimeRangePanel`。Date と Time のコントローラーとパーツを再利用し、両方を必要とする機能（相互の制限、タイムゾーン、夏時間）だけを追加します。ポップアップもタイムゾーンピッカーもありません。ゾーンの選択はあなたの UI です。

### DateTime quick start

フィールドとパネルで 1 つの値を共有します。タイムゾーンを指定すると値は `ZonedDateTime` になり、指定しない場合は単純な壁時計時刻 `PlainDateTime` になります。

```svelte
<script lang="ts">
import { DateTimeInput, DateTimePanel } from "@zealakit/chrono-svelte/datetime";
import type { DateTimeValue } from "@zealakit/chrono-svelte/datetime";

let value = $state<DateTimeValue>(null);
</script>

<DateTimeInput bind:value timeZone="Asia/Ho_Chi_Minh" valueTimeZone="UTC" name="at" />
<DateTimePanel bind:value timeZone="Asia/Ho_Chi_Minh" valueTimeZone="UTC" disablePast defaultTime="09:00" />
```

### DateTime parts

コンテナは Date と Time のコンテキストを提供し、内部のグリッド、セル、列、オプションは `/date` と `/time` からインポートするパーツです。子要素なしの `DateTimePanel` はデフォルトのレイアウトを描画します。

| Part | Default element | Notes |
| --- | --- | --- |
| `DateTimeInput` | `div` | 1 つのセグメントグループ、または日付フィールドと時刻フィールド |
| `DateTimeInputSegment, DateTimeInputLiteral, DateTimeInputClearButton` | `span, span, button` | 任意の日付または時刻パートとクリアボタン |
| `DateTimeInputDateField, DateTimeInputTimeField` | `input, input` | テキストモード：2 つのフィールド |
| `DateTimeInputTimeZone` | `span` | テキストとして表示されるゾーン |
| `DateTimeRangeInput, DateTimeRangeInputStart, DateTimeRangeInputEnd` | `div` | 1 つのグループ内の 2 つのフィールド |
| `DateTimePanel, DateTimePanelDate, DateTimePanelTime` | `div` | コンテナと 2 つのコンテキスト |
| `DateTimeRangePanel, DateTimeRangePanelDate` | `div` | コンテナと日付範囲コンテキスト |
| `DateTimeRangePanelStartTime, DateTimeRangePanelEndTime` | `div` | 範囲の 2 つの時刻コンテキスト |

### Time zones and daylight saving time

`timeZone` はユーザーが見て編集するゾーンです。`valueTimeZone`（例：`"UTC"`）は出力される値のゾーンであり、同じ瞬間をあなたの方式で保存します。`disambiguation`（`compatible`、`earlier`、`later`、`reject`）は、夏時間のギャップや重複に落ちた壁時計時刻の扱いを決めます。ギャップ内の時刻は入力された壁時計時刻を画面に保持し `data-adjusted` を設定します。`reject` の場合、状態は `nonexistent-time` になります。`getDayInstants` はその日の実際の瞬間を列挙し（繰り返される時刻はオフセット付きで 2 回現れます）、`resolveWall` は 1 つの壁時計時刻がどう解決されるかを示します。

### Limits, default time and commit

`min` と `max` は日時を受け取り、範囲外の日付を無効化し、境界の日では `min` より前または `max` より後の時刻を無効化します。`disablePast` は `timeZone` における現在時刻を `min` にします（`now` は注入可能）。`isTimeDisabled(time, date)` は選択された日付を受け取ります。`defaultTime` は日付が先に選ばれたときに時刻を埋め、値が即座に完了するようにします。新しい日付を選ぶと時刻は維持され、その時刻が無効になった場合は値が `null` になりオプションがマークされます。`onValueCommit` は時刻パートが確定したときに発火し、日付を選んだときには発火しません。範囲は終了時刻が確定したときに確定し、`minDuration` と `maxDuration`（分）はそれらに違反する終了時刻を無効化します。

### DateTime forms and text mode

`name` を設定すると、ルートが隠し input を描画します：ゾーン付きの値ならオフセット付き ISO 値（`2026-11-17T09:30:00+07:00`）、それ以外は `2026-11-17T09:30` です。`formValue(value)` はそれを置き換えます（例：UTC を送信するため）。範囲では `name-start` と `name-end` を使います。セグメントモードでは日付と時刻のパートが 1 つのタブストップになり、テキストモードではラベル付きの 2 つのネイティブフィールドがそれぞれ独立してパースされ、`2026-11-17T09:30` や `17/11/2026 9:30` のような完全な日時を貼り付けると両方が埋まります。

### Which component do I need?

あなたの値を保持できる最小のコンポーネントを選んでください。`DateTimeInputValue` は基盤型 `DateTimeInput` です（現在はコンポーネントがその名前を持っています）。

| I need | Use |
| --- | --- |
| 1 日 | `DateInput`, `DatePanel` (`/date`) |
| 日付範囲または複数の日付 | `DateRangeInput`, `DateRangePanel`, `MultiDatePanel` (`/date`) |
| 時刻またはスロット | `TimeInput`, `TimePanel` (`/time`) |
| 営業時間またはシフト | `TimeRangeInput`, `TimeRangePanel` (`/time`) |
| タイムゾーン付きの瞬間 | `DateTimeInput`, `DateTimePanel` (`/datetime`) |
| 瞬間から瞬間への予約 | `DateTimeRangeInput`, `DateTimeRangePanel` (`/datetime`) |
| イベント付きの日別ビュー | `Calendar`, `MiniCalendar` (`/calendar`) |

## Availability

空き状況を一度記述して `availability` として渡すと、Chrono はカレンダー上で営業時間外を網掛けし、すべてのピッカーで同じ時間帯をブロックします。`blocked` は `open` より優先され、ルールは仕様の `timeZone` で実行され、`leadTime`、`cutoffTime`、`bookingWindow` は選択できる最短・最長の先を制限します。

```svelte
<script lang="ts">
  import { CalendarBackground, useCalendarState } from "@zealakit/chrono-svelte/calendar";
  const state = useCalendarState();
</script>

<Calendar availability={{ blocked: [{ type: "daily", start: "18:00", end: "08:00" }] }}>
  <CalendarTimeGrid>
    {#snippet children()}
      {#each $state.backgrounds as piece (piece.key)}
        <CalendarBackground {piece} />
      {/each}
    {/snippet}
  </CalendarTimeGrid>
</Calendar>
```

| Option | Where | Purpose |
| --- | --- | --- |
| `availability` | Calendar およびすべての date、time、datetime パーツ | 仕様、コンパイル済みモデル、またはドラッグコンテキストを受け取る関数。 |
| `backgrounds` | Calendar | `"unavailable"`（既定）、`"available"`、`"both"`、または `false`。 |
| `availabilityBlocksInteraction` | Calendar | 既定 `true`；営業時間外にまたがる選択や移動は無効になります。 |
| `getResourceAvailability` | Calendar | リソースビュー向けのリソースごとの営業時間。 |
| `getAvailabilityLabel` | Calendar | ブロックされたルールの文言（既定では最初のルールの `reason`）。 |

Chrono が提案し、アプリが決定します。実際の空き状況（部屋、スタッフ、在庫）はあなたのデータ層に留まります。月セルには `data-unavailable` と `data-partially-available` が付き、背景片は `aria-hidden` で `data-status`、`data-rule-id`、`--chrono-background-*` 位置を持ちます。

## Messages

すべてのアクセシブルな名前と状態語はメッセージです。これらのキーのいずれかを `messages` に渡して上書きします（その他のキーは英語の既定値を保持します）。`{name}` プレースホルダーを含む値はそのまま保持してください。

| Key | Default |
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

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-chrono-calendar` | root | カレンダーのルートを示します。`data-view` と `data-layout` にアクティブなビューとレイアウトが入ります。 |
| `data-today` | cells, headers | 今日の日付です。`aria-current="date"` も設定されます。 |
| `data-selected`, `data-highlighted` | cells, headers | `selectedDate` と `highlightedDates` から設定されます。 |
| `data-outside-month`, `data-weekend`, `data-hidden` | cells | 表示中の月外、週末、または `hiddenDays` で非表示の日付です。 |
| `data-focused` | cells, headers | roving tabindex の対象日です。キーボードのフォーカスリング用に `:focus-visible` をスタイル付けしてください。 |
| `data-disabled` | cells, nav buttons | `min` と `max` の範囲外、またはそれ以上ナビゲートできない状態です。`aria-disabled` も設定されます。 |
| `data-marked`, `data-in-range` | Mini Calendar cells | `isMarked` によるマーク、および同期された表示範囲内。 |
| `data-slot-start`, `data-working-hours` | time grid slots | スロットの開始時刻、および稼働時間内かどうか。 |
| `data-chrono-key` | cells, headers | セルの ISO 日付。テストや委譲リスナーに便利です。 |

## Compatibility

**パブリック API**（1.0 以降）は、アダプターエントリーのすべてのエクスポート、コンポーネントの props とイベント、文書化された `data-*` 属性と ARIA ロール、すべての `--chrono-*` カスタムプロパティ、文書化されたキーボード動作、および値の型です。破壊的変更はメジャーバージョンのみで提供され、`data-*` 属性やカスタムプロパティの名前変更や削除も破壊的変更に含まれます。非推奨化はマイナーバージョンで開発時警告と README の注記によって告知され、早くても次のメジャーバージョンで削除されます。コアの内部実装、`src/shared/`、`dist` 内のファイル配置、および開発時警告の正確な文言はパブリック API ではありません。

**サポート環境：** Chrome、Edge、Firefox、Safari の最新 2 バージョン、および現在の iOS Safari と Android Chrome。React 18 と 19、Vue 3.5 以降、Svelte 5。

## Agent Skill

[Chrono Svelte スキル](https://github.com/zealakit/chrono/blob/main/skills/chrono-svelte.md)ではエージェント向けの統合手順を説明しています。

## License

MIT © Zealakit

# @zealakit/chrono-vue

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Vue 向けのヘッドレス Calendar コンポーネント：月、週、稼働週、日、アジェンダ、複数月、カスタムビュー、ナビゲーション、Mini Calendar を備えています。視覚的なスタイリングはすべてあなたが制御します。

Chrono は CSS を同梱せず、視覚スタイルも一切設定しません。各パーツはあなた自身の要素とクラスをレンダリングし、状態は `data-*` 属性と ARIA 属性として公開されるため、見た目はすべてあなたの CSS が決定します。

1.0 未満：マイナーバージョン間で API が変更される場合があります。

> **Note**
> Chrono は、Calendar ビューと Date、Time、DateTime コンポーネントに特化したヘッドレスセットです。CSS を同梱せずスタイル付きマークアップもレンダリングしないため、見た目を完全にコントロールできます。リリース 0.8.0 ではオプトインパックとして繰り返しイベントが追加されました。新しい `/date` エントリーでは日付の入力欄とパネル、`/time` エントリーでは時刻の入力欄とパネル、`/datetime` エントリーではそれらの組み合わせを提供します。
>
> Chrono はフル機能の UI ライブラリやデザインシステムではなく、ポップアップ、オーバーレイ、位置決めのコードは含みません。必要に応じて、パネルをあなた自身のポップアップ内に配置してください。

## Install

```bash
pnpm add @zealakit/chrono @zealakit/chrono-vue @zealakit/ui-engine
```

ピア依存関係：`vue` `^3.5.0`。

## Calendar

### Quick start

カレンダーを作成し、そのパーツを組み合わせます。すべてのパーツは任意であり、必要なものだけをレンダリングします。

```vue
<script setup lang="ts">
import {
  Calendar,
  CalendarMonthGrid,
  CalendarNextButton,
  CalendarPrevButton,
  CalendarTitle,
} from "@zealakit/chrono-vue";
</script>

<template>
  <Calendar locale="en-US" :week-starts-on="1">
    <CalendarPrevButton>Prev</CalendarPrevButton>
    <CalendarTitle />
    <CalendarNextButton>Next</CalendarNextButton>
    <CalendarMonthGrid class="month" />
  </Calendar>
</template>
```

### Import styles

すべてのドメインはルートエントリーからも、独自のサブパスからもインポートできます。どちらも同じバインディングを返すため、自由に混在させられます。

```ts
// Domain subpath
import { Calendar, CalendarMonthGrid } from "@zealakit/chrono-vue/calendar";

// Root entry: re-exports every domain, same bindings
import { Calendar, getCalendarTitle } from "@zealakit/chrono-vue";
```

ルートは同じユーティリティも再エクスポートしているため、Server Component やサーバーアクションがコンポーネントコードを読み込まずに呼び出せます。

### Parts

| Part | Renders | Purpose |
| --- | --- | --- |
| `Calendar` | `div` | カレンダーを作成します。下記のオプションを受け取ります。 |
| `CalendarTitle` | `h2` | タイトルテキスト。変更時に polite に読み上げられます。 |
| `CalendarPrevButton`, `CalendarNextButton`, `CalendarTodayButton` | `button` | ナビゲーション。前へ・次へボタンは `min` と `max` で `aria-disabled` を持ちます。 |
| `CalendarViewButton` | `button` | その `view` に切り替えます。`aria-pressed` がアクティブなものを示します。 |
| `CalendarMonthGrid` | `table` | 曜日ヘッダー、任意の週番号、1 日 1 セル。`month` は複数月ビューのグリッドを選択します。 |
| `CalendarWeekdayHeader`, `CalendarWeekNumber`, `CalendarCell` | `th`, `th`, `td` | 月グリッドの部品。独自のグリッドを構築するために使用します。 |
| `CalendarTimeGrid` | `div` | 日付列と時間スロット（イベントはまだ含みません）。 |
| `CalendarTimeGridColumnHeader` | `div` | タイムグリッドのフォーカス可能な日付ヘッダー。 |
| `CalendarTimeGridSlot` | `div` | 1 日の 1 スロット。まだフォーカス不可です。 |
| `CalendarAgenda`, `CalendarAgendaDay` | `ul`, `li` | アジェンダリストとその日付。 |
| `MiniCalendar` | `div` | メインと任意に同期できる月カレンダー。 |
| `MiniCalendarTitle`, `MiniCalendarPrevButton`, `MiniCalendarNextButton` | `h2`, `button`, `button` | Mini Calendar のタイトルとページング。 |
| `MiniCalendarGrid`, `MiniCalendarWeekdayHeader`, `MiniCalendarCell` | `table`, `th`, `td` | Mini Calendar のグリッドとその部品。 |

### Calendar options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `view` | `string` | — | 制御されたビュー ID：`month`、`week`、`workWeek`、`day`、`agenda`、`multiMonth` またはカスタム。 |
| `defaultView` | `string` | `"month"` | 非制御時の初期ビュー。 |
| `date` | `DateInput` | — | 範囲の基準となる制御された日付。 |
| `defaultDate` | `DateInput` | today | 非制御時の初期日付。 |
| `onViewChange` | `(view) => void` | — | ビューが変更されました。 |
| `onDateChange` | `(date) => void` | — | 範囲の基準となる日付が変更されました。 |
| `onVisibleRangeChange` | `(range, { view }) => void` | — | マウント後および表示範囲が変わるたびに発火します。この範囲のイベントを読み込みます。 |
| `onDateActivate` | `(date, { view, source }) => void` | — | 日付がクリックされたか Enter が押されました。Calendar は他に何もしません。意味はあなたが決めます。 |
| `views` | `Record<string, ViewDefinition>` | — | カスタムビュー。組み込みビューにマージされます。 |
| `locale` | `string` | runtime locale | BCP 47 タグ。サーバーレンダリング時に渡してください。 |
| `weekStartsOn` | `1`–`7` | locale | 週の最初の曜日、1 = 月曜日。 |
| `hiddenDays` | `DayOfWeek[]` | `[]` | すべてのレイアウトで曜日を非表示にします。 |
| `timeZone` | `string` | runtime zone | 今日がどの日かを判定するための IANA タイムゾーン。 |
| `now` | `number` | `Date.now()` | 現在時刻として使うエポックミリ秒。サーバーレンダリング時に渡してください。 |
| `min`, `max` | `DateInput` | — | ナビゲーションを制限します。範囲外の日は `data-disabled` が付きます。 |
| `timeGrid` | `{ start, end, step, workingHours }` | 30-minute slots | タイムグリッドの時間軸。`step` は分単位、`workingHours` は `{ start, end, days }` です。 |
| `weekNumbers` | `"iso" \| "locale" \| false` | `false` | 月グリッドに週番号を表示します。 |
| `messages` | `Partial<Messages>` | English | アクセシブルな名前と状態語。英語のみ同梱されているため、翻訳するには独自のものを渡してください。 |
| `selectedDate` | `DateInput` | — | 日に `data-selected` を付けます。Calendar は決して変更しません。たとえば `onDateActivate` から設定します。 |
| `highlightedDates` | `DateInput[] \| (date) => boolean` | — | 日に `data-highlighted` を付けます。 |

### Views

ビューはデータ（レイアウト、長さ、配置）です。`views` から独自に追加できます。

| View | Layout | Range |
| --- | --- | --- |
| `month` | month | 前後の日を含む 1 か月、6 行。 |
| `week` | time grid | 1 週間。 |
| `workWeek` | time grid | ロケールの週末を除いた 1 週間。 |
| `day` | time grid | 1 日。 |
| `agenda` | list | 指定日から 7 日間。 |
| `multiMonth` | month | 3 か月。 |

```vue
<Calendar
  :views="{ threeDay: { layout: 'time-grid', length: { days: 3 }, align: 'day' } }"
  default-view="threeDay"
/>
```

### Controlled usage

非制御として使う場合は `view` と `date` を未指定にし、そうでない場合は自分で制御します。Calendar は変更を通知するだけで、何も永続化しません。

```vue
<script setup lang="ts">
const view = ref("month");
const date = ref(toPlainDate("2026-11-17"));
</script>

<template>
  <Calendar v-model:view="view" v-model:date="date" />
</template>
```

### Mini Calendar

Mini Calendar には独自の月があります。`syncWith` を渡すと、メインの日付がその月を離れたときにメインカレンダーに追従します。ユーザーは引き続き独立してページ送りできます。

```vue
<MiniCalendar
  :sync-with="range ? { date, visibleRange: range } : undefined"
  :is-marked="hasEvents"
  @navigate="(next) => (date = next)"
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
| `←` `→` | 前日または翌日。右から左のロケールでは入れ替わります。 |
| `↑` `↓` | 月グリッドでは前週または翌週、アジェンダでは前日または翌日。 |
| `Home` `End` | 週の開始または終了、あるいはタイムグリッドやアジェンダの最初または最後の日。 |
| `PageUp` `PageDown` | 前または次の範囲（月、週など）。月グリッドでは `Shift` で 1 年移動します。 |
| `Enter` | フォーカス中の日をアクティベートします（`onDateActivate`）。 |

### Server rendering

サーバーとクライアントが同じマークアップをレンダリングするよう、`now` と `locale`（および `timeZone`）を渡してください。これらがないと Chrono はランタイムの時計とロケールを読み取り、サーバーとブラウザで結果が異なります。

```vue
<Calendar :now="now" locale="en-US" time-zone="UTC" />
```

## Nuxt

レンダリング中に DOM へ触れることはありません。Nuxt では通常どおりカレンダーをレンダリングし、サーバーから `now` と `locale` を渡してください。

```ts
// Utilities have no browser dependency and run on the server.
import { getCalendarTitle, getRange } from "@zealakit/chrono-vue/calendar";
```

## Events

`events` を渡し、各セルのセグメントを `CalendarEvents` と `CalendarEvent` でレンダリングします。Chrono がレーン、列、オーバーフロー、継続フラグを計算し、あなたが内容をレンダリングします。`event-limit="auto"` を渡すと表示セルを計測し、`select-range` をリッスンしてドラッグ作成を行えます。

```vue
<Calendar :events="events" event-limit="auto" @select-range="create">
  <CalendarMonthGrid>
    <template #default="{ day }">
      <CalendarEvents :day="day">
        <template #default="{ segments }">
          <CalendarEvent v-for="segment in segments" :key="segment.key" :segment="segment" />
        </template>
      </CalendarEvents>
    </template>
  </CalendarMonthGrid>
</Calendar>
```

| Part | Renders | Purpose |
| --- | --- | --- |
| `CalendarEvents` | `div` | 1 セルのイベントリスト。スコープ付きスロットはそのセルのセグメントを受け取ります。 |
| `CalendarEvent` | `div` | 1 セグメント。`segment.event` に元のオブジェクトが入ります。 |
| `CalendarMoreButton` | `button` | 「+N more」コントロール。`moreActivate` を emit します。 |
| `CalendarAllDayRow` | `div` | タイムグリッドの終日行。スコープ付きスロットは `{ days, segments }` を受け取ります。 |
| `CalendarNowIndicator` | `div` | 現在時刻ライン。軸内にある場合のみレンダリングされます。 |
| `CalendarSelectionPreview` | `div` | カバーされた各日ごとの選択プレビュー片。 |

イベント位置は `--chrono-event-*` カスタムプロパティの単位なし数値であり、単位とレイアウト方法は CSS が決めます。`Enter` または `F2` でセルのイベントに入り、`Space` で選択、`Enter` でアクティベート、`Escape` で日付に戻ります。

### Recurring events

繰り返しイベントは**オプトインパック**です。`recurrence` をインポートして `recurrence` オプションとして渡します。インポートしないアプリは基本サイズを保ち、各シリーズの最初のオカレンスのみが表示されます。

```vue
<script setup lang="ts">
import { Calendar, CalendarEvent, CalendarEvents, CalendarMonthGrid, recurrence } from "@zealakit/chrono-vue";
</script>

<template>
  <Calendar :recurrence="recurrence" :events="events">
    <CalendarMonthGrid>
      <template #default="{ day }">
        <CalendarEvents :day="day">
          <template #default="{ segments }">
            <CalendarEvent v-for="segment in segments" :key="segment.key" :segment="segment" />
          </template>
        </CalendarEvents>
      </template>
    </CalendarMonthGrid>
  </Calendar>
</template>
```

シリーズに `rrule`（RFC 5545 値またはパース済みルール）と、任意で `exdates` および `rdates` を指定します。Chrono は `FREQ` の DAILY、WEEKLY、MONTHLY、YEARLY と、`INTERVAL`、`COUNT`、`UNTIL`、`BYDAY`（`-1FR` のような序数を含む）、`BYMONTHDAY`、`BYMONTH`、`WKST` をサポートします。このサブセット外の場合は最初のオカレンスにフォールバックし、シリーズおよびエラーコードごとに 1 回 `onRecurrenceError(event, error)` を呼び出します。

- オカレンスは表示 `timeZone` でのシリーズの壁時計時刻を維持するため、09:00 の朝会は夏時間をまたいでも 09:00 のままです。
- `COUNT` は `exdates` の前に生成されたオカレンスを数え、`UNTIL` は境界を含みます。無効な日付（2 月 31 日）はスキップされます。
- オーバーライドは `recurringId`（シリーズ ID）と `recurrenceId`（元のオカレンス開始時刻）を持つイベントです。そのオカレンスを置き換えます。
- `segment.recurrence` は `{ recurringId, occurrenceStart, isOverride, series }` を保持します。オカレンスキーは `${seriesId}:${occurrenceStart}` です。
- 編集は提案のままです：`onEventChange` は `change.recurrence` も受け取ります。ユーザーに「この回のみ」「これ以降」「すべて」のどれを変更するか尋ねた上で `applyRecurrenceChange` または `applyRecurrenceDelete` を呼び出し、返されたイベントを自分で永続化してください。Chrono が `events` を書き換えることはありません。
- `expandRecurrence`、`parseRRule`、`stringifyRRule` は純粋関数であるため、同じルールをサーバーでも展開できます。

### Move and resize

`editable` を設定すると、イベントの移動とサイズ変更が可能になります。Chrono は変更を**提案**するだけです：`onEventChange(proposal)` が `{ kind, event, from, to, source }` を受け取り、あなたのアプリが判断します。拒否するには `false`（または `false` に解決する Promise）を返し、それ以外は承認とみなされ、あなたの `events` に新しい時刻が含まれるまで（または `pendingTimeout`、既定 10 秒が切れるまで）イベントは `data-pending` 状態になります。Chrono が自ら `events` を変更したり、永続化や同期を行うことはありません。

```vue
<Calendar editable :events="events" :on-event-change="(change) => save(change)">
  <CalendarMonthGrid>
    <template #default="{ day }">
      <CalendarEvents :day="day">
        <template #default="{ segments }">
          <CalendarEvent v-for="segment in segments" :key="segment.key" :segment="segment">
            <CalendarEventResizeHandle :segment="segment" edge="end" />
          </CalendarEvent>
        </template>
      </CalendarEvents>
      <CalendarEventDragPreview :day="day" />
    </template>
  </CalendarMonthGrid>
</Calendar>
```

Vue では `onEventChange` は emit されるイベントではなく prop であるため、その戻り値が Chrono に届きます。

| Option | Purpose |
| --- | --- |
| `editable`, `isEventEditable` | カレンダー全体またはイベントごとに編集を有効にします。イベント側でも `editable`、`movable`、`resizable` を `false` に設定できます。 |
| `snapDuration`, `defaultTimedDuration` | スナップする分数（既定：スロット長）と、終日イベントをタイムグリッドにドロップしたときの長さ（既定 60）。 |
| `allowAllDayConversion` | 終日行とタイムグリッド間でのドラッグを許可します（既定 `true`）。 |
| `validateEventChange` | `false` を返すとターゲットに `data-invalid` を付けてドロップをブロックします。 |
| `autoScroll`, `scrollContainer` | ポインターが端に近づいたときにコンテナーをスクロールします。 |
| `keyboardShortcuts` | `M` で移動、`R` で終了時刻をリサイズ、`Shift+R` で開始時刻をリサイズ。`false` で無効化。矢印でステップ移動、`Enter` でドロップ、`Escape` でキャンセル。 |

`CalendarEventResizeHandle` はイベント内にハンドルをレンダリングし、`CalendarEventDragPreview` はドラッグ中に対象となる各セルへ `aria-hidden` のプレビュー片を 1 つずつレンダリングします。Chrono は `data-*` 状態と `--chrono-*` 数値のみを書き込みます：CSS でイベントとハンドルに `touch-action: none` を指定し、`[data-dragging]`、`[data-pending]`、`[data-invalid]` を自分でスタイリングしてください。ドラッグは 4 px の移動（タッチでは 400 ms の長押し）で開始するため、クリックは引き続き選択として機能します。

### Resources

リソースビューは**オプトインのビューパック**です：`resourceViews` をインポートして `views` に渡すため、リソースを使わないアプリにはコードが含まれません。`resources`（フラットなリスト、`parentId` でツリーを構成）を渡し、イベントに `resourceId`（1 つの ID、または複数リソースに表示するための配列）を与えます。Chrono が列、行、イベントをレイアウトし、リソース、権限、ルールはあなたのアプリが管理します。

```vue
<Calendar :views="resourceViews" default-view="timelineWeek" :resources="rooms" :events="bookings">
  <CalendarTimeline v-slot="{ layout }">
    <CalendarTimelineRow v-for="row in layout.rows" :key="row.key" :row="row">
      <CalendarTimelineRowHeader :row="row" />
      <CalendarResourceEvent
        v-for="piece in layout.pieces.filter((p) => p.rowKey === row.key)"
        :key="piece.key"
        :piece="piece"
      />
    </CalendarTimelineRow>
  </CalendarTimeline>
</Calendar>
```

折りたたみ状態は `v-model:collapsed-resource-ids` です。

| View | Layout |
| --- | --- |
| `resourceDay`, `resourceWeek` | 列は 日付 × リソース（`resourceGrouping`: `"resource-first"` または `"date-first"`）で、各列は通常のタイムグリッドの 1 日と同様に配置されます。 |
| `timelineDay`, `timelineWeek`, `timelineMonth` | 水平軸上にリソースごとに 1 行。定義では `slot`（`{ minutes }`、`{ days }`、または `{ weeks }`）と `headerRows`（例：`["day", "hour"]`）を設定します。 |

パーツ：`CalendarResourceGrid`、`CalendarResourceHeader`、`CalendarResourceGroupHeader`、`CalendarTimeline`、`CalendarTimelineHeaderCell`、`CalendarTimelineRow`、`CalendarTimelineRowHeader`、`CalendarTimelineCell`、および `CalendarResourceEvent`。

タイムラインではイベントが `--chrono-event-left` と `--chrono-event-width`（軸に対する割合）を持ち、各行が `--chrono-row-lanes` を持つため、サイズはあなたの CSS が決めます。グループ化されたリソースは `treegrid` パターン（`aria-level`、`aria-expanded`）を使い、`collapsedResourceIds`（または `toggleResource`）でグループを折りたたみます。`zoomLevels` は `zoomIn()` と `zoomOut()` 用に最も細かいものから粗いものへビュー ID を並べます。`resourceWindow` と `slotWindow`（半開区間）はウィンドウ分だけをレイアウトして全体の件数を公開するため、アプリの仮想スクロールで駆動できます（Chrono は仮想スクロールを同梱しません）。`resourceId` のないイベントはリソースビューに表示されません。未実装：リソース間のドラッグ、リソースごとの稼働時間、`scrollToTime`、treegrid の矢印キーナビゲーション。

## Date

独立したスタイルなしの 5 つのコンポーネント：`DateInput`、`DatePanel`、`DateRangeInput`、`DateRangePanel`、`MultiDatePanel`。単体でも、共有値を介した連携でも、好みのポップアップ内でも動作します。Chrono にはポップアップがありません：開閉と位置決めはあなたのアプリが担当します。

### Date quick start

入力欄とパネルで 1 つの値を共有します。入力するとパネルが移動し、日を選ぶと入力欄に入ります。

```vue
<script setup lang="ts">
import { ref } from "vue";
import { DateInput, DatePanel } from "@zealakit/chrono-vue/date";
import type { DateValue } from "@zealakit/chrono-vue/date";

const value = ref<DateValue>(null);
</script>

<template>
  <DateInput v-model:value="value" name="check-in" />
  <DatePanel v-model:value="value" />
</template>
```

### Date parts

すべてのパーツは任意です。子要素なしでレンダリングされたパネルや入力欄は既定のレイアウトを描画します。独自のレイアウトのためにパーツを組み合わせてください。

| Part | Default element | Notes |
| --- | --- | --- |
| `DateInput` | `div` | セグメントのグループ、または `mode="text"` のテキストフィールド |
| `DateInputSegment, DateInputLiteral` | `span` | 1 つのパート（spinbutton）と区切り文字 |
| `DateInputTextField, DateInputClearButton` | `input, button` | テキストモードのフィールドとクリア |
| `DateRangeInput, DateRangeInputStart, DateRangeInputEnd` | `div` | 1 グループ内の 2 つのフィールド |
| `DatePanel, DateRangePanel, MultiDatePanel` | `div` | 3 つのパネルルート。範囲は 2 か月を表示 |
| `DatePanelTitle, DatePanelLevelButton` | `h2, button` | タイトルとレベル切り替えとしてのタイトル |
| `DatePanelPrevButton, DatePanelNextButton, DatePanelTodayButton` | `button` | ページ送りと今日 |
| `DatePanelGrid, DatePanelWeekdayHeader, DatePanelWeekNumber, DatePanelCell` | `table, th, td` | 現在のレベルのグリッド |

### Change and commit

`onValueChange` は不完全な範囲を含め、すべての変更で発火します。`onValueCommit` は選択が完了したとき（日が選ばれた、範囲の両端が揃った、またはフォーカスアウトや Enter 時に値が有効なとき）に発火します。コミット時にポップアップを閉じてください。複数選択は自動ではコミットしないため、`commit()` を呼び出してください。

### Date keyboard

矢印キー、Home/End、PageUp/PageDown でフォーカスを移動します。Enter または Space で選択します（複数選択パネルではトグル、Shift+Enter で直前の日からの範囲を追加）。Ctrl または Cmd と ArrowUp で 1 段階上のレベル（日、月、年）へ移動します。Escape は範囲の下書きをキャンセルし、それ以外の場合はポップアップを閉じられるようそのままにします。入力欄では数字の入力で次へ進み、ArrowUp と ArrowDown で循環ステップ、Backspace でパートをクリア、ArrowLeft と ArrowRight でパート間を移動します（右から左の言語では反転）。

### Forms and validity

`name` を設定すると、ルートは ISO 値（`2026-11-17`）を持つ隠し input をレンダリングします。範囲では `name-start` と `name-end`（または `startName` と `endName`）を使い、複数選択パネルはフィールドではありません。フォームのリセットで `defaultValue` に戻ります。無効な入力は入力内容を保持したまま `validity`（`empty`、`incomplete`、`invalid-date`、`before-min`、`after-max`、`disabled`、`unavailable`、`valid`）を `aria-invalid` と `data-invalid` として報告します。エラー文言はあなたが用意します。

### Range presets

`getPresetRange(preset, { today, weekStartsOn, fiscalYearStartMonth })` は `today`、`yesterday`、`last7Days`、`last30Days`、`thisWeek`、`lastWeek`、`thisMonth`、`lastMonth`、`thisQuarter`、`lastQuarter`、`yearToDate`、`thisYear`、`lastYear`、またはカスタム `{ unit, amount, align }` の閉区間を返します。`matchPreset` は現在の値に一致するプリセットを返すため、独自のボタンの `aria-pressed` に使えます。プリセットは純粋なヘルパーであり、ボタンはあなたが用意します。

### Popup recipes

パネルを任意のポップアップライブラリに配置できます：`autoFocus` を設定してフォーカスをパネルへ移し（インラインパネルがフォーカスを奪わないよう既定ではオフ）、`onValueCommit` で閉じてポップアップにフォーカスを戻させます。パネルは範囲の下書きをキャンセルした直後でない限り Escape を止めません。`DateInput` がコンポーネントになったため、基盤型 `DateInput` はアダプターから `DateInputValue` としてエクスポートされます。

## Time

日付もタイムゾーンも持たない、独立したスタイルなしの 4 つのコンポーネント：`TimeInput`、`TimePanel`、`TimeRangeInput`、`TimeRangePanel`。営業時間、勤務時間、日次スケジュール、予約枠に適しています。Date コンポーネントと同様に独自のポップアップを持ちません。

### Time quick start

セグメント化された入力欄とパネルで 1 つの値を共有します。入力するとパネルが移動し、選択肢を選ぶと入力欄に入ります。

```vue
<script setup lang="ts">
import { ref } from "vue";
import { TimeInput, TimePanel } from "@zealakit/chrono-vue/time";
import type { TimeValue } from "@zealakit/chrono-vue/time";

const value = ref<TimeValue>(null);
</script>

<template>
  <TimeInput v-model:value="value" name="opens" />
  <TimePanel v-model:value="value" :step="{ minutes: 15 }" />
</template>
```

### Time parts

すべてのパーツは任意です。子要素なしでレンダリングされたパネルは既定のレイアウトを描画します。

| Part | Default element | Notes |
| --- | --- | --- |
| `TimeInput` | `div` | セグメントのグループ、または `mode="text"` のテキストフィールド |
| `TimeInputSegment, TimeInputLiteral` | `span` | 1 つのパート（spinbutton）と区切り文字 |
| `TimeInputTextField, TimeInputClearButton` | `input, button` | テキストモードのフィールドとクリア |
| `TimeRangeInput, TimeRangeInputStart, TimeRangeInputEnd` | `div` | 1 グループ内の 2 つのフィールド |
| `TimePanel, TimeRangePanel` | `div` | 両レイアウト。範囲の既定はリスト |
| `TimePanelColumn` | `div` | カラムレイアウト：パートごとに 1 つの listbox |
| `TimePanelList, TimePanelGroup, TimePanelGroupLabel` | `div` | リストレイアウトとそのグループ |
| `TimePanelOption` | `div` | 1 つの時刻またはスロット。カスタム内容は `slot.data` を読める |
| `TimeRangePanelStart, TimeRangePanelEnd` | `div` | 範囲のカラムレイアウト：それぞれ 1 つのカラムセット |

### Layouts and slots

`layout="columns"` は各パート（時、分、秒、午前/午後）ごとに 1 つの listbox を表示します。`layout="list"` は `step` ごとの時刻、または `slotDuration` もしくは明示的な `slots` 配列（`{ start, end?, available?, data? }`）のスロットからなる 1 つの listbox を表示します。スロットの `data` はあなたの自由です：オプションの内容から読み取ってください。`groupBy` は `"hour"`、`"dayPeriod"`（`Intl` からのラベル）、または独自の関数を受け取ります。`granularity` は `hour`、`minute`、`second`、`hourCycle` は `h12` または `h23`（既定はロケールから）、`step` は分または秒の間隔を設定します。許可されていない時刻やオプションはフォーカス可能なままですが選択できません。

### Overnight ranges

時間範囲は半開区間 `[start, end)` です。`allowOvernight` を有効にすると、`start` より前の `end` は翌日を意味します（`23:00` から `02:00`、`duration` 180 分、`crossesMidnight` true）。`09:00` から `09:00` は常に `end-before-start` です。`minDuration` と `maxDuration`（分）は、それらに違反するオプションを `data-range-blocked` でマークします。リストでは 2 回の選択で範囲が作られます：`slotDuration` がある場合は選択したスロットの終了時刻が範囲の終わりになります。

### Time keyboard

パネルは 1 つのタブストップです。カラムでは左右の矢印で列を切り替え、上下の矢印で列内を移動し、Home と End で端へ移動し、PageUp と PageDown で 3 時間または 15 分移動し、数字の先行入力（`1` の後に `5` で 15 にフォーカス）と Enter または Space で選択します。リストでは上下の矢印、Home、End、PageUp、PageDown で移動し、数字の先行入力ができます。Escape は範囲の下書きのみをキャンセルします。入力欄では数字の入力で次へ進み、ArrowUp と ArrowDown で `step` 単位の循環ステップを行い、`a` または `p`（ローカライズ済みラベルの先頭文字）の入力で午前/午後を設定します。

### Time forms and validity

`name` を設定すると、ルートは `09:30`（`granularity="second"` のときは `09:30:15`）を持つ隠し input をレンダリングします。範囲は `name-start` と `name-end` を使います。入力された値は決して書き換えられません：`step` に合致しない値は保持され、`validity: "off-step"` として報告されます（フォーカスアウト時に丸めたい場合は `snapTime` があります）。その他の状態は `empty`、`incomplete`、`before-min`、`after-max`、`disabled`、`unavailable`、`valid`、さらに範囲用の `end-before-start`、`too-short`、`too-long` です。テキストモードでは `9`、`930`、`9:30`、`9.30`、`9h30`、`21:30`、`9:30 pm`、`9 PM` がすべてパースされます。

### Time popup recipes

Date パネルと同様に、パネルを任意のポップアップライブラリに配置します：ポップアップ内で `autoFocus` を設定し、`onValueCommit`（カラムの範囲では終了セットの最後の列）で閉じて、ポップアップにフォーカスを戻させます。`TimeInput` がコンポーネントになったため、基盤型 `TimeInput` はアダプターから `TimeInputValue` としてエクスポートされます。`BookingSlot` はスロット型です（基盤の `TimeSlot` は Calendar の時間軸スロットです）。

## DateTime

Date と Time を組み合わせた 4 つのコンポーネント：`DateTimeInput`、`DateTimePanel`、`DateTimeRangeInput`、`DateTimeRangePanel`。Date と Time のコントローラーとパーツを再利用し、両方を必要とするもの（パーツ間の制限、タイムゾーン、夏時間）だけを追加します。ポップアップもタイムゾーンピッカーもありません；ゾーンの選択はあなたの UI です。

### DateTime quick start

フィールドとパネルで 1 つの値を共有します。タイムゾーンがあると値は `ZonedDateTime` になり、ないと壁時計の `PlainDateTime` になります。

```vue
<script setup lang="ts">
import { ref } from "vue";
import { DateTimeInput, DateTimePanel } from "@zealakit/chrono-vue/datetime";
import type { DateTimeValue } from "@zealakit/chrono-vue/datetime";

const value = ref<DateTimeValue>(null);
</script>

<template>
  <DateTimeInput v-model:value="value" time-zone="Asia/Ho_Chi_Minh" value-time-zone="UTC" name="at" />
  <DateTimePanel v-model:value="value" time-zone="Asia/Ho_Chi_Minh" value-time-zone="UTC" disable-past default-time="09:00" />
</template>
```

### DateTime parts

コンテナーは Date と Time のコンテキストを提供し、内部のグリッド、セル、カラム、オプションは `/date` と `/time` からインポートするパーツです。子要素のない `DateTimePanel` は既定のレイアウトを描画します。

| Part | Default element | Notes |
| --- | --- | --- |
| `DateTimeInput` | `div` | 1 つのセグメントグループ、または日付フィールドと時刻フィールド |
| `DateTimeInputSegment, DateTimeInputLiteral, DateTimeInputClearButton` | `span, span, button` | 任意の日付または時刻パートとクリア |
| `DateTimeInputDateField, DateTimeInputTimeField` | `input, input` | テキストモード：2 つのフィールド |
| `DateTimeInputTimeZone` | `span` | 表示ゾーンをテキストとして表示 |
| `DateTimeRangeInput, DateTimeRangeInputStart, DateTimeRangeInputEnd` | `div` | 1 グループ内の 2 つのフィールド |
| `DateTimePanel, DateTimePanelDate, DateTimePanelTime` | `div` | コンテナーと 2 つのコンテキスト |
| `DateTimeRangePanel, DateTimeRangePanelDate` | `div` | コンテナーと日付範囲コンテキスト |
| `DateTimeRangePanelStartTime, DateTimeRangePanelEndTime` | `div` | 範囲の 2 つの時刻コンテキスト |

### Time zones and daylight saving time

`timeZone` はユーザーが見て編集するゾーンです。`valueTimeZone`（例：`"UTC"`）は出力される値のゾーンで、同じ瞬間をあなたの方式で保持します。`disambiguation`（`compatible`、`earlier`、`later`、`reject`）は夏時間の空白や重複に落ちた壁時計時刻の扱いを決めます。空白にある時刻は画面上に入力された壁時計時刻を保ち `data-adjusted` を設定します。`reject` の場合、状態は `nonexistent-time` になります。`getDayInstants` はその日の実際の瞬間を列挙し（繰り返される時間はオフセット付きで 2 回現れます）、`resolveWall` は 1 つの壁時計時刻がどう解決されるかを示します。

### Limits, default time and commit

`min` と `max` は日時を受け取り、範囲外の日は無効化され、境界日には `min` より前または `max` より後の時刻が無効化されます。`disablePast` は `min` を `timeZone` における現在時刻にします（`now` は注入可能）。`isTimeDisabled(time, date)` は選択された日付を受け取ります。`defaultTime` は最初に日付が選ばれたときに時刻を埋めるため、値が即座に完全になります。新しい日付を選ぶと時刻は保持され、その時刻が無効になる場合は値が `null` になりオプションがマークされます。`onValueCommit` は時刻パートがコミットしたときに発火し、日付が選ばれたときには決して発火しません。範囲は終了時刻がコミットしたときにコミットします。`minDuration` と `maxDuration`（分）はそれらに違反する終了時刻を無効化します。

### DateTime forms and text mode

`name` を設定すると、ルートは隠し input をレンダリングします：ゾーン付き値ではオフセット付きの ISO 値（`2026-11-17T09:30:00+07:00`）、それ以外は `2026-11-17T09:30` です。`formValue(value)` はそれを置き換えます（例：UTC を送信するため）。範囲は `name-start` と `name-end` を使います。セグメントモードでは日付と時刻パートが 1 つのタブストップになり、テキストモードではラベル付きの 2 つのネイティブフィールドがそれぞれ独立してパースされ、`2026-11-17T09:30` や `17/11/2026 9:30` のような完全な日時を貼り付けると両方が埋まります。

### Which component do I need?

あなたの値を保持できる最小のコンポーネントを選んでください。`DateTimeInputValue` は基盤型 `DateTimeInput` です（コンポーネントがその名前を持つようになりました）。

| I need | Use |
| --- | --- |
| 1 日 | `DateInput`, `DatePanel` (`/date`) |
| 日付の範囲または複数日 | `DateRangeInput`, `DateRangePanel`, `MultiDatePanel` (`/date`) |
| 時刻またはスロット | `TimeInput`, `TimePanel` (`/time`) |
| 営業時間またはシフト | `TimeRangeInput`, `TimeRangePanel` (`/time`) |
| タイムゾーン付きの瞬間 | `DateTimeInput`, `DateTimePanel` (`/datetime`) |
| 瞬間から瞬間までの予約 | `DateTimeRangeInput`, `DateTimeRangePanel` (`/datetime`) |
| イベント付きの複数日ビュー | `Calendar`, `MiniCalendar` (`/calendar`) |

## Availability

空き状況を一度記述して `availability` として渡すと、Chrono はカレンダー上で休業時間を網掛けし、すべてのピッカーで同じ時刻をブロックします。`blocked` は `open` に優先し、ルールは spec の `timeZone` で実行され、`leadTime`、`cutoffTime`、`bookingWindow` は選択可能な最短・最遠の時刻を制限します。

```vue
<script setup lang="ts">
import { CalendarBackground, useCalendarState } from "@zealakit/chrono-vue/calendar";
const state = useCalendarState();
</script>

<template>
  <Calendar :availability="{ blocked: [{ type: 'daily', start: '18:00', end: '08:00' }] }">
    <CalendarTimeGrid>
      <template #default>
        <CalendarBackground
          v-for="piece in state.value.backgrounds"
          :key="piece.key"
          :piece="piece"
        />
      </template>
    </CalendarTimeGrid>
  </Calendar>
</template>
```

| Option | Where | Purpose |
| --- | --- | --- |
| `availability` | Calendar およびすべての date、time、datetime パーツ | spec、コンパイル済みモデル、またはドラッグコンテキストの関数。 |
| `backgrounds` | Calendar | `"unavailable"`（既定）、`"available"`、`"both"` または `false`。 |
| `availabilityBlocksInteraction` | Calendar | 既定 `true`；休業時間をまたぐ選択や移動は無効になります。 |
| `getResourceAvailability` | Calendar | リソースビュー向けのリソース別時間。 |
| `getAvailabilityLabel` | Calendar | ブロックされたルールの文言（既定では最初のルールの `reason`）。 |

Chrono は提案し、アプリが決定します。実際の空き状況（部屋、スタッフ、在庫）はデータ層に留まります。月セルには `data-unavailable` と `data-partially-available` が付き、背景ピースは `aria-hidden` で `data-status`、`data-rule-id`、`--chrono-background-*` 位置を持ちます。

## Messages

すべてのアクセシブルな名前と状態語はメッセージです。これらのキーのいずれかを `messages` に渡して上書きできます（他のキーは英語の既定値を維持します）。`{name}` プレースホルダーを含む値はそのまま保持します。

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
| `data-chrono-calendar` | root | カレンダールートを示します。`data-view` と `data-layout` がアクティブなビューとレイアウトを保持します。 |
| `data-today` | cells, headers | その日が今日です。`aria-current="date"` も設定されます。 |
| `data-selected`, `data-highlighted` | cells, headers | `selectedDate` と `highlightedDates` から設定されます。 |
| `data-outside-month`, `data-weekend`, `data-hidden` | cells | 表示中の月の外、週末、または `hiddenDays` で非表示の日。 |
| `data-focused` | cells, headers | roving-tabindex の日。キーボードリング用に `:focus-visible` をスタイリングしてください。 |
| `data-disabled` | cells, nav buttons | `min` と `max` の範囲外、またはそれ以上ナビゲートできない。`aria-disabled` も設定されます。 |
| `data-marked`, `data-in-range` | Mini Calendar cells | `isMarked` から、および同期された表示範囲内。 |
| `data-slot-start`, `data-working-hours` | time grid slots | スロットの開始時刻と、稼働時間内かどうか。 |
| `data-chrono-key` | cells, headers | セルの ISO 日付。テストや委譲リスナーに便利です。 |

## Compatibility

**パブリック API**（1.0 以降）は、アダプターエントリーのすべてのエクスポート、コンポーネントの props とイベント、ドキュメント化された `data-*` 属性と ARIA ロール、すべての `--chrono-*` カスタムプロパティ、ドキュメント化されたキーボード動作、および値の型です。破壊的変更はメジャーバージョンでのみ行われ、`data-*` 属性やカスタムプロパティの名前変更や削除も破壊的変更とみなされます。非推奨はマイナーバージョンで開発時警告と README の注記によって告知され、早くとも次のメジャーバージョンで削除されます。コアの内部実装、`src/shared/`、`dist` 内のファイル配置、および開発時警告の正確な文言はパブリックではありません。

**サポート環境：** Chrome、Edge、Firefox、Safari の最新 2 バージョン、および最新の iOS Safari と Android Chrome。React 18 および 19、Vue 3.5 以降、Svelte 5。

## Agent Skill

[Chrono Vue スキル](https://github.com/zealakit/chrono/blob/main/skills/chrono-vue.md) ではエージェント向けの統合手順を解説しています。

## License

MIT © Zealakit

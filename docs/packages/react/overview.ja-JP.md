# @zealakit/chrono-react

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

React 向けのヘッドレス Calendar コンポーネント：月、週、稼働週、日、アジェンダ、複数月、カスタムビュー、ナビゲーション、Mini Calendar を備えています。ビジュアルのスタイリングはすべてあなたの管理下にあります。

Chrono は CSS を同梱せず、視覚的なスタイルも一切設定しません。各パーツはあなた自身の要素とクラスをレンダリングし、状態は `data-*` および ARIA 属性として公開されるため、見た目はすべてあなたの CSS が決めます。

Pre-1.0：マイナーバージョン間で API が変更される場合があります。

> **Note**
> Chrono は、Calendar ビューと Date、Time、DateTime コンポーネントに特化したヘッドレスセットです。CSS を同梱せず、スタイル付きのマークアップもレンダリングしないため、見た目を完全にコントロールできます。リリース 0.8.0 では、オプトインのパックとして繰り返しイベントが追加されました。新しい `/date` エントリは日付入力とパネルを、`/time` エントリは時刻入力とパネルを、`/datetime` エントリはそれらを組み合わせたものを提供します。
>
> Chrono は総合的な UI ライブラリやデザインシステムではなく、ポップアップ、オーバーレイ、位置決めのコードも含みません。必要な場合は、独自のポップアップ内にパネルを配置してください。

## Install

```bash
pnpm add @zealakit/chrono @zealakit/chrono-react @zealakit/ui-engine
```

ピア依存関係：`react` `^18.0.0 || ^19.0.0`、`react-dom` `^18.0.0 || ^19.0.0`。

## Calendar

### Quick start

カレンダーを作成し、そのパーツを組み立てます。すべてのパーツは任意であり、必要なものだけをレンダリングしてください。

```tsx
import {
  Calendar,
  CalendarMonthGrid,
  CalendarNextButton,
  CalendarPrevButton,
  CalendarTitle,
} from "@zealakit/chrono-react";

export function Planner() {
  return (
    <Calendar locale="en-US" weekStartsOn={1}>
      <CalendarPrevButton>Prev</CalendarPrevButton>
      <CalendarTitle />
      <CalendarNextButton>Next</CalendarNextButton>
      <CalendarMonthGrid className="month" />
    </Calendar>
  );
}
```

### Import styles

すべてのドメインはルートエントリと独自のサブパスの両方からインポートできます。どちらも同じバインディングを提供するため、自由に混在させられます。

```ts
// Domain subpath
import { Calendar, CalendarMonthGrid } from "@zealakit/chrono-react/calendar";

// Root entry: re-exports every domain, same bindings
import { Calendar, getCalendarTitle } from "@zealakit/chrono-react";
```

ルートは同じユーティリティも再エクスポートしているため、Server Component や server action からコンポーネントコードを読み込まずに呼び出せます。

### Parts

| Part | Renders | Purpose |
| --- | --- | --- |
| `Calendar` | `div` | カレンダーを作成します。以下のオプションを受け取ります。 |
| `CalendarTitle` | `h2` | タイトルテキスト。変更時には礼儀正しくアナウンスされます。 |
| `CalendarPrevButton`, `CalendarNextButton`, `CalendarTodayButton` | `button` | ナビゲーション。前へ・次へボタンは `min` と `max` で `aria-disabled` を受け取ります。 |
| `CalendarViewButton` | `button` | 指定した `view` に切り替えます。`aria-pressed` がアクティブなものを示します。 |
| `CalendarMonthGrid` | `table` | 曜日ヘッダー、任意の週番号、1 日あたり 1 セル。`month` は複数月ビューのグリッドを選択します。 |
| `CalendarWeekdayHeader`, `CalendarWeekNumber`, `CalendarCell` | `th`, `th`, `td` | 月グリッドの部品。独自のグリッドを構築する際に使用します。 |
| `CalendarTimeGrid` | `div` | 日付列と時間スロット（イベントはまだ含みません）。 |
| `CalendarTimeGridColumnHeader` | `div` | タイムグリッドのフォーカス可能な日付ヘッダー。 |
| `CalendarTimeGridSlot` | `div` | ある日の 1 つのスロット。まだフォーカス可能ではありません。 |
| `CalendarAgenda`, `CalendarAgendaDay` | `ul`, `li` | アジェンダリストとその日付。 |
| `MiniCalendar` | `div` | 任意でメインカレンダーと同期する月カレンダー。 |
| `MiniCalendarTitle`, `MiniCalendarPrevButton`, `MiniCalendarNextButton` | `h2`, `button`, `button` | Mini Calendar のタイトルとページ送り。 |
| `MiniCalendarGrid`, `MiniCalendarWeekdayHeader`, `MiniCalendarCell` | `table`, `th`, `td` | Mini Calendar のグリッドとその部品。 |

### Calendar options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `view` | `string` | — | 制御されたビュー ID：`month`、`week`、`workWeek`、`day`、`agenda`、`multiMonth` またはカスタムビュー。 |
| `defaultView` | `string` | `"month"` | 非制御時の初期ビュー。 |
| `date` | `DateInput` | — | 範囲の基準となる制御された日付。 |
| `defaultDate` | `DateInput` | today | 非制御時の初期日付。 |
| `onViewChange` | `(view) => void` | — | ビューが変更されました。 |
| `onDateChange` | `(date) => void` | — | 範囲の基準となる日付が変更されました。 |
| `onVisibleRangeChange` | `(range, { view }) => void` | — | マウント後に 1 回、および表示範囲が変わるたびに発火します。この範囲のイベントを読み込んでください。 |
| `onDateActivate` | `(date, { view, source }) => void` | — | 日付がクリックされたか Enter が押されました。Calendar はそれ以外何もしません。意味はあなたが決めます。 |
| `views` | `Record<string, ViewDefinition>` | — | 組み込みビューにマージされるカスタムビュー。 |
| `locale` | `string` | runtime locale | BCP 47 タグ。サーバーレンダリング時に渡してください。 |
| `weekStartsOn` | `1`–`7` | locale | 週の最初の曜日、1 = 月曜日。 |
| `hiddenDays` | `DayOfWeek[]` | `[]` | すべてのレイアウトで指定した曜日を非表示にします。 |
| `timeZone` | `string` | runtime zone | 今日がどの日かを判定するために使う IANA タイムゾーン。 |
| `now` | `number` | `Date.now()` | 現在時刻として使うエポックミリ秒。サーバーレンダリング時に渡してください。 |
| `min`, `max` | `DateInput` | — | ナビゲーションを制限します。範囲外の日付には `data-disabled` が付きます。 |
| `timeGrid` | `{ start, end, step, workingHours }` | 30-minute slots | タイムグリッドの時間軸。`step` は分単位、`workingHours` は `{ start, end, days }` です。 |
| `weekNumbers` | `"iso" \| "locale" \| false` | `false` | 月グリッドに週番号を表示します。 |
| `messages` | `Partial<Messages>` | English | アクセシブルな名前と状態語。英語のみ同梱されているため、翻訳するには独自のものを渡してください。 |
| `selectedDate` | `DateInput` | — | 日付に `data-selected` を付けます。Calendar がこれを変更することはありません。たとえば `onDateActivate` から設定します。 |
| `highlightedDates` | `DateInput[] \| (date) => boolean` | — | 日付に `data-highlighted` を付けます。 |

### Views

ビューはデータであり、レイアウト、長さ、揃え方の組み合わせです。`views` で独自のビューを追加できます。

| View | Layout | Range |
| --- | --- | --- |
| `month` | month | 隣接日を含む 1 か月、6 行。 |
| `week` | time grid | 1 週間。 |
| `workWeek` | time grid | ロケールの週末を除いた 1 週間。 |
| `day` | time grid | 1 日。 |
| `agenda` | list | 基準日から 7 日間。 |
| `multiMonth` | month | 3 か月。 |

```tsx
<Calendar
  views={{ threeDay: { layout: "time-grid", length: { days: 3 }, align: "day" } }}
  defaultView="threeDay"
/>
```

### Controlled usage

非制御で使う場合は `view` と `date` を未指定のままにし、制御する場合は自分で管理してください。Calendar は変更を通知するだけで、何も永続化しません。

```tsx
const [view, setView] = useState("month");
const [date, setDate] = useState(toPlainDate("2026-11-17"));

<Calendar view={view} onViewChange={setView} date={date} onDateChange={setDate} />
```

### Mini Calendar

Mini Calendar には独自の月があります。`syncWith` を渡すと、メインの日付がその月を離れたときにメインカレンダーに追従します。ユーザーは引き続き独立してページ送りできます。

```tsx
<MiniCalendar
  syncWith={range ? { date, visibleRange: range } : undefined}
  isMarked={(day) => hasEvents(day)}
  onNavigate={setDate}
>
  <MiniCalendarPrevButton />
  <MiniCalendarTitle />
  <MiniCalendarNextButton />
  <MiniCalendarGrid />
</MiniCalendar>
```

`MiniCalendar` は `month` / `defaultMonth` / `onMonthChange`、`syncWith`（メインカレンダーの `{ date, visibleRange }`）、`isMarked`（`(date) => boolean`、たとえばイベントがある日）、`onNavigate`（`(date) => void`）、および共通の `locale`、`weekStartsOn`、`timeZone`、`now`、`min`、`max`、`weekNumbers`、`messages`、`selectedDate`、`highlightedDates` を受け取ります。

### Keyboard

| Key | Action |
| --- | --- |
| `←` `→` | 前または次の日。右から左のロケールでは反転します。 |
| `↑` `↓` | 月グリッドでは前または次の週、アジェンダでは前または次の日。 |
| `Home` `End` | 週の先頭または末尾、あるいはタイムグリッドやアジェンダの最初または最後の日。 |
| `PageUp` `PageDown` | 前または次の範囲（月、週など）。月グリッドでは `Shift` で 1 年単位の移動になります。 |
| `Enter` | フォーカスされている日をアクティブにします（`onDateActivate`）。 |

### Server rendering

サーバーとクライアントが同じマークアップをレンダリングするよう、`now` と `locale`（および `timeZone`）を渡してください。これらがないと、Chrono はサーバーとブラウザで異なるランタイムの時計とロケールを読み取ります。

```tsx
<Calendar now={now} locale="en-US" timeZone="UTC" />
```

## React Server Components

コンポーネントとフックはクライアントコンポーネントです。ユーティリティ（`getCalendarTitle`、`getRange`、`getVisibleRange`、`toPlainDate`、`toIsoString`、`isSameDay`）にはディレクティブがないため、Server Component や server action からどちらのエントリでも呼び出せます。

```ts
// A Server Component: no "use client" needed for utilities.
import { getCalendarTitle, getRange } from "@zealakit/chrono-react/calendar";
```

## Events

`events` を渡し、`CalendarEvents` と `CalendarEvent` で各セルのセグメントをレンダリングします。Chrono がレーン、列、オーバーフロー、継続フラグを計算し、あなたが内容をレンダリングします。表示中のセルを計測するには `eventLimit="auto"` を渡し、ドラッグ作成には `onSelectRange` をリッスンしてください。

```tsx
<Calendar events={events} eventLimit="auto" onSelectRange={create}>
  <CalendarMonthGrid>
    {(day) => (
      <CalendarEvents day={day}>
        {(segments) =>
          segments.map((segment) => (
            <CalendarEvent key={segment.key} segment={segment} />
          ))
        }
      </CalendarEvents>
    )}
  </CalendarMonthGrid>
</Calendar>
```

| Part | Renders | Purpose |
| --- | --- | --- |
| `CalendarEvents` | `div` | 1 セルのイベント一覧。render prop はそのセルのセグメントを受け取ります。 |
| `CalendarEvent` | `div` | 1 つのセグメント。`segment.event` に元のオブジェクトが入ります。 |
| `CalendarMoreButton` | `button` | 「+N more」コントロール。`onMoreActivate` を発火します。 |
| `CalendarAllDayRow` | `div` | タイムグリッドの終日行。render prop は `{ days, segments }` を受け取ります。 |
| `CalendarNowIndicator` | `div` | 現在時刻ライン。軸の範囲内にあるときだけレンダリングされます。 |
| `CalendarSelectionPreview` | `div` | 対象となる各日につき 1 つの選択プレビュー要素。 |

イベントの位置は `--chrono-event-*` カスタムプロパティ内の単位なしの数値なので、単位やレイアウト方法はあなたの CSS が決めます。`Enter` または `F2` でセルのイベントに入り、`Space` で選択、`Enter` でアクティブ化、`Escape` で日付に戻ります。

### Recurring events

繰り返しイベントは**オプトインのパック**です。`recurrence` をインポートして `recurrence` オプションとして渡してください。インポートしないアプリはベースサイズを維持し、各シリーズの最初のオカレンスのみが表示されます。

```tsx
import { Calendar, CalendarEvent, CalendarEvents, CalendarMonthGrid, recurrence } from "@zealakit/chrono-react";

<Calendar recurrence={recurrence} events={events}>
  <CalendarMonthGrid>
    {(day) => (
      <CalendarEvents day={day}>
        {(segments) =>
          segments.map((segment) => (
            <CalendarEvent key={segment.key} segment={segment} />
          ))
        }
      </CalendarEvents>
    )}
  </CalendarMonthGrid>
</Calendar>
```

シリーズに `rrule`（RFC 5545 文字列またはパース済みルール）、および任意で `exdates` と `rdates` を指定します。Chrono は `FREQ` の DAILY、WEEKLY、MONTHLY、YEARLY と、`INTERVAL`、`COUNT`、`UNTIL`、`BYDAY`（`-1FR` のような序数付きを含む）、`BYMONTHDAY`、`BYMONTH`、`WKST` をサポートします。このサブセット外のものは最初のオカレンスにフォールバックし、シリーズとエラーコードごとに 1 回 `onRecurrenceError(event, error)` を呼び出します。

- オカレンスは表示用の `timeZone` におけるシリーズの壁時計時刻を保持するため、09:00 のスタンドアップは夏時間をまたいでも 09:00 のままです。
- `COUNT` は `exdates` 適用前に生成されたオカレンスを数えます。`UNTIL` は境界を含みます。無効な日付（2 月 31 日）はスキップされます。
- オーバーライドは `recurringId`（シリーズ ID）と `recurrenceId`（元のオカレンス開始時刻）を持つイベントで、そのオカレンスを置き換えます。
- `segment.recurrence` には `{ recurringId, occurrenceStart, isOverride, series }` が含まれます。オカレンスのキーは `${seriesId}:${occurrenceStart}` です。
- 編集は提案のままです：`onEventChange` にも `change.recurrence` が渡されます。この回のみ、この回以降、またはすべての回のどれを変更するかユーザーに確認し、`applyRecurrenceChange` または `applyRecurrenceDelete` を呼び出して返されたイベントを自分で保存してください。Chrono が `events` に書き込むことはありません。
- `expandRecurrence`、`parseRRule`、`stringifyRRule` は純粋関数なので、同じルールをサーバー側でも展開できます。

### Move and resize

`editable` を設定すると、イベントの移動やリサイズができるようになります。Chrono は変更を**提案**するだけです：`onEventChange(proposal)` は `{ kind, event, from, to, source }` を受け取り、アプリ側で判断します。拒否する場合は `false`（または `false` に解決される Promise）を返します。それ以外は承認となり、あなたの `events` に新しい時刻が含まれるまで（またはデフォルト 10 秒の `pendingTimeout` が切れるまで）、イベントは `data-pending` 状態になります。Chrono 自身が `events` を変更したり、永続化や同期を行ったりすることはありません。

```tsx
<Calendar
  editable
  events={events}
  onEventChange={async (change) => (await save(change)).ok}
>
  <CalendarMonthGrid>
    {(day) => (
      <>
        <CalendarEvents day={day}>
          {(segments) =>
            segments.map((segment) => (
              <CalendarEvent key={segment.key} segment={segment}>
                <CalendarEventResizeHandle segment={segment} edge="end" />
              </CalendarEvent>
            ))
          }
        </CalendarEvents>
        <CalendarEventDragPreview day={day} />
      </>
    )}
  </CalendarMonthGrid>
</Calendar>
```

| Option | Purpose |
| --- | --- |
| `editable`, `isEventEditable` | カレンダー全体またはイベント単位で編集を有効にします。イベント側でも `editable`、`movable`、`resizable` を `false` に設定できます。 |
| `snapDuration`, `defaultTimedDuration` | スナップする分数（デフォルト：スロット長）と、終日イベントをタイムグリッドにドロップしたときの長さ（デフォルト 60）。 |
| `allowAllDayConversion` | 終日行とタイムグリッド間のドラッグを許可します（デフォルト `true`）。 |
| `validateEventChange` | `false` を返すとドロップ先が `data-invalid` とマークされ、ドロップがブロックされます。 |
| `autoScroll`, `scrollContainer` | ポインターが端に近づいたときにコンテナをスクロールします。 |
| `keyboardShortcuts` | `M` で移動、`R` で終了時刻をリサイズ、`Shift+R` で開始時刻をリサイズ。`false` で無効化。矢印キーでステップ移動、`Enter` で確定、`Escape` でキャンセル。 |

`CalendarEventResizeHandle` はイベント内にハンドルをレンダリングし、`CalendarEventDragPreview` はドラッグ中に覆われた各セルにつき 1 つの `aria-hidden` プレビュー要素をレンダリングします。Chrono が書き込むのは `data-*` 状態と `--chrono-*` 数値だけです。CSS でイベントとハンドルに `touch-action: none` を指定し、`[data-dragging]`、`[data-pending]`、`[data-invalid]` を自分でスタイル付けしてください。ドラッグ開始には 4 px の移動（タッチでは 400 ms の長押し）が必要なため、クリックは引き続き選択として機能します。

### Resources

リソースビューは**オプトインのビューパック**です。`resourceViews` をインポートして `views` として渡すことで、リソースを使わないアプリにはこのコードが含まれません。`resources`（フラットなリスト。`parentId` でツリーを構成）を渡し、イベントに `resourceId`（1 つの ID、または複数リソースに表示するための配列）を設定します。Chrono が列・行・イベントをレイアウトし、リソース・権限・ルールはあなたのアプリが管理します。

```tsx
import { Calendar, CalendarTimeline, CalendarTimelineRow, CalendarTimelineRowHeader, CalendarResourceEvent, resourceViews } from "@zealakit/chrono-react/calendar";

<Calendar views={resourceViews} defaultView="timelineWeek" resources={rooms} events={bookings}>
  <CalendarTimeline>
    {(layout) =>
      layout.rows.map((row) => (
        <CalendarTimelineRow key={row.key} row={row}>
          <CalendarTimelineRowHeader row={row} />
          {layout.pieces
            .filter((piece) => piece.rowKey === row.key)
            .map((piece) => <CalendarResourceEvent key={piece.key} piece={piece} />)}
        </CalendarTimelineRow>
      ))
    }
  </CalendarTimeline>
</Calendar>
```

| View | Layout |
| --- | --- |
| `resourceDay`, `resourceWeek` | 列は 日付 × リソース（`resourceGrouping`：`"resource-first"` または `"date-first"`）となり、各列は通常のタイムグリッドの 1 日と同様にレイアウトされます。 |
| `timelineDay`, `timelineWeek`, `timelineMonth` | 水平軸上にリソースごとに 1 行。定義では `slot`（`{ minutes }`、`{ days }`、`{ weeks }`）と `headerRows`（例：`["day", "hour"]`）を設定します。 |

パーツ：`CalendarResourceGrid`、`CalendarResourceHeader`、`CalendarResourceGroupHeader`、`CalendarTimeline`、`CalendarTimelineHeaderCell`、`CalendarTimelineRow`、`CalendarTimelineRowHeader`、`CalendarTimelineCell`、`CalendarResourceEvent`。

タイムラインではイベントが `--chrono-event-left` と `--chrono-event-width`（軸に対する割合）を持ち、各行が `--chrono-row-lanes` を持つため、サイズはあなたの CSS が決めます。グループ化されたリソースは `treegrid` パターン（`aria-level`、`aria-expanded`）を使い、`collapsedResourceIds`（または `toggleResource`）でグループを折りたためます。`zoomLevels` は `zoomIn()` と `zoomOut()` 用に最も細かいものから最も粗いものまでビュー ID を並べます。`resourceWindow` と `slotWindow`（半開区間）はウィンドウ分だけをレイアウトして全体の件数を公開するため、アプリの仮想スクロール（virtualizer）から駆動できます。Chrono 自体は仮想スクロールを同梱しません。`resourceId` のないイベントはリソースビューに表示されません。未対応：リソース間のドラッグ、リソースごとの営業時間、`scrollToTime`、treegrid の矢印キーナビゲーション。

## Date

独立したスタイルなしの 5 つのコンポーネント：`DateInput`、`DatePanel`、`DateRangeInput`、`DateRangePanel`、`MultiDatePanel`。単体でも、共通の値を介した連携でも、任意のポップアップ内でも動作します。Chrono にポップアップはありません。開閉や位置決めはあなたのアプリが行います。

### Date quick start

入力フィールドとパネルで 1 つの値を共有します。入力するとパネルが移動し、日を選ぶとフィールドが埋まります。

```tsx
import { useState } from "react";
import { DateInput, DatePanel } from "@zealakit/chrono-react/date";
import type { DateValue } from "@zealakit/chrono-react/date";

export function Booking() {
  const [value, setValue] = useState<DateValue>(null);
  return (
    <>
      <DateInput value={value} onValueChange={setValue} name="check-in" />
      <DatePanel value={value} onValueChange={setValue} />
    </>
  );
}
```

### Date parts

すべてのパーツは任意です。子要素なしでレンダリングされたパネルや入力はデフォルトのレイアウトを描画します。独自のレイアウトを作るにはパーツを組み合わせてください。

| Part | Default element | Notes |
| --- | --- | --- |
| `DateInput` | `div` | セグメントのグループ、または `mode="text"` のテキストフィールド |
| `DateInputSegment, DateInputLiteral` | `span` | 1 つのパート（spinbutton）と区切り文字 |
| `DateInputTextField, DateInputClearButton` | `input, button` | テキストモードのフィールドとクリアボタン |
| `DateRangeInput, DateRangeInputStart, DateRangeInputEnd` | `div` | 1 つのグループ内の 2 つのフィールド |
| `DatePanel, DateRangePanel, MultiDatePanel` | `div` | 3 つのパネルルート。範囲パネルは 2 か月を表示 |
| `DatePanelTitle, DatePanelLevelButton` | `h2, button` | タイトル、およびレベル切り替えとしてのタイトル |
| `DatePanelPrevButton, DatePanelNextButton, DatePanelTodayButton` | `button` | ページ送りと今日 |
| `DatePanelGrid, DatePanelWeekdayHeader, DatePanelWeekNumber, DatePanelCell` | `table, th, td` | 現在のレベルのグリッド |

### Change and commit

`onValueChange` は不完全な範囲を含め、すべての変更で発火します。`onValueCommit` は選択が完了したときに発火します：日が選ばれたとき、範囲の両端が揃ったとき、または入力された値がブラーや Enter 時に有効なときです。確定時にポップアップを閉じてください。複数選択は自動では確定しないため、`commit()` を呼び出してください。

### Date keyboard

矢印キー、Home/End、PageUp/PageDown でフォーカスを移動します。Enter または Space で選択します（複数パネルではトグル、Shift+Enter で最後の日からの範囲を追加）。Ctrl または Cmd と ArrowUp で 1 つ上のレベル（日、月、年）へ移動します。Escape は範囲の下書きをキャンセルし、それ以外の場合はポップアップが閉じられるようそのまま通過させます。入力では数字を入力すると次のパートへ進み、ArrowUp と ArrowDown で循環しながら増減し、Backspace でパートをクリアし、ArrowLeft と ArrowRight でパート間を移動します（右から左の言語では反転）。

### Forms and validity

`name` を設定すると、ルートが ISO 値（`2026-11-17`）を持つ隠し入力をレンダリングします。範囲では `name-start` と `name-end`（または `startName` と `endName`）を使い、複数パネルはフィールドではありません。フォームのリセットで `defaultValue` に戻ります。無効な入力は入力内容を保持し、`validity`（`empty`、`incomplete`、`invalid-date`、`before-min`、`after-max`、`disabled`、`unavailable`、`valid`）を `aria-invalid` と `data-invalid` として報告します。エラー文言はあなたが用意します。

### Range presets

`getPresetRange(preset, { today, weekStartsOn, fiscalYearStartMonth })` は、`today`、`yesterday`、`last7Days`、`last30Days`、`thisWeek`、`lastWeek`、`thisMonth`、`lastMonth`、`thisQuarter`、`lastQuarter`、`yearToDate`、`thisYear`、`lastYear`、またはカスタム `{ unit, amount, align }` の両端を含む範囲を返します。`matchPreset` は現在の値に一致するプリセットを返すため、独自のボタンの `aria-pressed` に使えます。プリセットは純粋なヘルパーであり、ボタン自体はあなたが作ります。

### Popup recipes

任意のポップアップライブラリにパネルを配置できます：フォーカスがパネルへ移るように `autoFocus` を設定し（インラインパネルがフォーカスを奪わないようデフォルトはオフ）、`onValueCommit` で閉じ、ポップアップにフォーカスを戻させてください。範囲の下書きをキャンセルした直後でない限り、パネルが Escape を止めることはありません。基盤の型 `DateInput` は、`DateInput` がコンポーネントになったため、アダプターから `DateInputValue` としてエクスポートされます。

## Time

日付もタイムゾーンも持たない、独立したスタイルなしの 4 つのコンポーネント：`TimeInput`、`TimePanel`、`TimeRangeInput`、`TimeRangePanel`。営業時間、勤務時間、日次スケジュール、予約枠に適しています。Date コンポーネントと同様に独自のポップアップは持ちません。

### Time quick start

セグメント化されたフィールドとパネルで 1 つの値を共有します。入力するとパネルが移動し、オプションを選ぶとフィールドが埋まります。

```tsx
import { useState } from "react";
import { TimeInput, TimePanel } from "@zealakit/chrono-react/time";
import type { TimeValue } from "@zealakit/chrono-react/time";

export function Opening() {
  const [value, setValue] = useState<TimeValue>(null);
  return (
    <>
      <TimeInput value={value} onValueChange={setValue} name="opens" />
      <TimePanel value={value} onValueChange={setValue} step={{ minutes: 15 }} />
    </>
  );
}
```

### Time parts

すべてのパーツは任意です。子要素なしでレンダリングされたパネルはデフォルトのレイアウトを描画します。

| Part | Default element | Notes |
| --- | --- | --- |
| `TimeInput` | `div` | セグメントのグループ、または `mode="text"` のテキストフィールド |
| `TimeInputSegment, TimeInputLiteral` | `span` | 1 つのパート（spinbutton）と区切り文字 |
| `TimeInputTextField, TimeInputClearButton` | `input, button` | テキストモードのフィールドとクリアボタン |
| `TimeRangeInput, TimeRangeInputStart, TimeRangeInputEnd` | `div` | 1 つのグループ内の 2 つのフィールド |
| `TimePanel, TimeRangePanel` | `div` | 両方のレイアウト。範囲リストがデフォルト |
| `TimePanelColumn` | `div` | 列レイアウト：パートごとに 1 つの listbox |
| `TimePanelList, TimePanelGroup, TimePanelGroupLabel` | `div` | リストレイアウトとそのグループ |
| `TimePanelOption` | `div` | 1 つの時刻またはスロット。カスタムコンテンツで `slot.data` を参照可能 |
| `TimeRangePanelStart, TimeRangePanelEnd` | `div` | 範囲の列レイアウト：それぞれ 1 組の列セット |

### Layouts and slots

`layout="columns"` はパートごと（時、分、秒、午前/午後）に 1 つの listbox を表示します。`layout="list"` は `step` ごとの時刻の listbox、または `slotDuration` や明示的な `slots` 配列（`{ start, end?, available?, data? }`）によるスロットの listbox を表示します。スロットの `data` はあなたのものです：オプションのコンテンツから読み取ってください。`groupBy` は `"hour"`、`"dayPeriod"`（`Intl` からのラベル）、または独自の関数を受け付けます。`granularity` は `hour`、`minute`、`second`、`hourCycle` は `h12` または `h23`（デフォルトはロケールから）、`step` は分または秒の間隔を設定します。許可されていない時刻やオプションもフォーカス可能ですが、選択はできません。

### Overnight ranges

時刻範囲は半開区間 `[start, end)` です。`allowOvernight` を有効にすると、`start` より前の `end` は翌日を意味します（`23:00` から `02:00`、`duration` 180 分、`crossesMidnight` true）。`09:00` から `09:00` は常に `end-before-start` になります。`minDuration` と `maxDuration`（分単位）は、それらに違反するオプションに `data-range-blocked` を付けます。リストでは 2 回の選択で範囲を作ります：`slotDuration` がある場合は選んだスロットの終了時刻が範囲の終了になります。

### Time keyboard

パネルは 1 つの Tab ストップです。列レイアウトでは左右矢印で列を切り替え、上下矢印で列内を移動し、Home と End で両端にジャンプし、PageUp と PageDown で 3 時間または 15 分移動し、数字の先行入力（`1` の次に `5` で 15 にフォーカス）ができ、Enter または Space で選択します。リストでは上下矢印、Home、End、PageUp、PageDown で移動し、数字で先行入力できます。Escape は範囲の下書きのみをキャンセルします。入力では数字を入力すると次のパートへ進み、ArrowUp と ArrowDown は `step` 単位で循環しながら増減し、`a` または `p`（ローカライズされたラベルの頭文字）を入力すると午前/午後を設定します。

### Time forms and validity

`name` を設定すると、ルートが `09:30`（`granularity="second"` の場合は `09:30:15`）を持つ隠し入力をレンダリングします。範囲では `name-start` と `name-end` を使います。入力された値が書き換えられることはありません：`step` 上にない値はそのまま保持され、`validity: "off-step"` として報告されます（ブラー時にスナップしたい場合は `snapTime` があります）。その他の状態は `empty`、`incomplete`、`before-min`、`after-max`、`disabled`、`unavailable`、`valid`、さらに範囲用の `end-before-start`、`too-short`、`too-long` です。テキストモードでは `9`、`930`、`9:30`、`9.30`、`9h30`、`21:30`、`9:30 pm`、`9 PM` がすべてパースされます。

### Time popup recipes

Date パネルと同様に任意のポップアップライブラリにパネルを配置します：ポップアップ内で `autoFocus` を設定し、`onValueCommit`（列レイアウトの範囲では終了セットの最後の列）で閉じ、ポップアップにフォーカスを戻させてください。基盤の型 `TimeInput` は、`TimeInput` がコンポーネントになったため、アダプターから `TimeInputValue` としてエクスポートされます。`BookingSlot` がスロットの型です（基盤の `TimeSlot` は Calendar の時間軸スロットです）。

## DateTime

Date と Time を組み合わせた 4 つのコンポーネント：`DateTimeInput`、`DateTimePanel`、`DateTimeRangeInput`、`DateTimeRangePanel`。Date と Time のコントローラーとパーツを再利用し、両方が必要な機能だけを追加しています：パートをまたぐ制限、タイムゾーン、夏時間です。ポップアップやタイムゾーンピッカーはありません。ゾーンの選択はあなたの UI です。

### DateTime quick start

フィールドとパネルで 1 つの値を共有します。タイムゾーンを指定すると値は `ZonedDateTime` になり、指定しない場合はプレーンな壁時計の `PlainDateTime` になります。

```tsx
import { useState } from "react";
import { DateTimeInput, DateTimePanel } from "@zealakit/chrono-react/datetime";
import type { DateTimeValue } from "@zealakit/chrono-react/datetime";

export function Meeting() {
  const [value, setValue] = useState<DateTimeValue>(null);
  return (
    <>
      <DateTimeInput value={value} onValueChange={setValue} timeZone="Asia/Ho_Chi_Minh" valueTimeZone="UTC" name="at" />
      <DateTimePanel value={value} onValueChange={setValue} timeZone="Asia/Ho_Chi_Minh" valueTimeZone="UTC" disablePast defaultTime="09:00" />
    </>
  );
}
```

### DateTime parts

コンテナは Date と Time のコンテキストを提供します。内部のグリッド、セル、列、オプションは `/date` と `/time` からインポートするパーツです。素の `DateTimePanel` はデフォルトのレイアウトを描画します。

| Part | Default element | Notes |
| --- | --- | --- |
| `DateTimeInput` | `div` | 1 つのセグメントグループ、または日付フィールドと時刻フィールド |
| `DateTimeInputSegment, DateTimeInputLiteral, DateTimeInputClearButton` | `span, span, button` | 任意の日付または時刻パート、およびクリア |
| `DateTimeInputDateField, DateTimeInputTimeField` | `input, input` | テキストモード：2 つのフィールド |
| `DateTimeInputTimeZone` | `span` | テキストとしての表示ゾーン |
| `DateTimeRangeInput, DateTimeRangeInputStart, DateTimeRangeInputEnd` | `div` | 1 つのグループ内の 2 つのフィールド |
| `DateTimePanel, DateTimePanelDate, DateTimePanelTime` | `div` | コンテナと 2 つのコンテキスト |
| `DateTimeRangePanel, DateTimeRangePanelDate` | `div` | コンテナと日付範囲コンテキスト |
| `DateTimeRangePanelStartTime, DateTimeRangePanelEndTime` | `div` | 範囲の 2 つの時刻コンテキスト |

### Time zones and daylight saving time

`timeZone` はユーザーが見て編集するゾーンです。`valueTimeZone`（たとえば `"UTC"`）は出力される値のゾーンであり、同じ瞬間をあなたの形式で保持します。`disambiguation`（`compatible`、`earlier`、`later`、`reject`）は、夏時間のギャップや重複に落ちた壁時計時刻の扱いを決めます。ギャップ内の時刻は入力された壁時計時刻を画面に保持して `data-adjusted` を設定し、`reject` の場合は状態が `nonexistent-time` になります。`getDayInstants` はある日の実際の瞬間を列挙し（繰り返される時間はそれぞれのオフセット付きで 2 回現れます）、`resolveWall` は 1 つの壁時計時刻がどう解決されるかを示します。

### Limits, default time and commit

`min` と `max` は日時を受け取ります：範囲外の日は無効化され、境界日には `min` より前または `max` より後の時刻が無効化されます。`disablePast` は `timeZone` における現在時刻を `min` にします（`now` は注入可能です）。`isTimeDisabled(time, date)` は選択された日付を受け取ります。`defaultTime` は先に日付が選ばれたときに時刻を埋めるため、値が即座に完成します。新しい日付を選ぶと時刻は維持されますが、無効になった場合は値が `null` になりオプションがマークされます。`onValueCommit` は時刻パートが確定したときに発火し、日付を選んだだけでは決して発火しません。範囲は終了時刻が確定したときに確定します。`minDuration` と `maxDuration`（分単位）は、それらに違反する終了時刻を無効化します。

### DateTime forms and text mode

`name` を設定すると、ルートが隠し入力をレンダリングします：タイムゾーン付きの値ならオフセット付き ISO 値（`2026-11-17T09:30:00+07:00`）、そうでなければ `2026-11-17T09:30` です。`formValue(value)` はそれを置き換えます（たとえば UTC を送信するため）。範囲は `name-start` と `name-end` を使います。セグメントモードでは日付と時刻のパートが 1 つの Tab ストップになります。テキストモードではラベル付きの 2 つのネイティブフィールドがあり、それぞれ個別にパースされ、`2026-11-17T09:30` や `17/11/2026 9:30` のような完全な日時を貼り付けると両方が埋まります。

### Which component do I need?

あなたの値を保持できる最小のコンポーネントを選んでください。`DateTimeInputValue` は基盤の型 `DateTimeInput` です（現在はコンポーネントがその名前を持っています）。

| I need | Use |
| --- | --- |
| 1 つの日 | `DateInput`, `DatePanel` (`/date`) |
| 日付の範囲または複数の日 | `DateRangeInput`, `DateRangePanel`, `MultiDatePanel` (`/date`) |
| 時刻またはスロット | `TimeInput`, `TimePanel` (`/time`) |
| 営業時間またはシフト | `TimeRangeInput`, `TimeRangePanel` (`/time`) |
| タイムゾーン付きの瞬間 | `DateTimeInput`, `DateTimePanel` (`/datetime`) |
| ある瞬間からある瞬間までの予約 | `DateTimeRangeInput`, `DateTimeRangePanel` (`/datetime`) |
| イベント付きの日付ビュー | `Calendar`, `MiniCalendar` (`/calendar`) |

## Availability

空き状況を一度記述して `availability` として渡すと、Chrono はカレンダー上で休業時間帯に網掛けをし、すべてのピッカーで同じ時間帯をブロックします。`blocked` は `open` より優先され、ルールは仕様の `timeZone` で実行され、`leadTime`、`cutoffTime`、`bookingWindow` は選択できる最短・最遠の時期を制限します。

```tsx
import { CalendarBackground, useCalendarState } from "@zealakit/chrono-react/calendar";

function Backgrounds() {
  const { backgrounds } = useCalendarState();
  return backgrounds.map((piece) => (
    <CalendarBackground key={piece.key} piece={piece} />
  ));
}

<Calendar availability={{ blocked: [{ type: "daily", start: "18:00", end: "08:00" }] }}>
  <CalendarTimeGrid>{() => <Backgrounds />}</CalendarTimeGrid>
</Calendar>
```

| Option | Where | Purpose |
| --- | --- | --- |
| `availability` | Calendar とすべての date、time、datetime パーツ | 仕様、コンパイル済みモデル、またはドラッグコンテキストの関数。 |
| `backgrounds` | Calendar | `"unavailable"`（デフォルト）、`"available"`、`"both"` または `false`。 |
| `availabilityBlocksInteraction` | Calendar | デフォルト `true`。休業時間帯をまたぐ選択や移動は無効になります。 |
| `getResourceAvailability` | Calendar | リソースビュー用のリソースごとの時間。 |
| `getAvailabilityLabel` | Calendar | ブロックされたルールの文言（デフォルトは最初のルールの `reason`）。 |

Chrono は提案し、アプリが決定します。実際の空き状況（部屋、スタッフ、在庫）はあなたのデータ層に留まります。月セルには `data-unavailable` と `data-partially-available` が付き、背景要素は `aria-hidden` で、`data-status`、`data-rule-id`、`--chrono-background-*` 位置を持ちます。

## Messages

すべてのアクセシブルな名前と状態語はメッセージです。以下のキーのいずれかを含む `messages` を渡すと上書きできます（その他のキーは英語のデフォルトを維持します）。`{name}` プレースホルダーを含む値はそのまま保持してください。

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
| `data-chrono-calendar` | root | カレンダーのルートを示します。`data-view` と `data-layout` がアクティブなビューとレイアウトを保持します。 |
| `data-today` | cells, headers | その日が今日です。`aria-current="date"` も設定されます。 |
| `data-selected`, `data-highlighted` | cells, headers | `selectedDate` と `highlightedDates` から設定されます。 |
| `data-outside-month`, `data-weekend`, `data-hidden` | cells | 表示中の月の外、週末、または `hiddenDays` により非表示の日です。 |
| `data-focused` | cells, headers | roving tabindex を持つ日。キーボードフォーカスリングには `:focus-visible` をスタイル付けしてください。 |
| `data-disabled` | cells, nav buttons | `min` と `max` の範囲外、またはそれ以上移動できません。`aria-disabled` も設定されます。 |
| `data-marked`, `data-in-range` | Mini Calendar cells | `isMarked` によるマーク、および同期された表示範囲内。 |
| `data-slot-start`, `data-working-hours` | time grid slots | スロットの開始時刻、および営業時間内かどうか。 |
| `data-chrono-key` | cells, headers | セルの ISO 日付。テストや委譲リスナーに便利です。 |

## Compatibility

**パブリック API**（1.0 以降）は、アダプターエントリのすべてのエクスポート、コンポーネントの props とイベント、ドキュメント化された `data-*` 属性と ARIA ロール、すべての `--chrono-*` カスタムプロパティ、ドキュメント化されたキーボード挙動、および値型です。破壊的変更はメジャーバージョンのみで提供され、`data-*` 属性やカスタムプロパティの名前変更・削除も破壊的変更とみなされます。非推奨化はマイナーバージョンで開発時警告と README の注記によって告知され、早くても次のメジャーバージョンで削除されます。コアの内部実装、`src/shared/`、`dist` 内のファイル配置、開発時警告の正確な文言はパブリックではありません。

**サポート環境：** Chrome、Edge、Firefox、Safari の最新 2 バージョン、および最新の iOS Safari と Android Chrome。React 18 および 19、Vue 3.5 以降、Svelte 5。

## Agent Skill

[Chrono React スキル](https://github.com/zealakit/chrono/blob/main/skills/chrono-react.md) ではエージェント向けの統合手順を説明しています。

## License

MIT © Zealakit

import {
  type DateRange,
  type DayOfWeek,
  type PlainDate,
  type WeekInfo,
  plainDate,
} from "../../foundation/index.js";
import { type LayoutContext, type MonthLayout, getMonthLayout } from "./month-layout.js";

export type MiniCalendarLayoutOptions = {
  month: { year: number; month: number };
  weekStartsOn: DayOfWeek;
  weekInfo: Pick<WeekInfo, "weekend" | "firstDay" | "minimalDays">;
  locale?: string;
  today: PlainDate;
  focusedDate: PlainDate;
  /** Days inside it get `inRange` (the main calendar's visible range, C11). */
  highlight?: DateRange;
  isMarked?: (date: PlainDate) => boolean;
  selectedDate?: PlainDate;
  isHighlighted?: (date: PlainDate) => boolean;
  min?: PlainDate;
  max?: PlainDate;
  weekNumbers?: "iso" | "locale" | false;
};

/** One 6-row month grid. Every day adds `marked`, and `inRange` for the synced range. */
export function getMiniCalendarLayout(options: MiniCalendarLayoutOptions): MonthLayout {
  const first = plainDate(options.month.year, options.month.month, 1);
  const ctx: LayoutContext = {
    definition: {
      id: "mini",
      layout: "month",
      length: { months: 1 },
      align: "month",
      fixedWeeks: true,
    },
    range: { start: first, end: first },
    inRangeOf: options.highlight ?? null,
    visibleRange: { start: first, end: first },
    focusedDate: options.focusedDate,
    hiddenDays: [],
    weekStartsOn: options.weekStartsOn,
    weekInfo: options.weekInfo,
    locale: options.locale as never,
    today: options.today,
    min: options.min as never,
    max: options.max as never,
    selectedDate: options.selectedDate as never,
    isHighlighted: options.isHighlighted as never,
    isMarked: options.isMarked as never,
    weekNumbers: options.weekNumbers ?? false,
  };
  return getMonthLayout(ctx);
}

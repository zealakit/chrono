import {
  type BackgroundPiece,
  type CalendarDay,
  type CalendarEventInput,
  type CalendarEvents,
  type CalendarOptions,
  type CalendarState,
  type ResourceColumn,
  type ResourceGroupHeader,
  type ResourcePieceLike,
  type TimelineBackgroundPiece,
  type TimelineHeaderCell,
  type TimelineRow,
  type TimelineSlot,
  createCalendarController,
} from "@zealakit/chrono/calendar";
import {
  type PlainDate,
  type TimeSlot,
  type WeekdayHeader,
  focusDateCell,
} from "@zealakit/chrono/foundation";
import { onDestroy, onMount, tick } from "svelte";
import type { Readable } from "../shared/readable.js";
import { type Props, modifiersOf, toProps } from "../shared/props.js";

/** A Svelte store: `$state` in a component subscribes to it. */
export type { Readable } from "../shared/readable.js";

export type EventSegment = CalendarEvents[number];

/**
 * Headless calendar for Svelte. `state` is a store; the getters return
 * attribute records with event handlers, to spread onto your own elements.
 * Call `controller.setOptions(...)` (or use `<Calendar>`) to push new options.
 */
export function useCalendar(options: CalendarOptions = {}) {
  const controller = createCalendarController({ ...options, lazyStart: true });
  const state: Readable<CalendarState> = {
    subscribe(run) {
      run(controller.getState());
      return controller.subscribe(run);
    },
  };
  let root: HTMLElement | null = null;
  let keyboardMove = false;
  let mounted = false;

  const unsubscribe = controller.subscribe(async (next) => {
    if (!keyboardMove) return;
    await tick();
    if (root) focusDateCell(root, next.focusedDate);
    keyboardMove = false;
  });

  try {
    onMount(() => {
      mounted = true;
      controller.start();
      if (root) {
        controller.mount(root);
      }
      return () => {
        mounted = false;
        controller.unmount();
      };
    });
    onDestroy(() => {
      unsubscribe();
      controller.unmount();
      controller.destroy();
    });
  } catch {
    // Allow calling useCalendar outside a Svelte component (e.g. unit tests).
  }

  const dayProps = (attributes: Props, day: CalendarDay): Props => ({
    ...attributes,
    onclick: () => controller.activateDate(day.date, "pointer"),
    onkeydown: (event: KeyboardEvent) => {
      // The key press starts from the cell it happened on, however that cell got focus.
      controller.focusDate(day.date);
      // Set before handling: the subscriber above runs synchronously with the state change.
      keyboardMove = true;
      if (controller.handleKeyDown(event.key, modifiersOf(event))) event.preventDefault();
      else keyboardMove = false;
    },
  });

  const slotProps = (attributes: Props, day: CalendarDay): Props => ({
    ...attributes,
    onclick: () => controller.focusDate(day.date),
    onkeydown: (event: KeyboardEvent) => {
      controller.focusDate(day.date);
      keyboardMove = true;
      if (controller.handleKeyDown(event.key, modifiersOf(event))) event.preventDefault();
      else keyboardMove = false;
    },
  });

  return {
    state,
    controller,
    /** Tell the calendar which element holds the grid, so keyboard moves can move DOM focus. */
    setRoot(element: HTMLElement | null) {
      root = element;
      if (mounted && element) {
        controller.mount(element);
      }
    },
    actions: {
      prev: controller.prev,
      next: controller.next,
      today: controller.today,
      goTo: controller.goTo,
      setView: controller.setView,
      setRange: controller.setRange,
      focusDate: (date: PlainDate) => controller.focusDate(date),
      selectEvent: (id: string | number | null) => controller.selectEvent(id),
      clearSelection: controller.clearSelection,
    },
    getRootProps: (): Props => ({
      ...toProps(controller.getRootAttributes()),
      onkeyup: () => {
        keyboardMove = false;
      },
    }),
    getTitleProps: (): Props => toProps(controller.getTitleAttributes()),
    getNavProps: (kind: "prev" | "next" | "today"): Props => ({
      ...toProps(controller.getNavAttributes(kind)),
      onclick: controller[kind],
    }),
    getViewButtonProps: (view: string): Props => ({
      ...toProps(controller.getViewButtonAttributes(view)),
      onclick: () => controller.setView(view),
    }),
    getGridProps: (monthIndex = 0): Props => toProps(controller.getGridAttributes(monthIndex)),
    getColumnHeaderProps: (day: CalendarDay | WeekdayHeader): Props =>
      "date" in day
        ? toProps(controller.getColumnHeaderAttributes(day))
        : toProps(controller.getColumnHeaderAttributes(day)),
    getCellProps: (day: CalendarDay): Props =>
      dayProps(toProps(controller.getCellAttributes(day)), day),
    getWeekNumberProps: (weekNumber: number): Props =>
      toProps(controller.getWeekNumberAttributes(weekNumber)),
    getTimeGridProps: (): Props => toProps(controller.getTimeGridAttributes()),
    getSlotProps: (slot: TimeSlot, day: CalendarDay): Props =>
      slotProps(toProps(controller.getSlotAttributes(slot, day)), day),
    getAgendaProps: (): Props => toProps(controller.getAgendaAttributes()),
    getAgendaDayProps: (day: CalendarDay): Props =>
      dayProps(toProps(controller.getAgendaDayAttributes(day)), day),
    getEventProps: (segment: EventSegment): Props => ({
      ...toProps(controller.getEventAttributes(segment)),
      onclick: (event: MouseEvent) => {
        event.stopPropagation();
        controller.selectEvent(segment.event.id);
      },
      ondblclick: (event: MouseEvent) => {
        event.stopPropagation();
        controller.activateEvent(segment.key, "pointer");
      },
      onkeydown: (event: KeyboardEvent) => {
        if (controller.handleKeyDown(event.key, modifiersOf(event))) event.preventDefault();
      },
    }),
    getResourceHeaderProps: (column: ResourceColumn): Props =>
      toProps(controller.getResourceHeaderAttributes(column)),
    getResourceGroupHeaderProps: (group: ResourceGroupHeader): Props =>
      toProps(controller.getResourceGroupHeaderAttributes(group)),
    getTimelineProps: (): Props => toProps(controller.getTimelineAttributes()),
    getTimelineHeaderCellProps: (cell: TimelineHeaderCell): Props =>
      toProps(controller.getTimelineHeaderCellAttributes(cell)),
    getTimelineRowProps: (row: TimelineRow): Props =>
      toProps(controller.getTimelineRowAttributes(row)),
    getTimelineRowHeaderProps: (row: TimelineRow): Props => ({
      ...toProps(controller.getTimelineRowHeaderAttributes(row)),
      onclick: row.group ? () => controller.toggleResource(row.id) : undefined,
    }),
    getTimelineCellProps: (row: TimelineRow, slot: TimelineSlot): Props =>
      toProps(controller.getTimelineCellAttributes(row, slot)),
    getResourcePieceProps: (piece: ResourcePieceLike<CalendarEventInput>): Props => ({
      ...toProps(controller.getResourcePieceAttributes(piece)),
      onclick: (event: MouseEvent) => {
        event.stopPropagation();
        controller.selectEvent(piece.event.id);
      },
    }),
    toggleResource: controller.toggleResource,
    zoomIn: controller.zoomIn,
    zoomOut: controller.zoomOut,
    getResizeHandleProps: (segment: EventSegment, edge: "start" | "end"): Props =>
      toProps(controller.getResizeHandleAttributes(segment, edge)),
    getDragPreviewProps: (piece: EventSegment): Props =>
      toProps(controller.getDragPreviewAttributes(piece)),
    getDragPreviewPieces: (day: CalendarDay, allDay = false) =>
      controller.getCellDragPreviewSegments(day, allDay),
    getMoreProps: (day: CalendarDay): Props => ({
      ...toProps(controller.getMoreAttributes(day)),
      onclick: (event: MouseEvent) => {
        event.stopPropagation();
        controller.activateMore(day.key);
      },
    }),
    getAllDayCellProps: (day: CalendarDay): Props =>
      toProps(controller.getAllDayCellAttributes(day)),
    getNowIndicatorProps: (): Props => toProps(controller.getNowIndicatorAttributes()),
    getSelectionPreviewProps: (day: CalendarDay): Props =>
      toProps(controller.getSelectionPreviewAttributes(day)),
    getBackgroundProps: (piece: BackgroundPiece | TimelineBackgroundPiece): Props =>
      toProps(controller.getBackgroundAttributes(piece)),
  };
}

export type CalendarApi = ReturnType<typeof useCalendar>;

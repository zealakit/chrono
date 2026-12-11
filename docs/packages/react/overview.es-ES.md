# @zealakit/chrono-react

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Componentes Calendar headless para React: vistas de mes, semana, semana laboral, día, agenda, varios meses y vistas personalizadas, navegación y un Mini Calendar. Tú controlas el estilo visual.

Chrono no incluye CSS ni define estilos visuales. Las partes renderizan tus propios elementos y clases; el estado se expone mediante atributos `data-*` y ARIA, por lo que tu CSS controla cada aspecto.

Pre-1.0: la API puede cambiar entre versiones menores.

> **Note**
> Chrono es un conjunto enfocado y headless de vistas de Calendar y componentes Date, Time y DateTime. No incluye CSS ni renderiza marcado con estilos, por lo que mantienes el control total sobre lo visual. La versión 0.8.0 añade eventos recurrentes como un paquete opcional. La nueva entrada `/date` añade campos y paneles de fecha; la entrada `/time` añade campos y paneles de hora; la entrada `/datetime` los compone.
>
> Chrono no es una biblioteca de UI completa ni un sistema de diseño, y no incluye código de popups, overlays ni posicionamiento. Coloca sus paneles dentro de tu propio popup cuando necesites uno.

## Install

```bash
pnpm add @zealakit/chrono @zealakit/chrono-react @zealakit/ui-engine
```

Dependencias peer: `react` `^18.0.0 || ^19.0.0`, `react-dom` `^18.0.0 || ^19.0.0`.

## Calendar

### Quick start

Crea un calendario y luego compón sus partes. Cada parte es opcional; renderiza solo lo que necesites.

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

Cada dominio es accesible desde la entrada raíz y desde su propia subruta. Ambas ofrecen las mismas exportaciones, así que puedes mezclarlas libremente.

```ts
// Domain subpath
import { Calendar, CalendarMonthGrid } from "@zealakit/chrono-react/calendar";

// Root entry: re-exports every domain, same bindings
import { Calendar, getCalendarTitle } from "@zealakit/chrono-react";
```

La raíz también reexporta las mismas utilidades, para que un Server Component o una server action puedan llamarlas sin cargar ningún código de componente.

### Parts

| Part | Renders | Purpose |
| --- | --- | --- |
| `Calendar` | `div` | Crea el calendario. Acepta las opciones siguientes. |
| `CalendarTitle` | `h2` | El texto del título. Se anuncia de forma cortés cuando cambia. |
| `CalendarPrevButton`, `CalendarNextButton`, `CalendarTodayButton` | `button` | Navegación. Los botones anterior y siguiente reciben `aria-disabled` en `min` y `max`. |
| `CalendarViewButton` | `button` | Cambia a su `view`. `aria-pressed` marca el botón activo. |
| `CalendarMonthGrid` | `table` | Encabezados de días de la semana, números de semana opcionales y una celda por día. `month` elige la cuadrícula de una vista de varios meses. |
| `CalendarWeekdayHeader`, `CalendarWeekNumber`, `CalendarCell` | `th`, `th`, `td` | Las piezas de una cuadrícula mensual. Úsalas para construir tu propia cuadrícula. |
| `CalendarTimeGrid` | `div` | Columnas de días y franjas horarias, aún sin eventos. |
| `CalendarTimeGridColumnHeader` | `div` | El encabezado de día enfocable de una cuadrícula horaria. |
| `CalendarTimeGridSlot` | `div` | Una franja de un día. Aún no es enfocable. |
| `CalendarAgenda`, `CalendarAgendaDay` | `ul`, `li` | La lista de agenda y sus días. |
| `MiniCalendar` | `div` | Un calendario mensual, opcionalmente sincronizado con el principal. |
| `MiniCalendarTitle`, `MiniCalendarPrevButton`, `MiniCalendarNextButton` | `h2`, `button`, `button` | Título y paginación del Mini Calendar. |
| `MiniCalendarGrid`, `MiniCalendarWeekdayHeader`, `MiniCalendarCell` | `table`, `th`, `td` | La cuadrícula del Mini Calendar y sus piezas. |

### Calendar options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `view` | `string` | — | Id de vista controlada: `month`, `week`, `workWeek`, `day`, `agenda`, `multiMonth` o una personalizada. |
| `defaultView` | `string` | `"month"` | Vista inicial cuando no está controlada. |
| `date` | `DateInput` | — | Fecha controlada alrededor de la cual se construye el rango. |
| `defaultDate` | `DateInput` | today | Fecha inicial cuando no está controlada. |
| `onViewChange` | `(view) => void` | — | La vista cambió. |
| `onDateChange` | `(date) => void` | — | La fecha alrededor de la cual se construye el rango cambió. |
| `onVisibleRangeChange` | `(range, { view }) => void` | — | Se dispara una vez tras montar y cada vez que cambia el rango visible. Carga los eventos para este rango. |
| `onDateActivate` | `(date, { view, source }) => void` | — | Se hizo clic en un día o se pulsó Enter. Calendar no hace nada más; tú decides qué significa. |
| `views` | `Record<string, ViewDefinition>` | — | Vistas personalizadas, combinadas sobre las integradas. |
| `locale` | `string` | runtime locale | Etiqueta BCP 47. Pásala para el renderizado en servidor. |
| `weekStartsOn` | `1`–`7` | locale | Primer día de la semana, 1 = lunes. |
| `hiddenDays` | `DayOfWeek[]` | `[]` | Oculta días de la semana en todos los diseños. |
| `timeZone` | `string` | runtime zone | Zona IANA usada para decidir qué día es hoy. |
| `now` | `number` | `Date.now()` | Milisegundos epoch usados como ahora. Pásalo para el renderizado en servidor. |
| `min`, `max` | `DateInput` | — | Limita la navegación. Los días fuera de rango se marcan con `data-disabled`. |
| `timeGrid` | `{ start, end, step, workingHours }` | 30-minute slots | Eje temporal de la cuadrícula horaria. `step` está en minutos; `workingHours` es `{ start, end, days }`. |
| `weekNumbers` | `"iso" \| "locale" \| false` | `false` | Muestra números de semana en las cuadrículas mensuales. |
| `messages` | `Partial<Messages>` | English | Nombres accesibles y palabras de estado. Solo incluye inglés; pasa los tuyos para traducir. |
| `selectedDate` | `DateInput` | — | Marca un día con `data-selected`. Calendar nunca lo cambia; tú lo defines, por ejemplo desde `onDateActivate`. |
| `highlightedDates` | `DateInput[] \| (date) => boolean` | — | Marca días con `data-highlighted`. |

### Views

Una vista es datos: un diseño, una duración y una alineación. Añade las tuyas mediante `views`.

| View | Layout | Range |
| --- | --- | --- |
| `month` | month | Un mes con días adyacentes, 6 filas. |
| `week` | time grid | Una semana. |
| `workWeek` | time grid | Una semana sin el fin de semana de la configuración regional. |
| `day` | time grid | Un día. |
| `agenda` | list | Siete días desde la fecha. |
| `multiMonth` | month | Tres meses. |

```tsx
<Calendar
  views={{ threeDay: { layout: "time-grid", length: { days: 3 }, align: "day" } }}
  defaultView="threeDay"
/>
```

### Controlled usage

Deja `view` y `date` sin definir para uso no controlado, o contrólalos tú mismo. Calendar solo informa los cambios y nunca persiste nada.

```tsx
const [view, setView] = useState("month");
const [date, setDate] = useState(toPlainDate("2026-11-17"));

<Calendar view={view} onViewChange={setView} date={date} onDateChange={setDate} />
```

### Mini Calendar

El Mini Calendar tiene su propio mes. Pasa `syncWith` y seguirá al calendario principal cuando la fecha principal salga de su mes; el usuario aún puede paginarlo de forma independiente.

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

`MiniCalendar` acepta `month` / `defaultMonth` / `onMonthChange`, `syncWith` (`{ date, visibleRange }` del calendario principal), `isMarked` (`(date) => boolean`, por ejemplo días con eventos), `onNavigate` (`(date) => void`) y las opciones compartidas `locale`, `weekStartsOn`, `timeZone`, `now`, `min`, `max`, `weekNumbers`, `messages`, `selectedDate` y `highlightedDates`.

### Keyboard

| Key | Action |
| --- | --- |
| `←` `→` | Día anterior o siguiente. Se invierten en configuraciones regionales de derecha a izquierda. |
| `↑` `↓` | Semana anterior o siguiente en una cuadrícula mensual; día anterior o siguiente en la agenda. |
| `Home` `End` | Inicio o fin de la semana, o el primer o último día de una cuadrícula horaria o agenda. |
| `PageUp` `PageDown` | Rango anterior o siguiente (mes, semana, ...). En una cuadrícula mensual, `Shift` avanza o retrocede un año. |
| `Enter` | Activa el día enfocado (`onDateActivate`). |

### Server rendering

Pasa `now` y `locale` (y `timeZone`) para que el servidor y el cliente rendericen el mismo marcado. Sin ellos, Chrono lee el reloj y la configuración regional del entorno de ejecución, que difieren entre el servidor y el navegador.

```tsx
<Calendar now={now} locale="en-US" timeZone="UTC" />
```

## React Server Components

Los componentes y hooks son componentes cliente. Las utilidades (`getCalendarTitle`, `getRange`, `getVisibleRange`, `toPlainDate`, `toIsoString`, `isSameDay`) no llevan directiva, por lo que los Server Components y las server actions pueden llamarlas desde cualquiera de las entradas.

```ts
// A Server Component: no "use client" needed for utilities.
import { getCalendarTitle, getRange } from "@zealakit/chrono-react/calendar";
```

## Events

Pasa `events` y renderiza los segmentos de cada celda con `CalendarEvents` y `CalendarEvent`; Chrono calcula carriles, columnas, desbordamiento y banderas de continuación, y tú renderizas el contenido. Pasa `eventLimit="auto"` para medir la celda visible y escucha `onSelectRange` para crear arrastrando.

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
| `CalendarEvents` | `div` | La lista de eventos de una celda; su render prop recibe los segmentos de esa celda. |
| `CalendarEvent` | `div` | Un segmento, con `segment.event` como tu objeto original. |
| `CalendarMoreButton` | `button` | El control "+N more"; dispara `onMoreActivate`. |
| `CalendarAllDayRow` | `div` | La fila de todo el día de la cuadrícula horaria; su render prop recibe `{ days, segments }`. |
| `CalendarNowIndicator` | `div` | La línea de hora actual, renderizada solo cuando está dentro del eje. |
| `CalendarSelectionPreview` | `div` | Una pieza de vista previa de selección por cada día cubierto. |

Las posiciones de los eventos son números sin unidades en las propiedades personalizadas `--chrono-event-*`, así que tu CSS controla las unidades y el método de diseño. `Enter` o `F2` entra en los eventos de una celda, `Space` selecciona, `Enter` activa y `Escape` vuelve al día.

### Recurring events

Los eventos recurrentes son un **paquete opcional**: importa `recurrence` y pásalo como la opción `recurrence`. Las aplicaciones que no lo importan mantienen el tamaño base y solo ven la primera ocurrencia de cada serie.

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

Asigna a una serie un `rrule` (un valor RFC 5545 o una regla parseada), y opcionalmente `exdates` y `rdates`. Chrono admite `FREQ` DAILY, WEEKLY, MONTHLY y YEARLY con `INTERVAL`, `COUNT`, `UNTIL`, `BYDAY` (incluidos ordinales como `-1FR`), `BYMONTHDAY`, `BYMONTH` y `WKST`. Todo lo que quede fuera de ese subconjunto vuelve a la primera ocurrencia y llama a `onRecurrenceError(event, error)` una vez por serie y código de error.

- Las ocurrencias mantienen la hora local de pared de la serie en el `timeZone` de visualización, así que una reunión de las 09:00 sigue siendo a las 09:00 a través del horario de verano.
- `COUNT` cuenta las ocurrencias generadas antes de `exdates`; `UNTIL` es inclusivo. Las fechas inválidas (31 de febrero) se omiten.
- Una anulación es un evento con `recurringId` (el id de la serie) y `recurrenceId` (el inicio original de la ocurrencia). Reemplaza esa ocurrencia.
- `segment.recurrence` contiene `{ recurringId, occurrenceStart, isOverride, series }`; las claves de ocurrencia son `${seriesId}:${occurrenceStart}`.
- La edición sigue siendo una propuesta: `onEventChange` también recibe `change.recurrence`. Pregunta al usuario si desea cambiar esta, esta y las siguientes, o todas las ocurrencias, luego llama a `applyRecurrenceChange` o `applyRecurrenceDelete` y persiste tú mismo los eventos devueltos. Chrono nunca escribe en `events`.
- `expandRecurrence`, `parseRRule` y `stringifyRRule` son funciones puras, por lo que las mismas reglas pueden expandirse en el servidor.

### Move and resize

Activa `editable` para permitir mover y redimensionar eventos. Chrono solo **propone** un cambio: `onEventChange(proposal)` recibe `{ kind, event, from, to, source }` y tu aplicación decide. Devuelve `false` (o una promesa que se resuelva en `false`) para rechazarlo; cualquier otro valor lo acepta y el evento permanece en estado `data-pending` hasta que tus `events` contengan los nuevos horarios (o expire `pendingTimeout`, por defecto 10 s). Chrono nunca modifica `events` por sí mismo, ni persiste ni sincroniza.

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
| `editable`, `isEventEditable` | Activa la edición para el calendario o por evento. Un evento también puede definir `editable`, `movable` o `resizable` como `false`. |
| `snapDuration`, `defaultTimedDuration` | Minutos a los que ajustar (por defecto: la duración de la franja) y la duración de un evento de todo el día soltado en la cuadrícula horaria (por defecto 60). |
| `allowAllDayConversion` | Permite arrastrar entre la fila de todo el día y la cuadrícula horaria (por defecto `true`). |
| `validateEventChange` | Devuelve `false` para marcar el destino como `data-invalid` y bloquear la caída. |
| `autoScroll`, `scrollContainer` | Desplaza el contenedor cuando el puntero está cerca de su borde. |
| `keyboardShortcuts` | `M` mueve, `R` redimensiona el final, `Shift+R` el inicio; `false` los desactiva. Las flechas avanzan por pasos, `Enter` suelta, `Escape` cancela. |

`CalendarEventResizeHandle` renderiza un tirador dentro de un evento y `CalendarEventDragPreview` renderiza una pieza de vista previa `aria-hidden` por cada celda cubierta mientras dura el arrastre. Chrono solo escribe estado `data-*` y números `--chrono-*`: aplica `touch-action: none` a los eventos y tiradores en tu CSS y da estilo tú mismo a `[data-dragging]`, `[data-pending]` y `[data-invalid]`. Un arrastre requiere un movimiento de 4 px (un toque requiere mantener 400 ms), por lo que un clic sigue seleccionando.

### Resources

Las vistas de recursos son un **paquete de vistas opcional**: importa `resourceViews` y pásalo como `views`, para que las aplicaciones sin recursos no incluyan ese código. Pasa `resources` (una lista plana; `parentId` crea un árbol) y asigna a los eventos un `resourceId` (un id, o un array para mostrar un evento en varios recursos). Chrono organiza las columnas, filas y eventos; tu aplicación controla los recursos, permisos y reglas.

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
| `resourceDay`, `resourceWeek` | Las columnas son días × recursos (`resourceGrouping`: `"resource-first"` o `"date-first"`), cada una dispuesta como un día normal de cuadrícula horaria. |
| `timelineDay`, `timelineWeek`, `timelineMonth` | Una fila por recurso en un eje horizontal. Una definición establece `slot` (`{ minutes }`, `{ days }` o `{ weeks }`) y `headerRows` (por ejemplo `["day", "hour"]`). |

Partes: `CalendarResourceGrid`, `CalendarResourceHeader`, `CalendarResourceGroupHeader`, `CalendarTimeline`, `CalendarTimelineHeaderCell`, `CalendarTimelineRow`, `CalendarTimelineRowHeader`, `CalendarTimelineCell` y `CalendarResourceEvent`.

Los eventos llevan `--chrono-event-left` y `--chrono-event-width` (fracciones del eje) en una línea de tiempo, y cada fila lleva `--chrono-row-lanes`, por lo que tu CSS controla los tamaños. Los recursos agrupados usan el patrón `treegrid` (`aria-level`, `aria-expanded`); `collapsedResourceIds` (o `toggleResource`) contrae un grupo. `zoomLevels` enumera ids de vista de más fino a más grueso para `zoomIn()` y `zoomOut()`. `resourceWindow` y `slotWindow` (semiabiertos) organizan solo una ventana y exponen los totales completos, para que un virtualizador de la aplicación pueda controlarlos; Chrono no incluye virtualizador. Los eventos sin `resourceId` no se muestran en las vistas de recursos. Aún no disponible: arrastrar entre recursos, horario laboral por recurso, `scrollToTime` y navegación con flechas en treegrid.

## Date

Cinco componentes independientes y sin estilos: `DateInput`, `DatePanel`, `DateRangeInput`, `DateRangePanel` y `MultiDatePanel`. Funcionan solos, juntos mediante un valor compartido y dentro de cualquier popup que elijas. Chrono no tiene popup: abrir, posicionar y cerrar pertenecen a tu aplicación.

### Date quick start

Comparte un valor entre un campo tipado y un panel. Escribir mueve el panel; elegir un día rellena el campo.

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

Cada parte es opcional. Un panel o campo renderizado sin hijos dibuja un diseño predeterminado; compón las partes para el tuyo propio.

| Part | Default element | Notes |
| --- | --- | --- |
| `DateInput` | `div` | Grupo de segmentos, o un campo de texto con `mode="text"` |
| `DateInputSegment, DateInputLiteral` | `span` | Una parte (spinbutton) y un separador |
| `DateInputTextField, DateInputClearButton` | `input, button` | Campo en modo texto y botón de limpiar |
| `DateRangeInput, DateRangeInputStart, DateRangeInputEnd` | `div` | Dos campos en un grupo |
| `DatePanel, DateRangePanel, MultiDatePanel` | `div` | Las tres raíces de panel; el rango muestra dos meses |
| `DatePanelTitle, DatePanelLevelButton` | `h2, button` | Título, y el título como selector de nivel |
| `DatePanelPrevButton, DatePanelNextButton, DatePanelTodayButton` | `button` | Paginación y hoy |
| `DatePanelGrid, DatePanelWeekdayHeader, DatePanelWeekNumber, DatePanelCell` | `table, th, td` | La cuadrícula del nivel actual |

### Change and commit

`onValueChange` se dispara en cada cambio, incluido un rango parcial. `onValueCommit` se dispara cuando una elección está completa: se elige un día, un rango tiene ambos extremos o un valor escrito es válido al perder el foco o pulsar Enter. Cierra tu popup al confirmar. Una selección múltiple nunca se confirma por sí sola; llama a `commit()`.

### Date keyboard

Las teclas de flecha, Home/End y PageUp/PageDown mueven el foco. Enter o Space selecciona (alterna en un panel múltiple; Shift+Enter añade el intervalo desde el último día). Ctrl o Cmd con ArrowUp sube un nivel (día, mes, año). Escape cancela un borrador de rango y por lo demás no se intercepta para que tu popup pueda cerrarse. En un campo, los dígitos se escriben y avanzan, ArrowUp y ArrowDown cambian con ajuste cíclico, Backspace borra una parte y ArrowLeft y ArrowRight se mueven entre partes (invertidas en idiomas de derecha a izquierda).

### Forms and validity

Define `name` y la raíz renderizará un input oculto con el valor ISO (`2026-11-17`). Un rango usa `name-start` y `name-end` (o `startName` y `endName`); un panel múltiple no es un campo. Un reinicio de formulario restaura `defaultValue`. Una entrada inválida conserva lo escrito e informa `validity` (`empty`, `incomplete`, `invalid-date`, `before-min`, `after-max`, `disabled`, `unavailable`, `valid`) como `aria-invalid` y `data-invalid`; el texto de error es tuyo.

### Range presets

`getPresetRange(preset, { today, weekStartsOn, fiscalYearStartMonth })` devuelve el rango inclusivo de `today`, `yesterday`, `last7Days`, `last30Days`, `thisWeek`, `lastWeek`, `thisMonth`, `lastMonth`, `thisQuarter`, `lastQuarter`, `yearToDate`, `thisYear`, `lastYear` o un `{ unit, amount, align }` personalizado. `matchPreset` indica qué preajuste coincide con el valor actual, para `aria-pressed` en tus propios botones. Los preajustes son helpers puros: los botones son tuyos.

### Popup recipes

Coloca un panel en cualquier biblioteca de popups: activa `autoFocus` para que el foco entre en el panel (está desactivado por defecto para que un panel en línea nunca robe el foco), cierra en `onValueCommit` y deja que el popup restaure el foco. El panel nunca detiene Escape a menos que acabe de cancelar un borrador de rango. El tipo base `DateInput` se exporta por los adaptadores como `DateInputValue`, porque `DateInput` ahora es un componente.

## Time

Cuatro componentes independientes y sin estilos, sin fecha y sin zona horaria: `TimeInput`, `TimePanel`, `TimeRangeInput` y `TimeRangePanel`. Sirven para horarios de apertura, horarios laborales, agendas diarias y franjas de citas. Al igual que los componentes Date, no tienen popup propio.

### Time quick start

Comparte un valor entre un campo segmentado y un panel. Escribir mueve el panel; elegir una opción rellena el campo.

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

Cada parte es opcional. Un panel renderizado sin hijos dibuja su diseño predeterminado.

| Part | Default element | Notes |
| --- | --- | --- |
| `TimeInput` | `div` | Grupo de segmentos, o un campo de texto con `mode="text"` |
| `TimeInputSegment, TimeInputLiteral` | `span` | Una parte (spinbutton) y un separador |
| `TimeInputTextField, TimeInputClearButton` | `input, button` | Campo en modo texto y botón de limpiar |
| `TimeRangeInput, TimeRangeInputStart, TimeRangeInputEnd` | `div` | Dos campos en un grupo |
| `TimePanel, TimeRangePanel` | `div` | Ambos diseños; una lista de rango es el valor predeterminado |
| `TimePanelColumn` | `div` | Diseño de columnas: un listbox por parte |
| `TimePanelList, TimePanelGroup, TimePanelGroupLabel` | `div` | Diseño de lista y sus grupos |
| `TimePanelOption` | `div` | Una hora o franja; el contenido personalizado puede leer `slot.data` |
| `TimeRangePanelStart, TimeRangePanelEnd` | `div` | Diseño de columnas de un rango: un conjunto de columnas cada uno |

### Layouts and slots

`layout="columns"` muestra un listbox por parte (hora, minuto, segundo, período del día). `layout="list"` muestra un listbox de horas cada `step`, o de franjas con `slotDuration` o un array explícito `slots` (`{ start, end?, available?, data? }`). El `data` de una franja es tuyo: léelo desde el contenido de la opción. `groupBy` acepta `"hour"`, `"dayPeriod"` (etiquetas de `Intl`) o tu propia función. `granularity` es `hour`, `minute` o `second`, `hourCycle` es `h12` o `h23` (por defecto según la configuración regional) y `step` define el intervalo de minutos o segundos. Las horas u opciones no permitidas siguen siendo enfocables pero no se pueden elegir.

### Overnight ranges

Un rango horario es semiabierto `[start, end)`. Con `allowOvernight`, un `end` anterior a `start` significa el día siguiente (`23:00` a `02:00`, `duration` 180 minutos, `crossesMidnight` true). `09:00` a `09:00` siempre es `end-before-start`. `minDuration` y `maxDuration` (minutos) marcan las opciones que los incumplirían con `data-range-blocked`. En una lista, dos selecciones forman un rango: con `slotDuration`, el final es el final de la franja elegida.

### Time keyboard

Un panel es una parada de tabulación. En columnas, las flechas izquierda y derecha cambian de columna, arriba y abajo se mueven dentro de ella, Home y End saltan a los extremos, PageUp y PageDown avanzan 3 horas o 15 minutos, los dígitos buscan al escribir (`1` y luego `5` enfoca 15) y Enter o Space seleccionan. En una lista, las flechas arriba y abajo, Home, End, PageUp y PageDown se mueven y los dígitos buscan al escribir. Escape solo cancela un borrador de rango. En un campo, los dígitos se escriben y avanzan, ArrowUp y ArrowDown avanzan por `step` con ajuste cíclico, y escribir `a` o `p` (las primeras letras de las etiquetas localizadas) establece el período del día.

### Time forms and validity

Define `name` y la raíz renderizará un input oculto con `09:30` (`09:30:15` con `granularity="second"`); un rango usa `name-start` y `name-end`. Los valores escritos nunca se reescriben: uno que no esté en `step` se conserva y se informa como `validity: "off-step"` (`snapTime` está disponible si quieres ajustar al perder el foco). Los otros estados son `empty`, `incomplete`, `before-min`, `after-max`, `disabled`, `unavailable`, `valid`, además de `end-before-start`, `too-short` y `too-long` para rangos. En modo texto se analizan `9`, `930`, `9:30`, `9.30`, `9h30`, `21:30`, `9:30 pm` y `9 PM`.

### Time popup recipes

Coloca un panel en cualquier biblioteca de popups como un panel Date: activa `autoFocus` dentro del popup, cierra en `onValueCommit` (la última columna del conjunto final para un rango en columnas) y deja que el popup restaure el foco. El tipo base `TimeInput` se exporta por los adaptadores como `TimeInputValue`, porque `TimeInput` ahora es un componente. `BookingSlot` es el tipo de franja (el tipo base `TimeSlot` es la franja del eje temporal del Calendar).

## DateTime

Cuatro componentes que componen Date y Time: `DateTimeInput`, `DateTimePanel`, `DateTimeRangeInput` y `DateTimeRangePanel`. Reutilizan los controladores y partes de Date y Time y añaden solo lo que necesita ambos: límites cruzados, zonas horarias y horario de verano. No hay popup ni selector de zona horaria; elegir una zona es tu propia UI.

### DateTime quick start

Un campo y un panel comparten un valor. Las zonas horarias convierten el valor en un `ZonedDateTime`; sin una, es un `PlainDateTime` de reloj de pared.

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

Los contenedores proporcionan los contextos Date y Time; la cuadrícula, celdas, columnas y opciones del interior son las partes que importas de `/date` y `/time`. Un `DateTimePanel` vacío dibuja un diseño predeterminado.

| Part | Default element | Notes |
| --- | --- | --- |
| `DateTimeInput` | `div` | Un grupo de segmentos, o un campo de fecha y un campo de hora |
| `DateTimeInputSegment, DateTimeInputLiteral, DateTimeInputClearButton` | `span, span, button` | Cualquier parte de fecha u hora, y limpiar |
| `DateTimeInputDateField, DateTimeInputTimeField` | `input, input` | Modo texto: los dos campos |
| `DateTimeInputTimeZone` | `span` | La zona de visualización como texto |
| `DateTimeRangeInput, DateTimeRangeInputStart, DateTimeRangeInputEnd` | `div` | Dos campos en un grupo |
| `DateTimePanel, DateTimePanelDate, DateTimePanelTime` | `div` | Contenedor y los dos contextos |
| `DateTimeRangePanel, DateTimeRangePanelDate` | `div` | Contenedor y el contexto de rango de fechas |
| `DateTimeRangePanelStartTime, DateTimeRangePanelEndTime` | `div` | Los dos contextos de hora de un rango |

### Time zones and daylight saving time

`timeZone` es la zona que el usuario ve y edita. `valueTimeZone` (por ejemplo `"UTC"`) es la zona del valor emitido: el mismo instante, guardado a tu manera. `disambiguation` (`compatible`, `earlier`, `later`, `reject`) decide una hora de reloj de pared que cae en un hueco o solapamiento del horario de verano. Una hora en un hueco mantiene la hora escrita en pantalla y establece `data-adjusted`; con `reject` el estado es `nonexistent-time`. `getDayInstants` lista los instantes reales de un día (una hora repetida aparece dos veces con su desplazamiento) y `resolveWall` muestra cómo se resuelve una hora de reloj de pared.

### Limits, default time and commit

`min` y `max` aceptan fecha-hora: los días fuera de ellos se desactivan y, en el día límite, las horas anteriores a `min` o posteriores a `max`. `disablePast` hace que `min` sea ahora en `timeZone` (`now` es inyectable). `isTimeDisabled(time, date)` recibe la fecha elegida. `defaultTime` rellena la hora cuando se elige primero una fecha, de modo que el valor queda completo de inmediato. Elegir una nueva fecha mantiene la hora; si pasa a estar desactivada, el valor pasa a `null` y la opción queda marcada. `onValueCommit` se dispara cuando se confirma la parte de la hora, nunca al elegir una fecha. Un rango se confirma cuando se confirma la hora final; `minDuration` y `maxDuration` (minutos) desactivan las horas finales que los incumplirían.

### DateTime forms and text mode

Define `name` y la raíz renderizará un input oculto: un valor ISO con el desplazamiento para un valor con zona (`2026-11-17T09:30:00+07:00`), o bien `2026-11-17T09:30`. `formValue(value)` lo reemplaza (por ejemplo, para enviar UTC). Un rango usa `name-start` y `name-end`. En modo segmentado las partes de fecha y hora son una parada de tabulación; en modo texto hay dos campos nativos etiquetados, cada uno analizado por separado, y pegar una fecha-hora completa como `2026-11-17T09:30` o `17/11/2026 9:30` rellena ambos.

### Which component do I need?

Elige el componente más pequeño que contenga tu valor. `DateTimeInputValue` es el tipo base `DateTimeInput` (ahora un componente tiene ese nombre).

| I need | Use |
| --- | --- |
| Un día | `DateInput`, `DatePanel` (`/date`) |
| Un rango de días o varios días | `DateRangeInput`, `DateRangePanel`, `MultiDatePanel` (`/date`) |
| Una hora del día o una franja | `TimeInput`, `TimePanel` (`/time`) |
| Horario de apertura o un turno | `TimeRangeInput`, `TimeRangePanel` (`/time`) |
| Un instante, con zona horaria | `DateTimeInput`, `DateTimePanel` (`/datetime`) |
| Una reserva de un instante a otro | `DateTimeRangeInput`, `DateTimeRangePanel` (`/datetime`) |
| Vistas de días con eventos | `Calendar`, `MiniCalendar` (`/calendar`) |

## Availability

Describe la disponibilidad una vez y pásala como `availability`; Chrono sombrea el tiempo cerrado en el calendario y bloquea las mismas horas en cada selector. `blocked` prevalece sobre `open`, las reglas se ejecutan en el `timeZone` de la especificación, y `leadTime`, `cutoffTime` y `bookingWindow` limitan qué tan pronto y qué tan lejos puede caer una selección.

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
| `availability` | Calendar y cada parte de date, time y datetime | Una especificación, un modelo compilado o una función del contexto de arrastre. |
| `backgrounds` | Calendar | `"unavailable"` (por defecto), `"available"`, `"both"` o `false`. |
| `availabilityBlocksInteraction` | Calendar | Por defecto `true`; las selecciones y movimientos sobre tiempo cerrado son inválidos. |
| `getResourceAvailability` | Calendar | Horarios por recurso, para vistas de recursos. |
| `getAvailabilityLabel` | Calendar | El texto para una regla bloqueada (por defecto el `reason` de la primera regla). |

Chrono propone; la aplicación decide. La disponibilidad real (salas, personal, inventario) permanece en tu capa de datos. Las celdas de mes reciben `data-unavailable` y `data-partially-available`; las piezas de fondo son `aria-hidden` y llevan `data-status`, `data-rule-id` y posiciones `--chrono-background-*`.

## Messages

Cada nombre accesible y palabra de estado es un mensaje. Pasa `messages` con cualquiera de estas claves para sobrescribirlas (las demás mantienen su valor predeterminado en inglés). Los valores con marcadores `{name}` deben conservarlos.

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
| `data-chrono-calendar` | root | Marca la raíz del calendario. `data-view` y `data-layout` llevan la vista y el diseño activos. |
| `data-today` | cells, headers | El día es hoy. También se establece `aria-current="date"`. |
| `data-selected`, `data-highlighted` | cells, headers | Se establecen desde `selectedDate` y `highlightedDates`. |
| `data-outside-month`, `data-weekend`, `data-hidden` | cells | El día está fuera del mes mostrado, en fin de semana u oculto mediante `hiddenDays`. |
| `data-focused` | cells, headers | El día con tabindex itinerante. Da estilo a `:focus-visible` para el anillo de foco de teclado. |
| `data-disabled` | cells, nav buttons | Fuera de `min` y `max`, o la navegación no puede avanzar más. También se establece `aria-disabled`. |
| `data-marked`, `data-in-range` | Mini Calendar cells | Desde `isMarked`, y dentro del rango visible sincronizado. |
| `data-slot-start`, `data-working-hours` | time grid slots | La hora de inicio de la franja y si está dentro del horario laboral. |
| `data-chrono-key` | cells, headers | La fecha ISO de la celda. Útil para pruebas y listeners delegados. |

## Compatibility

**API pública** (desde 1.0) es cada exportación de una entrada de adaptador, las props y eventos de componentes, los atributos `data-*` y roles ARIA documentados, cada propiedad personalizada `--chrono-*`, el comportamiento de teclado documentado y los tipos de valor. Los cambios incompatibles solo llegan en versiones mayores, y renombrar o eliminar un atributo `data-*` o propiedad personalizada cuenta como cambio incompatible. Una obsolescencia se anuncia en una versión menor con una advertencia en desarrollo y una nota en el README, y se elimina en la siguiente versión mayor como muy pronto. Los detalles internos del núcleo, `src/shared/`, la estructura de archivos dentro de `dist` y el texto exacto de las advertencias de desarrollo no son públicos.

**Entornos compatibles:** las dos últimas versiones de Chrome, Edge, Firefox y Safari, además de iOS Safari y Android Chrome actuales. React 18 y 19, Vue 3.5 y posterior, Svelte 5.

## Agent Skill

La [skill de Chrono React](https://github.com/zealakit/chrono/blob/main/skills/chrono-react.md) cubre los pasos de integración para agentes.

## License

MIT © Zealakit

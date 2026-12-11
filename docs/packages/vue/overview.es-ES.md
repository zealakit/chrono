# @zealakit/chrono-vue

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Componentes Calendar headless para Vue: vistas de mes, semana, semana laboral, día, agenda, varios meses y vistas personalizadas, navegación y un Mini Calendar. Tú controlas el estilo visual.

Chrono no incluye CSS ni aplica estilos visuales. Las partes renderizan tus propios elementos y clases; el estado se expone mediante atributos `data-*` y ARIA, así que tu CSS define toda la apariencia.

Pre-1.0: la API puede cambiar entre versiones menores.

> **Note**
> Chrono es un conjunto enfocado y headless de vistas de Calendar y componentes de Date, Time y DateTime. No incluye CSS ni renderiza marcado con estilos, por lo que mantienes el control total del aspecto visual. La versión 0.8.0 añade eventos recurrentes como un paquete opcional. La nueva entrada `/date` añade campos y paneles de fecha; la entrada `/time` añade campos y paneles de hora; la entrada `/datetime` los compone.
>
> Chrono no es una biblioteca de UI completa ni un sistema de diseño, y no incluye código de popups, overlays ni posicionamiento. Coloca sus paneles dentro de tu propio popup cuando lo necesites.

## Install

```bash
pnpm add @zealakit/chrono @zealakit/chrono-vue @zealakit/ui-engine
```

Dependencias peer: `vue` `^3.5.0`.

## Calendar

### Quick start

Crea un calendario y luego compón sus partes. Cada parte es opcional; renderiza solo lo que necesites.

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

Cada dominio es accesible desde la entrada raíz y desde su propio subpath. Ambos devuelven los mismos enlaces, así que puedes mezclarlos libremente.

```ts
// Domain subpath
import { Calendar, CalendarMonthGrid } from "@zealakit/chrono-vue/calendar";

// Root entry: re-exports every domain, same bindings
import { Calendar, getCalendarTitle } from "@zealakit/chrono-vue";
```

La raíz también reexporta las mismas utilidades, por lo que un Server Component o una acción de servidor puede llamarlas sin cargar código de componentes.

### Parts

| Part | Renders | Purpose |
| --- | --- | --- |
| `Calendar` | `div` | Crea el calendario. Acepta las opciones siguientes. |
| `CalendarTitle` | `h2` | El texto del título. Se anuncia de forma cortés cuando cambia. |
| `CalendarPrevButton`, `CalendarNextButton`, `CalendarTodayButton` | `button` | Navegación. Los botones anterior y siguiente reciben `aria-disabled` en `min` y `max`. |
| `CalendarViewButton` | `button` | Cambia a su `view`. `aria-pressed` marca la vista activa. |
| `CalendarMonthGrid` | `table` | Encabezados de días de la semana, números de semana opcionales y una celda por día. `month` elige la cuadrícula de una vista multi-mes. |
| `CalendarWeekdayHeader`, `CalendarWeekNumber`, `CalendarCell` | `th`, `th`, `td` | Las piezas de una cuadrícula mensual. Úsalas para construir tu propia cuadrícula. |
| `CalendarTimeGrid` | `div` | Columnas de días y franjas horarias, todavía sin eventos. |
| `CalendarTimeGridColumnHeader` | `div` | El encabezado de día enfocable de una cuadrícula horaria. |
| `CalendarTimeGridSlot` | `div` | Una franja de un día. Todavía no es enfocable. |
| `CalendarAgenda`, `CalendarAgendaDay` | `ul`, `li` | La lista de agenda y sus días. |
| `MiniCalendar` | `div` | Un calendario mensual, opcionalmente sincronizado con el principal. |
| `MiniCalendarTitle`, `MiniCalendarPrevButton`, `MiniCalendarNextButton` | `h2`, `button`, `button` | Título y paginación del Mini Calendar. |
| `MiniCalendarGrid`, `MiniCalendarWeekdayHeader`, `MiniCalendarCell` | `table`, `th`, `td` | La cuadrícula del Mini Calendar y sus piezas. |

### Calendar options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `view` | `string` | — | Id de vista controlada: `month`, `week`, `workWeek`, `day`, `agenda`, `multiMonth` o una personalizada. |
| `defaultView` | `string` | `"month"` | Vista inicial cuando no es controlada. |
| `date` | `DateInput` | — | Fecha controlada alrededor de la cual se construye el rango. |
| `defaultDate` | `DateInput` | today | Fecha inicial cuando no es controlada. |
| `onViewChange` | `(view) => void` | — | La vista cambió. |
| `onDateChange` | `(date) => void` | — | La fecha alrededor de la cual se construye el rango cambió. |
| `onVisibleRangeChange` | `(range, { view }) => void` | — | Se dispara una vez tras montar y cada vez que cambia el rango visible. Carga los eventos para este rango. |
| `onDateActivate` | `(date, { view, source }) => void` | — | Se hizo clic en un día o se pulsó Enter. Calendar no hace nada más; tú decides qué significa. |
| `views` | `Record<string, ViewDefinition>` | — | Vistas personalizadas, combinadas sobre las integradas. |
| `locale` | `string` | runtime locale | Etiqueta BCP 47. Pásala para renderizado en servidor. |
| `weekStartsOn` | `1`–`7` | locale | Primer día de la semana, 1 = lunes. |
| `hiddenDays` | `DayOfWeek[]` | `[]` | Oculta días de la semana en todos los diseños. |
| `timeZone` | `string` | runtime zone | Zona IANA usada para decidir qué día es hoy. |
| `now` | `number` | `Date.now()` | Milisegundos epoch usados como ahora. Pásalo para renderizado en servidor. |
| `min`, `max` | `DateInput` | — | Limitan la navegación. Los días fuera se marcan con `data-disabled`. |
| `timeGrid` | `{ start, end, step, workingHours }` | 30-minute slots | Eje temporal de la cuadrícula horaria. `step` está en minutos; `workingHours` es `{ start, end, days }`. |
| `weekNumbers` | `"iso" \| "locale" \| false` | `false` | Muestra números de semana en cuadrículas mensuales. |
| `messages` | `Partial<Messages>` | English | Nombres accesibles y palabras de estado. Solo incluye inglés; pasa los tuyos para traducir. |
| `selectedDate` | `DateInput` | — | Marca un día con `data-selected`. Calendar nunca lo cambia; tú lo estableces, por ejemplo desde `onDateActivate`. |
| `highlightedDates` | `DateInput[] \| (date) => boolean` | — | Marca días con `data-highlighted`. |

### Views

Una vista es datos: un diseño, una duración y una alineación. Añade las tuyas mediante `views`.

| View | Layout | Range |
| --- | --- | --- |
| `month` | month | Un mes con días adyacentes, 6 filas. |
| `week` | time grid | Una semana. |
| `workWeek` | time grid | Una semana sin el fin de semana del locale. |
| `day` | time grid | Un día. |
| `agenda` | list | Siete días desde la fecha. |
| `multiMonth` | month | Tres meses. |

```vue
<Calendar
  :views="{ threeDay: { layout: 'time-grid', length: { days: 3 }, align: 'day' } }"
  default-view="threeDay"
/>
```

### Controlled usage

Deja `view` y `date` sin definir para uso no controlado, o contrólalos tú mismo. Calendar solo informa los cambios y nunca persiste nada.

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

El Mini Calendar tiene su propio mes. Pasa `syncWith` y seguirá al calendario principal cuando la fecha principal salga de su mes; el usuario aún puede paginarlo de forma independiente.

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

`MiniCalendar` acepta `month` / `defaultMonth` / `onMonthChange`, `syncWith` (`{ date, visibleRange }` del calendario principal), `isMarked` (`(date) => boolean`, por ejemplo días con eventos), `onNavigate` (`(date) => void`) y las opciones compartidas `locale`, `weekStartsOn`, `timeZone`, `now`, `min`, `max`, `weekNumbers`, `messages`, `selectedDate` y `highlightedDates`.

### Keyboard

| Key | Action |
| --- | --- |
| `←` `→` | Día anterior o siguiente. Invertido en locales de derecha a izquierda. |
| `↑` `↓` | Semana anterior o siguiente en cuadrícula mensual; día anterior o siguiente en la agenda. |
| `Home` `End` | Inicio o fin de la semana, o el primer o último día de una cuadrícula horaria o agenda. |
| `PageUp` `PageDown` | Rango anterior o siguiente (mes, semana, ...). En cuadrícula mensual, `Shift` avanza o retrocede un año. |
| `Enter` | Activa el día enfocado (`onDateActivate`). |

### Server rendering

Pasa `now` y `locale` (y `timeZone`) para que el servidor y el cliente rendericen el mismo marcado. Sin ellos, Chrono lee el reloj y el locale del runtime, que difieren entre servidor y navegador.

```vue
<Calendar :now="now" locale="en-US" time-zone="UTC" />
```

## Nuxt

Nada toca el DOM durante el renderizado. En Nuxt, renderiza el calendario como de costumbre y pasa `now` y `locale` desde el servidor.

```ts
// Utilities have no browser dependency and run on the server.
import { getCalendarTitle, getRange } from "@zealakit/chrono-vue/calendar";
```

## Events

Pasa `events` y renderiza los segmentos de cada celda con `CalendarEvents` y `CalendarEvent`; Chrono calcula carriles, columnas, desbordamiento y banderas de continuación y tú renderizas el contenido. Pasa `event-limit="auto"` para medir la celda visible y escucha `select-range` para crear arrastrando.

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
| `CalendarEvents` | `div` | La lista de eventos de una celda; su scoped slot recibe los segmentos de esa celda. |
| `CalendarEvent` | `div` | Un segmento, con `segment.event` como tu objeto original. |
| `CalendarMoreButton` | `button` | El control "+N more"; emite `moreActivate`. |
| `CalendarAllDayRow` | `div` | La fila de todo el día en cuadrícula horaria; su scoped slot recibe `{ days, segments }`. |
| `CalendarNowIndicator` | `div` | La línea de hora actual, renderizada solo cuando está dentro del eje. |
| `CalendarSelectionPreview` | `div` | Una pieza de vista previa de selección por cada día cubierto. |

Las posiciones de eventos son números sin unidades en propiedades personalizadas `--chrono-event-*`, así que tu CSS define las unidades y el método de diseño. `Enter` o `F2` entra en los eventos de una celda, `Space` selecciona, `Enter` activa y `Escape` vuelve al día.

### Recurring events

Los eventos recurrentes son un **paquete opcional**: importa `recurrence` y pásalo como la opción `recurrence`. Las aplicaciones que no lo importen mantienen el tamaño base y solo ven la primera ocurrencia de cada serie.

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

Da a una serie un `rrule` (un valor RFC 5545 o una regla parseada), y opcionalmente `exdates` y `rdates`. Chrono soporta `FREQ` DAILY, WEEKLY, MONTHLY y YEARLY con `INTERVAL`, `COUNT`, `UNTIL`, `BYDAY` (incluidos ordinales como `-1FR`), `BYMONTHDAY`, `BYMONTH` y `WKST`. Cualquier cosa fuera de ese subconjunto vuelve a la primera ocurrencia y llama a `onRecurrenceError(event, error)` una vez por serie y código de error.

- Las ocurrencias conservan la hora de reloj de la serie en la `timeZone` de visualización, así que una reunión diaria a las 09:00 sigue a las 09:00 durante el cambio de horario.
- `COUNT` cuenta las ocurrencias generadas antes de `exdates`; `UNTIL` es inclusivo. Las fechas inválidas (31 de febrero) se omiten.
- Una anulación es un evento con `recurringId` (el id de la serie) y `recurrenceId` (el inicio original de la ocurrencia). Reemplaza esa ocurrencia.
- `segment.recurrence` contiene `{ recurringId, occurrenceStart, isOverride, series }`; las claves de ocurrencia son `${seriesId}:${occurrenceStart}`.
- La edición sigue siendo una propuesta: `onEventChange` también recibe `change.recurrence`. Pregunta al usuario si desea cambiar esta, esta y las siguientes, o todas las ocurrencias, luego llama a `applyRecurrenceChange` o `applyRecurrenceDelete` y guarda tú mismo los eventos devueltos. Chrono nunca escribe en `events`.
- `expandRecurrence`, `parseRRule` y `stringifyRRule` son funciones puras, por lo que las mismas reglas pueden expandirse en el servidor.

### Move and resize

Activa `editable` para permitir mover y redimensionar eventos. Chrono solo **propone** un cambio: `onEventChange(proposal)` recibe `{ kind, event, from, to, source }` y tu aplicación decide. Devuelve `false` (o una promesa que resuelva a `false`) para rechazarlo; cualquier otra cosa lo acepta, y el evento permanece en estado `data-pending` hasta que tus `events` contengan los nuevos horarios (o venza `pendingTimeout`, por defecto 10 s). Chrono nunca cambia `events` por sí mismo, ni persiste ni sincroniza.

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

En Vue `onEventChange` es una prop, no un evento emitido, para que su valor de retorno llegue a Chrono.

| Option | Purpose |
| --- | --- |
| `editable`, `isEventEditable` | Activa la edición para el calendario o por evento. Un evento también puede establecer `editable`, `movable` o `resizable` en `false`. |
| `snapDuration`, `defaultTimedDuration` | Minutos a los que ajustar (por defecto: la duración de la franja) y la duración de un evento de todo el día soltado en la cuadrícula horaria (por defecto 60). |
| `allowAllDayConversion` | Permite arrastrar entre la fila de todo el día y la cuadrícula horaria (por defecto `true`). |
| `validateEventChange` | Devuelve `false` para marcar el destino como `data-invalid` y bloquear la caída. |
| `autoScroll`, `scrollContainer` | Desplaza el contenedor mientras el puntero está cerca de su borde. |
| `keyboardShortcuts` | `M` mueve, `R` redimensiona el final, `Shift+R` el inicio; `false` los desactiva. Las flechas avanzan por pasos, `Enter` suelta, `Escape` cancela. |

`CalendarEventResizeHandle` renderiza un tirador dentro de un evento, y `CalendarEventDragPreview` renderiza una pieza de vista previa `aria-hidden` por cada celda cubierta mientras dura un arrastre. Chrono solo escribe estado `data-*` y números `--chrono-*`: da a los eventos y tiradores `touch-action: none` en tu CSS y estiliza `[data-dragging]`, `[data-pending]` y `[data-invalid]` tú mismo. Un arrastre requiere un movimiento de 4 px (un toque requiere mantener 400 ms), así que un clic sigue seleccionando.

### Resources

Las vistas de recursos son un **paquete de vistas opcional**: importa `resourceViews` y pásalo como `views`, así las aplicaciones sin recursos no incluyen el código. Pasa `resources` (una lista plana; `parentId` crea un árbol) y da a los eventos un `resourceId` (un id, o un array para mostrar un evento en varios recursos). Chrono organiza las columnas, filas y eventos; tu aplicación controla los recursos, permisos y reglas.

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

El estado de colapso es `v-model:collapsed-resource-ids`.

| View | Layout |
| --- | --- |
| `resourceDay`, `resourceWeek` | Las columnas son días × recursos (`resourceGrouping`: `"resource-first"` o `"date-first"`), cada una dispuesta como un día normal de cuadrícula horaria. |
| `timelineDay`, `timelineWeek`, `timelineMonth` | Una fila por recurso en un eje horizontal. Una definición establece `slot` (`{ minutes }`, `{ days }` o `{ weeks }`) y `headerRows` (por ejemplo `["day", "hour"]`). |

Partes: `CalendarResourceGrid`, `CalendarResourceHeader`, `CalendarResourceGroupHeader`, `CalendarTimeline`, `CalendarTimelineHeaderCell`, `CalendarTimelineRow`, `CalendarTimelineRowHeader`, `CalendarTimelineCell` y `CalendarResourceEvent`.

Los eventos llevan `--chrono-event-left` y `--chrono-event-width` (fracciones del eje) en una línea de tiempo, y cada fila lleva `--chrono-row-lanes`, así que tu CSS define los tamaños. Los recursos agrupados usan el patrón `treegrid` (`aria-level`, `aria-expanded`); `collapsedResourceIds` (o `toggleResource`) colapsa un grupo. `zoomLevels` enumera los id de vista del más fino al más grueso para `zoomIn()` y `zoomOut()`. `resourceWindow` y `slotWindow` (semiabiertos) disponen solo una ventana y exponen los conteos totales, para que un virtualizador de la aplicación pueda controlarlos; Chrono no incluye virtualizador. Los eventos sin `resourceId` no se muestran en las vistas de recursos. Aún no disponible: arrastrar entre recursos, horario laboral por recurso, `scrollToTime` y navegación con teclas de flecha en treegrid.

## Date

Cinco componentes independientes y sin estilos: `DateInput`, `DatePanel`, `DateRangeInput`, `DateRangePanel` y `MultiDatePanel`. Funcionan solos, juntos mediante un valor compartido y dentro de cualquier popup que elijas. Chrono no tiene popup: abrir, posicionar y cerrar pertenecen a tu aplicación.

### Date quick start

Comparte un valor entre un campo de escritura y un panel. Escribir mueve el panel; elegir un día rellena el campo.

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

Cada parte es opcional. Un panel o campo renderizado sin hijos dibuja un diseño por defecto; compón las partes para el tuyo.

| Part | Default element | Notes |
| --- | --- | --- |
| `DateInput` | `div` | Grupo de segmentos o campo de texto con `mode="text"` |
| `DateInputSegment, DateInputLiteral` | `span` | Una parte (spinbutton) y un separador |
| `DateInputTextField, DateInputClearButton` | `input, button` | Campo en modo texto y limpiar |
| `DateRangeInput, DateRangeInputStart, DateRangeInputEnd` | `div` | Dos campos en un grupo |
| `DatePanel, DateRangePanel, MultiDatePanel` | `div` | Las tres raíces de panel; el rango muestra dos meses |
| `DatePanelTitle, DatePanelLevelButton` | `h2, button` | Título y el título como selector de nivel |
| `DatePanelPrevButton, DatePanelNextButton, DatePanelTodayButton` | `button` | Paginación y hoy |
| `DatePanelGrid, DatePanelWeekdayHeader, DatePanelWeekNumber, DatePanelCell` | `table, th, td` | La cuadrícula del nivel actual |

### Change and commit

`onValueChange` se dispara en cada cambio, incluido un rango parcial. `onValueCommit` se dispara cuando una elección está completa: se elige un día, un rango tiene ambos extremos o un valor escrito es válido al perder el foco o pulsar Enter. Cierra tu popup al confirmar. Una selección múltiple nunca se confirma sola; llama a `commit()`.

### Date keyboard

Las flechas, Home/End y PageUp/PageDown mueven el foco. Enter o Space eligen (alternan en un panel múltiple; Shift+Enter añade el tramo desde el último día). Ctrl o Cmd con ArrowUp sube un nivel (día, mes, año). Escape cancela un borrador de rango y por lo demás se deja libre para que tu popup pueda cerrarse. En un campo de entrada, los dígitos se escriben y avanzan, ArrowUp y ArrowDown avanzan con ajuste cíclico, Backspace borra una parte y ArrowLeft y ArrowRight se mueven entre partes (invertido en idiomas de derecha a izquierda).

### Forms and validity

Establece `name` y la raíz renderiza un input oculto con el valor ISO (`2026-11-17`). Un rango usa `name-start` y `name-end` (o `startName` y `endName`); un panel múltiple no es un campo. Un reinicio de formulario restaura `defaultValue`. Una entrada inválida conserva lo escrito e informa `validity` (`empty`, `incomplete`, `invalid-date`, `before-min`, `after-max`, `disabled`, `unavailable`, `valid`) como `aria-invalid` y `data-invalid`; el texto de error es tuyo.

### Range presets

`getPresetRange(preset, { today, weekStartsOn, fiscalYearStartMonth })` devuelve el rango inclusivo de `today`, `yesterday`, `last7Days`, `last30Days`, `thisWeek`, `lastWeek`, `thisMonth`, `lastMonth`, `thisQuarter`, `lastQuarter`, `yearToDate`, `thisYear`, `lastYear` o uno personalizado `{ unit, amount, align }`. `matchPreset` indica qué preajuste equivale al valor actual, para `aria-pressed` en tus propios botones. Los preajustes son helpers puros: los botones son tuyos.

### Popup recipes

Coloca un panel en cualquier biblioteca de popups: activa `autoFocus` para que el foco pase al panel (está desactivado por defecto para que un panel en línea nunca robe el foco), cierra en `onValueCommit` y deja que el popup restaure el foco. El panel nunca detiene Escape a menos que acabe de cancelar un borrador de rango. El tipo base `DateInput` se exporta por los adaptadores como `DateInputValue`, porque `DateInput` ahora es un componente.

## Time

Cuatro componentes independientes y sin estilos, sin fecha ni zona horaria: `TimeInput`, `TimePanel`, `TimeRangeInput` y `TimeRangePanel`. Sirven para horarios de apertura, horarios laborales, agendas diarias y franjas de citas. Como los componentes de Date, no tienen popup propio.

### Time quick start

Comparte un valor entre un campo segmentado y un panel. Escribir mueve el panel; elegir una opción rellena el campo.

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

Cada parte es opcional. Un panel renderizado sin hijos dibuja su diseño por defecto.

| Part | Default element | Notes |
| --- | --- | --- |
| `TimeInput` | `div` | Grupo de segmentos o campo de texto con `mode="text"` |
| `TimeInputSegment, TimeInputLiteral` | `span` | Una parte (spinbutton) y un separador |
| `TimeInputTextField, TimeInputClearButton` | `input, button` | Campo en modo texto y limpiar |
| `TimeRangeInput, TimeRangeInputStart, TimeRangeInputEnd` | `div` | Dos campos en un grupo |
| `TimePanel, TimeRangePanel` | `div` | Ambos diseños; una lista de rango es el valor por defecto |
| `TimePanelColumn` | `div` | Diseño de columnas: un listbox por parte |
| `TimePanelList, TimePanelGroup, TimePanelGroupLabel` | `div` | Diseño de lista y sus grupos |
| `TimePanelOption` | `div` | Una hora o franja; el contenido personalizado puede leer `slot.data` |
| `TimeRangePanelStart, TimeRangePanelEnd` | `div` | Diseño de columnas de un rango: un conjunto de columnas cada uno |

### Layouts and slots

`layout="columns"` muestra un listbox por parte (hora, minuto, segundo, periodo del día). `layout="list"` muestra un listbox de horas cada `step`, o de franjas con `slotDuration` o un array explícito `slots` (`{ start, end?, available?, data? }`). El `data` de una franja es tuyo: léelo desde el contenido de la opción. `groupBy` acepta `"hour"`, `"dayPeriod"` (etiquetas de `Intl`) o tu propia función. `granularity` es `hour`, `minute` o `second`, `hourCycle` es `h12` o `h23` (por defecto según el locale) y `step` define el intervalo de minutos o segundos. Las horas u opciones no permitidas siguen siendo enfocables, pero no se pueden elegir.

### Overnight ranges

Un rango horario es semiabierto `[start, end)`. Con `allowOvernight`, un `end` anterior a `start` significa el día siguiente (`23:00` a `02:00`, `duration` 180 minutos, `crossesMidnight` true). `09:00` a `09:00` siempre es `end-before-start`. `minDuration` y `maxDuration` (minutos) marcan las opciones que los incumplirían con `data-range-blocked`. En una lista, dos elecciones forman un rango: con `slotDuration` el fin es el fin de la franja elegida.

### Time keyboard

Un panel es una parada de tabulación. En columnas, las flechas izquierda y derecha cambian de columna, arriba y abajo mueven dentro de ella, Home y End saltan a los extremos, PageUp y PageDown avanzan 3 horas o 15 minutos, los dígitos buscan al escribir (`1` luego `5` enfoca 15) y Enter o Space eligen. En una lista, arriba y abajo, Home, End, PageUp y PageDown mueven y los dígitos buscan al escribir. Escape solo cancela un borrador de rango. En un campo de entrada, los dígitos se escriben y avanzan, ArrowUp y ArrowDown avanzan por `step` con ajuste cíclico, y escribir `a` o `p` (las primeras letras de las etiquetas localizadas) establece el periodo del día.

### Time forms and validity

Establece `name` y la raíz renderiza un input oculto con `09:30` (`09:30:15` con `granularity="second"`); un rango usa `name-start` y `name-end`. Los valores escritos nunca se reescriben: uno que no esté en el `step` se conserva y se informa como `validity: "off-step"` (`snapTime` está disponible si quieres ajustar al perder el foco). Los otros estados son `empty`, `incomplete`, `before-min`, `after-max`, `disabled`, `unavailable`, `valid`, más `end-before-start`, `too-short` y `too-long` para rangos. En modo texto se analizan `9`, `930`, `9:30`, `9.30`, `9h30`, `21:30`, `9:30 pm` y `9 PM`.

### Time popup recipes

Coloca un panel en cualquier biblioteca de popups como un panel Date: activa `autoFocus` dentro del popup, cierra en `onValueCommit` (la última columna del conjunto final para un rango en columnas) y deja que el popup restaure el foco. El tipo base `TimeInput` se exporta por los adaptadores como `TimeInputValue`, porque `TimeInput` ahora es un componente. `BookingSlot` es el tipo de franja (el `TimeSlot` base es la franja del eje temporal de Calendar).

## DateTime

Cuatro componentes que componen Date y Time: `DateTimeInput`, `DateTimePanel`, `DateTimeRangeInput` y `DateTimeRangePanel`. Reutilizan los controladores y partes de Date y Time y añaden solo lo que necesita ambos: límites cruzados, zonas horarias y horario de verano. No hay popup ni selector de zona horaria; elegir una zona es tu UI.

### DateTime quick start

Un campo y un panel comparten un valor. Las zonas horarias hacen que el valor sea un `ZonedDateTime`; sin una es un `PlainDateTime` de reloj de pared.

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

Los contenedores proporcionan los contextos Date y Time; la cuadrícula, celdas, columnas y opciones dentro son las partes que importas desde `/date` y `/time`. Un `DateTimePanel` sin hijos dibuja un diseño por defecto.

| Part | Default element | Notes |
| --- | --- | --- |
| `DateTimeInput` | `div` | Un grupo de segmentos o un campo de fecha y un campo de hora |
| `DateTimeInputSegment, DateTimeInputLiteral, DateTimeInputClearButton` | `span, span, button` | Cualquier parte de fecha u hora y limpiar |
| `DateTimeInputDateField, DateTimeInputTimeField` | `input, input` | Modo texto: los dos campos |
| `DateTimeInputTimeZone` | `span` | La zona mostrada como texto |
| `DateTimeRangeInput, DateTimeRangeInputStart, DateTimeRangeInputEnd` | `div` | Dos campos en un grupo |
| `DateTimePanel, DateTimePanelDate, DateTimePanelTime` | `div` | Contenedor y los dos contextos |
| `DateTimeRangePanel, DateTimeRangePanelDate` | `div` | Contenedor y el contexto de rango de fechas |
| `DateTimeRangePanelStartTime, DateTimeRangePanelEndTime` | `div` | Los dos contextos horarios de un rango |

### Time zones and daylight saving time

`timeZone` es la zona que el usuario ve y edita. `valueTimeZone` (por ejemplo `"UTC"`) es la zona del valor emitido: el mismo instante, guardado a tu manera. `disambiguation` (`compatible`, `earlier`, `later`, `reject`) decide una hora de pared que cae en un hueco o solapamiento del horario de verano. Una hora en un hueco mantiene en pantalla la hora escrita y establece `data-adjusted`; con `reject` el estado es `nonexistent-time`. `getDayInstants` lista los instantes reales de un día (una hora repetida aparece dos veces con su desplazamiento), y `resolveWall` muestra cómo se resuelve una hora de pared.

### Limits, default time and commit

`min` y `max` aceptan fecha-hora: los días fuera se deshabilitan y, en el día límite, las horas anteriores a `min` o posteriores a `max`. `disablePast` hace que `min` sea ahora en `timeZone` (`now` es inyectable). `isTimeDisabled(time, date)` recibe la fecha elegida. `defaultTime` rellena la hora cuando se elige una fecha primero, de modo que el valor queda completo de inmediato. Elegir una nueva fecha mantiene la hora; si queda deshabilitada, el valor pasa a `null` y la opción se marca. `onValueCommit` se dispara cuando se confirma la parte horaria, nunca al elegir una fecha. Un rango se confirma cuando se confirma la hora final; `minDuration` y `maxDuration` (minutos) deshabilitan horas finales que los incumplirían.

### DateTime forms and text mode

Establece `name` y la raíz renderiza un input oculto: un valor ISO con el desplazamiento para un valor con zona (`2026-11-17T09:30:00+07:00`), o bien `2026-11-17T09:30`. `formValue(value)` lo reemplaza (por ejemplo, para enviar UTC). Un rango usa `name-start` y `name-end`. En modo segmentado las partes de fecha y hora son una parada de tabulación; en modo texto hay dos campos nativos etiquetados, cada uno analizado por su cuenta, y pegar una fecha-hora completa como `2026-11-17T09:30` o `17/11/2026 9:30` rellena ambos.

### Which component do I need?

Elige el componente más pequeño que contenga tu valor. `DateTimeInputValue` es el tipo base `DateTimeInput` (ahora hay un componente con ese nombre).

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

Describe la disponibilidad una vez y pásala como `availability`; Chrono sombrea el tiempo cerrado en el calendario y bloquea las mismas horas en cada selector. `blocked` prevalece sobre `open`, las reglas se ejecutan en la `timeZone` de la especificación, y `leadTime`, `cutoffTime` y `bookingWindow` limitan cuán pronto y cuán adelante puede caer una selección.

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
| `availability` | Calendar y cada parte de date, time y datetime | Una especificación, un modelo compilado o una función del contexto de arrastre. |
| `backgrounds` | Calendar | `"unavailable"` (por defecto), `"available"`, `"both"` o `false`. |
| `availabilityBlocksInteraction` | Calendar | Por defecto `true`; las selecciones y movimientos sobre tiempo cerrado son inválidos. |
| `getResourceAvailability` | Calendar | Horarios por recurso, para vistas de recursos. |
| `getAvailabilityLabel` | Calendar | El texto para una regla bloqueada (por defecto la `reason` de la primera regla). |

Chrono propone; la aplicación decide. La disponibilidad real (salas, personal, inventario) permanece en tu capa de datos. Las celdas del mes reciben `data-unavailable` y `data-partially-available`; las piezas de fondo son `aria-hidden` y llevan `data-status`, `data-rule-id` y posiciones `--chrono-background-*`.

## Messages

Cada nombre accesible y palabra de estado es un mensaje. Pasa `messages` con cualquiera de estas claves para sobrescribirlas (las demás conservan su valor por defecto en inglés). Los valores con marcadores `{name}` los conservan.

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
| `data-selected`, `data-highlighted` | cells, headers | Establecido desde `selectedDate` y `highlightedDates`. |
| `data-outside-month`, `data-weekend`, `data-hidden` | cells | El día está fuera del mes mostrado, en fin de semana u oculto mediante `hiddenDays`. |
| `data-focused` | cells, headers | El día con roving-tabindex. Estiliza `:focus-visible` para el anillo de foco de teclado. |
| `data-disabled` | cells, nav buttons | Fuera de `min` y `max`, o la navegación no puede avanzar más. También se establece `aria-disabled`. |
| `data-marked`, `data-in-range` | Mini Calendar cells | Desde `isMarked` y dentro del rango visible sincronizado. |
| `data-slot-start`, `data-working-hours` | time grid slots | La hora de inicio de la franja y si está dentro del horario laboral. |
| `data-chrono-key` | cells, headers | La fecha ISO de la celda. Útil para pruebas y listeners delegados. |

## Compatibility

**La API pública** (desde 1.0) es cada exportación de una entrada de adaptador, las props y eventos de componentes, los atributos `data-*` y roles ARIA documentados, cada propiedad personalizada `--chrono-*`, el comportamiento de teclado documentado y los tipos de valor. Los cambios incompatibles solo llegan en versiones mayores, y renombrar o eliminar un atributo `data-*` o una propiedad personalizada cuenta como incompatible. Una deprecación se anuncia en una versión menor con una advertencia de desarrollo y una nota en el README, y se elimina como pronto en la siguiente mayor. Los internos del núcleo, `src/shared/`, la estructura de archivos dentro de `dist` y el texto exacto de las advertencias de desarrollo no son públicos.

**Entornos compatibles:** las dos últimas versiones de Chrome, Edge, Firefox y Safari, además de iOS Safari y Android Chrome actuales. React 18 y 19, Vue 3.5 y posterior, Svelte 5.

## Agent Skill

La [habilidad Chrono Vue](https://github.com/zealakit/chrono/blob/main/skills/chrono-vue.md) cubre los pasos de integración para agentes.

## License

MIT © Zealakit

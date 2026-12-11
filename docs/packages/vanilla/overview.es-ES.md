# @zealakit/chrono-vanilla

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Controladores headless de Calendar para DOM plano: vistas de mes, semana, semana laboral, día, agenda, varios meses y personalizadas, navegación y un Mini Calendar. Tú renderizas el marcado y controlas por completo el estilo visual.

Chrono no incluye CSS ni aplica estilos visuales. Las partes renderizan tus propios elementos y clases; el estado se expone mediante atributos `data-*` y ARIA, por lo que tu CSS controla todo el aspecto.

Previo a la versión 1.0: la API puede cambiar entre versiones menores.

> **Note**
> Chrono es un conjunto enfocado y headless de vistas de Calendar y componentes Date, Time y DateTime. No incluye CSS ni renderiza marcado con estilos, así que mantienes el control total sobre la apariencia. La versión 0.8.0 añade eventos recurrentes como paquete opcional. La nueva entrada `/date` añade campos y paneles de fecha; la entrada `/time` añade campos y paneles de hora; la entrada `/datetime` los combina.
>
> Chrono no es una biblioteca de UI completa ni un sistema de diseño, y no incluye código de popups, overlays ni posicionamiento. Coloca sus paneles dentro de tu propio popup cuando lo necesites.

## Install

```bash
pnpm add @zealakit/chrono @zealakit/chrono-vanilla @zealakit/ui-engine
```

Sin dependencias peer.

## Public API

| Exportación | Propósito |
| --- | --- |
| `createCalendar(root, options)` | Listeners delegados y un controlador para el calendario principal. Devuelve `controller`, `getState`, `subscribe`, `setOptions`, `syncFocus` y `destroy`. |
| `createMiniCalendar(root, options)` | Lo mismo para el Mini Calendar. |
| `applyAttributes(element, attributes)` | Aplica un registro de atributos del controlador a un elemento y elimina los atributos obsoletos. |
| `getCalendarTitle`, `getRange`, `getVisibleRange` | Utilidades puras para el título y los rangos de una vista. |
| `toPlainDate`, `toIsoString`, `isSameDay` | Funciones auxiliares de valores reexportadas desde core. |

El `controller` tiene los mismos getters de estado y atributos que los demás adaptadores. Sus registros se describen en Styling hooks.

## Markup

Tú escribes el marcado. Aplica cada registro de `calendar.controller` con `applyAttributes` y añade un atributo `data-chrono-action` a los botones de acción; los listeners delegados hacen el resto.

## Usage

### Quick start

Crea un calendario y luego compón sus partes. Cada parte es opcional; renderiza solo lo que necesites.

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

Cada dominio es accesible desde la entrada raíz y desde su propia subruta. Ambos ofrecen los mismos enlaces, así que puedes combinarlos libremente.

```ts
// Domain subpath
import { applyAttributes, createCalendar } from "@zealakit/chrono-vanilla/calendar";

// Root entry: re-exports every domain, same bindings
import { createCalendar, getCalendarTitle } from "@zealakit/chrono-vanilla";
```

La raíz también reexporta las mismas utilidades, para que un Server Component o una acción de servidor puedan llamarlas sin cargar ningún código de componente.

### Views

Una vista es datos: un diseño, una duración y una alineación. Añade las tuyas mediante `views`.

| Vista | Diseño | Rango |
| --- | --- | --- |
| `month` | month | Un mes con días adyacentes, 6 filas. |
| `week` | time grid | Una semana. |
| `workWeek` | time grid | Una semana sin el fin de semana del locale. |
| `day` | time grid | Un día. |
| `agenda` | list | Siete días a partir de la fecha. |
| `multiMonth` | month | Tres meses. |

```ts
createCalendar(root, {
  views: { threeDay: { layout: "time-grid", length: { days: 3 }, align: "day" } },
  defaultView: "threeDay",
});
```

### Controlled usage

Deja `view` y `date` sin definir para un uso no controlado, o contrólalos tú mismo. Calendar solo informa los cambios y nunca persiste nada.

```ts
const calendar = createCalendar(root, { view: "month", date: "2026-11-17" });
// You own the value: report it with onViewChange / onDateChange, apply it with setOptions.
calendar.setOptions({ view: "week" });
```

### Calendar options

| Opción | Tipo | Predeterminado | Descripción |
| --- | --- | --- | --- |
| `view` | `string` | — | Identificador de vista controlado: `month`, `week`, `workWeek`, `day`, `agenda`, `multiMonth` o uno personalizado. |
| `defaultView` | `string` | `"month"` | Vista inicial cuando es no controlado. |
| `date` | `DateInput` | — | Fecha controlada alrededor de la cual se construye el rango. |
| `defaultDate` | `DateInput` | today | Fecha inicial cuando es no controlado. |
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
| `min`, `max` | `DateInput` | — | Limita la navegación. Los días fuera de rango se marcan con `data-disabled`. |
| `timeGrid` | `{ start, end, step, workingHours }` | 30-minute slots | Eje temporal de la cuadrícula de tiempo. `step` está en minutos; `workingHours` es `{ start, end, days }`. |
| `weekNumbers` | `"iso" \| "locale" \| false` | `false` | Muestra números de semana en cuadrículas mensuales. |
| `messages` | `Partial<Messages>` | English | Nombres accesibles y palabras de estado. Solo se incluye inglés; pasa los tuyos para traducir. |
| `selectedDate` | `DateInput` | — | Marca un día con `data-selected`. Calendar nunca lo cambia; lo defines tú, por ejemplo desde `onDateActivate`. |
| `highlightedDates` | `DateInput[] \| (date) => boolean` | — | Marca días con `data-highlighted`. |

### Mini Calendar

El Mini Calendar tiene su propio mes. Pasa `syncWith` y seguirá al calendario principal cuando la fecha principal salga de su mes; el usuario puede seguir paginándolo de forma independiente.

```ts
const mini = createMiniCalendar(miniRoot, {
  isMarked: (day) => hasEvents(day),
  onNavigate: (day) => calendar.controller.goTo(day),
});
calendar.subscribe((state) => mini.setOptions({ syncWith: { date: state.date, visibleRange: state.visibleRange } }));
```

`MiniCalendar` acepta `month` / `defaultMonth` / `onMonthChange`, `syncWith` (`{ date, visibleRange }` del calendario principal), `isMarked` (`(date) => boolean`, por ejemplo días con eventos), `onNavigate` (`(date) => void`) y las opciones compartidas `locale`, `weekStartsOn`, `timeZone`, `now`, `min`, `max`, `weekNumbers`, `messages`, `selectedDate` y `highlightedDates`.

### Keyboard

| Tecla | Acción |
| --- | --- |
| `←` `→` | Día anterior o siguiente. Invertido en locales de derecha a izquierda. |
| `↑` `↓` | Semana anterior o siguiente en cuadrícula mensual; día anterior o siguiente en la agenda. |
| `Home` `End` | Inicio o fin de la semana, o el primer o último día de una cuadrícula de tiempo o agenda. |
| `PageUp` `PageDown` | Rango anterior o siguiente (mes, semana, ...). En cuadrícula mensual, `Shift` avanza o retrocede un año. |
| `Enter` | Activa el día enfocado (`onDateActivate`). |

### Server rendering

Pasa `now` y `locale` (y `timeZone`) para que el servidor y el cliente rendericen el mismo marcado. Sin ellos, Chrono lee el reloj y el locale del entorno de ejecución, que difieren entre servidor y navegador.

```ts
createCalendar(root, { now, locale: "en-US", timeZone: "UTC" });
```

## Lifecycle

`createCalendar` añade listeners delegados `click`, `keydown` y `keyup` en `root`. Llama a `syncFocus()` después de cada renderizado para que el `tabindex` rotativo y el foco del teclado sobrevivan a los re-renderizados, y a `destroy()` para eliminar los listeners.

## Events

Pasa `events` a `createCalendar`, renderiza los segmentos de una celda desde `getCellEventSegments(day)` y aplica atributos a cada uno con `getEventAttributes(segment)`. Chrono calcula carriles, columnas, desbordamiento y banderas de continuación; tu plantilla controla el marcado. Los listeners están delegados: los clics en `[data-chrono-event-key]` seleccionan, el doble clic activa y `[data-overflow]` dispara `onMoreActivate`.

```ts
for (const segment of calendar.controller.getCellEventSegments(day)) {
  const element = document.createElement("div");
  applyAttributes(element, calendar.controller.getEventAttributes(segment));
  cell.append(element);
}
```

| Método | Devuelve | Propósito |
| --- | --- | --- |
| `getCellEventSegments(day)` | segments | Los segmentos alojados en una celda de día. |
| `getEventAttributes(segment)` | attributes | Atributos del evento y posiciones `--chrono-event-*`. |
| `getMoreAttributes(day)` | attributes | El botón «+N more»; `activateMore(day.key)` lo dispara. |
| `getAllDayCellAttributes(day)` | attributes | La celda de todo el día de un día. |
| `getSelectionPreviewAttributes(day)` | attributes | Una pieza de vista previa de selección para un día. |
| `getNowIndicatorAttributes()` | attributes | La línea de hora actual, vacía cuando está fuera de vista. |

Las posiciones de eventos son números sin unidad en propiedades personalizadas `--chrono-event-*`, por lo que tu CSS controla las unidades y el método de diseño. `applyAttributes` las escribe en el `style` del elemento. La creación de rangos comienza en la raíz del calendario mientras `selectable` esté activado.

### Recurring events

Los eventos recurrentes son un **paquete opcional**: importa `recurrence` y pásalo como la opción `recurrence`. Las aplicaciones que no lo importan mantienen el tamaño base y ven solo la primera ocurrencia de cada serie.

```ts
import { createCalendar, recurrence } from "@zealakit/chrono-vanilla";

const calendar = createCalendar(root, { recurrence, events });
// Your template renders state.layout and each segment.
```

Asigna a una serie un `rrule` (un valor RFC 5545 o una regla analizada), y opcionalmente `exdates` y `rdates`. Chrono admite `FREQ` DAILY, WEEKLY, MONTHLY y YEARLY con `INTERVAL`, `COUNT`, `UNTIL`, `BYDAY` (incluidos ordinales como `-1FR`), `BYMONTHDAY`, `BYMONTH` y `WKST`. Cualquier cosa fuera de ese subconjunto vuelve a la primera ocurrencia y llama a `onRecurrenceError(event, error)` una vez por serie y código de error.

- Las ocurrencias mantienen la hora local de la serie en el `timeZone` de visualización, así que una reunión diaria a las 09:00 sigue siendo a las 09:00 al cambiar el horario de verano.
- `COUNT` cuenta las ocurrencias generadas antes de `exdates`; `UNTIL` es inclusivo. Las fechas inválidas (31 de febrero) se omiten.
- Una anulación es un evento con `recurringId` (el id de la serie) y `recurrenceId` (el inicio original de la ocurrencia). Reemplaza esa ocurrencia.
- `segment.recurrence` incluye `{ recurringId, occurrenceStart, isOverride, series }`; las claves de ocurrencia son `${seriesId}:${occurrenceStart}`.
- La edición sigue siendo una propuesta: `onEventChange` también recibe `change.recurrence`. Pregunta al usuario si desea cambiar esta, esta y las siguientes, o todas las ocurrencias, luego llama a `applyRecurrenceChange` o `applyRecurrenceDelete` y persiste los eventos devueltos tú mismo. Chrono nunca escribe en `events`.
- `expandRecurrence`, `parseRRule` y `stringifyRRule` son funciones puras, por lo que las mismas reglas pueden expandirse en el servidor.

### Move and resize

Activa `editable` para permitir que las personas muevan y redimensionen eventos. Chrono solo **propone** un cambio: `onEventChange(proposal)` recibe `{ kind, event, from, to, source }` y tu aplicación decide. Devuelve `false` (o una promesa que se resuelva a `false`) para rechazarlo; cualquier otra cosa lo acepta, y el evento permanece en estado `data-pending` hasta que tus `events` contengan las nuevas horas (o venza `pendingTimeout`, por defecto 10 s). Chrono nunca modifica `events` por sí mismo, ni persiste ni sincroniza.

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

Vuelve a renderizar desde `calendar.subscribe`; el manejo de puntero y teclado ya está conectado en `root`.

| Opción | Propósito |
| --- | --- |
| `editable`, `isEventEditable` | Activa la edición para el calendario o por evento. Un evento también puede establecer `editable`, `movable` o `resizable` en `false`. |
| `snapDuration`, `defaultTimedDuration` | Minutos de ajuste (por defecto: la duración de la franja) y la duración de un evento de todo el día soltado en la cuadrícula de tiempo (por defecto 60). |
| `allowAllDayConversion` | Permite arrastrar entre la fila de todo el día y la cuadrícula de tiempo (por defecto `true`). |
| `validateEventChange` | Devuelve `false` para marcar el destino como `data-invalid` y bloquear la suelta. |
| `autoScroll`, `scrollContainer` | Desplaza el contenedor mientras el puntero está cerca de su borde. |
| `keyboardShortcuts` | `M` mueve, `R` redimensiona el final, `Shift+R` el inicio; `false` los desactiva. Las flechas avanzan por pasos, `Enter` suelta, `Escape` cancela. |

`getResizeHandleAttributes` aplica atributos a un controlador dentro de un evento, y `getCellDragPreviewSegments` produce una pieza de vista previa `aria-hidden` por celda cubierta mientras se arrastra. Chrono escribe solo estado `data-*` y números `--chrono-*`: asigna `touch-action: none` a eventos y controladores en tu CSS y da estilo a `[data-dragging]`, `[data-pending]` y `[data-invalid]` por tu cuenta. Un arrastre requiere un movimiento de 4 px (en táctil requiere mantener 400 ms), así que un clic sigue seleccionando.

### Resources

Las vistas de recursos son un **paquete de vistas opcional**: importa `resourceViews` y pásalo como `views`, para que las aplicaciones sin recursos no incluyan el código. Pasa `resources` (una lista plana; `parentId` forma un árbol) y asigna a los eventos un `resourceId` (un id o un array para mostrar un evento en varios recursos). Chrono distribuye las columnas, filas y eventos; tu aplicación controla los recursos, permisos y reglas.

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

Un clic en un encabezado de fila de grupo (`[role=rowheader][data-resource-group]`) lo alterna mediante el listener delegado.

| Vista | Diseño |
| --- | --- |
| `resourceDay`, `resourceWeek` | Las columnas son días × recursos (`resourceGrouping`: `"resource-first"` o `"date-first"`), cada una dispuesta como un día normal de cuadrícula de tiempo. |
| `timelineDay`, `timelineWeek`, `timelineMonth` | Una fila por recurso en un eje horizontal. Una definición establece `slot` (`{ minutes }`, `{ days }` o `{ weeks }`) y `headerRows` (por ejemplo `["day", "hour"]`). |

Getters: `getResourceHeaderAttributes`, `getResourceGroupHeaderAttributes`, `getTimelineAttributes`, `getTimelineHeaderCellAttributes`, `getTimelineRowAttributes`, `getTimelineRowHeaderAttributes`, `getTimelineCellAttributes` y `getResourcePieceAttributes`.

Los eventos llevan `--chrono-event-left` y `--chrono-event-width` (fracciones del eje) en una línea de tiempo, y cada fila lleva `--chrono-row-lanes`, por lo que tu CSS controla los tamaños. Los recursos agrupados usan el patrón `treegrid` (`aria-level`, `aria-expanded`); `collapsedResourceIds` (o `toggleResource`) contrae un grupo. `zoomLevels` enumera los ids de vista de más fino a más grueso para `zoomIn()` y `zoomOut()`. `resourceWindow` y `slotWindow` (semiabiertos) diseñan solo una ventana y exponen los conteos totales, para que un virtualizador de aplicación pueda controlarlos; Chrono no incluye virtualizador. Los eventos sin `resourceId` no se muestran en las vistas de recursos. Aún no disponible: arrastrar entre recursos, horas laborables por recurso, `scrollToTime` y navegación con teclas de flecha en treegrid.

## Date

Cinco componentes independientes y sin estilos: `DateInput`, `DatePanel`, `DateRangeInput`, `DateRangePanel` y `MultiDatePanel`. Funcionan solos, juntos mediante un valor compartido y dentro de cualquier popup que elijas. Chrono no tiene popup: abrir, posicionar y cerrar pertenecen a tu aplicación.

### Date quick start

Comparte un valor entre un campo de texto y un panel. Escribir mueve el panel; elegir un día rellena el campo.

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

Cada parte es opcional. Un panel o campo renderizado sin hijos dibuja un diseño predeterminado; compón las partes a tu manera.

| API | Propósito | Notas |
| --- | --- | --- |
| `initDateElements(root)` | Configuración declarativa | Lee opciones `data-*`, renderiza marcado sin estilos, devuelve una función de limpieza |
| `createDateInput`, `createDateRangeInput` | Campos solo de controlador | Listeners delegados; tú renderizas y llamas a `applyAttributes` |
| `createDatePanel`, `createDateRangePanel`, `createMultiDatePanel` | Paneles solo de controlador | Clic, teclado y hover en `[data-chrono-key]`; `syncFocus()` tras renderizar |

### Change and commit

`onValueChange` se dispara en cada cambio, incluido un rango parcial. `onValueCommit` se dispara cuando una elección está completa: se elige un día, un rango tiene ambos extremos o un valor escrito es válido al perder el foco o pulsar Enter. Cierra tu popup al confirmar. Una selección múltiple nunca se confirma sola; llama a `commit()`.

### Date keyboard

Las teclas de flecha, Home/End y PageUp/PageDown mueven el foco. Enter o Space eligen (alternan en un panel múltiple; Shift+Enter añade el intervalo desde el último día). Ctrl o Cmd con ArrowUp sube un nivel (día, mes, año). Escape cancela un borrador de rango y por lo demás no se intercepta para que tu popup pueda cerrarse. En un campo, los dígitos se escriben y avanzan, ArrowUp y ArrowDown cambian con envolvente, Backspace borra una parte y ArrowLeft y ArrowRight se mueven entre partes (invertidos en idiomas de derecha a izquierda).

### Forms and validity

Establece `name` y la raíz renderiza un input oculto con el valor ISO (`2026-11-17`). Un rango usa `name-start` y `name-end` (o `startName` y `endName`); un panel múltiple no es un campo. Un reinicio de formulario restaura `defaultValue`. Una entrada inválida conserva lo escrito e informa `validity` (`empty`, `incomplete`, `invalid-date`, `before-min`, `after-max`, `disabled`, `unavailable`, `valid`) como `aria-invalid` y `data-invalid`; el texto del error es tuyo.

### Range presets

`getPresetRange(preset, { today, weekStartsOn, fiscalYearStartMonth })` devuelve el rango inclusivo de `today`, `yesterday`, `last7Days`, `last30Days`, `thisWeek`, `lastWeek`, `thisMonth`, `lastMonth`, `thisQuarter`, `lastQuarter`, `yearToDate`, `thisYear`, `lastYear` o uno personalizado `{ unit, amount, align }`. `matchPreset` indica qué preajuste coincide con el valor actual, para `aria-pressed` en tus propios botones. Los preajustes son helpers puros: los botones son tuyos.

### Popup recipes

Coloca un panel en cualquier biblioteca de popups: activa `autoFocus` para que el foco pase al panel (está desactivado por defecto para que un panel en línea nunca robe el foco), cierra en `onValueCommit` y deja que el popup restaure el foco. El panel nunca detiene Escape a menos que acabe de cancelar un borrador de rango. El tipo base `DateInput` se exporta por los adaptadores como `DateInputValue`, porque `DateInput` ahora es un componente.

## Time

Cuatro componentes independientes y sin estilos, sin fecha ni zona horaria: `TimeInput`, `TimePanel`, `TimeRangeInput` y `TimeRangePanel`. Se adaptan a horarios de apertura, horarios laborales, agendas diarias y franjas de cita. Como los componentes Date, no tienen popup propio.

### Time quick start

Comparte un valor entre un campo segmentado y un panel. Escribir mueve el panel; elegir una opción rellena el campo.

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

Cada parte es opcional. Un panel renderizado sin hijos dibuja su diseño predeterminado.

| API | Propósito | Notas |
| --- | --- | --- |
| `initTimeElements(root)` | Configuración declarativa | Lee opciones `data-*`, renderiza marcado sin estilos, devuelve una función de limpieza |
| `createTimeInput`, `createTimeRangeInput` | Campos solo de controlador | Listeners delegados; tú renderizas y llamas a `applyAttributes` |
| `createTimePanel`, `createTimeRangePanel` | Paneles solo de controlador | Clic, teclado y hover en `[role="option"]`; `syncFocus()` tras renderizar |

### Layouts and slots

`layout="columns"` muestra un listbox por parte (hora, minuto, segundo, período del día). `layout="list"` muestra un listbox de horas cada `step`, o de franjas con `slotDuration` o un array explícito `slots` (`{ start, end?, available?, data? }`). El `data` de una franja es tuyo: léelo desde el contenido de la opción. `groupBy` acepta `"hour"`, `"dayPeriod"` (etiquetas de `Intl`) o tu propia función. `granularity` es `hour`, `minute` o `second`, `hourCycle` es `h12` o `h23` (por defecto según el locale) y `step` define el intervalo de minutos o segundos. Las horas u opciones no permitidas siguen siendo enfocables pero no se pueden elegir.

### Overnight ranges

Un rango de tiempo es semiabierto `[start, end)`. Con `allowOvernight`, un `end` anterior a `start` significa el día siguiente (`23:00` a `02:00`, `duration` 180 minutos, `crossesMidnight` verdadero). `09:00` a `09:00` es siempre `end-before-start`. `minDuration` y `maxDuration` (minutos) marcan las opciones que los incumplirían con `data-range-blocked`. En una lista, dos selecciones forman un rango: con `slotDuration`, el final es el final de la franja elegida.

### Time keyboard

Un panel es una sola parada de tabulación. En columnas, las flechas izquierda y derecha cambian de columna, arriba y abajo se mueven dentro de ella, Home y End saltan a los extremos, PageUp y PageDown avanzan 3 horas o 15 minutos, los dígitos permiten búsqueda rápida (`1` y luego `5` enfoca 15) y Enter o Space eligen. En una lista, las flechas arriba y abajo, Home, End, PageUp y PageDown se mueven y los dígitos permiten búsqueda rápida. Escape solo cancela un borrador de rango. En un campo, los dígitos se escriben y avanzan, ArrowUp y ArrowDown avanzan por `step` con envolvente y escribir `a` o `p` (las primeras letras de las etiquetas localizadas) fija el período del día.

### Time forms and validity

Establece `name` y la raíz renderiza un input oculto con `09:30` (`09:30:15` con `granularity="second"`); un rango usa `name-start` y `name-end`. Los valores escritos nunca se reescriben: uno que no esté en `step` se conserva y se informa como `validity: "off-step"` (`snapTime` está disponible si quieres ajustar al perder el foco). Los otros estados son `empty`, `incomplete`, `before-min`, `after-max`, `disabled`, `unavailable`, `valid`, además de `end-before-start`, `too-short` y `too-long` para rangos. En modo texto se analizan `9`, `930`, `9:30`, `9.30`, `9h30`, `21:30`, `9:30 pm` y `9 PM`.

### Time popup recipes

Coloca un panel en cualquier biblioteca de popups como un panel Date: activa `autoFocus` dentro del popup, cierra en `onValueCommit` (la última columna del conjunto final para un rango en columnas) y deja que el popup restaure el foco. El tipo base `TimeInput` se exporta por los adaptadores como `TimeInputValue`, porque `TimeInput` ahora es un componente. `BookingSlot` es el tipo de franja (el `TimeSlot` base es la franja del eje temporal del Calendar).

## DateTime

Cuatro componentes que componen Date y Time: `DateTimeInput`, `DateTimePanel`, `DateTimeRangeInput` y `DateTimeRangePanel`. Reutilizan los controladores y partes de Date y Time y añaden solo lo que necesita ambos: límites cruzados, zonas horarias y horario de verano. No hay popup ni selector de zona horaria; elegir una zona es tu interfaz.

### DateTime quick start

Un campo y un panel comparten un valor. Las zonas horarias convierten el valor en `ZonedDateTime`; sin una, es un `PlainDateTime` de hora local sin zona.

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

Los contenedores proporcionan los contextos Date y Time; la cuadrícula, celdas, columnas y opciones del interior son las partes que importas de `/date` y `/time`. Un `DateTimePanel` vacío dibuja un diseño predeterminado.

| API | Propósito | Notas |
| --- | --- | --- |
| `initDateTimeElements(root)` | Configuración declarativa | Lee opciones `data-*`, renderiza el marcado de fecha y hora, devuelve una función de limpieza |
| `createDateTimeInput`, `createDateTimeRangeInput` | Campos solo de controlador | Listeners delegados; tú renderizas y llamas a `applyAttributes` |
| `createDateTimePanel`, `createDateTimeRangePanel` | Paneles solo de controlador | Contenedores de fecha y hora: `[data-chrono-datetime-date]`, `[data-chrono-datetime-time]` |

### Time zones and daylight saving time

`timeZone` es la zona que el usuario ve y edita. `valueTimeZone` (por ejemplo `"UTC"`) es la zona del valor emitido: el mismo instante, almacenado a tu manera. `disambiguation` (`compatible`, `earlier`, `later`, `reject`) decide una hora de reloj que cae en un hueco o solapamiento de horario de verano. Una hora en un hueco conserva la hora escrita en pantalla y establece `data-adjusted`; con `reject` el estado es `nonexistent-time`. `getDayInstants` lista los instantes reales de un día (una hora repetida aparece dos veces con su desplazamiento), y `resolveWall` muestra cómo se resuelve una hora de reloj.

### Limits, default time and commit

`min` y `max` aceptan fecha-hora: los días fuera de ellos se desactivan y, en el día límite, las horas anteriores a `min` o posteriores a `max`. `disablePast` fija `min` al momento actual en `timeZone` (`now` es inyectable). `isTimeDisabled(time, date)` recibe la fecha elegida. `defaultTime` rellena la hora cuando se elige primero una fecha, de modo que el valor queda completo de inmediato. Elegir una nueva fecha conserva la hora; si queda desactivada, el valor pasa a `null` y la opción se marca. `onValueCommit` se dispara cuando se confirma la parte de hora, nunca al elegir una fecha. Un rango se confirma cuando se confirma la hora final; `minDuration` y `maxDuration` (minutos) desactivan las horas finales que los incumplirían.

### DateTime forms and text mode

Establece `name` y la raíz renderiza un input oculto: un valor ISO con desplazamiento para un valor con zona (`2026-11-17T09:30:00+07:00`), de lo contrario `2026-11-17T09:30`. `formValue(value)` lo reemplaza (por ejemplo para enviar UTC). Un rango usa `name-start` y `name-end`. En modo segmentado las partes de fecha y hora son una parada de tabulación; en modo texto hay dos campos nativos etiquetados, cada uno analizado por separado, y pegar una fecha-hora completa como `2026-11-17T09:30` o `17/11/2026 9:30` rellena ambos.

### Which component do I need?

Elige el componente más pequeño que contenga tu valor. `DateTimeInputValue` es el tipo base `DateTimeInput` (ahora un componente tiene ese nombre).

| Necesito | Usa |
| --- | --- |
| Un día | `DateInput`, `DatePanel` (`/date`) |
| Un rango de días o varios días | `DateRangeInput`, `DateRangePanel`, `MultiDatePanel` (`/date`) |
| Una hora del día o una franja | `TimeInput`, `TimePanel` (`/time`) |
| Horario de apertura o un turno | `TimeRangeInput`, `TimeRangePanel` (`/time`) |
| Un instante, con zona horaria | `DateTimeInput`, `DateTimePanel` (`/datetime`) |
| Una reserva de un instante a otro | `DateTimeRangeInput`, `DateTimeRangePanel` (`/datetime`) |
| Vistas de días con eventos | `Calendar`, `MiniCalendar` (`/calendar`) |

## Availability

Describe la disponibilidad una vez y pásala como `availability`; Chrono sombrea el tiempo cerrado en el calendario y bloquea las mismas horas en cada selector. `blocked` prevalece sobre `open`, las reglas se ejecutan en el `timeZone` de la especificación, y `leadTime`, `cutoffTime` y `bookingWindow` limitan cuán pronto y cuán lejos en el futuro puede caer una selección.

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

| Opción | Dónde | Propósito |
| --- | --- | --- |
| `availability` | Calendar y cada parte date, time y datetime | Una especificación, un modelo compilado o una función del contexto de arrastre. |
| `backgrounds` | Calendar | `"unavailable"` (por defecto), `"available"`, `"both"` o `false`. |
| `availabilityBlocksInteraction` | Calendar | Por defecto `true`; las selecciones y movimientos sobre tiempo cerrado son inválidos. |
| `getResourceAvailability` | Calendar | Horas por recurso, para vistas de recursos. |
| `getAvailabilityLabel` | Calendar | El texto para una regla bloqueada (el `reason` de la primera regla por defecto). |

Chrono propone; la aplicación decide. La disponibilidad real (salas, personal, inventario) permanece en tu capa de datos. Las celdas de mes reciben `data-unavailable` y `data-partially-available`; las piezas de fondo llevan `aria-hidden` y tienen `data-status`, `data-rule-id` y posiciones `--chrono-background-*`.

## Messages

Cada nombre accesible y palabra de estado es un mensaje. Pasa `messages` con cualquiera de estas claves para sobrescribirlas (las demás claves conservan su valor predeterminado en inglés). Los valores con marcadores `{name}` deben conservarlos.

| Clave | Predeterminado |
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

| Atributo | Dónde | Propósito |
| --- | --- | --- |
| `data-chrono-calendar` | root | Marca la raíz del calendario. `data-view` y `data-layout` llevan la vista y el diseño activos. |
| `data-today` | cells, headers | El día es hoy. También se establece `aria-current="date"`. |
| `data-selected`, `data-highlighted` | cells, headers | Se establece desde `selectedDate` y `highlightedDates`. |
| `data-outside-month`, `data-weekend`, `data-hidden` | cells | El día está fuera del mes mostrado, en fin de semana o oculto mediante `hiddenDays`. |
| `data-focused` | cells, headers | El día con tabindex rotativo. Estiliza `:focus-visible` para el anillo de foco de teclado. |
| `data-disabled` | cells, nav buttons | Fuera de `min` y `max`, o la navegación no puede avanzar más. También se establece `aria-disabled`. |
| `data-marked`, `data-in-range` | Mini Calendar cells | Desde `isMarked` y dentro del rango visible sincronizado. |
| `data-slot-start`, `data-working-hours` | time grid slots | La hora de inicio de la franja y si está dentro del horario laboral. |
| `data-chrono-key` | cells, headers | La fecha ISO de la celda. Útil para pruebas y listeners delegados. |

## Compatibility

**API pública** (desde 1.0) es cada exportación de una entrada de adaptador, props y eventos de componentes, los atributos `data-*` y roles ARIA documentados, cada propiedad personalizada `--chrono-*`, el comportamiento de teclado documentado y los tipos de valores. Los cambios incompatibles solo se publican en versiones mayores, y renombrar o eliminar un atributo `data-*` o propiedad personalizada cuenta como incompatible. Una obsolescencia se anuncia en una versión menor con una advertencia en desarrollo y una nota en el README, y se elimina como pronto en la siguiente mayor. Los internos de core, `src/shared/`, la estructura de archivos dentro de `dist` y el texto exacto de las advertencias de desarrollo no son públicos.

**Entornos compatibles:** las dos últimas versiones de Chrome, Edge, Firefox y Safari, además de iOS Safari y Android Chrome actuales. React 18 y 19, Vue 3.5 y posterior, Svelte 5.

## Agent Skill

La [habilidad Chrono Vanilla](https://github.com/zealakit/chrono/blob/main/skills/chrono-vanilla.md) cubre los pasos de integración para agentes.

## License

MIT © Zealakit

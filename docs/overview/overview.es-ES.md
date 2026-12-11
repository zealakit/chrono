# Zealakit Chrono

[English](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/overview/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Componentes headless de calendario y fecha/hora para construir experiencias de programación y selección de fechas totalmente personalizables en Vanilla TypeScript, React, Vue y Svelte.

- **Dominios independientes** — Calendar, Date, Time y DateTime, cada uno utilizable por separado.
- **Core (`@zealakit/chrono`)** — núcleo compartido independiente del framework para la lógica de fecha/hora, publicado en npm y utilizable directamente en modo headless.
- **Adaptadores** — un paquete por framework, cada uno con una entrada raíz y una subruta por dominio.

Chrono es infraestructura de UI. Propone cambios como un rango seleccionado o un evento movido; nunca persiste, obtiene ni aplica reglas de negocio, y no incluye estilos ni temas.

> **Note**
> Chrono es un conjunto enfocado y headless de vistas Calendar y componentes Date, Time y DateTime. No incluye CSS ni renderiza marcado con estilos, por lo que mantienes el control total de la apariencia. La versión 1.0.0-beta.4 añade eventos recurrentes como paquete opcional (reglas RFC 5545, excepciones, anulaciones y helpers de aplicación this/following/all), vistas de recursos y edición mediante arrastrar y soltar. Un único modelo de disponibilidad (horarios de apertura, pausas de almuerzo, festivos, tiempo de antelación) sombrea el calendario y bloquea las mismas horas en cada selector. La nueva entrada `/date` añade campos y paneles de fecha; `/time` añade campos y paneles de hora; `/datetime` los compone.
>
> Chrono no es una biblioteca de UI completa ni un sistema de diseño: `@zealakit/chrono` y los adaptadores de framework no incluyen código de popup, overlay ni posicionamiento. Coloca sus paneles dentro de tu propio popup cuando necesites uno, o usa los paquetes opcionales `@zealakit/chrono-picker-*` construidos sobre `@zealakit/ui-engine`.

## Packages

| Package | Framework/Runtime | Documentation |
| --- | --- | --- |
| `@zealakit/chrono` | Independiente del framework — 1.0.0-beta.4 — Núcleo headless de fecha/hora | [Resumen](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.es-ES.md) |
| `@zealakit/chrono-vanilla` | Vanilla JS / TS — 1.0.0-beta.4 — Vistas de calendario y eventos | [Resumen](https://github.com/zealakit/chrono/blob/main/docs/packages/vanilla/overview.es-ES.md) |
| `@zealakit/chrono-react` | React 18 / 19 — 1.0.0-beta.4 — Vistas de calendario y eventos | [Resumen](https://github.com/zealakit/chrono/blob/main/docs/packages/react/overview.es-ES.md) |
| `@zealakit/chrono-vue` | Vue 3.5+ — 1.0.0-beta.4 — Vistas de calendario y eventos | [Resumen](https://github.com/zealakit/chrono/blob/main/docs/packages/vue/overview.es-ES.md) |
| `@zealakit/chrono-svelte` | Svelte 5.20+ — 1.0.0-beta.4 — Vistas de calendario y eventos | [Resumen](https://github.com/zealakit/chrono/blob/main/docs/packages/svelte/overview.es-ES.md) |
| `@zealakit/chrono-picker-vanilla` | Vanilla JS / TS — 1.0.0-beta.4 — Selectores de fecha, hora y fecha/hora (opcional, requiere @zealakit/ui-engine) | [Resumen](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vanilla/overview.es-ES.md) |
| `@zealakit/chrono-picker-react` | React 18 / 19 — 1.0.0-beta.4 — Selectores de fecha, hora y fecha/hora (opcional, requiere @zealakit/ui-engine) | [Resumen](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.es-ES.md) |
| `@zealakit/chrono-picker-vue` | Vue 3.5+ — 1.0.0-beta.4 — Selectores de fecha, hora y fecha/hora (opcional, requiere @zealakit/ui-engine) | [Resumen](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.es-ES.md) |
| `@zealakit/chrono-picker-svelte` | Svelte 5.20+ — 1.0.0-beta.4 — Selectores de fecha, hora y fecha/hora (opcional, requiere @zealakit/ui-engine) | [Resumen](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.es-ES.md) |

Instala `@zealakit/chrono`, el adaptador de tu framework y `@zealakit/ui-engine` (o solo `@zealakit/chrono` y `@zealakit/ui-engine` para uso headless). La API puede cambiar entre versiones menores hasta la 1.0.

## Installation

```bash
# Headless core only
pnpm add @zealakit/chrono @zealakit/ui-engine

# With a framework adapter
pnpm add @zealakit/chrono @zealakit/chrono-vanilla @zealakit/ui-engine
pnpm add @zealakit/chrono @zealakit/chrono-react @zealakit/ui-engine
pnpm add @zealakit/chrono @zealakit/chrono-vue @zealakit/ui-engine
pnpm add @zealakit/chrono @zealakit/chrono-svelte @zealakit/ui-engine

# or npm, yarn, ...
```

Cada adaptador tiene como dependencia peer a `@zealakit/ui-engine`. Los paquetes opcionales de selector también tienen dependencia peer directa con `@zealakit/ui-engine` (sin requerir `@zealakit/overlay`); instala el motor una sola vez.

## Available now

- **Vistas de calendario** — mes, semana, semana laboral, día, agenda, varios meses y vistas personalizadas, con navegación, encabezados, números de semana y soporte de teclado.
- **Mini Calendar** — calendario mensual sincronizado con el principal que marca los días que elijas.
- **Eventos** — disposición en cada vista (carriles de mes, columnas de cuadrícula horaria, fila de todo el día y agenda), desbordamiento «+N more», indicador de hora actual, foco de teclado en eventos y creación de rangos.
- **Edición** — arrastrar, soltar y redimensionar en la vista de mes, la cuadrícula horaria y la fila de todo el día; Chrono propone el cambio y tu aplicación lo guarda.
- **Vistas de recursos** — el paquete opcional `resourceViews`: cuadrículas horarias y líneas de tiempo de recursos, grupos, colapso y zoom.
- **Eventos recurrentes** — el paquete opcional `recurrence`: un subconjunto de RFC 5545, EXDATE/RDATE, anulaciones, helpers de aplicación según alcance y expansión en el servidor.
- **Campos y paneles de fecha** — `DateInput` y `DateRangeInput` segmentados o de texto, `DatePanel`, `DateRangePanel` y `MultiDatePanel`, preajustes de rango, valores de formulario ocultos y soporte de teclado, sin popup propio.
- **Campos y paneles de hora** — `TimeInput` y `TimeRangeInput` segmentados o de texto, `TimePanel` y `TimeRangePanel` en columnas o lista de franjas, formato de 12/24 horas, intervalos de minutos, rangos nocturnos y valores de formulario ocultos, sin fecha y sin popup.
- **Campos y paneles de fecha y hora** — `DateTimeInput` y `DateTimeRangeInput`, `DateTimePanel` y `DateTimeRangePanel` que componen las partes Date y Time, con zonas horarias, manejo de horario de verano, `disablePast` y una única regla de confirmación.
- **Disponibilidad** — un modelo de reglas `open`/`blocked` con reglas por recurso, zonas horarias, tiempo de antelación, cortes y ventanas de reserva, compartido por los fondos del calendario, el bloqueo de selección y cada selector.

Aún no disponible: interfaz de edición de recurrencias, descripciones de recurrencia en lenguaje natural, mover eventos entre recursos y el modelo de teclado treegrid. Llegarán en versiones posteriores.

## Examples

La carpeta [`examples/`](https://github.com/zealakit/chrono/blob/main/examples) contiene proyectos de integración para Vanilla, React, Vue, Svelte y Next.js: una interfaz estilo Outlook con CSS plano. Importan los paquetes compilados del workspace, así que compila primero. Los ejemplos de Vanilla, React, Vue y Svelte también muestran los selectores de fecha y rango de fechas de `@zealakit/chrono-picker-<fw>`.

```bash
pnpm install
pnpm build
pnpm dev:vanilla   # or dev:react, dev:vue, dev:svelte, dev:nextjs
```

## Compatibility

**API pública** (desde 1.0) es cada exportación de una entrada de adaptador, las props y eventos de componentes, los atributos `data-*` y roles ARIA documentados, cada propiedad personalizada `--chrono-*`, el comportamiento de teclado documentado y los tipos de valores. Los cambios incompatibles solo se publican en versiones mayores, y renombrar o eliminar un atributo `data-*` o propiedad personalizada cuenta como cambio incompatible. Una obsolescencia se anuncia en una versión menor con una advertencia de desarrollo y una nota en el README, y se elimina como pronto en la siguiente versión mayor. Los internos de core, `src/shared/`, la estructura de archivos dentro de `dist` y el texto exacto de las advertencias de desarrollo no son públicos.

**Entornos soportados:** las dos últimas versiones de Chrome, Edge, Firefox y Safari, además de iOS Safari y Android Chrome actuales. React 18 y 19, Vue 3.5 o posterior, Svelte 5.

## Agent Skills

Añade la habilidad de integración de tu framework al directorio de habilidades de tu agente:

- [Chrono React](https://github.com/zealakit/chrono/blob/main/skills/chrono-react.md) — Componentes, estado controlado, hooks de estilo y Server Components.
- [Chrono Vue](https://github.com/zealakit/chrono/blob/main/skills/chrono-vue.md) — Componentes, estado v-model y notas sobre Nuxt.
- [Chrono Svelte](https://github.com/zealakit/chrono/blob/main/skills/chrono-svelte.md) — Componentes, snippets, estado enlazado y notas sobre SvelteKit.
- [Chrono Vanilla](https://github.com/zealakit/chrono/blob/main/skills/chrono-vanilla.md) — Controladores, listeners delegados y ciclo de vida.

## License

MIT © Zealakit

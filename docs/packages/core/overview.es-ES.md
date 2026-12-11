# @zealakit/chrono

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/core/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Núcleo headless e independiente del framework de calendario y fecha/hora para Zealakit Chrono. Instálalo por separado para uso headless o junto con un adaptador de framework (`@zealakit/chrono-react`, `@zealakit/chrono-vue`, `@zealakit/chrono-svelte`, `@zealakit/chrono-vanilla`).

Core no renderiza nada, no incluye CSS y no tiene dependencias en tiempo de ejecución.

> **Note**
> Chrono es un conjunto enfocado y headless de vistas Calendar y, en versiones posteriores, componentes Date, Time y DateTime. No incluye CSS ni renderiza marcado con estilos, por lo que mantienes el control total de la apariencia. La versión 0.2.0 incluye las vistas Calendar y Mini Calendar. Los eventos y los campos y paneles de fecha y hora aún no están implementados.
>
> Chrono no es una biblioteca de UI completa ni un sistema de diseño, y no incluye código de popup, overlay ni posicionamiento. Coloca sus paneles dentro de tu propio popup cuando necesites uno.

## Install

```bash
pnpm add @zealakit/chrono @zealakit/ui-engine
```

Core tiene dependencia peer de `@zealakit/ui-engine` (`^1.0.0-beta.3`).

## Public API

Core expone la entrada `.` (reexportación de todos los dominios), `./foundation` y `./calendar`. El dominio Calendar importa únicamente foundation. Los adaptadores importan las subrutas correspondientes.

| Module | Folder | Contents |
| --- | --- | --- |
| `values` | `foundation/values/` | `PlainDate`, `PlainTime`, `PlainDateTime`, `ZonedDateTime`; aritmética epoch-day, cálculos, límites, comparación, ISO 8601, conversión de `Date`, `today()` y `nowZoned()`. |
| `locale` | `foundation/locale/` | Envoltorios de `Intl`: información de semana con tabla de respaldo CLDR, nombres de meses y días, ciclo horario, dirección del texto, formato y orden de partes de fecha. |
| `constraints` | `foundation/constraints/` | `getDateStatus`, `getTimeStatus`, `snapTime`, `checkDateRange`, `checkTimeRange`, `createAvailability`. |
| `ranges` | `foundation/ranges/` | Rangos de fecha inclusivos, intervalos semiabiertos, `splitIntervalByDay`. |
| `grid` | `foundation/grid/` | `getMonthGrid`, `getMonths`, `getYearGrid`, `getDecadeGrid`, `getWeekdayHeaders`, `getTimeAxis`. |
| `a11y` | `foundation/a11y/` | `nextFocusedDate` pura, etiquetas de fecha y hora, mensajes predeterminados en inglés. |
| `store` | `foundation/store/` | `createStore`, `createControllable`, `getGlobalState`, `isBrowser`. |
| `calendar` | `calendar/` | Definiciones de vista, funciones de rango, navegación y título, diseños de mes, cuadrícula horaria, lista y Mini Calendar, `createCalendarController`, `createMiniCalendarController`. |

## Conventions

- Los meses empiezan en 1 y el lunes es 1. Las reglas semanales proceden de `Intl` con respaldo integrado.
- Los valores son objetos planos congelados manipulados por funciones libres. No hay clases.
- Los rangos de fecha son inclusivos. Los intervalos de fecha y hora son semiabiertos.
- Ninguna función en `values/` usa la zona horaria del host. Pasa `timeZone`, `now` y `locale` explícitamente, especialmente en SSR.
- Solo se incluyen palabras de estado en inglés (`today`, `selected`, ...). Las aplicaciones traducen pasando `messages`.
- `pnpm check:domains` valida qué carpeta puede importar a cuál. La suite de core se ejecuta una vez por zona horaria y requiere ICU completo.

## License

MIT © Zealakit

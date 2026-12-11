# @zealakit/chrono-picker-svelte

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-svelte/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Selectores listos para usar de fecha, hora y fecha-hora (con variantes de rango) para Svelte: un campo de entrada Chrono, un popover de Overlay y un panel Chrono, compuestos para ti. Tú controlas el estilo visual.

El selector no incluye CSS ni establece estilos visuales. Las partes renderizan tus propios elementos y clases; el estado se expone mediante atributos `data-*` y ARIA. Está construido únicamente con las APIs públicas de Chrono y Overlay, así que siempre puedes componer lo mismo por tu cuenta.

Previo a 1.0: la API puede cambiar entre versiones menores.

> **Note**
> Este paquete es opcional. Compone `@zealakit/chrono-svelte` con la primitiva flotante del engine; no se requiere ningún otro componente de Chrono.
>
> Chrono no es una biblioteca de UI completa ni un sistema de diseño. Para otra biblioteca de popups, compone un campo de entrada y un panel de Chrono por tu cuenta.

## Install

```bash
pnpm add @zealakit/chrono @zealakit/chrono-svelte @zealakit/chrono-picker-svelte @zealakit/ui-engine
```

Peer dependencies: `@zealakit/chrono-svelte`, `@zealakit/ui-engine`, `svelte`. Las dependencias peer son obligatorias; la aplicación elige sus versiones. Los ids generados usan el formato `createId` del engine (`zealakit-picker-N`).

Los adaptadores y Overlay tienen como peer dependency `@zealakit/ui-engine`; una aplicación con selector lo instala una sola vez en una versión que satisfaga a ambos (la versión de engine de Overlay o superior).

## Picker

### Quick start

Coloca un campo, un disparador y el popup dentro de un mismo root. El root posee el valor y el estado de apertura; las partes solo los leen.

```svelte
<script lang="ts">
  import {
    DatePickerContent,
    DatePickerInput,
    DatePickerRoot,
    DatePickerTrigger,
  } from "@zealakit/chrono-picker-svelte";
  let value = $state(null);
</script>

<DatePickerRoot bind:value>
  <DatePickerInput />
  <DatePickerTrigger>Open</DatePickerTrigger>
  <DatePickerContent />
</DatePickerRoot>
```

### Parts

Cada selector tiene las mismas cinco partes, con las mismas props que la parte que envuelven. Fecha, hora y fecha-hora tienen cada uno un selector individual y uno de rango.

| Part | Envuelve | Notas |
| --- | --- | --- |
| `Root` | state | Valor y estado de apertura, además de opciones compartidas por el campo y el panel (`locale`, `timeZone`, `min`, `max`, `disabled`, `readOnly`, `now`). |
| `Input` | entrada Chrono | El campo. `Alt+ArrowDown` abre el popup; escribir nunca lo abre. |
| `Trigger` | disparador Overlay | Un botón con `aria-haspopup="dialog"` y `aria-expanded`. |
| `Content` | popup Overlay | `role="dialog"` con un nombre accesible; contiene el panel. |
| `Panel` | panel Chrono | Recibe el foco al abrirse; una selección confirma y cierra. |

Las partes son exportaciones con nombre (`DatePickerRoot`, `DatePickerInput`, ...). Las props del popover (`placement`, `offset`, `portal`, `animation`) van en el root y llegan a Overlay, que se posiciona respecto al disparador.

### Components

`DatePicker`, `DateRangePicker`, `TimePicker`, `TimeRangePicker`, `DateTimePicker` y `DateTimeRangePicker`.

### Root options

Las opciones de valor pasan a Chrono sin cambios; las opciones de apertura pasan a Overlay.

| Option | Tipo | Descripción |
| --- | --- | --- |
| `value`, `defaultValue` | el valor Chrono | Controlado o no controlado; `null` es un valor real. |
| `onValueChange` | `(value) => void` | Cada cambio, incluido un rango parcial. |
| `onValueCommit` | `(value) => void` | Una elección está completa; el popup se cierra justo después. |
| `open`, `defaultOpen` | `boolean` | Visibilidad controlada o no controlada. |
| `onOpenChange` | `(open, reason) => void` | `reason` es `trigger`, `input-key`, `outside-press`, `escape` o `commit`. |

### Behavior

Al abrirse, el foco pasa al panel. Al cerrar tras una selección o al pulsar Escape, el foco vuelve a lo que abrió el popup (el disparador, o el campo después de `Alt+ArrowDown`). El foco no queda atrapado y pulsar el campo nunca cierra el popup. En un rango, el primer Escape cancela la vista previa y el siguiente cierra el popup. La pulsación exterior de Overlay no sabe que el campo forma parte del selector, por lo que el selector lo decide por sí mismo.

## Agent Skill

La [skill de Chrono Svelte](https://github.com/zealakit/chrono/blob/main/skills/chrono-svelte.md) cubre los pasos de integración para agentes.

## License

MIT © Zealakit

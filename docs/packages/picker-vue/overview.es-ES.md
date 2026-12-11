# @zealakit/chrono-picker-vue

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-vue/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Selectores listos para usar de fecha, hora y fecha-hora (con variantes de rango) para Vue: un campo de entrada Chrono, un popover Overlay y un panel Chrono, compuestos para ti. Tú controlas el estilo visual.

El selector no incluye CSS ni aplica estilos visuales. Las partes renderizan tus propios elementos y clases; el estado se expone mediante atributos `data-*` y ARIA. Está construido únicamente con APIs públicas de Chrono y Overlay, por lo que siempre puedes componer lo mismo por tu cuenta.

Pre-1.0: la API puede cambiar entre versiones menores.

> **Note**
> Este paquete es opcional. Compone `@zealakit/chrono-vue` con la primitiva flotante del motor; no se requiere ningún otro componente de Chrono.
>
> Chrono no es una biblioteca de UI completa ni un sistema de diseño. Para otra biblioteca de ventanas emergentes, compón un campo de entrada y un panel de Chrono tú mismo.

## Install

```bash
pnpm add @zealakit/chrono @zealakit/chrono-vue @zealakit/chrono-picker-vue @zealakit/ui-engine
```

Dependencias peer: `@zealakit/chrono-vue`, `@zealakit/ui-engine`, `vue`. Las dependencias peer son obligatorias; la aplicación elige sus versiones. Los ids generados usan el formato `createId` del motor (`zealakit-picker-N`).

Los adaptadores y Overlay tienen como dependencia peer `@zealakit/ui-engine`; una aplicación con selector lo instala una sola vez en una versión que satisfaga a ambos (la versión del motor de Overlay o superior).

## Picker

### Quick start

Coloca un campo, un disparador y la ventana emergente en una misma raíz. La raíz es dueña del valor y del estado abierto; las partes los leen.

```vue
<script setup lang="ts">
import { DatePicker } from "@zealakit/chrono-picker-vue";
</script>

<template>
  <DatePicker.Root v-model:value="value">
    <DatePicker.Input />
    <DatePicker.Trigger>Open</DatePicker.Trigger>
    <DatePicker.Content />
  </DatePicker.Root>
</template>
```

### Parts

Cada selector tiene las mismas cinco partes, con las mismas props que la parte que envuelven. Fecha, hora y fecha-hora tienen cada uno un selector simple y uno de rango.

| Part | Envuelve | Notas |
| --- | --- | --- |
| `Root` | state | Valor y estado abierto, además de opciones compartidas por el campo y el panel (`locale`, `timeZone`, `min`, `max`, `disabled`, `readOnly`, `now`). |
| `Input` | entrada Chrono | El campo. `Alt+ArrowDown` abre la ventana emergente; escribir nunca lo hace. |
| `Trigger` | disparador Overlay | Un botón con `aria-haspopup="dialog"` y `aria-expanded`. |
| `Content` | ventana emergente Overlay | `role="dialog"` con un nombre accesible; contiene el panel. |
| `Panel` | panel Chrono | Toma el foco al abrirse; una selección confirma y cierra. |

En React y Vue cada parte también es una exportación nombrada (`DatePickerRoot`, `DatePickerInput`, ...). Las props de posicionamiento (`placement`, `offset`, `portal`, `animation`) van en `Root` y llegan al popover de Overlay, que se posiciona respecto al disparador.

### Components

`DatePicker`, `DateRangePicker`, `TimePicker`, `TimeRangePicker`, `DateTimePicker` y `DateTimeRangePicker`.

### Root options

Las opciones de valor pasan a Chrono sin cambios; las opciones de apertura pasan a Overlay.

| Option | Tipo | Descripción |
| --- | --- | --- |
| `value`, `defaultValue` | el valor de Chrono | Controlado o no controlado; `null` es un valor real. |
| `onValueChange` | `(value) => void` | Cada cambio, incluido un rango parcial. |
| `onValueCommit` | `(value) => void` | Una elección está completa; la ventana emergente se cierra justo después. |
| `open`, `defaultOpen` | `boolean` | Visibilidad controlada o no controlada. |
| `onOpenChange` | `(open, reason) => void` | `reason` es `trigger`, `input-key`, `outside-press`, `escape` o `commit`. |

### Behavior

Al abrir, el foco se mueve al panel. Al cerrar tras una selección o Escape, el foco vuelve a lo que abrió la ventana emergente (el disparador, o el campo después de `Alt+ArrowDown`). El foco no queda atrapado y pulsar en el campo nunca cierra la ventana emergente. En un rango, el primer Escape cancela la vista previa y el siguiente cierra la ventana emergente. La pulsación exterior de Overlay no sabe que el campo es parte del selector, así que el selector lo decide por sí mismo.

## Agent Skill

La [skill de Chrono Vue](https://github.com/zealakit/chrono/blob/main/skills/chrono-vue.md) cubre los pasos de integración para agentes.

## License

MIT © Zealakit

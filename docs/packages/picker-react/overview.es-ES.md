# @zealakit/chrono-picker-react

[English](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.vi-VN.md) | [中文](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.zh-CN.md) | [Русский](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.ru-RU.md) | [Español](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.es-ES.md) | [日本語](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.lo-LA.md) | [Français](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/chrono/blob/main/docs/packages/picker-react/overview.de-DE.md)

![Zealakit Chrono cover](https://github.com/zealakit/chrono/blob/main/assets/images/chrono-cover.jpg?raw=true)

Selectores listos para usar de fecha, hora y fecha-hora (con variantes de rango) para React: un campo de entrada Chrono, un popover de Overlay y un panel Chrono, compuestos para ti. Tú controlas el estilo visual.

El selector no incluye CSS ni define estilos visuales. Las partes renderizan tus propios elementos y clases; el estado se expone mediante atributos `data-*` y ARIA. Está construido únicamente con APIs públicas de Chrono y Overlay, así que siempre puedes componer lo mismo por tu cuenta.

Pre-1.0: la API puede cambiar entre versiones menores.

> **Note**
> Este paquete es opcional. Compone `@zealakit/chrono-react` con la primitiva flotante del motor; no se requiere ningún otro componente de Chrono.
>
> Chrono no es una biblioteca de UI completa ni un sistema de diseño. Para otra biblioteca de popups, compone un campo y un panel de Chrono por tu cuenta.

## Install

```bash
pnpm add @zealakit/chrono @zealakit/chrono-react @zealakit/chrono-picker-react @zealakit/ui-engine
```

Dependencias peer: `@zealakit/chrono-react`, `@zealakit/ui-engine`, `react` y `react-dom`. Son obligatorias; la aplicación elige sus versiones. Los id generados usan el formato `createId` del motor (`zealakit-picker-N`).

Los adaptadores y Overlay tienen dependencia peer de `@zealakit/ui-engine`; una aplicación con selector lo instala una sola vez en una versión que satisfaga a ambos (la versión del motor de Overlay o superior).

## Picker

### Quick start

Coloca un campo, un disparador y el popup en un mismo root. El root posee el valor y el estado de apertura; las partes los leen.

```tsx
import { DatePicker } from "@zealakit/chrono-picker-react";

export function CheckIn() {
  const [value, setValue] = useState<DateValue>(null);
  return (
    <DatePicker.Root value={value} onValueChange={setValue}>
      <DatePicker.Input />
      <DatePicker.Trigger>Open</DatePicker.Trigger>
      <DatePicker.Content />
    </DatePicker.Root>
  );
}
```

### Parts

Cada selector tiene las mismas cinco partes, con las mismas props que la parte que envuelve. Fecha, hora y fecha-hora tienen cada uno un selector simple y uno de rango.

| Part | Wraps | Notes |
| --- | --- | --- |
| `Root` | state | Valor y estado de apertura, además de opciones compartidas por el campo y el panel (`locale`, `timeZone`, `min`, `max`, `disabled`, `readOnly`, `now`). |
| `Input` | entrada Chrono | El campo. `Alt+ArrowDown` abre el popup; escribir nunca lo abre. |
| `Trigger` | disparador Overlay | Un botón con `aria-haspopup="dialog"` y `aria-expanded`. |
| `Content` | popup Overlay | `role="dialog"` con nombre accesible; contiene el panel. |
| `Panel` | panel Chrono | Toma el foco al abrir; una selección confirma y cierra. |

En React y Vue cada parte también es una exportación nombrada (`DatePickerRoot`, `DatePickerInput`, ...). `Content` recibe las props de posicionamiento de Overlay (`side`, `align`, `sideOffset`, `portal`, `animation`) y se ancla al campo.

### Components

`DatePicker`, `DateRangePicker`, `TimePicker`, `TimeRangePicker`, `DateTimePicker` y `DateTimeRangePicker`.

### Root options

Las opciones de valor pasan a Chrono sin cambios; las opciones de apertura pasan a Overlay.

| Option | Type | Description |
| --- | --- | --- |
| `value`, `defaultValue` | el valor Chrono | Controlado o no controlado; `null` es un valor real. |
| `onValueChange` | `(value) => void` | Cada cambio, incluido un rango parcial. |
| `onValueCommit` | `(value) => void` | Una elección está completa; el popup se cierra justo después. |
| `open`, `defaultOpen` | `boolean` | Visibilidad controlada o no controlada. |
| `onOpenChange` | `(open, reason) => void` | `reason` es `trigger`, `input-key`, `outside-press`, `escape` o `commit`. |

### Behavior

Al abrir, el foco pasa al panel. Al cerrar tras una selección o Escape, el foco vuelve a lo que abrió el popup (el disparador, o el campo tras `Alt+ArrowDown`). El foco no queda atrapado y pulsar el campo nunca cierra el popup. En un rango, el primer Escape cancela la vista previa y el siguiente cierra el popup. El clic exterior de Overlay no sabe que el campo forma parte del selector, así que el selector lo decide por sí mismo.

## Agent Skill

La [habilidad Chrono React](https://github.com/zealakit/chrono/blob/main/skills/chrono-react.md) cubre los pasos de integración para agentes.

## License

MIT © Zealakit

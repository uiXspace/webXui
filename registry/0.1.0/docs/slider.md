# Slider

Selects a bounded numeric value using native keyboard and pointer input.

## Install

```sh
npx webxui add slider
```

## Imports

```tsx
import { Slider } from 'webxui/slider'
```

## Example

```tsx
import { Slider } from 'webxui/slider'
import 'webxui/styles.css'

export function Example() {
  return (
    <Slider
      aria-label={"Volume"}
      min={0}
      max={100}
      defaultValue={40}
      disabled={false}
    />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| onValueChange | ((value: number) => void) \| undefined |  | Receives the numeric value after mouse, touch, or keyboard input. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |
| disabled | boolean \| undefined |  |  |

- Associate each editable control with a visible label or an accessible name.

# Number Stepper

Increment and decrement a number, with optional bounds and press-to-repeat.

## Install

```sh
npx webxui add number-stepper
```

## Imports

```tsx
import { NumberStepper } from 'webxui/number-stepper'
```

## Example

```tsx
import { NumberStepper } from 'webxui/number-stepper'
import 'webxui/styles.css'

export function Example() {
  return (
    <NumberStepper label={"Quantity"} disabled={false} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| value | number \| undefined |  |  |
| defaultValue | number \| undefined | 1 |  |
| min | number \| undefined | 0 |  |
| max | number \| undefined | 100 |  |
| step | number \| undefined | 1 |  |
| onValueChange | ((value: number) => void) \| undefined |  |  |
| label | string \| undefined | 'Quantity' |  |
| disabled | boolean \| undefined |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- Associate each editable control with a visible label or an accessible name.

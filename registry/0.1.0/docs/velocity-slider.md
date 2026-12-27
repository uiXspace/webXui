# Velocity Tilt Slider

A native range input with a readout that leans in the drag direction.

## Install

```sh
npx webxui add velocity-slider
```

## Imports

```tsx
import { VelocitySlider } from 'webxui/velocity-slider'
```

## Example

```tsx
import { VelocitySlider } from 'webxui/velocity-slider'
import 'webxui/styles.css'

export function Example() {
  return (
    <VelocitySlider label={"Velocity"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| label | string \| undefined | 'Velocity' |  |
| min | number \| undefined | 0 |  |
| max | number \| undefined | 100 |  |
| step | number \| undefined | 1 |  |
| value | number \| undefined |  |  |
| defaultValue | number \| undefined | 64 |  |
| onValueChange | ((value: number) => void) \| undefined |  |  |

- Use the label property to identify this component in context.

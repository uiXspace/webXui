# Color Swatch Picker

Choose a swatch, use the native color chooser, or commit a six-digit hex color.

## Install

```sh
npx webxui add color-swatch-picker
```

## Imports

```tsx
import { ColorSwatchPicker } from 'webxui/color-swatch-picker'
```

## Example

```tsx
import { ColorSwatchPicker } from 'webxui/color-swatch-picker'
import 'webxui/styles.css'

export function Example() {
  return (
    <ColorSwatchPicker label={"Color"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| value | string \| undefined |  |  |
| defaultValue | string \| undefined | '#161616' |  |
| onValueChange | ((value: string) => void) \| undefined |  |  |
| swatches | readonly string[] \| undefined | defaultSwatches |  |
| label | string \| undefined | 'Color' |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- Associate each editable control with a visible label or an accessible name.

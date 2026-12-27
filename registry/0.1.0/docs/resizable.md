# Resizable

Resizes adjacent panels using an accessible separator and a touch-friendly drag target.

## Install

```sh
npx webxui add resizable
```

## Imports

```tsx
import { Resizable } from 'webxui/resizable'
```

## Example

```tsx
import { Resizable } from 'webxui/resizable'
import 'webxui/styles.css'

export function Example() {
  return (
    <Resizable
      start={"Source"}
      end={"Preview"}
      label={"Resize panels"}
    />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| start | ReactNode |  | Supplies the first panel. Width is interpreted as a percentage of the total. |
| end | ReactNode |  | Supplies the second panel. |
| size | number \| undefined |  | Sets the first panel's size in controlled mode. |
| defaultSize | number \| undefined | 50 | Sets the initial percentage occupied by the first panel. |
| minSize | number \| undefined | 15 | Sets the smallest percentage the first panel may occupy. |
| maxSize | number \| undefined | 85 | Sets the largest percentage the first panel may occupy. |
| onSizeChange | ((size: number) => void) \| undefined |  | Receives the updated percentage during pointer or keyboard resizing. |
| label | string \| undefined | 'Resize panels' | Names the interactive resize handle. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |

- Use the label property to identify this component in context.

# Direction

Establishes the text and logical layout direction within a region.

## Install

```sh
npx webxui add direction
```

## Imports

```tsx
import { Direction } from 'webxui/direction'
```

## Example

```tsx
import { Direction } from 'webxui/direction'
import 'webxui/styles.css'

export function Example() {
  return (
    <Direction dir={"rtl"}>مرحبا بالعالم</Direction>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| as | T \| undefined |  | Replaces the rendered element to match the surrounding document semantics. |
| dir | "ltr" \| "rtl" \| "auto" |  |  |


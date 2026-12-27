# Grid

Arranges children in a responsive grid.

## Install

```sh
npx webxui add grid
```

## Imports

```tsx
import { Grid } from 'webxui/grid'
```

## Example

```tsx
import { Grid } from 'webxui/grid'
import 'webxui/styles.css'

export function Example() {
  return (
    <Grid>Grid content</Grid>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| as | T \| undefined |  | Replaces the rendered element to match the surrounding document semantics. |
| columns | 1 \| 6 \| 2 \| 3 \| 4 \| 5 \| "auto" \| undefined | 'auto' | Uses responsive auto-fit columns or a fixed count on wider viewports. |
| gap | Space \| undefined | 'md' | Sets spacing between grid cells. |


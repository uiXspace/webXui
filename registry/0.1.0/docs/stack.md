# Stack

Arranges children in a vertical flex layout.

## Install

```sh
npx webxui add stack
```

## Imports

```tsx
import { Stack } from 'webxui/stack'
```

## Example

```tsx
import { Stack } from 'webxui/stack'
import 'webxui/styles.css'

export function Example() {
  return (
    <Stack>Stack content</Stack>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| as | T \| undefined |  | Replaces the rendered element to match the surrounding document semantics. |
| gap | Space \| undefined | 'sm' | Sets spacing between children. |
| align | "center" \| "start" \| "end" \| "stretch" \| undefined | 'stretch' | Aligns children across the vertical stack. |
| justify | "center" \| "start" \| "end" \| "between" \| undefined | 'start' | Distributes children along the stack. |


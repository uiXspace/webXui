# Layout

Applies layout composition to a semantic HTML element or a compatible component.

## Install

```sh
npx webxui add layout
```

## Imports

```tsx
import { Box } from 'webxui/layout'
```

## Example

```tsx
import { Box } from 'webxui/layout'
import 'webxui/styles.css'

export function Example() {
  return (
    <Box />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| as | T \| undefined |  | Replaces the rendered element to match the surrounding document semantics. |


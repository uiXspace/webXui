# Box

Applies layout composition to a semantic HTML element or a compatible component.

## Install

```sh
npx webxui add box
```

## Imports

```tsx
import { Box } from 'webxui/box'
```

## Example

```tsx
import { Box } from 'webxui/box'
import 'webxui/styles.css'

export function Example() {
  return (
    <Box>Box content</Box>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| as | T \| undefined |  | Replaces the rendered element to match the surrounding document semantics. |


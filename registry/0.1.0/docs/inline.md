# Inline

Arranges children in an inline flex row.

## Install

```sh
npx webxui add inline
```

## Imports

```tsx
import { Inline } from 'webxui/inline'
```

## Example

```tsx
import { Inline } from 'webxui/inline'
import 'webxui/styles.css'

export function Example() {
  return (
    <Inline>Inline content</Inline>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| as | T \| undefined |  | Replaces the rendered element to match the surrounding document semantics. |
| gap | Space \| undefined | 'sm' | Sets spacing between children. |
| align | "center" \| "start" \| "end" \| "stretch" \| undefined | 'center' | Aligns children across the vertical stack. |
| justify | "center" \| "start" \| "end" \| "between" \| undefined | 'start' | Distributes children along the stack. |
| wrap | boolean \| undefined | true | Allows content to wrap to the next line when space is limited. |


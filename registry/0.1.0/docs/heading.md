# Heading

Renders a document heading with configurable visual hierarchy.

## Install

```sh
npx webxui add heading
```

## Imports

```tsx
import { Heading } from 'webxui/heading'
```

## Example

```tsx
import { Heading } from 'webxui/heading'
import 'webxui/styles.css'

export function Example() {
  return (
    <Heading size={"small"}>Workspace summary</Heading>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |
| level | 1 \| 6 \| 2 \| 3 \| 4 \| 5 \| undefined | 2 | Sets the semantic heading level. |
| size | "small" \| "large" \| "hero" \| "medium" \| undefined |  | Overrides the visual size while preserving the heading level. |


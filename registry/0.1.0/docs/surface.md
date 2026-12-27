# Surface

Provides a themed visual grouping for its children.

## Install

```sh
npx webxui add surface
```

## Imports

```tsx
import { Surface } from 'webxui/surface'
```

## Example

```tsx
import { Surface } from 'webxui/surface'
import 'webxui/styles.css'

export function Example() {
  return (
    <Surface variant={"base"} padding={"md"}>Surface content</Surface>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| as | T \| undefined |  | Replaces the rendered element to match the surrounding document semantics. |
| variant | "base" \| "muted" \| "raised" \| "outlined" \| undefined | 'base' | Chooses a token-backed surface treatment. |
| padding | Space \| undefined | 'md' | Sets padding inside the surface. |


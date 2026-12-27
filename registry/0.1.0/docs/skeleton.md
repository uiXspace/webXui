# Skeleton

Indicates where loading content will appear without announcing each shape.

## Install

```sh
npx webxui add skeleton
```

## Imports

```tsx
import { Skeleton } from 'webxui/skeleton'
```

## Example

```tsx
import { Skeleton } from 'webxui/skeleton'
import 'webxui/styles.css'

export function Example() {
  return (
    <Skeleton variant={"line"} size={"md"}>Skeleton</Skeleton>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| variant | "circle" \| "line" \| "block" \| undefined | 'line' | Suggests the appearance of the loading content. |
| size | "sm" \| "md" \| "lg" \| undefined | 'md' | Chooses the visual density of the placeholder. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |


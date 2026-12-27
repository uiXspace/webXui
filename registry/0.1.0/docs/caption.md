# Caption

Styles secondary annotation text.

## Install

```sh
npx webxui add caption
```

## Imports

```tsx
import { Caption } from 'webxui/caption'
```

## Example

```tsx
import { Caption } from 'webxui/caption'
import 'webxui/styles.css'

export function Example() {
  return (
    <Caption tone={"muted"}>Last updated a moment ago</Caption>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |
| as | "span" \| undefined |  | Replaces the rendered element to match the surrounding document semantics. |
| tone | "default" \| "danger" \| "muted" \| "subtle" \| "success" \| undefined | 'muted' | Chooses the semantic foreground color. |


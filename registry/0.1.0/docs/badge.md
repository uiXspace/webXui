# Badge

Displays a short status or label using the current theme.

## Install

```sh
npx webxui add badge
```

## Imports

```tsx
import { Badge } from 'webxui/badge'
```

## Example

```tsx
import { Badge } from 'webxui/badge'
import 'webxui/styles.css'

export function Example() {
  return (
    <Badge variant={"warn"}>In review</Badge>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| variant | "default" \| "info" \| "good" \| "warn" \| "bad" \| "solid" \| "primary" \| "accent" \| "tertiary" \| "quaternary" \| "outline" \| undefined | 'default' | Chooses a semantic color treatment. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |


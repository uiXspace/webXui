# Card

Groups related content within a themed surface and optional header and footer.

## Install

```sh
npx webxui add card
```

## Imports

```tsx
import { Card } from 'webxui/card'
```

## Example

```tsx
import { Card } from 'webxui/card'
import 'webxui/styles.css'

export function Example() {
  return (
    <Card
      title={"Workspace summary"}
      description={"A tonal surface for related information."}
      variant={"base"}
      padding={"sm"}
    >Browse the latest activity.</Card>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| title | ReactNode |  | Adds a heading to the card. |
| description | ReactNode |  | Explains the card's content. |
| footer | ReactNode |  | Adds an area for related actions or supplementary information. |
| as | "article" \| "section" \| undefined | 'section' | Chooses the rendered section semantics. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |
| variant | "base" \| "muted" \| "raised" \| "outlined" \| undefined |  | Chooses a token-backed surface treatment. |
| padding | Space \| undefined |  | Sets padding inside the surface. |


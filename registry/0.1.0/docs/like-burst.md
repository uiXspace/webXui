# Optimistic Like Burst

Toggles a like, updates the count, and plays a small particle burst when activated.

## Install

```sh
npx webxui add like-burst
```

## Imports

```tsx
import { LikeBurst } from 'webxui/like-burst'
```

## Example

```tsx
import { LikeBurst } from 'webxui/like-burst'
import 'webxui/styles.css'

export function Example() {
  return (
    <LikeBurst disabled={false} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| liked | boolean \| undefined |  | Sets the liked state when controlled. |
| defaultLiked | boolean \| undefined | false | Sets the liked state's initial value. |
| onLikedChange | ((liked: boolean) => void) \| undefined |  | Receives the requested new liked state. |
| count | number \| undefined |  | Supplies the total shown in controlled mode. |
| defaultCount | number \| undefined | 0 | Supplies the initial total excluding the viewer's own like. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| disabled | boolean \| undefined |  |  |
| type | "button" \| "submit" \| "reset" \| undefined |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.

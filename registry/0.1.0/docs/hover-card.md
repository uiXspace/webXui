# Hover Card

Previews related content on hover or focus and keeps the preview reachable by keyboard.

## Install

```sh
npx webxui add hover-card
```

## Imports

```tsx
import { HoverCard } from 'webxui/hover-card'
```

## Example

```tsx
import { HoverCard } from 'webxui/hover-card'
import 'webxui/styles.css'

export function Example() {
  return (
    <HoverCard trigger={<button type="button">Profile preview</button>} label={"Preview"}>Sofia Park · Design systems</HoverCard>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| trigger | ReactNode |  | Supplies the focusable anchor. |
| children | ReactNode |  | Supplies the supplementary preview. |
| label | string \| undefined | 'Preview' | Names the preview panel. |
| delay | number \| undefined | 250 | Sets the time in milliseconds before pointer hover reveals the card. |

- Use the label property to identify this component in context.

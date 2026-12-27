# Popover

Shows focusable content in a top-layer panel with Escape and outside dismissal.

## Install

```sh
npx webxui add popover
```

## Imports

```tsx
import { Popover } from 'webxui/popover'
```

## Example

```tsx
import { Popover } from 'webxui/popover'
import 'webxui/styles.css'

export function Example() {
  return (
    <Popover trigger={"Open popover"}>Use a popover to keep related controls near their trigger.</Popover>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| role | "dialog" \| "menu" \| "listbox" \| undefined | 'dialog' | Defines the focus and announcement semantics of the panel. |
| trigger | ReactNode |  | Supplies the trigger UI. A string is rendered as a button. |
| open | boolean \| undefined |  | Sets visibility in controlled mode. |
| defaultOpen | boolean \| undefined | false | Shows the popover when first rendered. |
| onOpenChange | ((open: boolean) => void) \| undefined |  | Receives requests to show or dismiss the popover. |
| side | "top" \| "bottom" \| undefined | 'bottom' | Chooses the preferred vertical placement around the trigger. |
| position | { x: number; y: number; } \| undefined |  | Uses viewport coordinates instead of positioning relative to the trigger. |
| autoFocus | boolean \| undefined | true | Allows focus to remain on the trigger when opening a supplementary panel. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.

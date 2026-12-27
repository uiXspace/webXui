# Swipe Action Row

Reveal action buttons with a horizontal gesture or the accessible Actions control.

## Install

```sh
npx webxui add swipe-row
```

## Imports

```tsx
import { SwipeRow } from 'webxui/swipe-row'
```

## Example

```tsx
import { SwipeRow } from 'webxui/swipe-row'
import 'webxui/styles.css'

export function Example() {
  return (
    <SwipeRow label={"Row actions"}>Swipe Action Row</SwipeRow>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children | ReactNode | 'Inbox item' |  |
| actions | readonly SwipeAction[] \| undefined | [] |  |
| label | string \| undefined | 'Row actions' |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- Preserve access to the content and controls when reduced motion is enabled.

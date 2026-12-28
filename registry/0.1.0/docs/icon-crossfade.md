# Icon Blur Crossfade

Switches between two icons with scale and blur transitions.

## Install

```sh
npx webxui add icon-crossfade
```

## Imports

```tsx
import { IconCrossfade } from 'webxui/icon-crossfade'
```

## Example

```tsx
import { IconCrossfade } from 'webxui/icon-crossfade'
import 'webxui/styles.css'

export function Example() {
  return (
    <IconCrossfade disabled={false}>Icon Blur Crossfade</IconCrossfade>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| icon | ReactNode | '○' | Supplies the icon for the unpressed state. |
| activeIcon | ReactNode | '✓' | Supplies the icon for the pressed state. |
| activeLabel | string \| undefined |  |  |
| active | boolean \| undefined |  | Sets the active display when controlled. |
| defaultActive | boolean \| undefined | false | Sets the initial display when uncontrolled. |
| onActiveChange | ((active: boolean) => void) \| undefined |  | Receives the new pressed state. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |
| disabled | boolean \| undefined |  |  |
| type | "button" \| "submit" \| "reset" \| undefined |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.

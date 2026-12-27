# Clamped Ripple & Burst

Draw a bounded ripple or particle burst from the exact click origin.

## Install

```sh
npx webxui add ripple-pad
```

## Imports

```tsx
import { RipplePad } from 'webxui/ripple-pad'
```

## Example

```tsx
import { RipplePad } from 'webxui/ripple-pad'
import 'webxui/styles.css'

export function Example() {
  return (
    <RipplePad mode={"ripple"}>Clamped Ripple & Burst</RipplePad>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children | ReactNode | 'Tap the pad' |  |
| mode | "ripple" \| "burst" \| undefined | 'ripple' |  |
| onActivate | (() => void) \| undefined |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- Preserve access to the content and controls when reduced motion is enabled.

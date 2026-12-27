# Mask Reveal Headline

Replay a directional headline wipe without changing its layout.

## Install

```sh
npx webxui add mask-reveal
```

## Imports

```tsx
import { MaskReveal } from 'webxui/mask-reveal'
```

## Example

```tsx
import { MaskReveal } from 'webxui/mask-reveal'
import 'webxui/styles.css'

export function Example() {
  return (
    <MaskReveal>Mask Reveal Headline</MaskReveal>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children | ReactNode | 'Masked headline reveal' |  |
| direction | "left" \| "up" \| "iris" \| undefined |  |  |
| controls | boolean \| undefined | true |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- Preserve access to the content and controls when reduced motion is enabled.

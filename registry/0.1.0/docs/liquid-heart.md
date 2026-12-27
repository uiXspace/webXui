# Liquid Fill Heart

Toggle a filled heart with a liquid rise through its recognizable outline.

## Install

```sh
npx webxui add liquid-heart
```

## Imports

```tsx
import { LiquidHeart } from 'webxui/liquid-heart'
```

## Example

```tsx
import { LiquidHeart } from 'webxui/liquid-heart'
import 'webxui/styles.css'

export function Example() {
  return (
    <LiquidHeart label={"Like"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| pressed | boolean \| undefined |  |  |
| defaultPressed | boolean \| undefined | false |  |
| onPressedChange | ((pressed: boolean) => void) \| undefined |  |  |
| label | string \| undefined | 'Like' |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- For graphics that communicate data, include a readable label or text summary.
- Preserve access to the content and controls when reduced motion is enabled.
